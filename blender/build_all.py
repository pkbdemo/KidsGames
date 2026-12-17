"""
KidsGames Blender Master Builder — Rebuilds ALL 61 Stylized Low-Poly .glb models
across Hub + all 13 Games in a single deterministic headless Blender pass!

Usage:
  blender --background --python blender/build_all.py
"""

import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.join(ROOT, "scripts")
if SCRIPTS not in sys.path:
    sys.path.insert(0, SCRIPTS)

import build_animals
import build_envs
import build_foods
import build_spots
import build_2yo_props
import build_5yo_games


def main():
    build_animals.build_all()
    build_envs.build_all()
    build_foods.build_all()
    build_spots.build_all()
    build_2yo_props.build_all()
    build_5yo_games.build_all()

    models_dir = os.path.abspath(os.path.join(ROOT, "..", "assets", "models"))
    total_files = 0
    total_bytes = 0
    for dp, _, fns in os.walk(models_dir):
        for fn in fns:
            if fn.endswith(".glb"):
                total_files += 1
                total_bytes += os.path.getsize(os.path.join(dp, fn))
    print(f"\n=== ALL DONE: {total_files} Stylized Low-Poly .glb files | {total_bytes/1024:.1f} KB ({total_bytes/1024/1024:.2f} MB) ===")


if __name__ == "__main__":
    main()
