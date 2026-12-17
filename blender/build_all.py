"""
Master Blender 4.0 build script for KidsGames v13.0 (Japanese Anime NPR 3D-to-2D Edition).
Run with:
    blender --background --python blender/build_all.py
"""
import os
import sys

BLENDER_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BLENDER_DIR, "lib"))
sys.path.insert(0, os.path.join(BLENDER_DIR, "scripts"))

import build_characters
import build_hub_garden
import build_onsen_bento_postman

if __name__ == "__main__":
    print("=== [1/3] Building Flagship Sculpted Anime Characters (UV + Applied Sphere DataTransfer Normals) ===")
    build_characters.build_all()
    print("=== [2/3] Building Sakura Hilltop Hub & Game 1 (Sakura Garden) ===")
    build_hub_garden.build_all()
    print("=== [3/3] Building Game 2 (Shiba Onsen), Game 3 (Kawaii Bento) & Game 4 (Cat Postman) ===")
    build_onsen_bento_postman.build_all()
    print("=== ALL 33 BLENDER ANIME NPR GLB ASSETS BUILT SUCCESSFULLY! ===")
