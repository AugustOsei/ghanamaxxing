"""Turn a generated walker clip into a small walk-in-place loop for the holiday hero.

usage: python3 scripts/holiday/walker_clip.py <orig.mp4> <nobg.mp4> <id> [--in-place VX VY] [--fill] [--fill-tone] [--wheels]

  orig.mp4  the Higgsfield clip: one figure crossing a plain grey floor, seen from the hero's overhead camera, with the
            sun from the same side as the floor render (shadow toward the bottom right), camera locked off
  nobg.mp4  the same clip through Higgsfield's background remover (the figure on black)
  writes    public/holiday/walkers/<id>.webm (VP9 alpha), <id>.mov (HEVC alpha, Safari), <id>.json (speed, feet, size)

The figure is tracked and the crop follows them, so the clip walks on the spot; the page moves it across the floor
at the speed measured here, which lets one five-second clip cross the whole screen, along any path, without a seam
showing. The loop is cut where the walk cycle comes back to the same pose. Their floor shadow is kept as soft black.
Needs ffmpeg (libvpx-vp9 and hevc_videotoolbox, so macOS), numpy, scipy, OpenCV (opencv-python-headless) and Pillow.
"""
import json
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from scipy.ndimage import binary_dilation, binary_propagation, distance_transform_edt, label

orig, nobg, wid = sys.argv[1:4]
# --in-place VX VY: the clip was generated walking on the spot with the same first and last frame (a seamless loop).
# The whole clip is the loop, nothing is tracked, and the walking speed is given, in figure heights per second.
IN_PLACE = [float(v) for v in sys.argv[sys.argv.index("--in-place") + 1:][:2]] if "--in-place" in sys.argv else None

# --fill: for a prop the background remover drops almost entirely (the girl's blue robot), so there is nothing to carry
# through time: near the figure and above their feet, also keep anything strongly coloured that differs from the floor.
FILL = "--fill" in sys.argv
# --fill-tone: for a grey prop the remover takes for floor (the creator's ring light, whose dark back is close to the
# floor's tone): near the figure and above their waist, also keep anything clearly darker or brighter than the floor.
# Above the waist only, because their cast shadow, the other dark thing near them, starts at the feet.
FILL_TONE = "--fill-tone" in sys.argv
# --wheels: a bike, not a walker: its timing is left as generated, and its speed isn't fitted from feet.
WHEELS = "--wheels" in sys.argv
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
if IN_PLACE is None:
    plate = np.median(O[::2], axis=0)  # the figure keeps moving, so the median is the empty floor
else:
    # The figure stays put, so the floor under them is never seen: fit the floor's smooth light as a curved surface
    # from everywhere well away from the figure and the shadow falling to its bottom right.
    kept = np.zeros((H, W), bool)
    for i in range(0, n, 3):
        kept |= (np.abs(O[i] - N[i]).max(-1) < 0.12) & (N[i].max(-1) > 0.04)
    yy, xx = np.where(kept)
    fy0_, fy1_ = np.percentile(yy, 1), np.percentile(yy, 99)
    fh = fy1_ - fy0_
    x0_, x1_ = np.percentile(xx, 1) - 0.3 * fh, np.percentile(xx, 99) + 2.0 * fh
    y0_, y1_ = fy0_ - 0.2 * fh, fy1_ + 1.3 * fh
    gy_, gx_ = np.mgrid[0:H, 0:W].astype(np.float32)
    away = ~((gx_ > x0_) & (gx_ < x1_) & (gy_ > y0_) & (gy_ < y1_))
    base = np.median(O[::3], axis=0)
    u, v = gx_ / W, gy_ / H
    terms = [np.ones_like(u), u, v, u * u, u * v, v * v, u ** 3, v ** 3, u * u * v, u * v * v]
    A = np.stack([t[away] for t in terms], 1)
    plate = np.dstack([sum(c * t for c, t in zip(np.linalg.lstsq(A, base[..., k][away], rcond=None)[0], terms)) for k in range(3)])
