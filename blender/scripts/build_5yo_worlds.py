"""
KidsGames v12.0 — All 4 5yo 3D Adventure Games Independent Ghibli NPR Assets (23 GLBs)
Each game writes STRICTLY to its own folder with ZERO cross-game asset sharing:
  - assets/models/game_blocks/ (7 GLBs) — 《天空之島建築師》 3D Sky Island Architectural Sandbox
  - assets/models/game_memory/ (2 GLBs) — 《魔法圖書館翻牌殿堂》 Arcane Ghibli Library Card Sanctum
  - assets/models/game_driver/ (6 GLBs) — 《海濱公路雙翼飛車探險》 Mediterranean Seaside Coastal Touring
  - assets/models/game_runner/ (8 GLBs) — 《魔女掃帚飛行大冒險》 Witch's Broomstick Sky-Flight Runner
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLENDER_DIR = os.path.dirname(SCRIPT_DIR)
REPO_ROOT = os.path.dirname(BLENDER_DIR)
sys.path.insert(0, os.path.join(BLENDER_DIR, "lib"))

from ghibli_npr_kit import (
    reset_scene,
    tpos,
    tscale,
    make_cel_mat,
    make_pivot,
    make_sphere,
    make_rounded_box,
    make_cylinder,
    make_lathe,
    make_capsule,
    make_extruded_poly,
    make_tube_arc,
    build_ghibli_eye,
    export_glb,
)

MODELS_ROOT = os.path.join(REPO_ROOT, "assets", "models")


# ═════════════════════════════════════════════════════════════════════════════
# 10. GAME_BLOCKS — 《天空之島建築師》 3D Sky Island Architectural Sandbox (7 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_blocks():
    out = os.path.join(MODELS_ROOT, "game_blocks")

    # 10.1 sky_citadel_base.glb — Floating Laputa Tapered Stone Pedestal Beneath the 6x6 Grid!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("SkyCliff", 0xB89B7C, surface="cel", shadow_hex=0x786254, hi_hex=0xDEC4A2)
    m_st_d = make_cel_mat("SkyCliffD", 0x8F7660, surface="cel")
    m_moss = make_cel_mat("SkyIvy", 0x58BE5E, surface="cel_foliage")
    m_crys = make_cel_mat("SkyCore", 0x7CE6FF, surface="cel_emissive", glow=0.88)

    # Tapered Laputa underside cone + floating stone satellites + glowing levitation crystal!
    make_lathe("UnderIsle", [(0.0, -3.1), (0.95, -2.5), (2.4, -1.6), (3.85, -0.65), (4.45, -0.05), (0.0, -0.02)], segs=16, mat=m_st, parent=root, outline=0.040, curve_subdiv=1)
    make_sphere("LevCrystal", radius=0.55, segs=8, rings=6, mat=m_crys, parent=root, loc=tpos(0, -3.35, 0), scale=(0.8, 0.8, 1.35), outline=0.022)
    for i in range(6):
        a = i * math.tau / 6 + 0.4
        make_sphere(f"RimMoss{i}", radius=0.68, segs=10, rings=6, mat=m_moss, parent=root, loc=tpos(math.cos(a) * 4.1, -0.25, math.sin(a) * 4.1), scale=(1.2, 1.0, 0.55), outline=0.024)
        make_sphere(f"FloatRock{i}", radius=0.40, segs=8, rings=5, mat=m_st_d, parent=root, loc=tpos(math.cos(a + 0.3) * 4.9, -1.5 - (i % 2) * 0.5, math.sin(a + 0.3) * 4.9), outline=0.020)
    export_glb(os.path.join(out, "sky_citadel_base.glb"), required_pivots=("Root",), max_tris=9500)

    # 10.2 bldg_cottage.glb — Warm Cream Plaster Cottage with Tintable Terracotta Roof!
    reset_scene()
    root = make_pivot("Root")
    m_wall = make_cel_mat("CotWall", 0xFAF2DE, surface="cel")
    m_roof = make_cel_mat("CotRoof", 0xDE5C4C, surface="cel", tint_slot="primary")
    m_win = make_cel_mat("CotWin", 0xFFE582, surface="cel_emissive", glow=0.75)
    m_wood = make_cel_mat("CotWood", 0x7A4F34, surface="cel_wood")

    make_rounded_box("Walls", size=(0.82, 0.82, 0.64), bevel=0.05, mat=m_wall, parent=root, loc=tpos(0, 0.32, 0), outline=0.018)
    pts = [(-0.52, 0.0), (0.52, 0.0), (0.0, 0.46)]
    make_extruded_poly("GableRoof", pts, depth=0.92, bevel=0.04, mat=m_roof, parent=root, loc=tpos(0, 0.64, 0), outline=0.018, plane="XZ")
    make_rounded_box("Chimney", size=(0.18, 0.18, 0.36), bevel=0.02, mat=m_wall, parent=root, loc=tpos(0.24, 0.96, -0.18), outline=0.012)
    make_rounded_box("Door", size=(0.24, 0.06, 0.36), bevel=0.02, mat=m_wood, parent=root, loc=tpos(0, 0.20, 0.41), outline=0.010)
    for sx in (-0.24, 0.24):
        make_rounded_box(f"Win_{sx}", size=(0.16, 0.06, 0.18), bevel=0.01, mat=m_win, parent=root, loc=tpos(sx, 0.42, 0.41), outline=0.0)
    export_glb(os.path.join(out, "bldg_cottage.glb"), required_pivots=("Root",), max_tris=9500)

    # 10.3 bldg_windmill.glb — Mini Sky-Island Windmill Tower with Spinning SailsPivot!
    reset_scene()
    root = make_pivot("Root")
    m_pl = make_cel_mat("BMillWall", 0xFAF2DF, surface="cel")
    m_rf = make_cel_mat("BMillRoof", 0x4E8E9E, surface="cel", tint_slot="primary")
    m_wd = make_cel_mat("BMillWood", 0x7A4F34, surface="cel_wood")
    m_sl = make_cel_mat("BMillSail", 0xFFFDF5, surface="cel", double_side=True)

    make_cylinder("Tower", r_top=0.30, r_bot=0.40, depth=1.08, segs=14, bevel=0.03, mat=m_pl, parent=root, loc=tpos(0, 0.54, 0), outline=0.018)
    make_lathe("Cap", [(0.0, 0.0), (0.42, 0.0), (0.36, 0.20), (0.14, 0.48), (0.0, 0.54)], segs=14, mat=m_rf, parent=root, loc=tpos(0, 1.06, 0), outline=0.018, curve_subdiv=1)
    sails = make_pivot("SailsPivot", loc=tpos(0, 0.96, 0.38), parent=root)
    make_sphere("Hub", radius=0.09, segs=8, rings=6, mat=m_rf, parent=sails, outline=0.012)
    for i in range(4):
        a = i * math.pi * 0.5 + math.pi * 0.25
        arm = make_pivot(f"Blade{i}", rot=(0, a, 0), parent=sails)
        make_rounded_box(f"Spar{i}", size=(0.04, 0.04, 0.72), bevel=0.006, mat=m_wd, parent=arm, loc=(0, 0, 0.36), outline=0.008)
        make_rounded_box(f"Cloth{i}", size=(0.18, 0.02, 0.54), bevel=0.005, mat=m_sl, parent=arm, loc=(0.10, -0.01, 0.44), outline=0.010)
    export_glb(os.path.join(out, "bldg_windmill.glb"), required_pivots=("Root", "SailsPivot"), max_tris=9500)

    # 10.4 bldg_belltower.glb — Clock/Bell Tower with Glowing Dial!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("BellWall", 0xEFE6D2, surface="cel")
    m_rf = make_cel_mat("BellRoof", 0xD85A4A, surface="cel", tint_slot="primary")
    m_dl = make_cel_mat("BellDial", 0xFFF5C0, surface="cel_emissive", glow=0.72)
    m_gd = make_cel_mat("BellGold", 0xECC054, surface="cel")

    make_rounded_box("Shaft", size=(0.62, 0.62, 1.28), bevel=0.05, mat=m_st, parent=root, loc=tpos(0, 0.64, 0), outline=0.018)
    make_lathe("Spire", [(0.0, 0.0), (0.48, 0.0), (0.34, 0.28), (0.10, 0.68), (0.0, 0.78)], segs=8, mat=m_rf, parent=root, loc=tpos(0, 1.28, 0), outline=0.018, curve_subdiv=1)
    for ang in (0, math.pi * 0.5, math.pi, -math.pi * 0.5):
        make_cylinder(f"Dial_{ang:.1f}", r_top=0.17, r_bot=0.17, depth=0.06, segs=12, bevel=0.01, mat=m_dl, parent=root, loc=tpos(math.sin(ang) * 0.31, 0.98, math.cos(ang) * 0.31), rot=(math.pi * 0.5, 0, -ang), outline=0.010)
    make_sphere("Finial", radius=0.09, segs=8, rings=6, mat=m_gd, parent=root, loc=tpos(0, 2.08, 0), outline=0.010)
    export_glb(os.path.join(out, "bldg_belltower.glb"), required_pivots=("Root",), max_tris=9500)

    # 10.5 bldg_bridge.glb — Carved Stone Archway Bridge!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("BrStone", 0xDDD4C2, surface="cel", tint_slot="primary")
    m_tp = make_cel_mat("BrTop", 0xA89C8E, surface="cel")
    make_rounded_box("PillarL", size=(0.24, 0.68, 0.72), bevel=0.04, mat=m_st, parent=root, loc=tpos(-0.34, 0.36, 0), outline=0.016)
    make_rounded_box("PillarR", size=(0.24, 0.68, 0.72), bevel=0.04, mat=m_st, parent=root, loc=tpos(0.34, 0.36, 0), outline=0.016)
    make_rounded_box("Deck", size=(0.94, 0.72, 0.20), bevel=0.05, mat=m_tp, parent=root, loc=tpos(0, 0.76, 0), outline=0.016)
    make_tube_arc("ArchRim", radius=0.28, tube_r=0.08, arc_start=0, arc_end=math.pi, segs=12, tube_segs=6, mat=m_st, parent=root, loc=tpos(0, 0.42, 0), plane="XZ", outline=0.012)
    export_glb(os.path.join(out, "bldg_bridge.glb"), required_pivots=("Root",), max_tris=9500)

    # 10.6 bldg_camphor.glb — Mini Lush Ghibli Park Tree!
    reset_scene()
    root = make_pivot("Root")
    m_bk = make_cel_mat("BTreeBk", 0x7A5238, surface="cel_wood")
    m_lf = make_cel_mat("BTreeLf", 0x58C060, surface="cel_foliage", tint_slot="primary")
    make_cylinder("Trunk", r_top=0.14, r_bot=0.20, depth=0.56, segs=10, bevel=0.02, mat=m_bk, parent=root, loc=tpos(0, 0.28, 0), outline=0.016)
    make_sphere("CanA", radius=0.44, segs=12, rings=8, mat=m_lf, parent=root, loc=tpos(0, 0.88, 0), scale=(1.1, 1.05, 0.92), outline=0.020)
    make_sphere("CanB", radius=0.30, segs=10, rings=7, mat=m_lf, parent=root, loc=tpos(-0.24, 0.74, 0.14), outline=0.016)
    make_sphere("CanC", radius=0.28, segs=10, rings=7, mat=m_lf, parent=root, loc=tpos(0.24, 0.78, -0.10), outline=0.016)
    export_glb(os.path.join(out, "bldg_camphor.glb"), required_pivots=("Root",), max_tris=9500)

    # 10.7 bldg_crystal.glb — Floating Laputa Levitation Crystal Shrine (`CrystalPivot`)!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("CrPed", 0xB8C2B8, surface="cel")
    m_cr = make_cel_mat("CrGem", 0x6EE0FF, surface="cel_emissive", glow=0.88, tint_slot="primary")
    m_gd = make_cel_mat("CrRing", 0xF0C458, surface="cel")

    make_cylinder("Pedestal", r_top=0.36, r_bot=0.44, depth=0.34, segs=10, bevel=0.04, mat=m_st, parent=root, loc=tpos(0, 0.17, 0), outline=0.018)
    cp = make_pivot("CrystalPivot", loc=tpos(0, 0.90, 0), parent=root)
    make_lathe("Gem", [(0.0, -0.36), (0.24, 0.0), (0.0, 0.36)], segs=6, mat=m_cr, parent=cp, outline=0.016, curve_subdiv=1)
    make_tube_arc("OrbitRing", radius=0.36, tube_r=0.032, segs=16, tube_segs=6, mat=m_gd, parent=cp, rot=(0.45, 0.3, 0), plane="XY", outline=0.010)
    export_glb(os.path.join(out, "bldg_crystal.glb"), required_pivots=("Root", "CrystalPivot"), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 11. GAME_MEMORY — 《魔法圖書館翻牌殿堂》 Arcane Library Sanctum (2 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_memory():
    out = os.path.join(MODELS_ROOT, "game_memory")

    # 11.1 library_desk.glb — Cozy Wizard Study Velvet Table & Floating Candle Books!
    reset_scene()
    root = make_pivot("Root")
    m_oak = make_cel_mat("LibOak", 0x7A4E34, surface="cel_wood", shadow_hex=0x4A2E20, hi_hex=0xA87452)
    m_felt = make_cel_mat("LibFelt", 0x3A6E66, surface="cel", shadow_hex=0x224646, hi_hex=0x5A9C8E)
    m_gold = make_cel_mat("LibTrim", 0xE6BA56, surface="cel", spec=0.55)
    m_cnd = make_cel_mat("LibCandle", 0xFFF7E0, surface="cel")
    m_flm = make_cel_mat("LibFlame", 0xFFCE54, surface="cel_emissive", glow=0.95)
    m_bk1 = make_cel_mat("LibBookR", 0xC84E48, surface="cel")
    m_bk2 = make_cel_mat("LibBookB", 0x486E9E, surface="cel")

    make_rounded_box("DeskFrame", size=(10.2, 6.8, 0.45), bevel=0.10, mat=m_oak, parent=root, loc=tpos(0, -0.26, 0), outline=0.028)
    make_rounded_box("VelvetMat", size=(9.2, 5.8, 0.08), bevel=0.02, mat=m_felt, parent=root, loc=tpos(0, -0.02, 0), outline=0.0)
    # Corner glowing brass candlesticks + stacked wizard grimoires!
    for sx in (-1, 1):
        make_cylinder(f"CdlBase{sx}", r_top=0.22, r_bot=0.28, depth=0.14, segs=12, bevel=0.02, mat=m_gold, parent=root, loc=tpos(sx * 4.5, 0.07, -2.7), outline=0.014)
        make_cylinder(f"CdlWax{sx}", r_top=0.11, r_bot=0.12, depth=0.52, segs=10, bevel=0.02, mat=m_cnd, parent=root, loc=tpos(sx * 4.5, 0.40, -2.7), outline=0.012)
        make_sphere(f"CdlFlm{sx}", radius=0.10, segs=8, rings=6, mat=m_flm, parent=root, loc=tpos(sx * 4.5, 0.74, -2.7), scale=(0.8, 0.8, 1.4), outline=0.0)
    make_rounded_box("BookA", size=(0.95, 1.25, 0.24), bevel=0.04, mat=m_bk1, parent=root, loc=tpos(-4.4, 0.12, 2.3), rot=(0, 0, 0.25), outline=0.016)
    make_rounded_box("BookB", size=(0.85, 1.15, 0.22), bevel=0.04, mat=m_bk2, parent=root, loc=tpos(-4.35, 0.34, 2.25), rot=(0, 0, -0.18), outline=0.016)
    export_glb(os.path.join(out, "library_desk.glb"), required_pivots=("Root",), max_tris=9500)

    # 11.2 grimoire_card.glb — Ornate Leather & Gold-Embossed Ghibli Grimoire Card!
    # Note: Unit base size 1.0 x 0.12 x 1.0 (XZ footprint) so Memory scene scales cleanly and places
    # AGENTS.md back-face CanvasTexture plane cleanly on bottom face (y = -0.068, rotation.x = Math.PI/2)!
    reset_scene()
    root = make_pivot("Root")
    m_cov = make_cel_mat("CardLeather", 0x4E689A, surface="cel", shadow_hex=0x2E4068, hi_hex=0x7C9AD0, tint_slot="primary")
    m_page = make_cel_mat("CardCream", 0xFAF2DE, surface="cel")
    m_gold = make_cel_mat("CardGold", 0xF0C65C, surface="cel", spec=0.55)

    # Cream card core + deep cobalt leather top cover + gold embossed compass star emblem on cover!
    make_rounded_box("CardSlab", size=(1.0, 1.0, 0.11), bevel=0.035, mat=m_page, parent=root, loc=tpos(0, 0, 0), outline=0.016)
    make_rounded_box("TopCover", size=(0.92, 0.92, 0.04), bevel=0.02, mat=m_cov, parent=root, loc=tpos(0, 0.048, 0), outline=0.010)
    make_tube_arc("GoldRing", radius=0.28, tube_r=0.026, segs=16, tube_segs=6, mat=m_gold, parent=root, loc=tpos(0, 0.070, 0), plane="XY", outline=0.0)
    star_pts = [(math.cos(k * math.pi / 4) * (0.20 if k % 2 == 0 else 0.08), math.sin(k * math.pi / 4) * (0.20 if k % 2 == 0 else 0.08)) for k in range(8)]
    make_extruded_poly("GoldStar", star_pts, depth=0.02, bevel=0.004, mat=m_gold, parent=root, loc=tpos(0, 0.072, 0), outline=0.0, plane="XY")
    export_glb(os.path.join(out, "grimoire_card.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 12. GAME_DRIVER — 《海濱公路雙翼飛車探險》 Mediterranean Seaside Touring (6 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_driver():
    out = os.path.join(MODELS_ROOT, "game_driver")

    # 12.1 coastal_island.glb — Sunlit Mediterranean Cliff Meadow + Oval Coastal Road!
    reset_scene()
    root = make_pivot("Root")
    m_sea = make_cel_mat("DrvSea", 0x3EAEE8, surface="cel_water", shadow_hex=0x2278B8, hi_hex=0x90E6FF)
    m_gr = make_cel_mat("DrvGrass", 0x62C462, surface="cel_foliage", shadow_hex=0x388850, hi_hex=0x98E878)
    m_sand = make_cel_mat("DrvSand", 0xF5DEA6, surface="cel")
    m_road = make_cel_mat("DrvRoad", 0xDCD0BC, surface="cel", shadow_hex=0xA89C8C, hi_hex=0xFAF2E2)
    m_roof = make_cel_mat("DrvRoof", 0xDA5848, surface="cel")
    m_wall = make_cel_mat("DrvWall", 0xFFF7E4, surface="cel")

    # Vast sparkling Mediterranean sea + golden beach rim + emerald island plateau!
    make_cylinder("OceanDisc", r_top=52.0, r_bot=52.0, depth=0.30, segs=24, bevel=0.0, mat=m_sea, parent=root, loc=tpos(0, -0.35, 0), outline=0.0)
    make_cylinder("BeachRim", r_top=22.5, r_bot=23.5, depth=0.35, segs=28, bevel=0.08, mat=m_sand, parent=root, loc=tpos(0, -0.14, 0), outline=0.0)
    make_cylinder("MeadowTop", r_top=20.2, r_bot=20.8, depth=0.22, segs=28, bevel=0.08, mat=m_gr, parent=root, loc=tpos(0, -0.06, 0), outline=0.0)
    # Scenic circular coastal touring road ring (radius 13.5m)!
    make_tube_arc("RoadRing", radius=13.5, tube_r=2.4, segs=36, tube_segs=6, mat=m_road, parent=root, loc=tpos(0, -0.02, 0), scale=(1.0, 1.0, 0.045), plane="XY", outline=0.0)
    # Central sunlit Porco Rosso red-roof hilltop village!
    make_sphere("CenterHill", radius=5.6, segs=16, rings=8, mat=m_gr, parent=root, loc=tpos(0, -0.2, 0), scale=(1.1, 1.0, 0.42), outline=0.040)
    for i, (vx, vy, vz, s) in enumerate([(-2.2, 1.5, -1.6, 1.3), (2.0, 1.4, -1.2, 1.2), (0.0, 1.9, 1.6, 1.4)]):
        make_rounded_box(f"VilWall{i}", size=(1.5 * s, 1.4 * s, 1.2 * s), bevel=0.08, mat=m_wall, parent=root, loc=tpos(vx, vy + 0.5 * s, vz), outline=0.026)
        pts = [(-0.92 * s, 0), (0.92 * s, 0), (0, 0.72 * s)]
        make_extruded_poly(f"VilRoof{i}", pts, depth=1.55 * s, bevel=0.05, mat=m_roof, parent=root, loc=tpos(vx, vy + 1.1 * s, vz), outline=0.026, plane="XZ")
    export_glb(os.path.join(out, "coastal_island.glb"), required_pivots=("Root",), max_tris=9500)

    # 12.2 vintage_roadster.glb — Crimson Miyazaki Convertible Roadster + Aviator Bear Driver!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_red = make_cel_mat("CarRed", 0xE24C44, surface="cel", shadow_hex=0x962C2E, hi_hex=0xFA7E6E, spec=0.45)
    m_crm = make_cel_mat("CarCream", 0xFAF2DE, surface="cel")
    m_gls = make_cel_mat("CarGlass", 0xA8ECFF, surface="cel", spec=0.75)
    m_tyr = make_cel_mat("CarTire", 0x353238, surface="cel")
    m_rim = make_cel_mat("CarBrass", 0xF0C656, surface="cel", spec=0.6)
    m_lmp = make_cel_mat("CarLamp", 0xFFF098, surface="cel_emissive", glow=0.90)
    m_fur = make_cel_mat("DrvBear", 0xB87A4E, surface="cel")
    m_scf = make_cel_mat("DrvScarf", 0xFFFBF0, surface="cel")

    # Streamlined vintage roadster chassis (facing +Z in Three.js -> -Y in Blender!)
    make_rounded_box("Chassis", size=(1.32, 2.38, 0.58), bevel=0.14, mat=m_red, parent=body, loc=tpos(0, 0.50, 0), outline=0.022)
    make_rounded_box("HoodStripe", size=(0.48, 1.05, 0.14), bevel=0.04, mat=m_crm, parent=body, loc=tpos(0, 0.78, 0.62), outline=0.012)
    make_rounded_box("Windshield", size=(1.12, 0.10, 0.44), bevel=0.03, mat=m_gls, parent=body, loc=tpos(0, 0.94, 0.24), rot=(-0.28, 0, 0), outline=0.014)
    # Vintage twin brass headlamps on front (+Z)
    for sx in (-0.42, 0.42):
        make_cylinder(f"LampRim{sx}", r_top=0.14, r_bot=0.14, depth=0.16, segs=10, bevel=0.02, mat=m_rim, parent=body, loc=tpos(sx, 0.58, 1.18), rot=(math.pi * 0.5, 0, 0), outline=0.014)
        make_sphere(f"LampBulb{sx}", radius=0.11, segs=8, rings=6, mat=m_lmp, parent=body, loc=tpos(sx, 0.58, 1.24), outline=0.0)
    # Cheerful bear driver sitting in cockpit with fluttering white scarf!
    drv = make_pivot("DriverPivot", loc=tpos(0, 0.88, -0.22), parent=body)
    make_sphere("DrvHead", radius=0.28, segs=12, rings=8, mat=m_fur, parent=drv, loc=tpos(0, 0.22, 0), outline=0.018)
    for sx in (-1, 1):
        make_sphere(f"DrvEar{sx}", radius=0.10, segs=8, rings=5, mat=m_fur, parent=drv, loc=tpos(sx * 0.22, 0.44, 0), outline=0.012)
    make_rounded_box("DrvScarf", size=(0.18, 0.58, 0.10), bevel=0.03, mat=m_scf, parent=drv, loc=tpos(0.14, 0.10, -0.36), rot=(0.12, 0, 0.2), outline=0.012)
    # Four rotating vintage wheels
    for tag, wx, wz in (("WheelFL", -0.72, 0.72), ("WheelFR", 0.72, 0.72), ("WheelRL", -0.72, -0.72), ("WheelRR", 0.72, -0.72)):
        wp = make_pivot(tag, loc=tpos(wx, 0.30, wz), parent=body)
        make_cylinder(f"{tag}_Tire", r_top=0.30, r_bot=0.30, depth=0.22, segs=14, bevel=0.04, mat=m_tyr, parent=wp, rot=(0, math.pi * 0.5, 0), outline=0.016)
        make_cylinder(f"{tag}_Hub", r_top=0.15, r_bot=0.15, depth=0.25, segs=10, bevel=0.02, mat=m_rim, parent=wp, rot=(0, math.pi * 0.5, 0), outline=0.0)
    export_glb(os.path.join(out, "vintage_roadster.glb"), required_pivots=("Root", "BodyPivot", "DriverPivot", "WheelFL", "WheelFR", "WheelRL", "WheelRR"), max_tris=9500)

    # 12.3 coastal_lighthouse.glb — Striped Red & White Seaside Lighthouse with Rotating BeaconPivot!
    reset_scene()
    root = make_pivot("Root")
    m_w = make_cel_mat("LhWhite", 0xFFFDF5, surface="cel")
    m_r = make_cel_mat("LhRed", 0xDE5448, surface="cel")
    m_g = make_cel_mat("LhGlow", 0xFFE680, surface="cel_emissive", glow=0.92)
    make_cylinder("Tier1", r_top=0.96, r_bot=1.18, depth=1.8, segs=14, bevel=0.03, mat=m_w, parent=root, loc=tpos(0, 0.9, 0), outline=0.026)
    make_cylinder("Tier2", r_top=0.78, r_bot=0.96, depth=1.5, segs=14, bevel=0.02, mat=m_r, parent=root, loc=tpos(0, 2.55, 0), outline=0.024)
    make_cylinder("Tier3", r_top=0.64, r_bot=0.78, depth=1.3, segs=14, bevel=0.02, mat=m_w, parent=root, loc=tpos(0, 3.95, 0), outline=0.022)
    make_cylinder("Gallery", r_top=0.86, r_bot=0.82, depth=0.22, segs=14, bevel=0.03, mat=m_r, parent=root, loc=tpos(0, 4.68, 0), outline=0.018)
    beacon = make_pivot("BeaconPivot", loc=tpos(0, 5.15, 0), parent=root)
    make_cylinder("LanternRoom", r_top=0.52, r_bot=0.52, depth=0.76, segs=12, bevel=0.02, mat=m_g, parent=beacon, outline=0.016)
    make_lathe("RoofCap", [(0.0, 0.36), (0.68, 0.36), (0.48, 0.66), (0.0, 0.96)], segs=12, mat=m_r, parent=beacon, outline=0.020, curve_subdiv=1)
    export_glb(os.path.join(out, "coastal_lighthouse.glb"), required_pivots=("Root", "BeaconPivot"), max_tris=9500)

    # 12.4 stone_ramp.glb — Coastal Arch Jump Ramp!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("RampStone", 0xE8D8BC, surface="cel")
    m_ar = make_cel_mat("RampArrow", 0xFFE266, surface="cel_emissive", glow=0.75)
    pts = [(-1.4, 0.0), (1.4, 0.0), (1.4, 0.85)]
    make_extruded_poly("Wedge", pts, depth=2.6, bevel=0.06, mat=m_st, parent=root, rot=(0, 0, math.pi * 0.5), outline=0.022, plane="XZ")
    make_rounded_box("BoostStrip", size=(1.6, 0.45, 0.08), bevel=0.02, mat=m_ar, parent=root, loc=tpos(0, 0.48, 0.1), rot=(-0.29, 0, 0), outline=0.0)
    export_glb(os.path.join(out, "stone_ramp.glb"), required_pivots=("Root",), max_tris=9500)

    # 12.5 sea_pine.glb — Umbrella Mediterranean Stone Pine!
    reset_scene()
    root = make_pivot("Root")
    m_tr = make_cel_mat("PineTrk", 0x82563C, surface="cel_wood")
    m_lf = make_cel_mat("PineLeaf", 0x48A85A, surface="cel_foliage", shadow_hex=0x286C44, hi_hex=0x7CD672)
    make_cylinder("Trunk", r_top=0.22, r_bot=0.34, depth=2.6, segs=10, bevel=0.02, mat=m_tr, parent=root, loc=tpos(0, 1.3, 0), outline=0.022)
    make_sphere("UmbrellaA", radius=1.45, segs=12, rings=7, mat=m_lf, parent=root, loc=tpos(0, 2.75, 0), scale=(1.2, 1.1, 0.48), outline=0.028)
    make_sphere("UmbrellaB", radius=0.95, segs=10, rings=6, mat=m_lf, parent=root, loc=tpos(0.55, 2.95, 0.3), scale=(1.1, 1.0, 0.45), outline=0.022)
    export_glb(os.path.join(out, "sea_pine.glb"), required_pivots=("Root",), max_tris=9500)

    # 12.6 star_shell.glb — Collectible Glowing Golden Sea-Star Shell!
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("SeaStar", 0xFFDC54, surface="cel_emissive", glow=0.82)
    pts = [(math.cos(math.pi * 0.5 + k * math.pi / 5) * (0.58 if k % 2 == 0 else 0.25), math.sin(math.pi * 0.5 + k * math.pi / 5) * (0.58 if k % 2 == 0 else 0.25)) for k in range(10)]
    make_extruded_poly("StarBody", pts, depth=0.24, bevel=0.07, mat=m_st, parent=root, outline=0.020, plane="XZ")
    export_glb(os.path.join(out, "star_shell.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 13. GAME_RUNNER — 《魔女掃帚飛行大冒險》 Witch's Broomstick Sky-Flight (8 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_runner():
    out = os.path.join(MODELS_ROOT, "game_runner")

    # 13.1 witch_broom.glb — Kiki-inspired Little Witch + Red Hair Bow + Black Cat on Flying Broomstick!
    # Oriented flying toward +X in Three.js (side-scroller right direction!)
    reset_scene()
    root = make_pivot("Root")
    broom = make_pivot("BroomPivot", parent=root)
    m_wd = make_cel_mat("BrmStick", 0x8C5838, surface="cel_wood")
    m_stw = make_cel_mat("BrmStraw", 0xE8C268, surface="cel")
    m_drs = make_cel_mat("WchDress", 0x3C3E66, surface="cel", shadow_hex=0x222444, hi_hex=0x64689A)
    m_skn = make_cel_mat("WchSkin", 0xF9D4B6, surface="cel_skin")
    m_hr = make_cel_mat("WchHair", 0x422C24, surface="cel")
    m_bow = make_cel_mat("WchBow", 0xE84848, surface="cel", shadow_hex=0x9E2A32, hi_hex=0xFA7A72)
    m_cat = make_cel_mat("WchCat", 0x2A2836, surface="cel")
    m_bag = make_cel_mat("WchBag", 0xC86844, surface="cel")

    # Flying wooden broomstick along X axis (-X bristles, +X tip)
    make_capsule("BroomHandle", r_bot=0.055, r_top=0.048, length=2.15, segs=10, mat=m_wd, parent=broom, loc=tpos(0.10, 0.25, 0), rot=(0, math.pi * 0.5, 0), outline=0.014)
    make_lathe("Bristles", [(0.0, 0.0), (0.34, 0.10), (0.32, 0.36), (0.14, 0.68), (0.0, 0.72)], segs=14, mat=m_stw, parent=broom, loc=tpos(-1.42, 0.25, 0), rot=(0, math.pi * 0.5, 0), outline=0.020, curve_subdiv=1)
    make_cylinder("BroomBind", r_top=0.14, r_bot=0.14, depth=0.12, segs=12, bevel=0.02, mat=m_bow, parent=broom, loc=tpos(-0.82, 0.25, 0), rot=(0, math.pi * 0.5, 0), outline=0.012)

    # Little Witch sitting sidesaddle on broom facing +X!
    witch = make_pivot("WitchPivot", loc=tpos(0.08, 0.30, 0), parent=broom)
    make_lathe("Dress", [(0.0, 0.0), (0.36, 0.04), (0.32, 0.34), (0.24, 0.64), (0.0, 0.70)], segs=14, mat=m_drs, parent=witch, outline=0.020, curve_subdiv=1)
    make_rounded_box("Satchel", size=(0.24, 0.14, 0.24), bevel=0.04, mat=m_bag, parent=witch, loc=tpos(-0.18, 0.32, 0.24), outline=0.012)
    head = make_pivot("HeadPivot", loc=tpos(0.06, 0.70, 0), rot=(0, 0, math.pi * 0.5), parent=witch)
    make_sphere("Head", radius=0.28, segs=14, rings=10, mat=m_skn, parent=head, loc=tpos(0, 0.22, 0), outline=0.018)
    make_sphere("HairBob", radius=0.31, segs=14, rings=9, mat=m_hr, parent=head, loc=tpos(0, 0.26, -0.05), scale=(1.04, 1.0, 0.96), outline=0.018)
    for tag, sx in (("L", -1), ("R", 1)):
        build_ghibli_eye(head, tag, sx * 0.10, 0.23, -0.25, r=0.048, lid_hex=0xF9D4B6, sclera=True)
    # Iconic Giant Red Ribbon Hair Bow!
    bow = make_pivot("BowPivot", loc=tpos(0, 0.52, -0.02), parent=head)
    for sx in (-1, 1):
        make_sphere(f"BowWing{sx}", radius=0.18, segs=10, rings=7, mat=m_bow, parent=bow, loc=tpos(sx * 0.20, 0.06, 0), scale=(1.25, 0.65, 1.0), rot=(0, -sx * 0.32, 0), outline=0.016)
    make_sphere("BowKnot", radius=0.08, segs=8, rings=5, mat=m_bow, parent=bow, outline=0.010)

    # Faithful Black Cat perched on the back of the broom!
    cat = make_pivot("CatPivot", loc=tpos(-0.62, 0.42, 0), parent=broom)
    make_sphere("CatBody", radius=0.16, segs=10, rings=7, mat=m_cat, parent=cat, loc=tpos(0, 0.12, 0), scale=(1.1, 0.85, 1.1), outline=0.014)
    make_sphere("CatHead", radius=0.14, segs=10, rings=7, mat=m_cat, parent=cat, loc=tpos(0.08, 0.30, 0), outline=0.014)
    for sz in (-0.08, 0.08):
        make_lathe(f"CatEar{sz}", [(0.0, 0.0), (0.05, 0.02), (0.0, 0.16)], segs=6, mat=m_cat, parent=cat, loc=tpos(0.08, 0.40, sz), outline=0.010, curve_subdiv=1)
    export_glb(os.path.join(out, "witch_broom.glb"), required_pivots=("Root", "BroomPivot", "WitchPivot", "HeadPivot", "BowPivot", "CatPivot", "LidL", "LidR"), max_tris=9500)

    # 13.2 sky_cloud_obs.glb — Low Cumulus Storm-Puff Obstacle (Jump Over!)
    reset_scene()
    root = make_pivot("Root")
    m_cl = make_cel_mat("StormCloud", 0x6E82A4, surface="cel", shadow_hex=0x3E4E72, hi_hex=0xA4B8D8)
    m_bolt = make_cel_mat("StormZap", 0xFFE254, surface="cel_emissive", glow=0.90)
    make_sphere("PuffC", radius=0.52, segs=12, rings=8, mat=m_cl, parent=root, loc=tpos(0, 0.52, 0), scale=(1.1, 0.9, 0.9), outline=0.022)
    make_sphere("PuffL", radius=0.38, segs=10, rings=6, mat=m_cl, parent=root, loc=tpos(-0.46, 0.38, 0.05), outline=0.018)
    make_sphere("PuffR", radius=0.38, segs=10, rings=6, mat=m_cl, parent=root, loc=tpos(0.46, 0.40, -0.05), outline=0.018)
    make_rounded_box("ZapMark", size=(0.14, 0.10, 0.40), bevel=0.02, mat=m_bolt, parent=root, loc=tpos(0, 0.56, 0.46), rot=(0, 0.35, 0), outline=0.010)
    export_glb(os.path.join(out, "sky_cloud_obs.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.3 clock_tower_obs.glb — Tall Red-Roofed Koriko Clock Tower Obstacle (Double-Jump!)
    reset_scene()
    root = make_pivot("Root")
    m_wl = make_cel_mat("ClkWall", 0xF2E8D2, surface="cel")
    m_rf = make_cel_mat("ClkRoof", 0xD85648, surface="cel")
    m_dl = make_cel_mat("ClkFace", 0xFFF4B8, surface="cel_emissive", glow=0.72)
    make_rounded_box("Tower", size=(0.95, 0.95, 1.55), bevel=0.06, mat=m_wl, parent=root, loc=tpos(0, 0.78, 0), outline=0.022)
    make_lathe("Roof", [(0.0, 0.0), (0.70, 0.0), (0.48, 0.36), (0.14, 0.80), (0.0, 0.90)], segs=8, mat=m_rf, parent=root, loc=tpos(0, 1.55, 0), outline=0.022, curve_subdiv=1)
    make_cylinder("ClockFace", r_top=0.28, r_bot=0.28, depth=0.08, segs=12, bevel=0.02, mat=m_dl, parent=root, loc=tpos(0, 1.15, 0.48), rot=(math.pi * 0.5, 0, 0), outline=0.012)
    export_glb(os.path.join(out, "clock_tower_obs.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.4 balloon_arch_obs.glb — High Hot-Air Balloon Obstacle (Dive Under!)
    reset_scene()
    root = make_pivot("Root")
    m_b1 = make_cel_mat("BalRed", 0xE65C52, surface="cel")
    m_b2 = make_cel_mat("BalCream", 0xFFF5D8, surface="cel")
    m_bs = make_cel_mat("BalBask", 0x8F5E3C, surface="cel_wood")
    make_sphere("Balloon", radius=0.68, segs=14, rings=9, mat=m_b1, parent=root, loc=tpos(0, 0.65, 0), scale=(1.0, 1.0, 1.15), outline=0.024)
    make_cylinder("Stripe", r_top=0.69, r_bot=0.69, depth=0.28, segs=14, bevel=0.02, mat=m_b2, parent=root, loc=tpos(0, 0.65, 0), outline=0.012)
    make_rounded_box("Basket", size=(0.36, 0.36, 0.30), bevel=0.04, mat=m_bs, parent=root, loc=tpos(0, -0.34, 0), outline=0.016)
    export_glb(os.path.join(out, "balloon_arch_obs.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.5 cloud_deck_obs.glb — Elevated Sunlit Cloud Bridge Platform (Ride On Top!)
    reset_scene()
    root = make_pivot("Root")
    m_cl = make_cel_mat("DeckCloud", 0xFFFDF6, surface="cel", shadow_hex=0xC2D6EA, hi_hex=0xFFFFFF)
    m_gd = make_cel_mat("DeckTrim", 0xFFE272, surface="cel_emissive", glow=0.45)
    for i, cx in enumerate((-0.95, 0.0, 0.95)):
        make_sphere(f"CloudPuff{i}", radius=0.58 if i == 1 else 0.46, segs=12, rings=7, mat=m_cl, parent=root, loc=tpos(cx, 0, 0), scale=(1.25, 0.95, 0.52), outline=0.020)
    make_rounded_box("GoldRibbon", size=(2.2, 0.14, 0.08), bevel=0.02, mat=m_gd, parent=root, loc=tpos(0, 0.28, 0.36), outline=0.0)
    export_glb(os.path.join(out, "cloud_deck_obs.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.6 konpeito_star.glb — Sparkling Collectible Konpeito Star Candy!
    reset_scene()
    root = make_pivot("Root")
    m_k = make_cel_mat("KonpCandy", 0xFFE054, surface="cel_emissive", glow=0.80, tint_slot="primary")
    pts = [(math.cos(math.pi * 0.5 + k * math.pi / 5) * (0.38 if k % 2 == 0 else 0.18), math.sin(math.pi * 0.5 + k * math.pi / 5) * (0.38 if k % 2 == 0 else 0.18)) for k in range(10)]
    make_extruded_poly("Candy", pts, depth=0.18, bevel=0.05, mat=m_k, parent=root, outline=0.016, plane="XZ")
    export_glb(os.path.join(out, "konpeito_star.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.7 magic_flask.glb — Glowing Witch Potion Powerup Flask!
    reset_scene()
    root = make_pivot("Root")
    m_fl = make_cel_mat("PotLiquid", 0x62E698, surface="cel_emissive", glow=0.82, tint_slot="primary")
    m_ck = make_cel_mat("PotCork", 0xB87E4E, surface="cel_wood")
    m_rg = make_cel_mat("PotRing", 0xFFE680, surface="cel")
    make_sphere("Bulb", radius=0.34, segs=12, rings=8, mat=m_fl, parent=root, loc=tpos(0, 0.0, 0), outline=0.018)
    make_cylinder("Neck", r_top=0.14, r_bot=0.16, depth=0.22, segs=10, bevel=0.02, mat=m_rg, parent=root, loc=tpos(0, 0.34, 0), outline=0.012)
    make_cylinder("Cork", r_top=0.12, r_bot=0.10, depth=0.14, segs=10, bevel=0.02, mat=m_ck, parent=root, loc=tpos(0, 0.50, 0), outline=0.012)
    export_glb(os.path.join(out, "magic_flask.glb"), required_pivots=("Root",), max_tris=9500)

    # 13.8 town_house_bg.glb — Passing Koriko Seaside Red-Roof House Parallax Silhouette!
    reset_scene()
    root = make_pivot("Root")
    m_wl = make_cel_mat("BgTownW", 0xFAF0DA, surface="cel")
    m_rf = make_cel_mat("BgTownR", 0xD85A4A, surface="cel", tint_slot="primary")
    m_wn = make_cel_mat("BgTownG", 0xFFE684, surface="cel_emissive", glow=0.55)
    make_rounded_box("Body", size=(2.2, 1.6, 2.0), bevel=0.08, mat=m_wl, parent=root, loc=tpos(0, 1.0, 0), outline=0.026)
    pts = [(-1.35, 0.0), (1.35, 0.0), (0.0, 1.05)]
    make_extruded_poly("Roof", pts, depth=1.8, bevel=0.05, mat=m_rf, parent=root, loc=tpos(0, 2.0, 0), outline=0.026, plane="XZ")
    for wx in (-0.52, 0.52):
        make_rounded_box(f"Win_{wx}", size=(0.34, 0.08, 0.44), bevel=0.02, mat=m_wn, parent=root, loc=tpos(wx, 1.15, 0.82), outline=0.0)
    export_glb(os.path.join(out, "town_house_bg.glb"), required_pivots=("Root",), max_tris=9500)


def build_all():
    build_game_blocks()
    build_game_memory()
    build_game_driver()
    build_game_runner()


if __name__ == "__main__":
    build_all()
