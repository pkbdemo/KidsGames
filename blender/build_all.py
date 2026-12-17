"""
KidsGames v12.0 — Master Blender Ghibli NPR Asset Pipeline
Builds all 89 completely independent Studio Ghibli NPR Cel-Shaded + Solidify Outlined `.glb`
assets across 14 isolated per-game folders (ZERO shared `.glb` files between any two games!).

Usage:
  blender --background --python blender/build_all.py
"""

import os
import sys
import time

BLENDER_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BLENDER_DIR, "lib"))
sys.path.insert(0, os.path.join(BLENDER_DIR, "scripts"))

import build_hub
import build_toddler_part1
import build_toddler_part2
import build_5yo_worlds


def main():
    t0 = time.time()
    print("=== KidsGames v12.0 Ghibli NPR Master Build (89 Independent GLBs / 14 Folders) ===")
    build_hub.build_all()
    build_toddler_part1.build_all()
    build_toddler_part2.build_all()
    build_5yo_worlds.build_all()
    dt = time.time() - t0

    models_dir = os.path.join(os.path.dirname(BLENDER_DIR), "assets", "models")
    folders = sorted(d for d in os.listdir(models_dir) if os.path.isdir(os.path.join(models_dir, d)))
    total_files = 0
    total_bytes = 0
    for d in folders:
        p = os.path.join(models_dir, d)
        glbs = [f for f in os.listdir(p) if f.endswith(".glb")]
        b = sum(os.path.getsize(os.path.join(p, f)) for f in glbs)
        total_files += len(glbs)
        total_bytes += b
        print(f"  [{d:16s}] {len(glbs):2d} GLBs | {b/1024:6.1f} KB")
    print(f"=== COMPLETE: {total_files} independent GLBs across {len(folders)} isolated folders | {total_bytes/1024:.1f} KB total | {dt:.1f}s ===")


if __name__ == "__main__":
    main()