lum = lambda x: x @ np.array([0.3, 0.59, 0.11], np.float32)  # noqa: E731

person = np.empty((n, H, W), np.float32)
alpha = np.empty((n, H, W), np.float32)
ys, xs = np.mgrid[0:H, 0:W]
for i in range(n):
    o = O[i]
    p = 1 - smooth(np.abs(o - N[i]).max(-1), 0.08, 0.25)  # the remover kept these pixels
    p = blur(np.minimum(p, smooth(np.abs(o - plate).max(-1), 0.03, 0.09)), 1)
    if FILL and (p > 0.5).any():
        fy_ = np.where((p > 0.5).any(1))[0]
        fh_ = fy_.max() - fy_.min()
        r_ = max(3, int(0.3 * fh_))
        near_ = cv2.dilate((p > 0.5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r_ + 1, 2 * r_ + 1))) > 0
        near_[int(fy_.max() - 0.06 * fh_):] = False  # from the feet down is floor and shadow
        # Strongly coloured only: grey patches where the fitted floor misses a light band came along otherwise.
        sat = o.max(-1) - o.min(-1)
        q = smooth(np.abs(o - plate).max(-1), 0.07, 0.14) * smooth(sat, 0.12, 0.17) * near_
        q = cv2.morphologyEx((q > 0.5).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(np.float32) * q
        p = np.maximum(p, blur(q, 1))
    if FILL_TONE and (p > 0.5).any():
        fy_ = np.where((p > 0.5).any(1))[0]
        fh_ = fy_.max() - fy_.min()
        r_ = max(3, int(0.3 * fh_))
        near_ = cv2.dilate((p > 0.5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r_ + 1, 2 * r_ + 1))) > 0
        near_[int(fy_.min() + 0.55 * fh_):] = False  # above the waist only: the shadow starts at the feet
        # ...and only ahead of them, where a held prop is: behind them the floor's light bands came along.
        cx_ = np.where((p > 0.5).any(0))[0].mean()
        if IN_PLACE is not None and IN_PLACE[0] < 0:
            near_[:, int(cx_):] = False
        else:
            near_[:, :int(cx_)] = False
        ratio = (lum(o) + 0.01) / (lum(plate) + 0.01)
        q = np.maximum(smooth(1 - ratio, 0.1, 0.2), smooth(ratio - 1, 0.08, 0.16)) * near_
        # Close small gaps (its back is only a little darker than the floor in places), then drop specks.
        solid = cv2.morphologyEx((q > 0.4).astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
        solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        q = np.maximum(q, solid.astype(np.float32) * near_) * solid
        p = np.maximum(p, blur(q, 1))
    person[i] = p

if IN_PLACE is not None:
    # The background remover drops parts of a figure for a few frames at a time, worst on things close to the floor
    # in tone: the market woman's silver head pan and oranges were missing in about half the frames (it flickered on
    # and off), the girl's blue robot nearly always. So the matte is carried through time: a pixel the remover lost
    # is kept when the same piece of the figure was there a frame before AND a frame after (followed by optical flow,
    # and only where its colour still matches, so the floor a limb uncovers isn't carried along). The clip is a loop,
    # so both passes wrap round it.
    gray = lambda f: np.ascontiguousarray((lum(f) * 255).astype(np.uint8))  # noqa: E731
    seen = person.max(0) > 0.5
    yy_, xx_ = np.where(seen)
    pad = int(0.35 * (yy_.max() - yy_.min()))
    ry0, ry1 = max(0, yy_.min() - pad), min(H, yy_.max() + pad)
    rx0, rx1 = max(0, xx_.min() - pad), min(W, xx_.max() + pad)
    near = cv2.dilate(seen.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * pad + 1, 2 * pad + 1)))[ry0:ry1, rx0:rx1]
    G = [gray(O[i][ry0:ry1, rx0:rx1]) for i in range(n)]
    Oc = [O[i][ry0:ry1, rx0:rx1] for i in range(n)]
    gy_, gx_ = np.mgrid[0:ry1 - ry0, 0:rx1 - rx0].astype(np.float32)

    def carry(order):
        out = {}
        prev = None
        for i in list(order) * 2:  # twice round, so the first frames get what the end of the loop carries in
            cur = person[i][ry0:ry1, rx0:rx1].copy()
            if prev is not None:
                j, a_prev = prev
                flow = cv2.calcOpticalFlowFarneback(G[i], G[j], None, 0.5, 3, 15, 3, 5, 1.2, 0)  # where each pixel was
                mx, my = gx_ + flow[..., 0], gy_ + flow[..., 1]
                was = cv2.remap(a_prev, mx, my, cv2.INTER_LINEAR)
                then = cv2.remap(Oc[j], mx, my, cv2.INTER_LINEAR)
                same = 1 - smooth(np.abs(Oc[i] - then).max(-1), 0.05, 0.12)
                cur = np.maximum(cur, was * same * near)
            out[i] = cur
            prev = (i, cur)
        return out

    fwd, bwd = carry(range(n)), carry(range(n - 1, -1, -1))
    # Carried only into places the remover itself had as figure within a third of a second either side: flow smears
    # across edges, so without this a ring of floor crept outward round the figure frame by frame.
    raw = [person[i][ry0:ry1, rx0:rx1] > 0.5 for i in range(n)]
    for i in range(n):
        held = np.minimum(fwd[i], bwd[i])
        recent = np.any([raw[(i + k) % n] for k in range(-8, 9)], axis=0).astype(np.uint8)
        held = held * blur(recent.astype(np.float32), 1)
        # ...and, like everything else, only where the frame actually differs from the floor (the remover's own grey
        # wisps of floor were being carried too).
        held = np.minimum(held, smooth(np.abs(Oc[i] - plate[ry0:ry1, rx0:rx1]).max(-1), 0.03, 0.09))
        # Only solid pieces, not stray specks, and pulled in a pixel: flow smears a pale fringe of floor onto edges.
        held = cv2.erode(cv2.morphologyEx(held, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), np.ones((3, 3), np.uint8))
        person[i][ry0:ry1, rx0:rx1] = np.maximum(person[i][ry0:ry1, rx0:rx1], held)

