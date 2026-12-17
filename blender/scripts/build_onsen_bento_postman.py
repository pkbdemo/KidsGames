"""
KidsGames v13.0 — Blender 4.0 Builder for Game 2 (Shiba Onsen), Game 3 (Kawaii Bento), and Game 4 (Cat Postman)
Every diorama & food item uses hand-painted UV textures + smooth organic silhouettes + Solidify ink outlines!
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
    make_uv_plane,
    make_curved_petal,
    export_glb,
)

ONSEN_DIR = os.path.join(REPO_ROOT, "models", "onsen")
BENTO_DIR = os.path.join(REPO_ROOT, "models", "bento")
POST_DIR = os.path.join(REPO_ROOT, "models", "postman")


# ─────────────────────────────────────────────────────────────────────────────
# GAME 2: 🛁 溫泉小柴犬 (Shiba Onsen Spa)
# ─────────────────────────────────────────────────────────────────────────────

def build_onsen_tub():
    reset_scene()
    root = make_pivot("Root")

    m_wood = make_anime_mat("OnsenHinoki", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(2.5, 1.5), rim=0.22)
    m_wood_d = make_anime_mat("OnsenRim", 0xC99052, tier="wood", rim=0.22)
    m_brass = make_anime_mat("OnsenHoop", 0xD8A24A, tier="shiny", rim=0.38)
    m_stone = make_anime_mat("OnsenStone", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(2.6, 2.6), rim=0.16)
    m_water = make_anime_mat("OnsenWater", 0xFFFFFF, tier="water", tex_file="tex_anime_water.png", uv_scale=(1.5, 1.5), rim=0.35, opacity=0.90)
    m_bamb = make_anime_mat("OnsenBamboo", 0x62B858, tier="foliage", rim=0.28)
    m_rock = make_anime_mat("OnsenRock", 0x8E9694, tier="stone", rim=0.18)
    m_moss = make_anime_mat("OnsenMoss", 0x6EC460, tier="foliage", rim=0.20)
    m_lantern = make_anime_mat("OnsenLanternGlow", 0xFFE688, tier="emissive", emissive=0.80)

    # Mossy Japanese stone bathhouse courtyard floor
    make_uv_cylinder("StoneFloor", r_top=4.6, r_bot=4.8, depth=0.36, segs=28, bevel=0.06, mat=m_stone, parent=root, loc=tpos(0, -0.18, 0), outline=0.028, uv_scale=0.38)

    # Traditional round Japanese Hinoki Cedar Wooden Tub (thick sculpted wooden staves!)
    tub_prof = [
        (0.0, 0.0), (1.42, 0.0), (1.58, 0.92), (1.60, 1.06),
        (1.44, 1.08), (1.36, 0.94), (1.28, 0.24), (0.0, 0.22),
    ]
    make_uv_lathe("HinokiTub", tub_prof, segs=28, mat=m_wood, parent=root, outline=0.024, uv_repeat_u=4.0, uv_repeat_v=1.5)
    # Two shiny brass cooperage hoops around tub!
    make_uv_cylinder("HoopLow", r_top=1.50, r_bot=1.48, depth=0.06, segs=28, bevel=0.01, mat=m_brass, parent=root, loc=tpos(0, 0.30, 0), outline=0.012)
    make_uv_cylinder("HoopHigh", r_top=1.58, r_bot=1.56, depth=0.06, segs=28, bevel=0.01, mat=m_brass, parent=root, loc=tpos(0, 0.78, 0), outline=0.012)

    # Shimmering translucent anime hot-spring water surface inside tub!
    make_uv_cylinder("WaterSurface", r_top=1.42, r_bot=1.42, depth=0.04, segs=24, bevel=0.0, mat=m_water, parent=root, loc=tpos(0, 0.86, 0), outline=0.0, uv_scale=0.45)

    # Bamboo Kakehi hot-water spout pouring on right side + garden boulders & stone lantern!
    make_uv_cylinder("BambooPost", r_top=0.11, r_bot=0.13, depth=1.65, segs=12, bevel=0.015, mat=m_bamb, parent=root, loc=tpos(1.95, 0.82, -0.35), outline=0.016)
    make_uv_cylinder("BambooSpout", r_top=0.085, r_bot=0.095, depth=0.95, segs=12, bevel=0.015, mat=m_bamb, parent=root, loc=tpos(1.56, 1.38, -0.22), rot=(0, 1.32, 0.25), outline=0.014)

    # Decorative mossy onsen boulders & glowing stone garden lantern on left
    for i, (x, y, z, rx, ry, rz) in enumerate([(-2.05, 0.28, -0.85, 0.65, 0.45, 0.55), (-1.45, 0.18, -1.35, 0.48, 0.32, 0.42), (2.25, 0.25, -0.95, 0.62, 0.40, 0.52)]):
        make_uv_sphere(f"Rock_{i}", radius=1.0, segs=12, rings=8, mat=m_rock, parent=root, loc=tpos(x, y, z), scale=tscale(rx, ry, rz), outline=0.020)
        make_uv_sphere(f"Moss_{i}", radius=0.85, segs=10, rings=6, mat=m_moss, parent=root, loc=tpos(x, y + ry * 0.45, z), scale=tscale(rx * 0.8, ry * 0.4, rz * 0.75), outline=0.012)

    # Cozy Japanese stone Toro lantern glowing softly at back-left
    make_uv_cylinder("LanternPed", r_top=0.16, r_bot=0.22, depth=0.72, segs=10, bevel=0.02, mat=m_rock, parent=root, loc=tpos(-2.20, 0.36, -0.15), outline=0.015)
    make_uv_box("LanternLight", size=(0.30, 0.30, 0.34), bevel=0.02, mat=m_lantern, parent=root, loc=tpos(-2.20, 0.90, -0.15), outline=0.012)
    make_uv_lathe("LanternRoof", [(0.0, 0.0), (0.38, 0.0), (0.36, 0.06), (0.16, 0.22), (0.0, 0.28)], segs=6, mat=m_rock, parent=root, loc=tpos(-2.20, 1.07, -0.15), outline=0.016)

    # Wooden bath stool & floating yuzu accents
    make_uv_box("WoodStool", size=(0.64, 0.44, 0.32), bevel=0.03, mat=m_wood_d, parent=root, loc=tpos(-1.85, 0.16, 0.98), rot=(0, 0, 0.32), outline=0.015)

    export_glb(os.path.join(ONSEN_DIR, "onsen_tub.glb"), required_pivots=("Root",))


def build_onsen_tools():
    # 1. Fluffy anime soap sponge
    reset_scene()
    root = make_pivot("Root")
    m_sp = make_anime_mat("SpongeYel", 0xFFE670, tier="cloth", rim=0.30)
    m_fm = make_anime_mat("FoamWhite", 0xFFFDFC, tier="shiny", rim=0.38)
    make_uv_box("SpongeBody", size=(0.48, 0.34, 0.22), bevel=0.075, mat=m_sp, parent=root, outline=0.014)
    for i, (x, y, z, r) in enumerate([(-0.14, 0.14, 0.06, 0.11), (0.12, 0.15, -0.05, 0.10), (0.0, 0.17, 0.02, 0.12), (0.18, 0.08, 0.08, 0.08)]):
        make_uv_sphere(f"Sud_{i}", radius=r, segs=10, rings=7, mat=m_fm, parent=root, loc=tpos(x, y, z), outline=0.008)
    export_glb(os.path.join(ONSEN_DIR, "tool_sponge.glb"), required_pivots=("Root",))

    # 2. Japanese Hinoki Wooden Ladle (Oke scoop)
    reset_scene()
    root = make_pivot("Root")
    m_w = make_anime_mat("LadleWood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", rim=0.22)
    m_b = make_anime_mat("LadleBrass", 0xD8A24A, tier="shiny", rim=0.35)
    m_wt = make_anime_mat("LadleWater", 0x76DAFF, tier="water", rim=0.36)
    make_uv_lathe("BucketCup", [(0.0, 0.0), (0.24, 0.0), (0.27, 0.28), (0.24, 0.29), (0.21, 0.05), (0.0, 0.04)], segs=20, mat=m_w, parent=root, outline=0.014)
    make_uv_cylinder("BucketHoop", r_top=0.265, r_bot=0.260, depth=0.035, segs=20, bevel=0.005, mat=m_b, parent=root, loc=tpos(0, 0.16, 0), outline=0.008)
    make_uv_cylinder("BucketFill", r_top=0.23, r_bot=0.23, depth=0.02, segs=16, bevel=0.0, mat=m_wt, parent=root, loc=tpos(0, 0.22, 0), outline=0.0)
    make_uv_box("LadleHandle", size=(0.52, 0.07, 0.05), bevel=0.015, mat=m_w, parent=root, loc=tpos(0.45, 0.24, 0), rot=(0, -0.18, 0), outline=0.011)
    export_glb(os.path.join(ONSEN_DIR, "tool_ladle.glb"), required_pivots=("Root",))

    # 3. Pastel Mint Cozy Hairdryer
    reset_scene()
    root = make_pivot("Root")
    m_mint = make_anime_mat("DryerMint", 0x86E0CE, tier="shiny", rim=0.36)
    m_cr = make_anime_mat("DryerCream", 0xFFF7E6, tier="cloth", rim=0.24)
    m_pk = make_anime_mat("DryerBtn", 0xFF8C9E, tier="shiny", rim=0.32)
    make_uv_cylinder("NozzleBarrel", r_top=0.14, r_bot=0.17, depth=0.46, segs=18, bevel=0.03, mat=m_mint, parent=root, loc=tpos(0, 0.22, 0), rot=(0, math.pi * 0.5, 0), outline=0.014)
    make_uv_cylinder("NozzleTip", r_top=0.13, r_bot=0.14, depth=0.09, segs=18, bevel=0.015, mat=m_cr, parent=root, loc=tpos(-0.26, 0.22, 0), rot=(0, math.pi * 0.5, 0), outline=0.011)
    make_uv_capsule("DryerGrip", r_bot=0.068, r_top=0.075, length=0.28, segs=12, mat=m_cr, parent=root, loc=tpos(0.08, 0.0, 0), rot=(0, -0.25, 0), outline=0.012)
    make_uv_sphere("DryerBtn", radius=0.036, segs=10, rings=7, mat=m_pk, parent=root, loc=tpos(0.04, 0.06, 0.075), outline=0.006)
    export_glb(os.path.join(ONSEN_DIR, "tool_dryer.glb"), required_pivots=("Root",))

    # 4. Glossy Anime Yellow Rubber Ducky
    reset_scene()
    root = make_pivot("Root")
    m_dy = make_anime_mat("DuckYel", 0xFFDC38, tier="shiny", rim=0.38)
    m_db = make_anime_mat("DuckBeak", 0xF57C32, tier="shiny", rim=0.28)
    m_de = make_anime_mat("DuckEye", 0x2E1C18, tier="eye", rim=0.0)
    m_dw = make_anime_mat("DuckGlint", 0xFFFFFF, tier="emissive", emissive=0.9)
    make_uv_sphere("DuckBody", radius=0.20, segs=16, rings=10, mat=m_dy, parent=root, loc=tpos(0, 0.14, -0.02), scale=(0.95, 1.25, 0.82), outline=0.014)
    make_uv_sphere("DuckHead", radius=0.15, segs=16, rings=10, mat=m_dy, parent=root, loc=tpos(0, 0.33, 0.10), outline=0.013)
    make_uv_sphere("DuckBeak", radius=0.068, segs=12, rings=8, mat=m_db, parent=root, loc=tpos(0, 0.30, 0.24), scale=(1.25, 1.05, 0.58), outline=0.009)
    for sx in (-1, 1):
        make_uv_sphere(f"DuckWing_{sx}", radius=0.10, segs=10, rings=7, mat=m_dy, parent=root, loc=tpos(sx * 0.19, 0.16, -0.02), scale=(0.45, 1.25, 0.72), outline=0.010)
        make_uv_sphere(f"DuckEye_{sx}", radius=0.028, segs=8, rings=6, mat=m_de, parent=root, loc=tpos(sx * 0.082, 0.36, 0.21), outline=0.0)
        make_uv_sphere(f"DuckGlint_{sx}", radius=0.011, segs=6, rings=5, mat=m_dw, parent=root, loc=tpos(sx * 0.086, 0.372, 0.232), outline=0.0)
    export_glb(os.path.join(ONSEN_DIR, "onsen_duck.glb"), required_pivots=("Root",))


# ─────────────────────────────────────────────────────────────────────────────
# GAME 3: 🍱 可愛便當職人 (Kawaii Japanese Bento Maker)
# ─────────────────────────────────────────────────────────────────────────────

def build_bento_assets():
    # 1. Sunlit Hinoki Kitchen Counter + Bamboo Placemat + Tea Cup
    reset_scene()
    root = make_pivot("Root")
    m_wood = make_anime_mat("KitCounter", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(3.0, 2.0), rim=0.20)
    m_mat = make_anime_mat("KitPlacemat", 0xEAD6A8, tier="cloth", rim=0.18)
    m_cup = make_anime_mat("KitTeaCup", 0x78B89C, tier="shiny", rim=0.32)
    m_tea = make_anime_mat("KitMatcha", 0x74BC56, tier="water", rim=0.25)
    m_chop = make_anime_mat("KitChopstick", 0xC85248, tier="shiny", rim=0.26)

    make_uv_box("CounterTop", size=(7.2, 3.6, 0.32), bevel=0.05, mat=m_wood, parent=root, loc=tpos(0, -0.16, 0.4), outline=0.022, uv_scale=0.35)
    make_uv_box("Placemat", size=(3.4, 2.1, 0.04), bevel=0.015, mat=m_mat, parent=root, loc=tpos(0, 0.02, 0.55), outline=0.012)
    # Cute Japanese green tea cup (Yunomi) on right!
    make_uv_lathe("TeaCup", [(0.0, 0.0), (0.20, 0.0), (0.25, 0.16), (0.26, 0.42), (0.22, 0.43), (0.20, 0.08), (0.0, 0.06)], segs=18, mat=m_cup, parent=root, loc=tpos(2.15, 0.0, 0.05), outline=0.014)
    make_uv_cylinder("GreenTea", r_top=0.22, r_bot=0.22, depth=0.02, segs=16, bevel=0.0, mat=m_tea, parent=root, loc=tpos(2.15, 0.36, 0.05), outline=0.0)
    # Red lacquered chopsticks resting on right side
    for k in range(2):
        make_uv_capsule(f"Chopstick_{k}", r_bot=0.014, r_top=0.024, length=1.35, segs=8, mat=m_chop, parent=root, loc=tpos(2.05 + k * 0.09, 0.04, 0.92), rot=(math.pi * 0.5, 0, 0.08), outline=0.006)
    export_glb(os.path.join(BENTO_DIR, "bento_counter.glb"), required_pivots=("Root",))

    # 2. Classic Japanese Oval Magewappa Wooden Bento Box with 4 clear food compartments!
    reset_scene()
    root = make_pivot("Root")
    m_box = make_anime_mat("BentoCedar", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(2.0, 1.0), rim=0.22)
    m_in = make_anime_mat("BentoInner", 0xF7E4C4, tier="wood", rim=0.16)
    m_div = make_anime_mat("BentoBaran", 0x58BE5E, tier="foliage", rim=0.26)
    m_band = make_anime_mat("BentoBand", 0xE65E66, tier="cloth", rim=0.26)

    # Outer sculpted oval wooden bento box wall + inner base
    box_p = [(0.0, 0.0), (1.12, 0.0), (1.16, 0.48), (1.10, 0.50), (1.02, 0.48), (0.98, 0.12), (0.0, 0.10)]
    make_uv_lathe("BentoShell", box_p, segs=32, mat=m_box, parent=root, sx_ratio=1.22, sy_ratio=0.78, outline=0.020, uv_repeat_u=3.0)
    make_uv_cylinder("BentoBasePad", r_top=1.0, r_bot=1.0, depth=0.04, segs=24, bevel=0.0, mat=m_in, parent=root, loc=tpos(0, 0.10, 0), scale=(1.18, 0.74, 1.0), outline=0.0)
    # Crisp green lettuce/baran divider walls splitting bento into 4 neat appetizing quadrants!
    make_uv_box("BaranX", size=(2.22, 0.05, 0.30), bevel=0.015, mat=m_div, parent=root, loc=tpos(0, 0.25, 0), outline=0.008)
    make_uv_box("BaranZ", size=(0.05, 1.42, 0.30), bevel=0.015, mat=m_div, parent=root, loc=tpos(0, 0.25, 0), outline=0.008)
    # Cute red Japanese decorative side ribbon
    make_uv_box("BentoRibbon", size=(0.14, 1.82, 0.06), bevel=0.015, mat=m_band, parent=root, loc=tpos(0, 0.03, 0), outline=0.009)
    export_glb(os.path.join(BENTO_DIR, "bento_box.glb"), required_pivots=("Root",))

    # 3. Food 1: Adorable Panda Face Onigiri Rice Ball!
    reset_scene()
    root = make_pivot("Root")
    m_rice = make_anime_mat("RiceMat", 0xFFFFFF, tier="cloth", tex_file="tex_rice.png", uv_scale=(2, 2), rim=0.22)
    m_nori = make_anime_mat("NoriMat", 0x2A322E, tier="cloth", rim=0.18)
    m_bl = make_anime_mat("FoodBlush", 0xFF98A0, tier="skin", rim=0.0)
    make_uv_sphere("OnigiriBall", radius=0.34, segs=18, rings=12, mat=m_rice, parent=root, loc=tpos(0, 0.24, 0), scale=(1.15, 0.85, 0.92), outline=0.014)
    # Panda Nori Ears, Eye Patches, Eyes & Smile!
    for sx in (-1, 1):
        make_uv_sphere(f"PandaEar_{sx}", radius=0.115, segs=12, rings=8, mat=m_nori, parent=root, loc=tpos(sx * 0.28, 0.45, -0.02), scale=(1.0, 0.62, 1.0), outline=0.010)
        make_uv_sphere(f"PandaPatch_{sx}", radius=0.088, segs=12, rings=8, mat=m_nori, parent=root, loc=tpos(sx * 0.14, 0.28, 0.24), scale=(1.05, 0.42, 1.15), rot=(0, 0, sx * 0.22), outline=0.0)
        make_uv_sphere(f"PandaCheek_{sx}", radius=0.055, segs=8, rings=6, mat=m_bl, parent=root, loc=tpos(sx * 0.23, 0.18, 0.23), scale=(1.1, 0.35, 0.72), outline=0.0)
    make_uv_sphere("PandaNose", radius=0.042, segs=10, rings=7, mat=m_nori, parent=root, loc=tpos(0, 0.20, 0.28), scale=(1.3, 0.5, 0.8), outline=0.0)
    export_glb(os.path.join(BENTO_DIR, "food_panda_onigiri.glb"), required_pivots=("Root",))

    # 4. Food 2: Cute Calico Cat Onigiri Rice Ball!
    reset_scene()
    root = make_pivot("Root")
    m_rice = make_anime_mat("CatRice", 0xFFFFFF, tier="cloth", tex_file="tex_rice.png", uv_scale=(2, 2), rim=0.22)
    m_sal = make_anime_mat("CatSalmon", 0xFA9C5E, tier="cloth", rim=0.24)
    m_nori = make_anime_mat("CatNori", 0x2A322E, tier="cloth", rim=0.18)
    m_bl = make_anime_mat("CatFoodBl", 0xFF96A4, tier="skin", rim=0.0)
    make_uv_sphere("CatOnigiri", radius=0.34, segs=18, rings=12, mat=m_rice, parent=root, loc=tpos(0, 0.24, 0), scale=(1.14, 0.85, 0.90), outline=0.014)
    make_uv_sphere("SalmonPatch", radius=0.16, segs=12, rings=8, mat=m_sal, parent=root, loc=tpos(0.20, 0.36, 0.08), scale=(1.1, 0.8, 0.9), outline=0.0)
    for sx in (-1, 1):
        make_uv_lathe(f"CatEar_{sx}", [(0, 0), (0.10, 0), (0.07, 0.12), (0, 0.19)], segs=10, mat=(m_sal if sx > 0 else m_nori), parent=root, loc=tpos(sx * 0.24, 0.42, 0), rot=(0, sx * 0.35, 0), outline=0.010)
        make_uv_sphere(f"CatEye_{sx}", radius=0.042, segs=8, rings=6, mat=m_nori, parent=root, loc=tpos(sx * 0.13, 0.26, 0.27), outline=0.0)
        make_uv_sphere(f"CatBlush_{sx}", radius=0.052, segs=8, rings=6, mat=m_bl, parent=root, loc=tpos(sx * 0.22, 0.18, 0.25), scale=(1.1, 0.35, 0.72), outline=0.0)
    make_uv_sphere("CatNose", radius=0.032, segs=8, rings=6, mat=m_bl, parent=root, loc=tpos(0, 0.21, 0.29), outline=0.0)
    export_glb(os.path.join(BENTO_DIR, "food_cat_onigiri.glb"), required_pivots=("Root",))

    # 5. Food 3: Golden Rolled Tamagoyaki Omelette (2 appetizing stacked slices!)
    reset_scene()
    root = make_pivot("Root")
    m_egg = make_anime_mat("TamagoMat", 0xFFFFFF, tier="shiny", tex_file="tex_tamagoyaki.png", rim=0.28)
    make_uv_box("TamagoA", size=(0.48, 0.32, 0.26), bevel=0.05, mat=m_egg, parent=root, loc=tpos(-0.08, 0.16, 0.06), rot=(0, 0, 0.18), outline=0.013, uv_scale=1.9)
    make_uv_box("TamagoB", size=(0.46, 0.30, 0.25), bevel=0.05, mat=m_egg, parent=root, loc=tpos(0.14, 0.22, -0.10), rot=(0.15, 0.1, -0.22), outline=0.013, uv_scale=1.9)
    export_glb(os.path.join(BENTO_DIR, "food_tamagoyaki.glb"), required_pivots=("Root",))

    # 6. Food 4: Smiling Glossy Red Octopus Wiener Sausage (Tako-san!)
    reset_scene()
    root = make_pivot("Root")
    m_red = make_anime_mat("TakoRed", 0xEB4E46, tier="shiny", rim=0.40)
    m_in = make_anime_mat("TakoCream", 0xFFD4B2, tier="cloth", rim=0.20)
    m_eye = make_anime_mat("TakoEye", 0x2A1A18, tier="eye", rim=0.0)
    make_uv_capsule("TakoHead", r_bot=0.17, r_top=0.18, length=0.26, segs=16, mat=m_red, parent=root, loc=tpos(0, 0.34, 0), outline=0.013)
    for i in range(6):
        a = i * math.tau / 6.0
        make_uv_capsule(f"TakoLeg_{i}", r_bot=0.048, r_top=0.062, length=0.22, segs=10, mat=m_red, parent=root, loc=(math.cos(a) * 0.16, math.sin(a) * 0.16, 0.12), rot=(math.sin(a) * 0.85, -math.cos(a) * 0.85, 0), outline=0.010)
    for sx in (-1, 1):
        make_uv_sphere(f"TakoEye_{sx}", radius=0.028, segs=8, rings=6, mat=m_eye, parent=root, loc=tpos(sx * 0.075, 0.38, 0.17), outline=0.0)
    make_uv_sphere("TakoMouth", radius=0.028, segs=8, rings=6, mat=m_in, parent=root, loc=tpos(0, 0.31, 0.175), scale=(1.2, 0.5, 0.8), outline=0.0)
    export_glb(os.path.join(BENTO_DIR, "food_octopus.glb"), required_pivots=("Root",))

    # 7. Food 5: Lush Vibrant Anime Broccoli Tree!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_anime_mat("BrocStem", 0x8ED86A, tier="foliage", rim=0.24)
    m_fl = make_anime_mat("BrocFloret", 0x3FA84A, tier="foliage", rim=0.30)
    m_fl2 = make_anime_mat("BrocFloretHi", 0x58C45E, tier="foliage", rim=0.34)
    make_uv_cylinder("BrocStalk", r_top=0.11, r_bot=0.09, depth=0.28, segs=12, bevel=0.02, mat=m_st, parent=root, loc=tpos(0, 0.14, 0), outline=0.012)
    for i, (x, y, z, r, mt) in enumerate([(0, 0.38, 0, 0.21, m_fl2), (-0.17, 0.32, 0.08, 0.16, m_fl), (0.18, 0.33, 0.06, 0.16, m_fl), (0.04, 0.34, -0.16, 0.17, m_fl), (-0.10, 0.36, -0.12, 0.15, m_fl2), (0.12, 0.42, 0.10, 0.14, m_fl2)]):
        make_uv_sphere(f"BrocPuff_{i}", radius=r, segs=12, rings=8, mat=mt, parent=root, loc=tpos(x, y, z), outline=0.012, ink_hex=0x254E2A)
    export_glb(os.path.join(BENTO_DIR, "food_broccoli.glb"), required_pivots=("Root",))

    # 8. Food 6: Glossy Ruby Anime Strawberries (Pair!)
    reset_scene()
    root = make_pivot("Root")
    m_sb = make_anime_mat("StrawbMat", 0xFFFFFF, tier="shiny", tex_file="tex_strawberry.png", rim=0.40)
    m_lf = make_anime_mat("StrawbLeaf", 0x4EBA52, tier="foliage", rim=0.26, double_side=True)
    sb_prof = [(0.0, 0.0), (0.09, 0.04), (0.19, 0.16), (0.21, 0.28), (0.14, 0.38), (0.0, 0.41)]
    for idx, (ox, oz, rz) in enumerate([(-0.14, 0.05, 0.25), (0.16, -0.06, -0.30)]):
        p = make_pivot(f"Berry_{idx}", loc=tpos(ox, 0.02, oz), rot=(0.2, rz, 0), parent=root)
        make_uv_lathe(f"BerryBody_{idx}", sb_prof, segs=16, mat=m_sb, parent=p, outline=0.012, uv_repeat_u=1.5)
        for k in range(5):
            make_curved_petal(f"Calyx_{idx}_{k}", length=0.14, width=0.08, cup=0.02, mat=m_lf, parent=p, loc=tpos(0, 0.39, 0), rot=(0.45, 0, k * math.tau / 5.0), outline=0.006)
    export_glb(os.path.join(BENTO_DIR, "food_strawberry.glb"), required_pivots=("Root",))

    # 9. Food 7: Crispy Golden Ebi Fry Tempura Shrimp!
    reset_scene()
    root = make_pivot("Root")
    m_fry = make_anime_mat("EbiPanko", 0xF2AE44, tier="cloth", rim=0.28)
    m_tail = make_anime_mat("EbiTail", 0xF25C48, tier="shiny", rim=0.35, double_side=True)
    make_uv_capsule("EbiBody", r_bot=0.11, r_top=0.15, length=0.52, segs=14, mat=m_fry, parent=root, loc=tpos(-0.04, 0.18, 0), rot=(0.25, 1.38, 0.18), outline=0.013)
    make_curved_petal("EbiFinA", length=0.22, width=0.14, cup=0.03, mat=m_tail, parent=root, loc=tpos(0.24, 0.20, 0), rot=(0.1, 0.4, -1.2), outline=0.008)
    make_curved_petal("EbiFinB", length=0.22, width=0.14, cup=0.03, mat=m_tail, parent=root, loc=tpos(0.24, 0.20, 0), rot=(0.1, 0.4, -1.9), outline=0.008)
    export_glb(os.path.join(BENTO_DIR, "food_ebifry.glb"), required_pivots=("Root",))

    # 10. Food 8: Cute Glazed Orange Star-Shaped Carrots!
    reset_scene()
    root = make_pivot("Root")
    m_car = make_anime_mat("CarrotMat", 0xFF8832, tier="shiny", rim=0.36)
    for k, (ox, oy, oz, rot_z) in enumerate([(-0.12, 0.10, 0.06, 0.3), (0.14, 0.16, -0.06, -0.5)]):
        sp = make_pivot(f"CarrotStar_{k}", loc=tpos(ox, oy, oz), rot=(0.15, 0, rot_z), parent=root)
        make_uv_cylinder(f"CCtr_{k}", r_top=0.12, r_bot=0.12, depth=0.11, segs=10, bevel=0.015, mat=m_car, parent=sp, outline=0.010)
        for p in range(5):
            a = p * math.tau / 5.0
            make_uv_capsule(f"CPt_{k}_{p}", r_bot=0.055, r_top=0.022, length=0.16, segs=8, mat=m_car, parent=sp, loc=(math.cos(a) * 0.12, math.sin(a) * 0.12, 0), rot=(math.sin(a) * 1.57, -math.cos(a) * 1.57, 0), outline=0.008)
    export_glb(os.path.join(BENTO_DIR, "food_star_carrot.glb"), required_pivots=("Root",))


# ─────────────────────────────────────────────────────────────────────────────
# GAME 4: 🐾 貓咪郵差送信去 (Cat Postman Canal Bridge Puzzle)
# ─────────────────────────────────────────────────────────────────────────────

def build_postman_assets():
    # 1. Shimmering Turquoise Anime Canal Basin + Start Red Post Office + Goal Cottage
    reset_scene()
    root = make_pivot("Root")

    m_water = make_anime_mat("CanalWater", 0xFFFFFF, tier="water", tex_file="tex_anime_water.png", uv_scale=(4.0, 4.0), rim=0.25)
    m_stone = make_anime_mat("CanalEmbank", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(3.0, 1.5), rim=0.18)
    m_grass = make_anime_mat("CanalGrass", 0xFFFFFF, tier="foliage", tex_file="tex_anime_grass.png", uv_scale=(3.0, 2.0), rim=0.18)
    m_red = make_anime_mat("PostRed", 0xDF4C42, tier="cloth", rim=0.28)
    m_wall = make_anime_mat("TownWall", 0xFFF7E8, tier="cloth", rim=0.20)
    m_roof = make_anime_mat("TownRoof", 0xFFFFFF, tier="cloth", tex_file="tex_anime_roof.png", uv_scale=(2.0, 2.0), rim=0.26)
    m_wood = make_anime_mat("TownWood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", rim=0.20)
    m_glow = make_anime_mat("TownWin", 0xFFE88A, tier="emissive", emissive=0.72)

    # Shimmering canal water plane & stone basin border
    make_uv_plane("WaterPlane", w=11.0, h=9.0, segs_x=4, segs_y=4, mat=m_water, parent=root, loc=tpos(0, -0.08, 0), uv_repeat=(4.0, 3.2))
    # Back decorative riverside embankment + side stone banks (Start Bank on Left, Goal Bank on Right!)
    make_uv_box("BankLeft", size=(2.2, 6.2, 0.56), bevel=0.06, mat=m_stone, parent=root, loc=tpos(-3.95, 0.08, 0), outline=0.022, uv_scale=0.5)
    make_uv_box("BankLeftGrass", size=(2.05, 6.0, 0.10), bevel=0.03, mat=m_grass, parent=root, loc=tpos(-3.95, 0.37, 0), outline=0.014, uv_scale=0.5)
    make_uv_box("BankRight", size=(2.2, 6.2, 0.56), bevel=0.06, mat=m_stone, parent=root, loc=tpos(3.95, 0.08, 0), outline=0.022, uv_scale=0.5)
    make_uv_box("BankRightGrass", size=(2.05, 6.0, 0.10), bevel=0.03, mat=m_grass, parent=root, loc=tpos(3.95, 0.37, 0), outline=0.014, uv_scale=0.5)

    # Start Bank: Charming Miniature Red Japanese Post Office!
    po = make_pivot("PostOffice", loc=tpos(-4.05, 0.42, -1.25), rot=(0, 0, -0.35), parent=root)
    make_uv_box("POBody", size=(1.35, 1.10, 1.10), bevel=0.04, mat=m_wall, parent=po, loc=tpos(0, 0.55, 0), outline=0.018)
    make_uv_box("PORoofA", size=(1.62, 0.85, 0.12), bevel=0.025, mat=m_red, parent=po, loc=(0, -0.32, 1.32), rot=(0.55, 0, 0), outline=0.016)
    make_uv_box("PORoofB", size=(1.62, 0.85, 0.12), bevel=0.025, mat=m_red, parent=po, loc=(0, 0.32, 1.32), rot=(-0.55, 0, 0), outline=0.016)
    make_uv_box("POSign", size=(0.52, 0.10, 0.28), bevel=0.02, mat=m_red, parent=po, loc=tpos(0, 0.94, 0.58), outline=0.010)
    make_uv_box("POWin", size=(0.45, 0.08, 0.38), bevel=0.015, mat=m_glow, parent=po, loc=tpos(0.28, 0.54, 0.56), outline=0.0)
    make_uv_box("PODoor", size=(0.38, 0.08, 0.64), bevel=0.015, mat=m_wood, parent=po, loc=tpos(-0.28, 0.34, 0.56), outline=0.010)

    # Goal Bank: Cozy Villager Cottage with Terracotta Roof & Warm Glowing Windows!
    gc = make_pivot("TargetCottage", loc=tpos(4.05, 0.42, -0.20), rot=(0, 0, 0.35), parent=root)
    make_uv_box("GCBody", size=(1.42, 1.15, 1.15), bevel=0.04, mat=m_wall, parent=gc, loc=tpos(0, 0.58, 0), outline=0.018)
    make_uv_box("GCRoofA", size=(1.70, 0.92, 0.12), bevel=0.025, mat=m_roof, parent=gc, loc=(0, -0.34, 1.38), rot=(0.55, 0, 0), outline=0.016)
    make_uv_box("GCRoofB", size=(1.70, 0.92, 0.12), bevel=0.025, mat=m_roof, parent=gc, loc=(0, 0.34, 1.38), rot=(-0.55, 0, 0), outline=0.016)
    make_uv_box("GCWin", size=(0.48, 0.08, 0.42), bevel=0.015, mat=m_glow, parent=gc, loc=tpos(-0.26, 0.62, 0.58), outline=0.0)
    make_uv_box("GCDoor", size=(0.40, 0.08, 0.68), bevel=0.015, mat=m_wood, parent=gc, loc=tpos(0.28, 0.35, 0.58), outline=0.010)
    # Cute red mailbox at destination door
    make_uv_cylinder("GoalBoxPost", r_top=0.04, r_bot=0.05, depth=0.38, segs=8, bevel=0.01, mat=m_red, parent=gc, loc=tpos(-0.85, 0.20, 0.52), outline=0.009)
    make_uv_cylinder("GoalBoxTop", r_top=0.11, r_bot=0.11, depth=0.26, segs=12, bevel=0.02, mat=m_red, parent=gc, loc=tpos(-0.85, 0.46, 0.52), outline=0.011)

    export_glb(os.path.join(POST_DIR, "canal_base.glb"), required_pivots=("Root", "PostOffice", "TargetCottage"))

    # 2. Four Rotatable 1.4x1.4 Japanese Canal Bridge & Islet Tiles!
    # Canonical connections at rotation 0:
    #   straight: N (-Z) & S (+Z)  [in Blender: +Y & -Y]
    #   corner:   N (-Z) & E (+X)  [in Blender: +Y & +X]
    #   tee:      N (-Z), E (+X), W (-X)
    #   cross:    N, E, S, W
    def build_tile(filename, dirs):
        reset_scene()
        root = make_pivot("Root")
        m_w = make_anime_mat(f"{filename}_Wood", 0xFFFFFF, tier="wood", tex_file="tex_anime_wood.png", uv_scale=(1.5, 1.5), rim=0.24)
        m_st = make_anime_mat(f"{filename}_Stone", 0xFFFFFF, tier="stone", tex_file="tex_anime_stone.png", uv_scale=(1.2, 1.2), rim=0.20)
        m_gr = make_anime_mat(f"{filename}_Grass", 0xFFFFFF, tier="foliage", tex_file="tex_anime_grass.png", uv_scale=(1.5, 1.5), rim=0.20)
        m_rl = make_anime_mat(f"{filename}_Rail", 0x9E643C, tier="wood", rim=0.24)
        m_fl = make_anime_mat(f"{filename}_Flower", 0xFFAEC6, tier="cloth", rim=0.28)

        # Central stone/grass stepping island pad
        make_uv_cylinder("CenterStone", r_top=0.44, r_bot=0.50, depth=0.38, segs=16, bevel=0.04, mat=m_st, parent=root, loc=tpos(0, 0.14, 0), outline=0.016)
        make_uv_cylinder("CenterPad", r_top=0.38, r_bot=0.39, depth=0.06, segs=16, bevel=0.015, mat=m_w, parent=root, loc=tpos(0, 0.34, 0), outline=0.011)

        # Arm bridges for each connected direction (`N`: z=-0.46, `S`: z=+0.46, `E`: x=+0.46, `W`: x=-0.46)
        dir_map = {
            "N": (0.0, -0.42, 0.0, 0.62, 0.72),
            "S": (0.0,  0.42, 0.0, 0.62, 0.72),
            "E": (0.42, 0.0, math.pi * 0.5, 0.62, 0.72),
            "W": (-0.42, 0.0, math.pi * 0.5, 0.62, 0.72),
        }
        for d in dirs:
            dx, dz, rz, bw, bl = dir_map[d]
            arm = make_pivot(f"Arm_{d}", loc=tpos(dx, 0.32, dz), rot=(0, 0, rz), parent=root)
            # Wooden plank deck spanning cleanly to tile boundary (±0.74!)
            make_uv_box(f"Deck_{d}", size=(bw, bl, 0.10), bevel=0.02, mat=m_w, parent=arm, outline=0.014, uv_scale=1.2)
            # Cozy Japanese side handrails & posts!
            for sx in (-1, 1):
                make_uv_box(f"Rail_{d}_{sx}", size=(0.065, bl * 0.92, 0.065), bevel=0.012, mat=m_rl, parent=arm, loc=(sx * (bw * 0.47), 0, 0.22), outline=0.010)
                make_uv_box(f"Post_{d}_{sx}", size=(0.08, 0.08, 0.28), bevel=0.012, mat=m_rl, parent=arm, loc=(sx * (bw * 0.47), 0.14 if d in ("N", "E") else -0.14, 0.14), outline=0.010)

        # Tiny mossy islet accent on unused corners so tiles feel alive & painterly!
        if len(dirs) <= 2:
            make_uv_sphere("MossAccent", radius=0.18, segs=10, rings=7, mat=m_gr, parent=root, loc=tpos(-0.34, 0.24, 0.34), scale=(1.1, 1.0, 0.55), outline=0.011)
            make_uv_sphere("TinyBloom", radius=0.065, segs=8, rings=5, mat=m_fl, parent=root, loc=tpos(-0.34, 0.34, 0.34), outline=0.007)

        export_glb(os.path.join(POST_DIR, filename), required_pivots=("Root",))

    build_tile("tile_straight.glb", ("N", "S"))
    build_tile("tile_corner.glb", ("N", "E"))
    build_tile("tile_tee.glb", ("N", "E", "W"))
    build_tile("tile_cross.glb", ("N", "E", "S", "W"))

    # 3. Floating Glowing Heart-Seal Star Letter Collectible!
    reset_scene()
    root = make_pivot("Root")
    m_env = make_anime_mat("StarEnv", 0xFFFDF8, tier="cloth", rim=0.32)
    m_trim = make_anime_mat("StarTrim", 0xFFE680, tier="shiny", rim=0.40)
    m_heart = make_anime_mat("StarHeart", 0xFF6B8A, tier="emissive", emissive=0.55)
    make_uv_box("EnvBody", size=(0.48, 0.06, 0.32), bevel=0.018, mat=m_env, parent=root, outline=0.013)
    make_uv_box("EnvFlap", size=(0.42, 0.04, 0.16), bevel=0.014, mat=m_trim, parent=root, loc=tpos(0, 0.08, 0.03), outline=0.008)
    make_uv_sphere("EnvSeal", radius=0.068, segs=12, rings=8, mat=m_heart, parent=root, loc=tpos(0, 0.01, 0.05), scale=(1.1, 0.45, 1.1), outline=0.007)
    export_glb(os.path.join(POST_DIR, "star_letter.glb"), required_pivots=("Root",))


def build_all():
    build_onsen_tub()
    build_onsen_tools()
    build_bento_assets()
    build_postman_assets()


if __name__ == "__main__":
    build_all()
