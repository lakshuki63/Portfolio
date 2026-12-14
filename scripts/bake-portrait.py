"""
Bake a photo into a 3D point cloud for the Contact-section portrait.

    python scripts/bake-portrait.py path/to/photo.jpg

Needs: numpy, pillow, opencv-python, torch, transformers. Models download
from Hugging Face on first run and everything runs locally.

  1. segformer (human parsing) cuts the person out and labels hair/face/clothes
  2. Depth Anything V2 estimates relative depth -> z
  3. dots are sampled with density from local brightness, so the face reads
     through how crowded the dots are (no lines)

Writes public/portrait/points.bin: Int16 [x, y, z, shade] per point, x/y in
-1..1 (y up, height = 2), z roughly -0.5..0.5, shade 0..1 (scaled by 32767).
Points are shuffled, so any prefix is an even sample (phones use fewer).
The source photo is not copied into the repo.
"""
import os
import sys

import cv2
import numpy as np
from PIL import Image
from transformers import pipeline

COUNT = 34000
SEED = 7
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "portrait", "points.bin")


def main(src: str, preview: str | None = None) -> None:
    rng = np.random.default_rng(SEED)
    img = Image.open(src).convert("RGB")
    W, H = img.size

    # --- 1. parts ---------------------------------------------------------
    seg = pipeline("image-segmentation", model="mattmdjaga/segformer_b2_clothes")
    part = {p["label"]: np.array(p["mask"]) > 127 for p in seg(img)}
    empty = np.zeros((H, W), bool)
    get = lambda *names: np.logical_or.reduce([part.get(n, empty) for n in names])
    hair = get("Hair", "Hat")
    skin = get("Face", "Sunglasses", "Left-arm", "Right-arm")
    cloth = get("Upper-clothes", "Dress", "Scarf", "Skirt", "Pants")
    person = (hair | skin | cloth).astype(np.uint8)
    # tidy the silhouette: drop specks, keep the largest blob
    person = cv2.morphologyEx(person, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(person)
    person = (lab == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.float32)
    # soft edge so the outline frays instead of cutting off
    edge = cv2.GaussianBlur(person, (0, 0), 6)
    edge = np.clip((edge - 0.15) / 0.7, 0, 1) * person

    # --- 2. depth ---------------------------------------------------------
    dp = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf")
    d = np.asarray(dp(img)["predicted_depth"].squeeze().numpy(), np.float32)
    d = cv2.resize(d, (W, H), interpolation=cv2.INTER_LINEAR)
    d = cv2.GaussianBlur(d, (0, 0), 2)
    inside = d[person > 0]
    lo, hi = np.percentile(inside, [3, 99])
    z = np.clip((d - lo) / (hi - lo), 0, 1)  # 0 far .. 1 near

    # --- 3. density -------------------------------------------------------
    gray = cv2.cvtColor(np.array(img), cv2.COLOR_RGB2GRAY)
    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8, 8)).apply(gray)
    L = clahe.astype(np.float32) / 255
    # fine texture (hair strands, lace) from a high-pass
    hp = np.abs(L - cv2.GaussianBlur(L, (0, 0), 3))
    hp = np.clip(hp / np.percentile(hp[person > 0], 97), 0, 1)

    w = np.zeros((H, W), np.float32)
    w += skin * (0.04 + 1.4 * L ** 2.2)          # bright skin crowds, eyes/brows thin out
    w += hair * (0.03 + 0.22 * L ** 1.2 + 0.32 * hp ** 1.5)  # strands from texture
    w += cloth * (0.03 + 0.3 * L ** 1.4 + 0.35 * hp ** 1.5)  # lace pattern
    w *= edge
    # fade the bottom of the crop away, like a bust
    fade = np.clip((H * 0.97 - np.arange(H)) / (H * 0.18), 0, 1)[:, None]
    w *= fade
    shade = np.clip(0.25 + 0.75 * L, 0, 1)

    # --- sample -----------------------------------------------------------
    p = w.ravel() / w.sum()
    idx = rng.choice(p.size, COUNT, p=p)
    py, px = np.divmod(idx, W)
    fx = px + rng.random(COUNT)
    fy = py + rng.random(COUNT)

    # frame: person's bounding box, height -> 2 units
    ys, xs = np.nonzero(person)
    cx = (xs.min() + xs.max()) / 2
    cy = (ys.min() + ys.max()) / 2
    s = 2 / (ys.max() - ys.min())
    x = (fx - cx) * s
    y = -(fy - cy) * s
    zz = (z[py, px] - 0.55) * 0.9 + rng.normal(0, 0.012, COUNT)
    sh = shade[py, px]

    data = np.stack([x, y, zz, sh], 1)
    rng.shuffle(data)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    q = np.clip(np.round(data * 32767), -32767, 32767).astype("<i2")
    q.tofile(OUT)
    print(f"wrote {COUNT} points, {os.path.getsize(OUT) / 1024:.0f} KiB -> {OUT}")
    print("x", x.min().round(2), x.max().round(2), "z", zz.min().round(2), zz.max().round(2))

    if preview:
        R = 900
        cv = np.full((R, R), 10, np.float32)
        for X, Y, S in zip(x, y, sh):
            u = int(R / 2 + X * R * 0.45)
            v = int(R / 2 - Y * R * 0.45)
            if 0 <= u < R and 0 <= v < R:
                cv[v:v + 2, u:u + 2] = np.minimum(255, cv[v:v + 2, u:u + 2] + 90 * (0.5 + S))
        Image.fromarray(cv.astype(np.uint8)).save(preview)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