if IN_PLACE is not None:
    # Last, floor the remover kept (grey wisps behind a head, light flecks between the feet): where the figure is only
    # there now and then, the clip's usual look is the floor, so a frame that matches it there is floor.
    cov = (person > 0.5).mean(0)
    usual = np.median(O[::2], axis=0)
    for i in range(n):
        floorlike = ((cov < 0.4) & (np.abs(O[i] - usual).max(-1) < 0.045)).astype(np.float32)
        person[i] *= 1 - blur(floorlike, 1)

for i in range(n):
    o = O[i]
    p = person[i]
    # Floor shadows here are cool (sky fill), so they're judged by brightness alone.
    r = (lum(o) + 0.01) / (lum(plate) + 0.01)
    s = np.clip((0.97 - r) * 1.5, 0, 0.62) * (1 - smooth(p, 0.05, 0.3))
    if IN_PLACE is not None:
        # The floor under a figure that never moves can't be measured, so its shadow can't be cut out cleanly (it came
        # with patches of the floor's light, or broke off where it thinned). Instead the shadow is cast from the
        # figure's own silhouette, frame by frame, along the sun's direction in these clips (toward the bottom right,
        # about 1.3 figure heights long), softer and fainter toward its tip. Complete in every frame, moving with
        # the legs, and nothing of the floor.
        fy_ = np.where(p.max(1) > 0.5)[0]
        s = np.zeros_like(p)
        if len(fy_):
            fr = float(fy_.max())
            kx, ky = 1.3, 0.62
            M = np.float32([[1, -kx, kx * fr], [0, -ky, (1 + ky) * fr]])
            # Fill the gap under the lowest part (between a bike's wheels, under a stride) so the shadow starts where
            # the figure meets the floor rather than floating off it.
            body = (p > 0.5).astype(np.uint8)
            Fh0 = fr - fy_.min()
            low = slice(int(fr - 0.32 * Fh0), int(fr) + 1)
            k = cv2.getStructuringElement(cv2.MORPH_RECT, (max(3, int(0.7 * Fh0)), max(3, int(0.12 * Fh0))))
            body[low] = np.maximum(body[low], cv2.morphologyEx(body, cv2.MORPH_CLOSE, k)[low])
            cast = cv2.warpAffine(body.astype(np.float32), M, (W, H), flags=cv2.INTER_LINEAR)
            # A bike's body sits well above its wheels, so its cast starts away from the tyres: bridge that gap so the
            # shadow runs continuously from where the figure touches the floor.
            cast = cv2.morphologyEx(cast, cv2.MORPH_CLOSE, cv2.getStructuringElement(
                cv2.MORPH_ELLIPSE, (max(3, int(0.22 * Fh0)), max(3, int(0.38 * Fh0)))))
            Fh = fr - fy_.min()
            reach = np.clip((ys - fr) / (ky * Fh + 1e-3), 0, 1)  # 0 at the feet, 1 at the tip
            sharp = cv2.GaussianBlur(cast, (0, 0), 0.012 * Fh + 0.5)
            soft = cv2.GaussianBlur(cast, (0, 0), 0.05 * Fh + 0.5)
            s = (sharp * (1 - reach) + soft * reach) * (0.58 - 0.22 * reach) * (1 - smooth(p, 0.05, 0.3))
    s = blur(s, 2)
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
    """Two frames 2–4.6 s apart (two strides or more, so the repeat isn't noticeable) where the figure's pose matches
    best, with the whole figure inside the frame. Longer loops win ties."""
    fx0, fx1, fy0, fy1 = fbox
    inside = [i for i in range(n) if good[i] and track[i, 0] + fx0 >= 2 and track[i, 0] + fx1 <= W - 2
              and track[i, 1] + fy0 >= 2 and track[i, 1] + fy1 <= H - 2]
    masks = {i: crop(person[i], i) for i in inside}
    whole = {i: crop(ONES, i).mean() for i in inside}  # how much of the crop (and so the shadow) the source covers
    best = None
    for a in inside:
        if a < 10:  # room before the loop for the seam's crossfade
            continue
        for b in inside:
            if 2.0 * FPS <= b - a <= 4.6 * FPS:
                d = np.abs(masks[a] - masks[b]).mean() / (masks[a].mean() + 1e-3)
                cut = 1 - min(whole[i] for i in range(a, b) if i in whole) if all(i in whole for i in range(a, b)) else 1
                score = d + 0.6 * cut - 0.01 * (b - a) / FPS
                if best is None or score < best[0]:
                    best = (score, a, b, d)
    return best[3], best[1], best[2]


