"""The illustration for Seesail's news on the home page: the announcement's two portraits as a collage.

usage: swift scripts/news/cut_subjects.swift <photo.png> <work>/art   (macOS; lay the subject*.png files into art/people.png)
       python3 scripts/news/seesail_art.py <work>                           (from the repo root; needs Pillow)

The announcement image was supplied by August and isn't kept in the repo. Faces are only cut out and sharpened.
"""
from PIL import Image, ImageDraw, ImageFilter
import sys
S = sys.argv[1] + "/art"
W, H, K = 1200, 750, 2  # drawn at 2x for smooth edges

PURPLE, DEEP, GREEN, LILAC, WHITE = (52, 22, 118), (30, 10, 76), (128, 255, 115), (150, 112, 235), (255, 255, 255)
bg = Image.new("RGBA", (W * K, H * K), PURPLE + (255,))
d = ImageDraw.Draw(bg)

def circle(draw, cx, cy, r, **kw):
    draw.ellipse([(cx - r) * K, (cy - r) * K, (cx + r) * K, (cy + r) * K], **kw)

# A green sun behind them, ringed by fine orbits.
for r, a in ((400, 120), (475, 80), (555, 50), (640, 30)):
    ring = Image.new("RGBA", bg.size, (0, 0, 0, 0))
    circle(ImageDraw.Draw(ring), 640, 470, r, outline=LILAC + (a + 60,), width=2 * K)
    bg.alpha_composite(ring)
circle(d, 640, 470, 322, fill=GREEN + (255,))
for cx, cy, r, c in ((176, 309, 9, GREEN), (1112, 352, 7, WHITE), (1009, 84, 5, GREEN)):
    circle(d, cx, cy, r, fill=c + (255,))

# Halftone dots fading out of the lower left corner.
for row in range(18):
    for col in range(18):
        x, y = 14 + col * 24 + (row % 2) * 12, H - 14 - row * 22
        r = 7.5 * (1 - ((col / 17) ** 2 + (row / 17) ** 2) ** 0.5)
        if r > 0.8:
            circle(d, x, y, r, fill=DEEP + (255,))
bg = bg.resize((W, H), Image.LANCZOS)

# The two from the announcement, cut out, with a paper edge like a collage.
people = Image.open(S + "/people.png").convert("RGBA").crop((54, 31, 502, 312))
scale = 590 / people.height
people = people.resize((round(people.width * scale), 590), Image.LANCZOS)
alpha = people.getchannel("A").filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: max(0, min(255, (v - 128) * 3 + 128)))
rgb = people.convert("RGB").filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=2))
people = rgb.convert("RGBA"); people.putalpha(alpha)

pad = 30
mask = Image.new("L", (people.width + pad * 2, people.height + pad), 0)
mask.paste(alpha, (pad, pad))
edge = mask.filter(ImageFilter.MaxFilter(19)).filter(ImageFilter.GaussianBlur(3)).point(lambda v: max(0, min(255, (v - 128) * 5 + 128)))
x, y = 650 - mask.width // 2, H - mask.height
shadow = Image.new("RGBA", mask.size, DEEP + (255,)); shadow.putalpha(edge)
bg.alpha_composite(shadow, (x + 18, y + 10))
paper = Image.new("RGBA", mask.size, WHITE + (255,)); paper.putalpha(edge)
bg.alpha_composite(paper, (x, y))
bg.alpha_composite(people, (x + pad, y + pad))

# Old name to new, with the real marks.
def disc(path, size, grey=False):
    im = Image.open(path).convert("RGBA").resize((size * 4, size * 4), Image.LANCZOS)
    if grey:
        a = im.getchannel("A"); im = im.convert("L").convert("RGBA"); im.putalpha(a)
    m = Image.new("L", im.size, 0); ImageDraw.Draw(m).ellipse([0, 0, *im.size], fill=255)
    out = Image.new("RGBA", im.size, (17, 17, 19, 255)); out.alpha_composite(im); out.putalpha(m)
    return out.resize((size, size), Image.LANCZOS)

pill = Image.new("RGBA", (290 * 4, 108 * 4), (0, 0, 0, 0))
pd = ImageDraw.Draw(pill)
pd.rounded_rectangle([0, 0, *pill.size], radius=54 * 4, fill=WHITE + (255,))
pd.line([(122 * 4, 54 * 4), (164 * 4, 54 * 4)], fill=DEEP, width=6 * 4)
pd.line([(149 * 4, 40 * 4), (165 * 4, 54 * 4), (149 * 4, 68 * 4)], fill=DEEP, width=6 * 4, joint="curve")
pill = pill.resize((290, 108), Image.LANCZOS)
pill.alpha_composite(disc("public/logos/seesail.webp", 88, grey=True), (10, 10))
pill.alpha_composite(disc("public/logos/shopaza.webp", 88), (192, 10))
bg.alpha_composite(pill, (48, 48))

star = Image.open("public/hero/gold-star.webp").convert("RGBA").resize((170, 170), Image.LANCZOS).rotate(-14, Image.BICUBIC, expand=True)
bg.alpha_composite(star, (950, 92))

bg.convert("RGB").save("public/news/seesail-shopaza-team.webp", "WEBP", quality=84, method=6)
bg.convert("RGB").save(S + "/preview.png")
