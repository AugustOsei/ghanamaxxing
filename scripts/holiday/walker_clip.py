"""Turn a generated walker clip into a small walk-in-place loop for the holiday hero.

usage: python3 scripts/holiday/walker_clip.py <orig.mp4> <nobg.mp4> <id>

  orig.mp4  the Higgsfield clip: one figure crossing a plain grey floor, seen from the hero's overhead camera, with the
            sun from the same side as the floor render (shadow toward the bottom right), camera locked off
  nobg.mp4  the same clip through Higgsfield's background remover (the figure on black)
  writes    public/holiday/walkers/<id>.webm (VP9 alpha), <id>.mov (HEVC alpha, Safari), <id>.json (speed, feet, size)

The figure is tracked and the crop follows them, so the clip walks on the spot; the page moves it across the floor
at the speed measured here, which lets one five-second clip cross the whole screen, along any path, without a seam
showing. The loop is cut where the walk cycle comes back to the same pose. Their floor shadow is kept as soft black.
Needs ffmpeg (libvpx-vp9 and hevc_videotoolbox, so macOS), numpy, scipy and Pillow.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.ndimage import distance_transform_edt

orig, nobg, wid = sys.argv[1:4]
OUT = Path("public/holiday/walkers")
OUT.mkdir(parents=True, exist_ok=True)
W, H = 960, 540  # working size
FPS = 24


def frames(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-vf", f"scale={W}:{H},fps={FPS}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.float32) / 255


def smooth(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def blur(m, r):
    p = np.pad(m, r, mode="edge")
    acc = np.zeros_like(p)
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            acc += np.roll(np.roll(p, dy, 0), dx, 1)
    return (acc / (2 * r + 1) ** 2)[r:-r, r:-r]


O, N = frames(orig), frames(nobg)
n = min(len(O), len(N))
O, N = O[:n], N[:n]
plate = np.median(O[::2], axis=0)  # the figure keeps moving, so the median is the empty floor
lum = lambda x: x @ np.array([0.3, 0.59, 0.11], np.float32)  # noqa: E731

person = np.empty((n, H, W), np.float32)
alpha = np.empty((n, H, W), np.float32)
for i in range(n):
    o = O[i]
    p = 1 - smooth(np.abs(o - N[i]).max(-1), 0.08, 0.25)  # the remover kept these pixels
    p = blur(np.minimum(p, smooth(np.abs(o - plate).max(-1), 0.03, 0.09)), 1)
    # Floor shadows here are cool (sky fill), so they're judged by brightness alone.
    r = (lum(o) + 0.01) / (lum(plate) + 0.01)
    s = blur(np.clip((0.97 - r) * 1.5, 0, 0.62) * (1 - smooth(p, 0.05, 0.3)), 2)
    person[i], alpha[i] = p, p + s * (1 - p)

# Track the figure (not the shadow) and fit a straight, steady line through it.
ys, xs = np.mgrid[0:H, 0:W]
ONES = np.ones((H, W), np.float32)
t = np.arange(n)
good = np.array([person[i].sum() > 200 for i in range(n)])
cx = np.array([(person[i] * xs).sum() / max(person[i].sum(), 1) for i in range(n)])
cy = np.array([(person[i] * ys).sum() / max(person[i].sum(), 1) for i in range(n)])


def fit(frames_):
    """A straight, steady line through the figure's centre over these frames."""
    f = np.array([i for i in frames_ if good[i]])
    kx, bx = np.polyfit(f, cx[f], 1)
    ky, by = np.polyfit(f, cy[f], 1)
    return kx, ky, np.stack([kx * t + bx, ky * t + by], 1)


def frame_box(track, frames_):
    """The figure's box relative to the track, and the crop: the figure plus room for its shadow, which falls toward
    the bottom right (up to about 1.8 figures long)."""
    rel = []
    for i in frames_:
        yy, xx = np.where(person[i] > 0.5)
        if good[i] and len(xx):
            rel.append((xx.min() - track[i, 0], xx.max() - track[i, 0], yy.min() - track[i, 1], yy.max() - track[i, 1]))
    rel = np.array(rel)
    fx0, fx1 = np.percentile(rel[:, 0], 3), np.percentile(rel[:, 1], 97)
    fy0, fy1 = np.percentile(rel[:, 2], 3), np.percentile(rel[:, 3], 97)
    F = fy1 - fy0
    return fx0, fx1, fy0, fy1, F, (fx0 - 0.1 * F, fx1 + 1.7 * F, fy0 - 0.08 * F, fy1 + 0.95 * F)


def cropper(track, box):
    x0, x1, y0, y1 = box
    cw, ch = int(np.ceil((x1 - x0) / 2) * 2), int(np.ceil((y1 - y0) / 2) * 2)

    def crop(arr, i):
        ox, oy = int(round(track[i, 0] + x0)), int(round(track[i, 1] + y0))
        out = np.zeros((ch, cw) + arr.shape[2:], arr.dtype)
        sx0, sy0 = max(ox, 0), max(oy, 0)
        sx1, sy1 = min(ox + cw, W), min(oy + ch, H)
        if sx1 > sx0 and sy1 > sy0:
            out[sy0 - oy:sy1 - oy, sx0 - ox:sx1 - ox] = arr[sy0:sy1, sx0:sx1]
        return out

    return crop, cw, ch