# Generated walks speed up and slow down, so one line through the whole clip is wrong for any one stride: the crop
# would drift and the page would move them at the wrong speed, so their feet slide (it reads as walking backwards).
# So: find a loop, then fit the line through that loop's own stride only, and find the loop again from that.
if IN_PLACE is not None:
    # The whole clip (closed on its best-matching frame) is the loop.
    # Some "on the spot" clips still drift a little: follow that drift with a straight line so the figure stays put in
    # the crop (the page supplies the real walking speed below).
    f_ = np.array([i for i in range(n) if good[i] and i >= 4])
    track = np.stack([np.polyval(np.polyfit(f_, cx[f_], 1), t), np.polyval(np.polyfit(f_, cy[f_], 1), t)], 1)
    fx0, fx1, fy0, fy1, F, box = frame_box(track, range(n))
    crop, cw, ch = cropper(track, box)
    # The clip was asked to end where it starts, but it may drift a little: close the loop on the frame in its last
    # second and a half that matches the first frame best.
    # (The background remover's first frames are unreliable, so the loop starts a few frames in.)
    # Both ends may move: the start within its first half second, the end within its last second and a half.
    cm = {i: crop(person[i], i) for i in range(4, n)}
    best_ = min(((np.abs(cm[j] - cm[i]).mean() / (cm[i].mean() + 1e-3), i, j)
                 for i in range(4, min(16, n)) for j in range(max(n - 36, n // 2), n) if j - i > FPS * 2))
    mismatch, a, b = float(best_[0]), best_[1], best_[2]
    kx = IN_PLACE[0] * F / FPS  # px per frame, from figure heights per second
    ky = IN_PLACE[1] * F / FPS
    gkx = kx
for _ in range(3 if IN_PLACE is None else 0):
    fx0, fx1, fy0, fy1, F, box = frame_box(track, range(n))
    crop, cw, ch = cropper(track, box)
    mismatch, a, b = find_loop(track, (fx0, fx1, fy0, fy1), crop)
    gkx = kx
    kx, ky, track = fit(range(max(0, a - 6), b + 1))
if IN_PLACE is None:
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


def morph(A, B, w):
    """The frame a fraction w of the way from A to B (premultiplied RGBA), following how the pixels move between them
    (optical flow) rather than fading one over the other, so a leg slides into place instead of doubling."""
    def gray(f):
        return np.clip((f[..., :3].mean(-1) * 0.6 + f[..., 3] * 0.4) * 255, 0, 255).astype(np.uint8)

    flow = cv2.calcOpticalFlowFarneback(gray(A), gray(B), None, 0.5, 4, 25, 5, 7, 1.5, 0)
    gy, gx = np.mgrid[0:A.shape[0], 0:A.shape[1]].astype(np.float32)

    def warp(f, s):
        return cv2.remap(f.astype(np.float32), gx - s * flow[..., 0], gy - s * flow[..., 1], cv2.INTER_LINEAR,
                         borderMode=cv2.BORDER_CONSTANT, borderValue=0)

    # Only the nearer frame is warped into place: dissolving the two left a faint second foot where flow missed it.
    return warp(A, w) if w < 0.5 else warp(B, -(1 - w))


# The seam is a plain cut at the best-matching pose. Blending across it (a fade, or even an optical-flow morph) left
# see-through, doubled legs for half a second, which showed far more than a clean cut two strides apart. morph() is
# kept for a later try with better flow; K = 0 turns it off.
# Generated clips sometimes hold a pose for several frames, or only change every other frame, then jump; with the page
# gliding the figure smoothly, that reads as skating and judder. So frames that barely differ from the last kept one
# are dropped, and the loop is rebuilt at an even 24 fps by morphing between neighbouring kept frames (small moves,
# where optical flow is reliable; unlike across the loop seam).
masks_ = [crop(person[i], i) for i in loop]
L = len(loop)
cache = {}


def frame_at(j):
    if j not in cache:
        cache[j] = frame(loop[j % L])
    return cache[j]


def motion(a_, b_):
    return float(np.abs(masks_[a_ % L] - masks_[b_ % L]).mean())


# Generated walks don't move evenly: they hold a pose for several frames, then lurch (Seedance's speed ramp), and the
# odd frame jumps out of line and back. On the page the figure glides at a steady speed, so any of that reads as
# skating, stumbling or a stutter. So the loop is retimed to move at a constant rate: single frames that jump away and
# back are dropped, then output frames are spaced evenly along the loop's accumulated movement (wrapping round from
# its end to its start, so the seam moves like any other step), rebuilt by optical flow between neighbours where they
# fall in between. A bike's wheels (--wheels) turn steadily already and barely change its outline, so it is left as
# generated.
seq = list(range(L))
if not WHEELS:
    steps_ = [motion(j - 1, j) for j in range(L)]
    typical = float(np.median(steps_))
    seq = [j for j in range(L) if not (steps_[j] > 2.5 * typical and steps_[(j + 1) % L] > 2.5 * typical
                                           and motion(j - 1, j + 1) < 1.5 * typical)]
gaps = [motion(seq[k], seq[(k + 1) % len(seq)]) + 1e-6 for k in range(len(seq))]
if not WHEELS:
    # For a walker, even timing means the foot on the floor moves back at one steady speed, as on a treadmill; then,
    # carried across the page at a steady speed, it stays planted. (Evening out how much the outline changed instead
    # left the market woman's planted foot sliding back at twice the body's speed for part of each stride and skidding
    # forward for another.) The foot on the floor is the part of the feet moving back the most.
    band = slice(max(0, int(fy1 - y0 - 0.14 * F)), min(ch, int(fy1 - y0 + 0.03 * F)))
    ahead = 1 if kx > 0 else -1

    def even_out(feet_, moves_):
        """How much time each step between frames gets: by the planted foot, but never less than its overall movement
        needs, so a leg swinging through (which the planted foot doesn't show) still gets in-betweens. Without that,
        the market woman's front leg jumped 9 px where her loop restarts."""
        mf = float(np.median([v for v in feet_ if v > 0] or [1.0]))
        mm = float(np.median(moves_)) or 1.0
        return [max(f / mf, 0.2, 0.7 * m / mm) * mf for f, m in zip(feet_, moves_)]

    def foot_gap(a_, b_):
        return foot_move(frame_at(a_), frame_at(b_))

    def foot_move(A, B):  # premultiplied frames, so the floor is black
        ga = np.ascontiguousarray((A[band, :, :3].mean(-1) * 255).astype(np.uint8))
        gb = np.ascontiguousarray((B[band, :, :3].mean(-1) * 255).astype(np.uint8))
        flow = cv2.calcOpticalFlowFarneback(ga, gb, None, 0.5, 2, 9, 3, 5, 1.1, 0)[..., 0] * ahead
        body = cv2.erode((A[band, :, 3] > 0.8).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        return max(0.0, -float(np.percentile(flow[body], 15))) if body.sum() > 20 else 0.0

    feet = [foot_gap(seq[k], seq[(k + 1) % len(seq)]) for k in range(len(seq))]
    gaps = even_out(feet, gaps)
along = np.concatenate([[0], np.cumsum(gaps)])
total = along[-1]
print(f"{wid}: dropped {L - len(seq)} jumping frames; uneven {'movement' if WHEELS else 'planted foot'} {np.std(gaps) / np.mean(gaps):.2f} -> retimed")
rgba = []
for k in range(len(seq)):
    target = total * k / len(seq) if not WHEELS else along[k]
    m_ = min(int(np.searchsorted(along, target, side="right")) - 1, len(seq) - 1)
    w_ = float((target - along[m_]) / gaps[m_])
    j0, j1 = seq[m_], seq[(m_ + 1) % len(seq)]
    if w_ < 0.08:
        f = frame_at(j0)
    elif w_ > 0.92:
        f = frame_at(j1)
    else:
        f = morph(frame_at(j0), frame_at(j1), w_)
    al = f[..., 3:]
    rgb = np.where(al > 1e-3, f[..., :3] / np.maximum(al, 1e-3), 0)
    rgba.append((np.dstack([np.clip(rgb, 0, 1), np.clip(al, 0, 1)]) * 255 + 0.5).astype(np.uint8))
if not WHEELS:
    # A second pass on the finished frames: in-betweens rebuilt from a big jump can still leave a few frames where the
    # foot runs ahead, so measure again between neighbours (small moves, where flow is reliable) and even it out.
    def premul(f):
        f = f.astype(np.float32) / 255
        return np.dstack([f[..., :3] * f[..., 3:], f[..., 3:]])

    P = [premul(f) for f in rgba]
    feet = [foot_move(P[k], P[(k + 1) % len(P)]) for k in range(len(P))]
    gaps2 = even_out(feet, [float(np.abs(P[k][..., 3] - P[(k + 1) % len(P)][..., 3]).mean()) + 1e-6 for k in range(len(P))])
    along2 = np.concatenate([[0], np.cumsum(gaps2)])
    print(f"{wid}: planted foot after the first pass {np.std(gaps2) / np.mean(gaps2):.2f}")
    rgba = []
    for k in range(len(P)):
        target = along2[-1] * k / len(P)
        m_ = min(int(np.searchsorted(along2, target, side="right")) - 1, len(P) - 1)
        w_ = float((target - along2[m_]) / gaps2[m_])
        A, B = P[m_], P[(m_ + 1) % len(P)]
        f = A if w_ < 0.08 else B if w_ > 0.92 else morph(A, B, w_)
        al = f[..., 3:]
        rgb = np.where(al > 1e-3, f[..., :3] / np.maximum(al, 1e-3), 0)
        rgba.append((np.dstack([np.clip(rgb, 0, 1), np.clip(al, 0, 1)]) * 255 + 0.5).astype(np.uint8))
if IN_PLACE is not None and len(rgba) > 2:
    # Close the loop's drift: a figure walking on the spot still wanders a few pixels over the loop, and then jumps
    # back where it restarts (the market woman jumped about 10 px sideways every loop). Measure that offset on the
    # upper body (steadier than the legs) and spread it evenly across the loop so the end meets the start.
    def upper(f):
        a_ = f[..., 3].astype(np.float32) / 255
        rows = np.where(a_.max(1) > 0.5)[0]
        if len(rows):
            a_[int(rows.min() + 0.55 * (rows.max() - rows.min())):] = 0
        return a_

    (dx, dy), _ = cv2.phaseCorrelate(upper(rgba[-1]), upper(rgba[0]))
    if abs(dx) + abs(dy) > 0.75:
        Lr = len(rgba)
        for k in range(Lr):
            # Frame k moves by the share of the gap that has built up by then.
            M = np.float32([[1, 0, dx * k / Lr], [0, 1, dy * k / Lr]])
            rgba[k] = cv2.warpAffine(rgba[k], M, (cw, ch), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0))
    print(f"{wid}: loop drift {dx:+.1f}, {dy:+.1f} px closed")
# No pale fringe from the studio floor, no stray grey specks (clean_edges.py).
sys.path.insert(0, str(Path(__file__).parent))
from clean_edges import clean, mov_from_webm  # noqa: E402
rgba = [clean(f) for f in rgba]
webm, mov = OUT / f"{wid}.webm", OUT / f"{wid}.mov"
enc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{cw}x{ch}", "-r", str(FPS), "-i", "-",
                        "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "33", "-row-mt", "1", "-auto-alt-ref", "0", str(webm)],
                       stdin=subprocess.PIPE)
for f in rgba:
    enc.stdin.write(f.tobytes())
enc.stdin.close()
enc.wait()
mov_from_webm(webm, mov)  # premultiplied, or Safari draws a pale fringe (clean_edges.py)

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
    "seconds": round(len(rgba) / FPS, 3),
}
# Where the figure itself is across the clip (the rest is its shadow, cast to the right), as fractions of its width:
# the page brings them on and off by their body, not the whole clip, or a right-walker's shadow slid in alone for
# seconds before anyone appeared.
_cols = np.where(np.stack([f[: int(feet_y * ch) + 3, :, 3] > 200 for f in rgba]).any((0, 1)))[0]
meta["body"] = [round(float(_cols.min() / cw), 3), round(float(_cols.max() / cw), 3)]
(OUT / f"{wid}.json").write_text(json.dumps(meta, indent=2))
print(meta, webm.stat().st_size // 1024, "KB webm,", mov.stat().st_size // 1024, "KB mov")

# The speed given for an in-place clip came from an earlier walk-across; check it against this clip's own feet.
if IN_PLACE is not None and not WHEELS:
    subprocess.run([sys.executable, str(Path(__file__).with_name("fit_speed.py")), wid], check=True)
