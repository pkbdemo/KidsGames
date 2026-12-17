"""
KidsGames v13.0 — Blender 4.0 Hub & Game 1 (Sakura Garden) Environment & Prop Builder
Uses hand-painted seamless anime UV textures (`tex_anime_grass`, `tex_anime_wood`,
`tex_anime_stone`, `tex_anime_roof`, `tex_anime_soil`) + clean Solidify outlines!
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLENDER_DIR = os.path.dirname(SCRIPT_DIR)
REPO_ROOT = os.path.dirname(BLENDER_DIR)
sys.path.insert(0, os.path.join(BLENDER_DIR, "lib"))

from anime_npr_kit import (
    reset_scene,
    tpos,
    tscale,
    make_anime_mat,
    make_pivot,
    make_uv_sphere,
    make_uv_lathe,
    make_uv_box,
    make_uv_cylinder,
    make_uv_capsule,
    make_curved_petal,
    apply_sphere_normal_transfer,
    add_inverted_hull_outline,
    export_glb,
)

HUB_DIR = os.path.join(REPO_ROOT, "models", "hub")
GARDEN_DIR = os.path.join(REPO_ROOT, "models", "garden")


# ─────────────────────────────────────────────────────────────────────────────
# HUB: 晴空櫻丘小鎮 (Sakura Hilltop Village)
# ─────────────────────────────────────────────────────────────────────────────

def build_hub_terrace():
    reset_scene()
    root = make_pivot("Root")

    m_grass = make_anime_mat("HubGrass", 0xFFFFFF, tier="foliage", tex_file="tex_anime_grass.png", uv_scale=(3.2, 3.2), rim=0.18)
    m_cliff = make_anime_mat("HubCliff", 0xC69D78, tier="stone", rim=0.16)
    m_stone = make_anime_mat("HubStone", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(2.0, 2.0), rim=0.18)
    m_wood = make_anime_mat("HubWood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(1.5, 1.5), rim=0.20)
    m_fl_p = make_anime_mat("HubFlPink", 0xFFAEC4, tier="cloth", rim=0.25)
    m_fl_y = make_anime_mat("HubFlYel", 0xFFE266, tier="emissive", emissive=0.25)

    # Sculpted rounded anime hillside terrace
    cliff_prof = [(0.0, -1.55), (2.2, -1.30), (4.1, -0.78), (5.05, -0.18), (5.15, 0.04), (4.7, 0.16), (0.0, 0.22)]
    make_uv_lathe("CliffBase", cliff_prof, segs=28, mat=m_cliff, parent=root, sx_ratio=1.18, sy_ratio=0.82, outline=0.036)

    # Sunlit meadow top cap with hand-painted grass UV!
    make_uv_cylinder("MeadowTop", r_top=5.12, r_bot=5.22, depth=0.28, segs=28, bevel=0.08, mat=m_grass, parent=root, loc=tpos(0, 0.14, 0), scale=(1.18, 0.82, 1.0), outline=0.032, uv_scale=0.35)

    # Soft rolling background grass mounds
    for i, (x, y, z, sx, sy, sz) in enumerate([(-3.6, 0.34, -1.8, 1.9, 0.65, 1.3), (3.5, 0.36, -1.9, 2.0, 0.70, 1.4), (0.0, 0.40, -2.5, 2.6, 0.72, 1.35)]):
        make_uv_sphere(f"BackHill_{i}", radius=1.0, segs=16, rings=10, mat=m_grass, parent=root, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.026, uv_scale=1.6)

    # Cobblestone garden pathway curving in front of the 4 hero characters!
    stones = [(-2.4, 0.29, 1.35, 0.48), (-1.45, 0.30, 1.55, 0.52), (-0.42, 0.30, 1.65, 0.56), (0.62, 0.30, 1.60, 0.54), (1.62, 0.30, 1.45, 0.50), (2.52, 0.29, 1.18, 0.44)]
    for i, (x, y, z, r) in enumerate(stones):
        make_uv_cylinder(f"StepStone_{i}", r_top=r, r_bot=r * 1.06, depth=0.08, segs=12, bevel=0.022, mat=m_stone, parent=root, loc=tpos(x, y, z), scale=(1.15, 0.78, 1.0), outline=0.014, uv_scale=1.1)

    # Cozy Japanese wooden garden fence along left rim
    for i in range(5):
        fx = -4.2 + i * 0.62
        fz = 0.65 - i * 0.30
        make_uv_cylinder(f"FencePost_{i}", r_top=0.06, r_bot=0.068, depth=0.58, segs=10, bevel=0.015, mat=m_wood, parent=root, loc=tpos(fx, 0.54, fz), outline=0.014)
    make_uv_box("FenceRailTop", size=(2.65, 0.06, 0.08), bevel=0.015, mat=m_wood, parent=root, loc=tpos(-2.96, 0.70, 0.05), rot=(0, 0, 0.45), outline=0.012)
    make_uv_box("FenceRailBot", size=(2.65, 0.06, 0.08), bevel=0.015, mat=m_wood, parent=root, loc=tpos(-2.96, 0.48, 0.05), rot=(0, 0, 0.45), outline=0.012)

    # Scattered fallen sakura petals & sunny meadow blossoms
    for i, (x, z, fm) in enumerate([(-3.2, 1.4, m_fl_p), (-1.9, 1.9, m_fl_y), (0.1, 2.05, m_fl_p), (1.9, 1.85, m_fl_y), (3.1, 1.35, m_fl_p), (-0.9, 2.1, m_fl_p), (1.1, 2.0, m_fl_p)]):
        make_uv_sphere(f"MeadowFl_{i}", radius=0.085, segs=8, rings=5, mat=fm, parent=root, loc=tpos(x, 0.31, z), scale=(1.1, 1.1, 0.45), outline=0.008)

    export_glb(os.path.join(HUB_DIR, "hub_terrace.glb"), required_pivots=("Root",))


def build_hub_cottage():
    reset_scene()
    root = make_pivot("Root")

    m_wall = make_anime_mat("CotWall", 0xFFF6E6, tier="cloth", rim=0.22)
    m_roof = make_anime_mat("CotRoof", 0xFFFFFF, tier="cloth", tex_file="tex_anime_roof.png", uv_scale=(2.5, 2.0), rim=0.26)
    m_wood = make_anime_mat("CotWood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(2.0, 2.0), rim=0.20)
    m_stone = make_anime_mat("CotStone", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(2.0, 1.0), rim=0.18)
    m_win = make_anime_mat("CotGlow", 0xFFE890, tier="emissive", emissive=0.75)
    m_door = make_anime_mat("CotDoor", 0x5A968E, tier="wood", rim=0.24)
    m_red = make_anime_mat("CotMailRed", 0xE25046, tier="shiny", rim=0.32)

    # Stone foundation + cream plaster walls + half-timber beams
    make_uv_box("Foundation", size=(2.2, 1.75, 0.36), bevel=0.04, mat=m_stone, parent=root, loc=tpos(0, 0.18, 0), outline=0.020)
    make_uv_box("MainWall", size=(2.05, 1.60, 1.45), bevel=0.04, mat=m_wall, parent=root, loc=tpos(0, 1.05, 0), outline=0.022)
    # Corner timber posts
    for sx in (-1, 1):
        for sy in (-1, 1):
            make_uv_box(f"Post_{sx}_{sy}", size=(0.13, 0.13, 1.50), bevel=0.015, mat=m_wood, parent=root, loc=(sx * 1.02, sy * 0.79, 1.06), outline=0.012)

    # Pitched Japanese anime terracotta tiled gable roof (two clean sloped planes!)
    for tag, sy, ang in (("Front", -0.62, 0.62), ("Back", 0.62, -0.62)):
        make_uv_box(f"RoofSlope_{tag}", size=(2.52, 1.48, 0.14), bevel=0.03, mat=m_roof, parent=root, loc=(0, sy, 2.15), rot=(ang, 0, 0), outline=0.022, uv_scale=0.85)
    make_uv_cylinder("RoofRidge", r_top=0.11, r_bot=0.11, depth=2.56, segs=12, bevel=0.02, mat=m_roof, parent=root, loc=tpos(0, 2.58, 0), rot=(0, math.pi * 0.5, 0), outline=0.016)
    # Cozy chimney
    make_uv_box("Chimney", size=(0.36, 0.36, 0.75), bevel=0.03, mat=m_stone, parent=root, loc=tpos(0.68, 2.55, -0.25), outline=0.018)

    # Arched cottage door + warm sunlit anime windows + cute red Japanese round postbox!
    make_uv_box("DoorFrame", size=(0.56, 0.14, 0.92), bevel=0.03, mat=m_wood, parent=root, loc=tpos(-0.38, 0.76, 0.80), outline=0.014)
    make_uv_box("DoorLeaf", size=(0.44, 0.10, 0.82), bevel=0.02, mat=m_door, parent=root, loc=tpos(-0.38, 0.74, 0.83), outline=0.010)
    make_uv_box("WinFrame", size=(0.58, 0.12, 0.52), bevel=0.025, mat=m_wood, parent=root, loc=tpos(0.42, 1.10, 0.80), outline=0.014)
    make_uv_box("WinGlass", size=(0.46, 0.08, 0.40), bevel=0.015, mat=m_win, parent=root, loc=tpos(0.42, 1.10, 0.83), outline=0.0)
    # Charming red postbox standing beside cottage
    make_uv_cylinder("MailBase", r_top=0.06, r_bot=0.08, depth=0.42, segs=10, bevel=0.01, mat=m_red, parent=root, loc=tpos(-1.32, 0.21, 0.75), outline=0.012)
    make_uv_cylinder("MailBody", r_top=0.15, r_bot=0.15, depth=0.38, segs=14, bevel=0.02, mat=m_red, parent=root, loc=tpos(-1.32, 0.56, 0.75), outline=0.014)
    make_uv_sphere("MailCap", radius=0.165, segs=14, rings=8, mat=m_red, parent=root, loc=tpos(-1.32, 0.75, 0.75), scale=(1.0, 1.0, 0.52), outline=0.014)

    export_glb(os.path.join(HUB_DIR, "hub_cottage.glb"), required_pivots=("Root",))


def build_hub_sakura_tree():
    reset_scene()
    root = make_pivot("Root")

    m_bark = make_anime_mat("SakuraBark", 0x6E4C3E, tier="wood", rim=0.20)
    m_pink_a = make_anime_mat("SakuraBlossomA", 0xFFB4C8, tier="foliage", rim=0.34)
    m_pink_b = make_anime_mat("SakuraBlossomB", 0xFFCEDC, tier="foliage", rim=0.38)
    m_pink_c = make_anime_mat("SakuraBlossomC", 0xF590AE, tier="foliage", rim=0.28)

    # Graceful curved Japanese sakura trunk & spreading branches
    trunk_p = [(0.0, 0.0), (0.68, 0.0), (0.52, 0.25), (0.36, 0.75), (0.30, 1.35), (0.36, 1.88), (0.0, 2.05)]
    make_uv_lathe("Trunk", trunk_p, segs=16, mat=m_bark, parent=root, outline=0.022)
    for i, (ang, tilt) in enumerate([(0.3, 0.55), (2.4, 0.62), (4.4, 0.58)]):
        make_uv_capsule(f"Branch_{i}", r_bot=0.16, r_top=0.09, length=1.1, segs=10, mat=m_bark, parent=root, loc=(math.cos(ang) * 0.45, math.sin(ang) * 0.45, 1.95), rot=(math.sin(ang) * tilt, -math.cos(ang) * tilt, 0), outline=0.018)

    # Lush billowing Makoto Shinkai / Ghibli Sakura Canopy Clouds with unified sphere normals!
    canopy = make_pivot("CanopyPivot", loc=tpos(0, 2.25, 0), parent=root)
    clouds = [
        (0.0, 0.95, 0.0, 1.48, 1.00, 1.38, m_pink_b),
        (-1.12, 0.52, 0.28, 1.15, 0.80, 1.05, m_pink_a),
        (1.15, 0.55, 0.20, 1.18, 0.82, 1.08, m_pink_a),
        (0.0, 0.42, -0.88, 1.25, 0.84, 1.06, m_pink_c),
        (-0.72, 0.25, 0.78, 0.95, 0.68, 0.90, m_pink_b),
        (0.76, 0.24, 0.72, 0.98, 0.70, 0.92, m_pink_b),
        (-0.35, 1.38, 0.15, 0.92, 0.66, 0.88, m_pink_b),
        (0.45, 1.32, -0.15, 0.86, 0.62, 0.82, m_pink_a),
    ]
    for i, (x, y, z, sx, sy, sz, mt) in enumerate(clouds):
        c_obj = make_uv_sphere(f"SakuraCloud_{i}", radius=1.0, segs=16, rings=10, mat=mt, parent=canopy, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.0)
        apply_sphere_normal_transfer(c_obj, sphere_center_local=(0, 0, -0.35), sphere_radius=1.5, blend_factor=0.75)
        add_inverted_hull_outline(c_obj, thickness=0.026, ink_hex=0x784458)

    export_glb(os.path.join(HUB_DIR, "hub_sakura_tree.glb"), required_pivots=("Root", "CanopyPivot"))


# ─────────────────────────────────────────────────────────────────────────────
# GAME 1: 🌸 櫻花小園丁 (Sakura Garden Grower)
# ─────────────────────────────────────────────────────────────────────────────

def build_garden_plot():
    reset_scene()
    root = make_pivot("Root")

    m_grass = make_anime_mat("GrdGrass", 0xFFFFFF, tier="foliage", tex_file="tex_anime_grass.png", uv_scale=(3.0, 3.0), rim=0.18)
    m_wood = make_anime_mat("GrdWood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(2.0, 1.0), rim=0.20)
    m_soil = make_anime_mat("GrdSoil", 0xFFFFFF, tier="wood", tex_file="tex_anime_soil.png", uv_scale=(2.5, 1.5), rim=0.12)
    m_stone = make_anime_mat("GrdStone", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(1.5, 1.5), rim=0.18)

    # Cozy sunlit garden lawn island
    make_uv_cylinder("LawnBase", r_top=4.8, r_bot=4.5, depth=0.45, segs=28, bevel=0.08, mat=m_grass, parent=root, loc=tpos(0, -0.22, 0), scale=(1.15, 0.85, 1.0), outline=0.032, uv_scale=0.35)

    # Raised cedar wood Japanese garden planter bed
    make_uv_box("PlanterSoil", size=(5.0, 1.75, 0.34), bevel=0.04, mat=m_soil, parent=root, loc=tpos(0, 0.14, 0.38), outline=0.018, uv_scale=0.75)
    make_uv_box("RailFront", size=(5.26, 0.14, 0.42), bevel=0.025, mat=m_wood, parent=root, loc=tpos(0, 0.19, 1.28), outline=0.016)
    make_uv_box("RailBack", size=(5.26, 0.14, 0.42), bevel=0.025, mat=m_wood, parent=root, loc=tpos(0, 0.19, -0.52), outline=0.016)
    make_uv_box("RailLeft", size=(0.14, 1.94, 0.42), bevel=0.025, mat=m_wood, parent=root, loc=tpos(-2.56, 0.19, 0.38), outline=0.016)
    make_uv_box("RailRight", size=(0.14, 1.94, 0.42), bevel=0.025, mat=m_wood, parent=root, loc=tpos(2.56, 0.19, 0.38), outline=0.016)

    # 5 Raised interactive soil mounds (matching gameplay slot positions x = -1.9, -0.95, 0, 0.95, 1.9)
    for i in range(5):
        mx = (i - 2) * 0.96
        make_uv_sphere(f"SoilMound_{i}", radius=0.38, segs=14, rings=8, mat=m_soil, parent=root, loc=tpos(mx, 0.30, 0.38), scale=(1.05, 1.05, 0.36), outline=0.012, uv_scale=1.6)

    # White-honey Japanese picket fence across back of garden
    for i in range(11):
        px = -3.8 + i * 0.76
        make_uv_box(f"Picket_{i}", size=(0.16, 0.06, 0.92), bevel=0.015, mat=m_wood, parent=root, loc=tpos(px, 0.46, -1.75), outline=0.014)
    make_uv_box("BackFenceBarA", size=(8.0, 0.07, 0.09), bevel=0.015, mat=m_wood, parent=root, loc=tpos(0, 0.68, -1.70), outline=0.012)
    make_uv_box("BackFenceBarB", size=(8.0, 0.07, 0.09), bevel=0.015, mat=m_wood, parent=root, loc=tpos(0, 0.28, -1.70), outline=0.012)

    # Front cobblestone path stones
    for i, x in enumerate((-1.8, -0.6, 0.6, 1.8)):
        make_uv_cylinder(f"FrontStone_{i}", r_top=0.38, r_bot=0.40, depth=0.07, segs=10, bevel=0.018, mat=m_stone, parent=root, loc=tpos(x, 0.03, 2.05), scale=(1.2, 0.72, 1.0), outline=0.012)

    export_glb(os.path.join(GARDEN_DIR, "garden_plot.glb"), required_pivots=("Root",))


def build_watering_can():
    reset_scene()
    root = make_pivot("Root")
    can = make_pivot("CanPivot", loc=(0, 0, 0), parent=root)

    m_brass = make_anime_mat("BrassCan", 0xF5C84C, tier="shiny", rim=0.40)
    m_brass_d = make_anime_mat("BrassTrim", 0xD89E30, tier="shiny", rim=0.34)
    m_water = make_anime_mat("CanWater", 0x6CD4FA, tier="water", rim=0.35)

    make_uv_cylinder("CanBody", r_top=0.25, r_bot=0.29, depth=0.44, segs=20, bevel=0.025, mat=m_brass, parent=can, loc=tpos(0, 0.22, 0), outline=0.015)
    make_uv_cylinder("CanRim", r_top=0.265, r_bot=0.265, depth=0.05, segs=20, bevel=0.01, mat=m_brass_d, parent=can, loc=tpos(0, 0.44, 0), outline=0.010)
    make_uv_cylinder("CanWaterFill", r_top=0.23, r_bot=0.23, depth=0.02, segs=16, bevel=0.0, mat=m_water, parent=can, loc=tpos(0, 0.40, 0), outline=0.0)
    # Angled pouring spout + rose sprinkler head!
    make_uv_capsule("SpoutTube", r_bot=0.055, r_top=0.032, length=0.46, segs=12, mat=m_brass, parent=can, loc=tpos(0.36, 0.30, 0), rot=(0, 1.02, 0), outline=0.012)
    make_uv_cylinder("SpoutRose", r_top=0.095, r_bot=0.042, depth=0.08, segs=14, bevel=0.012, mat=m_brass_d, parent=can, loc=tpos(0.57, 0.43, 0), rot=(0, 1.02, 0), outline=0.012)
    # Curved rear handle
    make_uv_capsule("HandleTop", r_bot=0.026, r_top=0.026, length=0.34, segs=10, mat=m_brass_d, parent=can, loc=tpos(-0.08, 0.56, 0), rot=(0, 1.35, 0), outline=0.010)
    make_uv_capsule("HandleBack", r_bot=0.026, r_top=0.026, length=0.34, segs=10, mat=m_brass_d, parent=can, loc=tpos(-0.34, 0.30, 0), rot=(0, 0.15, 0), outline=0.010)

    export_glb(os.path.join(GARDEN_DIR, "watering_can.glb"), required_pivots=("Root", "CanPivot"))


def build_seed_sprout():
    reset_scene()
    root = make_pivot("Root")
    stem = make_pivot("StemPivot", loc=(0, 0, 0), parent=root)

    m_seed = make_anime_mat("SeedGold", 0xE8B458, tier="shiny", rim=0.32)
    m_stem = make_anime_mat("SproutStem", 0x6AD45C, tier="foliage", rim=0.28)
    m_leaf = make_anime_mat("SproutLeaf", 0x7CE66A, tier="foliage", rim=0.32, double_side=True)

    make_uv_sphere("SeedBulb", radius=0.11, segs=12, rings=8, mat=m_seed, parent=stem, loc=tpos(0, 0.07, 0), scale=(1.0, 1.0, 1.25), outline=0.011)
    make_uv_capsule("SproutStalk", r_bot=0.028, r_top=0.022, length=0.26, segs=10, mat=m_stem, parent=stem, loc=tpos(0, 0.22, 0), outline=0.009)
    make_curved_petal("LeafL", length=0.26, width=0.16, cup=0.04, mat=m_leaf, parent=stem, loc=tpos(-0.01, 0.34, 0), rot=(0.45, 0, 1.45), outline=0.008, ink_hex=0x2F5E32)
    make_curved_petal("LeafR", length=0.26, width=0.16, cup=0.04, mat=m_leaf, parent=stem, loc=tpos(0.01, 0.34, 0), rot=(0.45, 0, -1.45), outline=0.008, ink_hex=0x2F5E32)

    export_glb(os.path.join(GARDEN_DIR, "seed_sprout.glb"), required_pivots=("Root", "StemPivot"))


def _build_anime_flower(filename, style, petal_hex, center_hex, stem_h=0.68):
    reset_scene()
    root = make_pivot("Root")
    stem = make_pivot("StemPivot", loc=(0, 0, 0), parent=root)
    bloom = make_pivot("BloomPivot", loc=tpos(0, stem_h, 0), rot=(0.32, 0, 0), parent=stem)

    m_stem = make_anime_mat(f"{style}_Stem", 0x52B85A, tier="foliage", rim=0.24)
    m_leaf = make_anime_mat(f"{style}_Leaf", 0x68CE62, tier="foliage", rim=0.28, double_side=True)
    m_pet = make_anime_mat(f"{style}_Petal", petal_hex, tier="cloth", rim=0.34, double_side=True)
    m_ctr = make_anime_mat(f"{style}_Center", center_hex, tier="shiny", rim=0.32)

    make_uv_capsule("Stem", r_bot=0.042, r_top=0.032, length=stem_h, segs=10, mat=m_stem, parent=stem, loc=tpos(0, stem_h * 0.5, 0), outline=0.011)
    make_curved_petal("StemLeafL", length=0.34, width=0.18, cup=0.04, mat=m_leaf, parent=stem, loc=tpos(-0.02, stem_h * 0.38, 0), rot=(0.55, 0, 1.4), outline=0.009, ink_hex=0x2B5830)
    make_curved_petal("StemLeafR", length=0.34, width=0.18, cup=0.04, mat=m_leaf, parent=stem, loc=tpos(0.02, stem_h * 0.52, 0), rot=(0.55, 0, -1.4), outline=0.009, ink_hex=0x2B5830)

    if style == "sakura":
        for i in range(5):
            ang = i * math.tau / 5.0
            make_curved_petal(f"Petal_{i}", length=0.38, width=0.28, cup=0.06, notch=0.20, mat=m_pet, parent=bloom, rot=(0.25, 0, ang), outline=0.010, ink_hex=0x783C4E)
        make_uv_sphere("Center", radius=0.10, segs=12, rings=8, mat=m_ctr, parent=bloom, loc=(0, 0, 0.05), scale=(1.0, 1.0, 0.65), outline=0.009)
    elif style == "sunflower":
        for i in range(12):
            ang = i * math.tau / 12.0
            make_curved_petal(f"Petal_{i}", length=0.36, width=0.14, cup=0.03, mat=m_pet, parent=bloom, rot=(0.18, 0, ang), outline=0.009, ink_hex=0x7E4E1E)
        make_uv_sphere("Center", radius=0.19, segs=14, rings=9, mat=m_ctr, parent=bloom, loc=(0, 0, 0.05), scale=(1.0, 1.0, 0.45), outline=0.012)
    elif style == "tulip":
        for i in range(6):
            ang = i * math.tau / 6.0
            make_curved_petal(f"Petal_{i}", length=0.40, width=0.25, cup=0.13, mat=m_pet, parent=bloom, rot=(0.95, 0, ang), outline=0.010, ink_hex=0x782838)
        make_uv_sphere("Center", radius=0.08, segs=10, rings=7, mat=m_ctr, parent=bloom, loc=(0, 0, 0.14), outline=0.006)
    elif style == "hydrangea":
        # Lush Japanese Ajisai pastel-blue hydrangea cluster!
        offsets = [(0, 0, 0.12), (0.16, 0.08, 0.04), (-0.16, 0.08, 0.04), (0.10, -0.14, 0.05), (-0.10, -0.14, 0.05), (0, 0.16, 0.06)]
        for k, (ox, oy, oz) in enumerate(offsets):
            fl = make_pivot(f"Floret_{k}", loc=(ox, oy, oz), parent=bloom)
            for p in range(4):
                make_curved_petal(f"HPet_{k}_{p}", length=0.18, width=0.16, cup=0.03, mat=m_pet, parent=fl, rot=(0.22, 0, p * math.pi * 0.5 + k * 0.4), outline=0.008, ink_hex=0x384E7E)
            make_uv_sphere(f"HCtr_{k}", radius=0.035, segs=8, rings=5, mat=m_ctr, parent=fl, loc=(0, 0, 0.02), outline=0.004)
    elif style == "bellflower":
        for i in range(5):
            ang = i * math.tau / 5.0
            make_curved_petal(f"Petal_{i}", length=0.38, width=0.22, cup=0.09, mat=m_pet, parent=bloom, rot=(0.55, 0, ang), outline=0.010, ink_hex=0x523478)
        make_uv_sphere("Center", radius=0.09, segs=10, rings=7, mat=m_ctr, parent=bloom, loc=(0, 0, 0.08), outline=0.007)

    export_glb(os.path.join(GARDEN_DIR, filename), required_pivots=("Root", "StemPivot", "BloomPivot"))


def build_butterfly():
    reset_scene()
    root = make_pivot("Root")
    m_body = make_anime_mat("BfBody", 0x563A32, tier="cloth", rim=0.20)
    m_wing = make_anime_mat("BfWing", 0xFFE678, tier="shiny", rim=0.40, double_side=True)
    m_spot = make_anime_mat("BfSpot", 0xFF98B8, tier="emissive", emissive=0.35, double_side=True)

    make_uv_capsule("BfTorso", r_bot=0.025, r_top=0.030, length=0.18, segs=8, mat=m_body, parent=root, rot=(math.pi * 0.5, 0, 0), outline=0.007)
    for tag, sx in (("L", -1), ("R", 1)):
        wp = make_pivot(f"Wing{tag}Pivot", loc=(sx * 0.025, 0, 0.01), parent=root)
        make_curved_petal(f"WingTop{tag}", length=0.24, width=0.18, cup=0.02, mat=m_wing, parent=wp, rot=(0, 0, -sx * 1.25), outline=0.007, ink_hex=0x5E3E26)
        make_curved_petal(f"WingBot{tag}", length=0.16, width=0.13, cup=0.015, mat=m_spot, parent=wp, loc=(0, 0.05, -0.01), rot=(0, 0, -sx * 2.05), outline=0.006, ink_hex=0x78384E)

    export_glb(os.path.join(GARDEN_DIR, "butterfly.glb"), required_pivots=("Root", "WingLPivot", "WingRPivot"))


def build_all():
    build_hub_terrace()
    build_hub_cottage()
    build_hub_sakura_tree()
    build_garden_plot()
    build_watering_can()
    build_seed_sprout()
    _build_anime_flower("flower_sakura.glb", "sakura", 0xFFB0C8, 0xFFE666, 0.72)
    _build_anime_flower("flower_sunflower.glb", "sunflower", 0xFFD83C, 0x6E4226, 0.84)
    _build_anime_flower("flower_tulip.glb", "tulip", 0xFF6B78, 0xFFE678, 0.66)
    _build_anime_flower("flower_hydrangea.glb", "hydrangea", 0x86C2FF, 0xFFF5B8, 0.68)
    _build_anime_flower("flower_bellflower.glb", "bellflower", 0xC698FF, 0xFFE866, 0.70)
    build_butterfly()


if __name__ == "__main__":
    build_all()
