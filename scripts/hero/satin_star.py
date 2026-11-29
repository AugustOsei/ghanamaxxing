"""Make the puffy gold star balloon shown on a listing's "Recent update" box.

usage: python3 scripts/hero/satin_star.py

Writes public/hero/gold-star.webp. Needs numpy, Pillow and scipy.
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import sparse
from scipy.ndimage import gaussian_filter, zoom
from scipy.sparse.linalg import spsolve

S = 640  # drawn large, saved small for smooth edges
OUT = 320
UP = 2  # extra resolution for the outline


def light(x, y, z):
    v = np.array([x, y, z], np.float64)
    return v / np.linalg.norm(v)


# A chubby five-point star; blurring the outline rounds its tips and the corners between them.
W = S * UP
R = W * 0.49
points = []
for i in range(10):
    r = R if i % 2 == 0 else R * 0.57
    a = -np.pi / 2 + i * np.pi / 5
    points.append((W / 2 + r * np.cos(a), W * 0.535 + r * np.sin(a)))
mask = Image.new("L", (W, W), 0)
ImageDraw.Draw(mask).polygon(points, fill=255)
soft = gaussian_filter(np.asarray(mask).astype(np.float64) / 255, W * 0.038)
alpha = np.clip((soft - 0.5) * W * 0.09 + 0.5, 0, 1)  # about one pixel of edge after resizing

# Inflate it like a balloon: solving a Poisson equation inside the outline gives a surface with no creases.
solid = zoom(soft, 1 / UP, order=1) > 0.5
index = -np.ones(solid.shape, int)
index[solid] = np.arange(solid.sum())
ys, xs = np.nonzero(solid)
rows, cols, vals = [np.arange(len(ys))], [np.arange(len(ys))], [np.full(len(ys), 4.0)]
for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
    j = index[ys + dy, xs + dx]
    keep = j >= 0
    rows.append(np.arange(len(ys))[keep])
    cols.append(j[keep])
    vals.append(np.full(keep.sum(), -1.0))
matrix = sparse.csr_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))))
height = np.zeros(solid.shape)
height[solid] = spsolve(matrix, np.ones(len(ys)))
height = gaussian_filter(np.sqrt(height / height.max() + 0.015) * S * 0.17, 2)
gy, gx = np.gradient(zoom(height, UP, order=3))
gx, gy = gx * UP, gy * UP
n = np.dstack([-gx, -gy, np.ones_like(gx)])
n /= np.linalg.norm(n, axis=2, keepdims=True)

key = light(-0.45, -0.6, 0.66)
diffuse = np.clip((n * key).sum(axis=2), 0, 1)
half = light(*(key + np.array([0, 0, 1])))
spec = np.clip((n * half).sum(axis=2), 0, 1)
bounce = np.clip((n * light(0.5, 0.75, 0.45)).sum(axis=2), 0, 1)

shadow, gold = np.array([198, 120, 0]) / 255, np.array([255, 196, 20]) / 255
rgb = shadow + (gold - shadow) * np.clip(diffuse * 1.25, 0, 1)[..., None]
rgb += (bounce**6 * 0.22)[..., None] * np.array([1.0, 0.85, 0.35])  # warm light from below
rgb += (spec**12 * 0.22)[..., None] * np.array([1.0, 0.95, 0.7])  # broad sheen
glint = np.clip((spec**90 - 0.25) * 2.2, 0, 1)[..., None]  # the crisp shine
rgb = rgb * (1 - glint * 0.92) + glint * 0.92

image = Image.fromarray((np.dstack([np.clip(rgb, 0, 1), alpha]) * 255).astype(np.uint8))
image.resize((OUT, OUT), Image.LANCZOS).save("public/hero/gold-star.webp", "WEBP", quality=92, method=6)
print("wrote public/hero/gold-star.webp")
