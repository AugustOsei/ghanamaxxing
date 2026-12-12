"""Fit a walker's speed to its own planted foot, so it doesn't slide across the floor.

usage: python3 scripts/holiday/fit_speed.py <id> [<id> ...] [--dry-run]   (run from the repo root)

A walk-in-place clip (public/holiday/walkers/<id>.webm) never moves, so the page carries it across the floor at the
speed in <id>.json. That speed is right only if it matches the clip's feet: a foot on the floor moves backward in the
clip at exactly the speed the body should move forward. This measures that (optical flow on the feet, taking in each
frame the part of the feet moving back the most, which is the one on the floor) and rewrites the velocity, keeping its
direction. The seller's shuffle was carried at four times her stride, so she slid. The measure is rough (optical flow on small
feet, and some clips have rebuilt in-between frames; the others read 0.65-0.9x and look planted), so a clip is only
changed when it is off by more than a tenth (walker_clip.py now retimes each loop so the planted foot moves
steadily, which made this measure reliable; at a half, the coder was left gliding 27% faster than his feet). The seller's fit was checked by eye on overlays of her feet. It also records
the clip's steps per second ("cadence"), which the page uses to time every walker alike.

Not for wheels: a bike's tyres don't plant, and the okada's generated wheels barely turn.
Needs ffmpeg (with libvpx-vp9), numpy and OpenCV (opencv-python-headless).
"""
import json
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np

DIR = Path("public/holiday/walkers")
WHEELS = {"okada"}  # tyres roll rather than plant, so there's no foot to measure


def planted_speed(wid):
    """Pixels per second (in the clip) that the foot on the floor moves backward, and the clip's metadata."""
    meta = json.loads((DIR / f"{wid}.json").read_text())
    W, H = meta["width"], meta["height"]
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-c:v", "libvpx-vp9", "-i", str(DIR / f"{wid}.webm"),
                          "-f", "rawvideo", "-pix_fmt", "rgba", "-"], capture_output=True, check=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 4)
    fps = len(F) / meta["seconds"]
    feet_y, fig = meta["feet"][1] * H, meta["figure"] * H
    y0, y1 = int(feet_y - 0.14 * fig), int(feet_y + 0.03 * fig)  # the feet and ankles
    ahead = 1 if meta["velocity"][0] > 0 else -1

    def gray(f):
        return np.ascontiguousarray((f[y0:y1, :, :3].mean(-1) * (f[y0:y1, :, 3] / 255)).astype(np.uint8))

    per_frame = []
    for i in range(len(F)):
        a, b = F[i], F[(i + 1) % len(F)]  # the loop wraps, so the seam counts too
        flow = cv2.calcOpticalFlowFarneback(gray(a), gray(b), None, 0.5, 2, 9, 3, 5, 1.1, 0)[..., 0] * ahead
        # The figure only (its cast shadow is at most 0.58 opaque), shrunk off its edges where flow blurs into empty.
        body = cv2.erode((a[y0:y1, :, 3] > 200).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        if body.sum() > 20:
            # The foot on the floor is the part moving back the most (the other swings forward or hangs still).
            per_frame.append(np.percentile(flow[body], 15))
    back = -np.array(per_frame)
    # Steps per second. The loop holds a whole number of gait cycles (two steps each). The legs' outline repeats once
    # per cycle, so the strongest repeat (at least half a second) gives the cycle; with no repeat
    # inside the loop, the loop is one cycle. (Counting peaks in the feet's spread double-counted some walks.)
    legs = np.array([cv2.resize((f[int(feet_y - 0.45 * fig):int(feet_y + 0.02 * fig), :, 3] > 200).astype(np.float32), (80, 40))
                     for f in F])
    n = len(legs)
    sim = [1 - np.mean([np.abs(legs[t] - legs[(t + lag) % n]).mean() for t in range(n)]) / (legs.mean() + 1e-6)
           for lag in range(n)]
    # The cycle is the strongest repeat (a single step repeats too, more weakly, since the legs swap). A fixed bar
    # missed the market woman's (0.73) and halved her step rate, so she was played twice too fast.
    peaks = [lag for lag in range(max(2, int(fps * 0.5)), n // 2 + 1)
             if sim[lag] > 0.6 and sim[lag] >= sim[lag - 1] and sim[lag] >= sim[(lag + 1) % n]]
    cycle = max(peaks, key=lambda lag: sim[lag]) if peaks else n
    steps = 2 * round(n / cycle)
    cadence = steps / meta["seconds"]
    return float(np.median(back[back > 0])) * fps if (back > 0).any() else 0.0, cadence, meta


if __name__ == "__main__":
    dry = "--dry-run" in sys.argv
    for wid in [a for a in sys.argv[1:] if not a.startswith("--")]:
        if wid in WHEELS:
            print(f"{wid}: on wheels, speed left as it is")
            continue
        foot, cadence, meta = planted_speed(wid)
        vx, vy = meta["velocity"]
        travel = abs(vx) * meta["width"]
        k = foot / travel
        print(f"{wid}: carried at {travel:.0f}px/s, feet say {foot:.0f}px/s ({k:.2f}x); {cadence:.2f} steps/s")
        if dry:
            continue
        if foot > 0 and abs(k - 1) > 0.1:
            meta["velocity"] = [round(vx * k, 4), round(vy * k, 4)]
        # The page plays every walker at the same number of steps a second (walkers.tsx), however fast it was generated.
        if cadence > 0:
            meta["cadence"] = round(cadence, 3)
        (DIR / f"{wid}.json").write_text(json.dumps(meta, indent=2))
