"""Turn the rendered plates into light WebPs for the site.

usage: python3 scripts/holiday/finish.py   (needs Pillow; run after scripts/holiday/plaza.py for both layouts)
"""
from pathlib import Path

from PIL import Image

for layout in ("phone", "desktop"):
    src = Path(f"public/holiday/plaza-{layout}.png")
    out = src.with_suffix(".webp")
    Image.open(src).convert("RGB").save(out, "WEBP", quality=78, method=6)
    src.unlink()
    print(out, out.stat().st_size // 1024, "KB")
