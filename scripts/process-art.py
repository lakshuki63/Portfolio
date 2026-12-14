"""
Turn the raw phone photos of the drawings (art-src/, private) into the web
images the gallery uses (public/art/, also private).

For each piece: crop to just the artwork, optionally paint out a camera
date stamp, gently level / colour-correct / sharpen, then save a WebP
(longest side 1600px) and print the size + a tiny blur placeholder to paste
into src/data/art.ts.

    python scripts/process-art.py
"""

import base64
import io
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "art-src"
OUT = ROOT / "public" / "art"
MAX_SIDE = 1600

# file -> (slug, crop box (x0, y0, x1, y1), date-stamp boxes to paint out, extra saturation)
PIECES = [
    ("WhatsApp Image 2026-12-14 at 22.54.30 (1).jpeg", "cosmic-eye", (80, 22, 1418, 990), [], 1.04),
    ("WhatsApp Image 2026-12-14 at 22.44.11.jpeg", "krishna-in-bloom", (0, 150, 963, 1226), [], 1.04),
    ("WhatsApp Image 2026-12-14 at 22.43.46.jpeg", "sunset-tide", (262, 518, 684, 1108), [], 1.06),
    ("WhatsApp Image 2026-12-14 at 22.45.41.jpeg", "navi-study", (203, 0, 884, 1079), [], 1.04),
    ("WhatsApp Image 2026-12-14 at 22.46.03.jpeg", "radha-krishna", (198, 64, 886, 1046), [], 1.04),
    ("WhatsApp Image 2026-12-14 at 22.54.30 (2).jpeg", "golden-fury", (0, 20, 926, 1367), [], 1.03),
    ("WhatsApp Image 2026-12-14 at 22.45.07.jpeg", "mother-and-calf", (6, 4, 872, 918), [], 1.05),
    ("WhatsApp Image 2026-12-14 at 22.54.30.jpeg", "gopala", (18, 14, 682, 974), [], 1.08),
    ("WhatsApp Image 2026-12-14 at 22.54.31.jpeg", "iris", (0, 24, 1066, 758), [(510, 720, 698, 746)], 1.05),
]


def paint_out(img: Image.Image, boxes):
    """Remove the camera's date stamp by inpainting from the surrounding paper."""
    if not boxes:
        return img
    arr = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)
    mask = np.zeros(arr.shape[:2], np.uint8)
    for x0, y0, x1, y1 in boxes:
        mask[y0:y1, x0:x1] = 255
    arr = cv2.inpaint(arr, mask, 7, cv2.INPAINT_TELEA)
    return Image.fromarray(cv2.cvtColor(arr, cv2.COLOR_BGR2RGB))


def grey_world(img: Image.Image, strength=0.5):
    """Pull a phone photo's colour cast (yellow room light) partway back to neutral."""
    a = np.asarray(img).astype(np.float32)
    means = a.reshape(-1, 3).mean(0)
    gain = means.mean() / means
    gain = 1 + (gain - 1) * strength
    return Image.fromarray(np.clip(a * gain, 0, 255).astype(np.uint8))


def process(name, slug, box, stamps, sat):
    img = Image.open(SRC / name).convert("RGB")
    img = paint_out(img, stamps)
    img = img.crop(box)
    img = grey_world(img, 0.35)
    img = ImageOps.autocontrast(img, cutoff=(0.4, 0.4), preserve_tone=True)
    img = ImageEnhance.Color(img).enhance(sat)
    img = ImageEnhance.Contrast(img).enhance(1.03)

    scale = min(1.0, MAX_SIDE / max(img.size))
    if scale < 1:
        img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=55, threshold=3))

    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / f"{slug}.webp", "WEBP", quality=86, method=6)

    tiny = img.copy()
    tiny.thumbnail((16, 16))
    buf = io.BytesIO()
    tiny.save(buf, "WEBP", quality=40)
    blur = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()
    return img.size, blur


if __name__ == "__main__":
    only = set(sys.argv[1:])
    for name, slug, box, stamps, sat in PIECES:
        if only and slug not in only:
            continue
        (w, h), blur = process(name, slug, box, stamps, sat)
        print(f'{slug}\t{w}\t{h}\t{blur}')
