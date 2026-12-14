"""Clean the edges of a finished walker clip: no pale fringe, no stray grey specks.

usage: python3 scripts/holiday/clean_edges.py <id> [<id> ...]   (run from the repo root; rewrites <id>.webm and <id>.mov)
       python3 scripts/holiday/clean_edges.py --mov <id> [<id> ...]   (only remakes <id>.mov from <id>.webm)
walker_clip.py runs clean() on every new clip before encoding, so this CLI is only for clips cut before it existed.

The figures were generated on a pale studio floor, so the background remover's soft edge pixels carry some of that
floor's colour. On the dark hero floor that showed as a thin light outline round each figure (edge pixels averaged
about twice as bright as the figures). Each soft pixel next to the figure that is lighter than the figure beside it
takes the figure's own colour there (keeping its transparency), so edges blend into the floor instead of glowing. Faint
light specks away from the figure (wisps the matte carried behind the legs on a few frames) are dropped. The cast
shadow is dark, so neither rule touches it.
Needs ffmpeg (libvpx-vp9 and hevc_videotoolbox, so macOS), numpy and OpenCV.
"""
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np

DIR = Path("public/holiday/walkers")


def clean(f):
    """One straight-alpha RGBA uint8 frame, cleaned."""
    rgb = f[..., :3].astype(np.float32)
    a = f[..., 3].astype(np.float32)
    body = (a > 200).astype(np.float32)
    if body.sum() < 50:
        return f
    # The figure's colour carried a few pixels outward (normalised blur of the solid figure only).
    est = cv2.GaussianBlur(rgb * body[..., None], (0, 0), 2.5) / np.maximum(cv2.GaussianBlur(body, (0, 0), 2.5), 1e-4)[..., None]
    dist = cv2.distanceTransform((1 - body).astype(np.uint8), cv2.DIST_L2, 3)
    lum = rgb.mean(-1)
    soft = (a > 0) & (a <= 200)
    ring = soft & (dist <= 4)
    lighter = lum > est.mean(-1) + 6
    out = rgb.copy()
    fix = ring & lighter
    out[fix] = est[fix]
    # Stray light specks away from the figure: the shadow is near black, so anything light and see-through out here
    # is left-over floor.
    stray = soft & (dist > 4) & (lum > 55)
    alpha = a.copy()
    alpha[stray] = 0
    return np.dstack([np.clip(out, 0, 255), alpha]).astype(np.uint8)


def encode(frames, w, h, fps, webm, mov):
    """The same encode as walker_clip.py: VP9 WebM with alpha, then HEVC with alpha for Safari."""
    enc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
                            "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "33", "-row-mt", "1", "-auto-alt-ref", "0", str(webm)],
                           stdin=subprocess.PIPE)
    for f in frames:
        enc.stdin.write(f.tobytes())
    enc.stdin.close()
    enc.wait()
    mov_from_webm(webm, mov)


def mov_from_webm(webm, mov):
    """The Safari copy: HEVC with alpha, premultiplied. ffmpeg's hevc_videotoolbox labels its alpha as premultiplied
    (AlphaChannelMode in the sample description) but passes the colour through as it gets it, and the WebM decodes to
    straight alpha. Safari believes the label, so every soft edge pixel was drawn at full colour on top of the floor:
    a pale fringe and white specks round each walker on iPhones (Safari and Chrome alike, both WebKit), seen 14 Dec
    2026. Premultiplying first makes the pixels match the label. q 50 (was 40) keeps the laptop and tablet crisp and
    still comes out smaller than the old straight-alpha files."""
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-c:v", "libvpx-vp9", "-i", str(webm), "-vf", "format=rgba,premultiply=inplace=1",
                    "-c:v", "hevc_videotoolbox", "-alpha_quality", "0.7", "-q:v", "50", "-tag:v", "hvc1", "-allow_sw", "1", "-an", str(mov)], check=True)


if __name__ == "__main__":
    import json
    if sys.argv[1] == "--mov":
        for wid in sys.argv[2:]:
            mov_from_webm(DIR / f"{wid}.webm", DIR / f"{wid}.mov")
            print(wid, (DIR / f"{wid}.mov").stat().st_size // 1024, "KB mov")
        sys.exit()
    for wid in sys.argv[1:]:
        meta = json.loads((DIR / f"{wid}.json").read_text())
        W, H = meta["width"], meta["height"]
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-c:v", "libvpx-vp9", "-i", str(DIR / f"{wid}.webm"),
                              "-f", "rawvideo", "-pix_fmt", "rgba", "-"], capture_output=True, check=True).stdout
        F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 4)
        fps = round(len(F) / meta["seconds"])
        encode([clean(f) for f in F], W, H, fps, DIR / f"{wid}.webm", DIR / f"{wid}.mov")
        print(wid, (DIR / f"{wid}.webm").stat().st_size // 1024, "KB webm,", (DIR / f"{wid}.mov").stat().st_size // 1024, "KB mov")
