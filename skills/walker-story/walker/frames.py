#!/usr/bin/env python3
"""Turn one clip into the walker's two webp frame sets.

Frames are picked evenly by cumulative motion, not by time, so pauses in the clip
do not become dead scroll. Needs ffmpeg, Pillow and numpy.

  python3 frames.py walk.mp4 out/one --frames 115 --focus 0.5
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from PIL import Image


def cover(img, w, h, focus):
    s = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    left, top = round((img.width - w) * focus), (img.height - h) // 2
    return img.crop((left, top, left + w, top + h))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("clip")
    p.add_argument("out")
    p.add_argument("--frames", type=int, default=115)
    p.add_argument("--quality", type=int, default=62)
    p.add_argument("--focus", type=float, default=0.5, help="phone crop, 0 = left edge, 1 = right edge")
    p.add_argument("--budget-mb", type=float, default=8.0, help="fail if one set is heavier than this")
    a = p.parse_args()

    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["ffmpeg", "-v", "error", "-i", a.clip, f"{tmp}/%05d.png"], check=True)
        files = sorted(Path(tmp).glob("*.png"))
        if len(files) < 2:
            sys.exit("need a clip with at least two frames")
        small = [np.asarray(Image.open(f).convert("L").resize((160, 90)), dtype=np.float32) for f in files]
        move = np.array([np.abs(b - c).mean() for c, b in zip(small, small[1:])])
        move = np.maximum(move - np.percentile(move, 90) * 0.15, 0)  # ignore grain and holds
        travel = np.concatenate([[0], np.cumsum(move)])
        if travel[-1] == 0:
            sys.exit("the clip never moves")
        count = min(a.frames, len(files))
        picks = sorted({int(np.searchsorted(travel, t)) for t in np.linspace(0, travel[-1], count)})

        heavy = False
        for name, (w, h), focus in (("f", (1440, 810), 0.5), ("m", (840, 630), a.focus)):
            folder = Path(a.out) / name
            folder.mkdir(parents=True, exist_ok=True)
            for old in folder.glob("*.webp"):
                old.unlink()
            for n, i in enumerate(picks, 1):
                cover(Image.open(files[i]).convert("RGB"), w, h, focus).save(folder / f"{n:03}.webp", quality=a.quality, method=6)
            mb = sum(f.stat().st_size for f in folder.glob("*.webp")) / 1e6
            heavy |= mb > a.budget_mb
            print(f"{name}: {len(picks)} frames, {mb:.1f} MB")
        print(f'data-count="{len(picks)}"')
        if heavy:
            sys.exit(f"over the {a.budget_mb} MB budget: lower --frames or --quality")


if __name__ == "__main__":
    main()