def find_loop(track, fbox, crop):
    """Two frames 0.8–3 s apart where the figure's pose matches best, with the whole figure inside the frame."""
    fx0, fx1, fy0, fy1 = fbox
    inside = [i for i in range(n) if good[i] and track[i, 0] + fx0 >= 2 and track[i, 0] + fx1 <= W - 2
              and track[i, 1] + fy0 >= 2 and track[i, 1] + fy1 <= H - 2]
    masks = {i: crop(person[i], i) for i in inside}
    whole = {i: crop(ONES, i).mean() for i in inside}  # how much of the crop (and so the shadow) the source covers
    best = None
    for a in inside:
        for b in inside:
            if 0.8 * FPS <= b - a <= 3 * FPS:
                d = np.abs(masks[a] - masks[b]).mean() / (masks[a].mean() + 1e-3)
                cut = 1 - min(whole[i] for i in range(a, b) if i in whole) if all(i in whole for i in range(a, b)) else 1
                score = d + 0.6 * cut - 0.002 * (b - a) / FPS
                if best is None or score < best[0]:
                    best = (score, a, b, d)
    return best[3], best[1], best[2]


# Generated walks speed up and slow down, so one line through the whole clip is wrong for any one stride: the crop
# would drift and the page would move them at the wrong speed, so their feet slide (it reads as walking backwards).
# So: find a loop, then fit the line through that loop's own stride only, and find the loop again from that.
kx, ky, track = fit(range(n))
for _ in range(3):
    fx0, fx1, fy0, fy1, F, box = frame_box(track, range(n))
    crop, cw, ch = cropper(track, box)
    mismatch, a, b = find_loop(track, (fx0, fx1, fy0, fy1), crop)
    gkx = kx
    kx, ky, track = fit(range(max(0, a - 6), b + 1))
fx0, fx1, fy0, fy1, F, box = frame_box(track, range(max(0, a - 6), b + 1))
crop, cw, ch = cropper(track, box)
x0, x1, y0, y1 = box
loop = list(range(a, b))
print(f"{wid}: loop {a}-{b} ({(b - a) / FPS:.2f}s, mismatch {mismatch:.3f}), crop {cw}x{ch}, speed {kx * FPS:.0f}px/s"
      f" (whole-clip line said {gkx * FPS:.0f})")
# Anything darker that isn't near the figure (the floor's own soft light bands) is not their shadow; the shadow also
# fades out before the crop's edge so it never ends in a hard line.
fade_x = np.clip((x1 - (np.arange(cw)[None, :] + x0)) / (0.25 * F), 0, 1)
fade_y = np.clip((y1 - (np.arange(ch)[:, None] + y0)) / (0.2 * F), 0, 1)
edge_fade = (fade_x * fade_y).astype(np.float32)


def frame(i):
    p = crop(person[i], i)
    # Where the source frame ends inside the crop, the shadow would stop in a straight line: taper it off first.
    valid = crop(ONES, i) > 0.5
    taper = np.clip(distance_transform_edt(valid) / (0.3 * F), 0, 1) if not valid.all() else 1.0
    al = p + (crop(alpha[i], i) - p) * edge_fade * taper
    rgb = np.where(al[..., None] > 1e-3, crop(O[i], i) * (p / np.maximum(al, 1e-3))[..., None], 0)
    return np.dstack([rgb * al[..., None], al])  # premultiplied, so blends stay clean


# Hide the seam: the loop's last few frames fade into the frames just before its first, so the jump back is a
# continuation rather than a cut.
K = min(6, a, len(loop) // 3)
rgba = []
for j, i in enumerate(loop):
    f = frame(i)
    k = j - (len(loop) - K)
    if k >= 0:
        w = (k + 1) / (K + 1)
        f = f * (1 - w) + frame(a - K + k) * w
    al = f[..., 3:]
    rgb = np.where(al > 1e-3, f[..., :3] / np.maximum(al, 1e-3), 0)
    rgba.append((np.dstack([np.clip(rgb, 0, 1), np.clip(al, 0, 1)]) * 255 + 0.5).astype(np.uint8))

webm, mov = OUT / f"{wid}.webm", OUT / f"{wid}.mov"
enc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{cw}x{ch}", "-r", str(FPS), "-i", "-",
                        "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "33", "-row-mt", "1", "-auto-alt-ref", "0", str(webm)],
                       stdin=subprocess.PIPE)
for f in rgba:
    enc.stdin.write(f.tobytes())
enc.stdin.close()
enc.wait()
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-c:v", "libvpx-vp9", "-i", str(webm), "-c:v", "hevc_videotoolbox", "-alpha_quality", "0.8",
                "-b:v", "900k", "-tag:v", "hvc1", "-allow_sw", "1", "-an", str(mov)], check=True)

# Feet: the lowest figure pixel near the track's x, as a fraction of the crop. Speed: crop widths per second.
p = crop(person[loop[len(loop) // 2]], loop[len(loop) // 2])
feet_y = np.where(p.max(1) > 0.5)[0].max() / ch
fx = (-x0) / cw
meta = {
    "id": wid,
    "width": cw,
    "height": ch,
    "feet": [round(float(fx), 3), round(float(feet_y), 3)],
    # Figure height in the crop, for sizing on the floor (a person is about 1.7 m).
    "figure": round(float(F / ch), 3),
    "velocity": [round(float(kx * FPS / cw), 4), round(float(ky * FPS / ch), 4)],
    "seconds": round(len(loop) / FPS, 3),
}
(OUT / f"{wid}.json").write_text(json.dumps(meta, indent=2))
print(meta, webm.stat().st_size // 1024, "KB webm,", mov.stat().st_size // 1024, "KB mov")
