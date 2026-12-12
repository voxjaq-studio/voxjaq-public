"""
Compose website screenshots into device mock-ups for the portfolio.

Usage: python3 mockups.py <screenshots dir> <output dir>
Expects: d-home.png, d-services.png, d-portfolio.png, d-portfolio-hillside-residence.png (1440x900)
         m-home.png, m-menu.png, m-portfolio.png, m-contact.png (390x844 @2x)
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
BG = (228, 228, 222)
SS = 2  # supersample factor


def rounded(im, r):
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, im.size[0] - 1, im.size[1] - 1], r, fill=255)
    im = im.convert("RGBA")
    im.putalpha(mask)
    return im


def shadow(canvas, box, r, blur=40, alpha=70, dy=24):
    sh = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    x0, y0, x1, y1 = box
    ImageDraw.Draw(sh).rounded_rectangle([x0, y0 + dy, x1, y1 + dy], r, fill=(16, 26, 43, alpha))
    canvas.alpha_composite(sh.filter(ImageFilter.GaussianBlur(blur)))


def browser(shot, width):
    """Screenshot inside a minimal browser window, scaled to `width`."""
    bar = int(width * 0.03)
    im = Image.open(src / shot).convert("RGB")
    h = int(im.size[1] * width / im.size[0])
    frame = Image.new("RGB", (width, h + bar), (246, 246, 242))
    d = ImageDraw.Draw(frame)
    for i in range(3):
        cx, cy, rr = bar * (0.7 + i * 0.55), bar / 2, bar * 0.14
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=(200, 200, 194))
    d.rounded_rectangle([width * 0.35, bar * 0.24, width * 0.65, bar * 0.76], bar * 0.26, fill=(232, 232, 226))
    frame.paste(im.resize((width, h), Image.LANCZOS), (0, bar))
    return rounded(frame, int(width * 0.012))


def phone(shot, height):
    """Screenshot inside a simple phone bezel, scaled to `height`."""
    im = Image.open(src / shot).convert("RGB")
    pad = int(height * 0.016)
    sh = height - 2 * pad
    sw = int(im.size[0] * sh / im.size[1])
    body = Image.new("RGB", (sw + 2 * pad, height), (16, 20, 28))
    screen = rounded(im.resize((sw, sh), Image.LANCZOS), int(sw * 0.11))
    body = rounded(body, int((sw + 2 * pad) * 0.14))
    body.alpha_composite(screen, (pad, pad))
    return body


def canvas(w=1600, h=1000):
    return Image.new("RGBA", (w * SS, h * SS), BG + (255,))


def place(c, el, x, y, r):
    shadow(c, (x, y, x + el.size[0], y + el.size[1]), r, blur=30 * SS, alpha=60, dy=18 * SS)
    c.alpha_composite(el, (x, y))


def save(c, name):
    c = c.resize((c.size[0] // SS, c.size[1] // SS), Image.LANCZOS).convert("RGB")
    c.save(out / f"{name}.webp", "WEBP", quality=86, method=6)
    print("wrote", out / f"{name}.webp")


# Cover: desktop home + phone home
c = canvas()
b = browser("d-home.png", 1120 * SS)
place(c, b, 150 * SS, 150 * SS, 14 * SS)
p = phone("m-home.png", 640 * SS)
place(c, p, 1170 * SS, 250 * SS, 40 * SS)
save(c, "cover")

# Mobile trio: home, menu, portfolio
c = canvas()
for i, s in enumerate(["m-home.png", "m-menu.png", "m-portfolio.png"]):
    p = phone(s, 780 * SS)
    x = (800 - 3 * 181 - 2 * 60 + i * (362 + 60)) * SS // 1
    place(c, p, int((1600 * SS - 3 * p.size[0] - 2 * 70 * SS) / 2 + i * (p.size[0] + 70 * SS)), 110 * SS, 40 * SS)
save(c, "mobile")

# Desktop pages
for shot, name in [("d-services.png", "services"), ("d-portfolio-hillside-residence.png", "project-page")]:
    c = canvas()
    b = browser(shot, 1300 * SS)
    place(c, b, 150 * SS, 110 * SS, 14 * SS)
    save(c, name)

# Phone on contact form + desktop portfolio
c = canvas()
b = browser("d-portfolio.png", 1080 * SS)
place(c, b, 110 * SS, 170 * SS, 14 * SS)
p = phone("m-contact.png", 700 * SS)
place(c, p, 1160 * SS, 160 * SS, 40 * SS)
save(c, "portfolio-contact")
