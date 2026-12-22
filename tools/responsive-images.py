"""
Create 900px-wide phone versions (name.sm.webp) of every project image and
record the full-size widths in src/data/image-widths.json, which the <Img>
component uses to build srcset. Run after adding or replacing images:

    python3 tools/responsive-images.py
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "src" / "assets" / "projects"
SMALL = 900
widths = {}
for f in sorted(ASSETS.rglob("*.webp")):
    if f.name.endswith(".sm.webp"):
        continue
    im = Image.open(f)
    w, h = im.size
    rel = f.relative_to(ROOT / "src").as_posix()
    widths[rel] = w
    sm = f.with_name(f.stem + ".sm.webp")
    if w > SMALL * 1.15:
        im.convert("RGB").resize((SMALL, round(h * SMALL / w)), Image.LANCZOS).save(sm, "WEBP", quality=72, method=6)
    elif sm.exists():
        sm.unlink()
(ROOT / "src" / "data" / "image-widths.json").write_text(json.dumps(widths, indent=2) + "\n")
print(f"{len(widths)} images, phone versions at {SMALL}px")
