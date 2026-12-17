"""
KidsGames v12.0 — First 5 Toddler Games Independent Ghibli NPR Assets
Each game writes STRICTLY to its own folder with ZERO cross-game asset sharing:
  - assets/models/game_shapes/  (8 GLBs) — 《石碑古蹟拼圖》 Ancient Forest Shrine Puzzle
  - assets/models/game_sizes/   (5 GLBs) — 《森林木靈疊疊樂》 Kodama Bamboo Stream Stacking
  - assets/models/game_colors/  (5 GLBs) — 《海原海上列車》 Spirited Sea-Railway Station
  - assets/models/game_shadows/ (6 GLBs) — 《月光皮影森林》 Moonlit Lantern Shadow Theater
  - assets/models/game_bubbles/ (5 GLBs) — 《空中花園風車泡泡》 Sky Garden Bubble Pop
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
# 1. GAME_SHAPES — 《石碑古蹟拼圖》 Ancient Forest Shrine Puzzle (8 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_shapes():
    out = os.path.join(MODELS_ROOT, "game_shapes")

    # 1.1 shrine_altar.glb — Moss-draped Laputa stone altar terrace
    reset_scene()
    root = make_pivot("Root")
    m_stone = make_cel_mat("AltarStone", 0xA8B4A8, surface="cel", shadow_hex=0x6F7D7A, hi_hex=0xD4DFD2)
    m_stone_d = make_cel_mat("AltarStoneD", 0x869288, surface="cel", shadow_hex=0x566262, hi_hex=0xACB8AC)
    m_moss = make_cel_mat("AltarMoss", 0x5AB85E, surface="cel_foliage", shadow_hex=0x357E4A, hi_hex=0x90E078)
    m_gold = make_cel_mat("AltarBrass", 0xDFB158, surface="cel", shadow_hex=0x9E7538, hi_hex=0xFCE08A, spec=0.45)
    m_glow = make_cel_mat("AltarRuneGlow", 0x8CE8FF, surface="cel_emissive", glow=0.72)

    make_rounded_box("MainTerrace", size=(7.2, 4.4, 0.85), bevel=0.16, mat=m_stone, parent=root, loc=tpos(0, -0.42, -0.4), outline=0.032)
    make_rounded_box("BackWall", size=(6.4, 0.72, 2.35), bevel=0.14, mat=m_stone_d, parent=root, loc=tpos(0, 0.95, -2.1), outline=0.030)
    # Carved Laputa twin shrine pillars with golden crystal inlay
    for sx in (-1, 1):
        make_rounded_box(f"Pillar_{sx}", size=(0.76, 0.76, 2.85), bevel=0.10, mat=m_stone, parent=root, loc=tpos(sx * 3.05, 1.28, -1.9), outline=0.026)
        make_rounded_box(f"PillarCap_{sx}", size=(0.98, 0.98, 0.24), bevel=0.06, mat=m_stone_d, parent=root, loc=tpos(sx * 3.05, 2.74, -1.9), outline=0.022)
        make_sphere(f"PillarOrb_{sx}", radius=0.22, segs=10, rings=7, mat=m_glow, parent=root, loc=tpos(sx * 3.05, 3.04, -1.9), outline=0.016)
    # Ancient carved ring arch in back wall
    make_tube_arc("ShrineHalo", radius=1.55, tube_r=0.12, arc_start=0, arc_end=math.pi, segs=16, tube_segs=8, mat=m_gold, parent=root, loc=tpos(0, 1.35, -1.72), plane="XZ", outline=0.016)
    # Draping emerald moss clumps
    for i, (x, y, z, sx, sy, sz) in enumerate([
        (-2.9, 2.82, -1.8, 0.65, 0.30, 0.55), (2.9, 2.80, -1.8, 0.70, 0.32, 0.55),
        (-3.2, 0.04, 1.4, 0.95, 0.36, 0.75), (3.1, 0.05, 1.3, 1.05, 0.38, 0.80),
        (0.0, 2.15, -2.0, 1.65, 0.42, 0.65),
    ]):
        make_sphere(f"Moss_{i}", radius=1.0, segs=10, rings=7, mat=m_moss, parent=root, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.022)
    export_glb(os.path.join(out, "shrine_altar.glb"), required_pivots=("Root",), max_tris=9500)

    # 1.2 stone_guardian.glb — Friendly Laputa mossy garden automaton
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_bot = make_cel_mat("GuardStone", 0x8F9E92, surface="cel", shadow_hex=0x5D6C66, hi_hex=0xBCC8BC)
    m_bot_d = make_cel_mat("GuardJoint", 0x5D6B64, surface="cel", shadow_hex=0x3D4848, hi_hex=0x829088)
    m_moss = make_cel_mat("GuardMoss", 0x58B85C, surface="cel_foliage", shadow_hex=0x347E4A, hi_hex=0x8CE278)
    m_eye = make_cel_mat("GuardOptic", 0xFFDF70, surface="cel_emissive", glow=0.90)
    m_fl = make_cel_mat("GuardDaisy", 0xFFFDF4, surface="cel")
    m_fl_c = make_cel_mat("GuardDaisyC", 0xFFCE48, surface="cel")

    make_lathe("Torso", [(0.0, 0.08), (0.36, 0.12), (0.48, 0.45), (0.56, 0.86), (0.42, 1.08), (0.0, 1.14)], segs=14, mat=m_bot, parent=body, outline=0.024, curve_subdiv=1)
    make_sphere("ShoulderMoss", radius=0.34, segs=10, rings=7, mat=m_moss, parent=body, loc=tpos(-0.38, 0.96, 0.06), scale=(1.1, 0.9, 0.72), outline=0.018)
    # Little daisy blooming on mossy shoulder!
    make_cylinder("Stem", r_top=0.016, r_bot=0.020, depth=0.22, segs=6, bevel=0, mat=m_moss, parent=body, loc=tpos(-0.46, 1.24, 0.06), rot=(0, -0.18, 0), outline=0.0)
    make_sphere("FlowerC", radius=0.05, segs=8, rings=5, mat=m_fl_c, parent=body, loc=tpos(-0.49, 1.36, 0.07), outline=0.008)
    for k in range(5):
        a = k * math.tau / 5
        make_sphere(f"Petal{k}", radius=0.042, segs=6, rings=4, mat=m_fl, parent=body, loc=tpos(-0.49 + math.cos(a) * 0.065, 1.36 + math.sin(a) * 0.065, 0.08), outline=0.0)

    head = make_pivot("HeadPivot", loc=tpos(0, 1.14, 0), parent=body)
    make_lathe("HeadDome", [(0.0, 0.0), (0.34, 0.04), (0.38, 0.24), (0.32, 0.46), (0.18, 0.56), (0.0, 0.60)], segs=14, mat=m_bot, parent=head, outline=0.022, curve_subdiv=1)
    make_rounded_box("VisorBand", size=(0.48, 0.14, 0.18), bevel=0.03, mat=m_bot_d, parent=head, loc=tpos(0, 0.28, 0.30), outline=0.014)
    make_sphere("OpticBig", radius=0.075, segs=10, rings=7, mat=m_eye, parent=head, loc=tpos(-0.10, 0.28, 0.38), outline=0.008)
    make_sphere("OpticSmall", radius=0.048, segs=10, rings=7, mat=m_eye, parent=head, loc=tpos(0.12, 0.28, 0.38), outline=0.008)

    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.56, 0.88, 0.0), parent=body)
        make_capsule(f"Arm{tag}", r_bot=0.11, r_top=0.13, length=0.52, segs=10, mat=m_bot_d, parent=arm, loc=tpos(sx * 0.05, -0.26, 0.04), rot=(0.15, sx * 0.16, 0), outline=0.018)
    export_glb(os.path.join(out, "stone_guardian.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot"), max_tris=9500)

    # 1.3–1.8 Six distinct carved Ghibli Rune Stones!
    def build_rune(fname, kind):
        reset_scene()
        root = make_pivot("Root")
        m_body = make_cel_mat(f"Rune_{kind}", 0x6EC6E8, surface="cel", tint_slot="primary")
        m_emb = make_cel_mat(f"RuneInlay_{kind}", 0xFFE680, surface="cel_emissive", glow=0.55, tint_slot="accent")
        if kind == "circle":
            make_cylinder("Disc", r_top=0.58, r_bot=0.60, depth=0.26, segs=20, bevel=0.06, mat=m_body, parent=root, rot=(math.pi * 0.5, 0, 0), outline=0.022)
            make_tube_arc("InlayRing", radius=0.32, tube_r=0.055, segs=16, tube_segs=6, mat=m_emb, parent=root, loc=tpos(0, 0, 0.13), plane="XZ", outline=0.0)
            make_sphere("InlayDot", radius=0.12, segs=10, rings=6, mat=m_emb, parent=root, loc=tpos(0, 0, 0.14), scale=(1, 0.4, 1), outline=0.0)
        elif kind == "square":
            make_rounded_box("Slab", size=(1.04, 0.28, 1.04), bevel=0.12, mat=m_body, parent=root, outline=0.022)
            make_rounded_box("InlayDiamond", size=(0.48, 0.08, 0.48), bevel=0.04, mat=m_emb, parent=root, loc=tpos(0, 0, 0.14), rot=(0, math.pi * 0.25, 0), outline=0.0)
        elif kind == "triangle":
            pts = [(0.0, 0.66), (-0.64, -0.46), (0.64, -0.46)]
            make_extruded_poly("Prism", pts, depth=0.26, bevel=0.09, mat=m_body, parent=root, outline=0.022, plane="XZ")
            in_pts = [(0.0, 0.34), (-0.32, -0.22), (0.32, -0.22)]
            make_extruded_poly("InlayTri", in_pts, depth=0.08, bevel=0.02, mat=m_emb, parent=root, loc=tpos(0, 0, 0.14), outline=0.0, plane="XZ")
        elif kind == "star":
            pts = []
            for k in range(10):
                a = math.pi * 0.5 + k * math.pi / 5
                r = 0.68 if k % 2 == 0 else 0.32
                pts.append((math.cos(a) * r, math.sin(a) * r))
            make_extruded_poly("Star", pts, depth=0.26, bevel=0.06, mat=m_body, parent=root, outline=0.022, plane="XZ")
            make_sphere("StarCore", radius=0.18, segs=10, rings=6, mat=m_emb, parent=root, loc=tpos(0, 0, 0.14), scale=(1, 0.45, 1), outline=0.0)
        elif kind == "heart":
            pts = []
            for k in range(20):
                t = k / 20 * math.tau
                x = 16 * (math.sin(t) ** 3) * 0.038
                y = (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) * 0.038 + 0.08
                pts.append((x, y))
            make_extruded_poly("Heart", pts, depth=0.26, bevel=0.06, mat=m_body, parent=root, outline=0.022, plane="XZ")
            make_sphere("HeartCore", radius=0.16, segs=10, rings=6, mat=m_emb, parent=root, loc=tpos(0, 0.08, 0.14), scale=(1.1, 0.45, 1.0), outline=0.0)
        elif kind == "moon":
            make_tube_arc("Crescent", radius=0.44, tube_r=0.19, arc_start=math.pi * 0.30, arc_end=math.pi * 1.72, segs=16, tube_segs=8, taper_ends=0.82, mat=m_body, parent=root, loc=tpos(0.06, 0, 0), plane="XZ", outline=0.020)
            make_sphere("MoonGem", radius=0.13, segs=10, rings=6, mat=m_emb, parent=root, loc=tpos(0.24, 0.04, 0.04), outline=0.012)
        export_glb(os.path.join(out, fname), required_pivots=("Root",), max_tris=9500)

    for k in ("circle", "square", "triangle", "star", "heart", "moon"):
        build_rune(f"rune_{k}.glb", k)


# ═════════════════════════════════════════════════════════════════════════════
# 2. GAME_SIZES — 《森林木靈疊疊樂》 Kodama Bamboo Stream Stacking (5 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_sizes():
    out = os.path.join(MODELS_ROOT, "game_sizes")

    # 2.1 bamboo_clearing.glb
    reset_scene()
    root = make_pivot("Root")
    m_moss = make_cel_mat("BambMoss", 0x56BA5E, surface="cel_foliage", shadow_hex=0x307C48, hi_hex=0x8CE276)
    m_water = make_cel_mat("BambStream", 0x5CC8EC, surface="cel_water", shadow_hex=0x328AB8, hi_hex=0xA6EEFF)
    m_stalk = make_cel_mat("BambStalk", 0x6EC458, surface="cel", shadow_hex=0x3E8444, hi_hex=0xA4E478)
    m_node = make_cel_mat("BambNode", 0x458A48, surface="cel")
    m_rock = make_cel_mat("BambRock", 0x98A29C, surface="cel", shadow_hex=0x667272, hi_hex=0xC4CEC6)

    make_rounded_box("StreamBed", size=(9.5, 5.2, 0.35), bevel=0.08, mat=m_water, parent=root, loc=tpos(0, -0.22, -0.5), outline=0.0)
    make_sphere("LeftBank", radius=2.6, segs=14, rings=8, mat=m_moss, parent=root, loc=tpos(-3.6, -0.10, -0.8), scale=tscale(1.2, 0.35, 1.3), outline=0.028)
    make_sphere("RightBank", radius=2.6, segs=14, rings=8, mat=m_moss, parent=root, loc=tpos(3.6, -0.10, -0.8), scale=tscale(1.2, 0.35, 1.3), outline=0.028)
    make_sphere("BackBank", radius=3.8, segs=14, rings=8, mat=m_moss, parent=root, loc=tpos(0.0, 0.05, -2.6), scale=tscale(1.6, 0.32, 0.75), outline=0.028)

    # Tall segmented Miyazaki bamboo grove behind the clearing!
    stalks = [(-3.6, -2.2, 0.13, 0.06), (-2.8, -2.5, 0.11, -0.05), (-1.9, -2.7, 0.10, 0.04), (2.1, -2.6, 0.11, -0.05), (3.0, -2.4, 0.13, 0.04), (3.8, -2.1, 0.12, -0.06)]
    for i, (bx, bz, r, tilt) in enumerate(stalks):
        make_cylinder(f"Bamboo_{i}", r_top=r * 0.85, r_bot=r, depth=5.2, segs=10, bevel=0.01, mat=m_stalk, parent=root, loc=tpos(bx, 2.3, bz), rot=(0, tilt, 0), outline=0.018)
        for seg in range(4):
            make_cylinder(f"BNode_{i}_{seg}", r_top=r * 1.12, r_bot=r * 1.12, depth=0.08, segs=10, bevel=0.01, mat=m_node, parent=root, loc=tpos(bx + tilt * (seg * 0.9 - 1.2), 0.7 + seg * 1.1, bz), rot=(0, tilt, 0), outline=0.0)
    # Creek stepping stones
    for i, (rx, rz, rr) in enumerate([(-2.2, 0.8, 0.42), (2.3, 0.7, 0.46), (-0.8, -1.6, 0.38), (1.0, -1.7, 0.40)]):
        make_sphere(f"CreekRock{i}", radius=rr, segs=10, rings=6, mat=m_rock, parent=root, loc=tpos(rx, -0.02, rz), scale=(1.1, 0.9, 0.45), outline=0.016)
    export_glb(os.path.join(out, "bamboo_clearing.glb"), required_pivots=("Root",), max_tris=9500)

    # 2.2 kodama_spirit.glb — Iconic Pearl-White Princess Mononoke Kodama!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_kod = make_cel_mat("KodamaWhite", 0xF4F9EC, surface="cel", shadow_hex=0xB8CFC2, hi_hex=0xFFFFFF, tint_slot="primary")
    m_hole = make_cel_mat("KodamaFace", 0x242A28, surface="cel")
    m_leaf = make_cel_mat("KodamaSprout", 0x62CC5E, surface="cel_foliage", shadow_hex=0x38864C, hi_hex=0x9AF082, tint_slot="accent")

    make_lathe("Torso", [(0.0, 0.0), (0.28, 0.02), (0.34, 0.16), (0.30, 0.42), (0.20, 0.64), (0.14, 0.74), (0.0, 0.78)], segs=14, mat=m_kod, parent=body, outline=0.022, curve_subdiv=1)
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.28, 0.56, 0.02), parent=body)
        make_capsule(f"Arm{tag}", r_bot=0.065, r_top=0.075, length=0.26, segs=8, mat=m_kod, parent=arm, loc=tpos(sx * 0.05, -0.14, 0.03), rot=(0.15, sx * 0.25, 0), outline=0.016)
    head = make_pivot("HeadPivot", loc=tpos(0, 0.74, 0), rot=(0, 0.14, 0), parent=body)
    make_sphere("KodamaHead", radius=0.40, segs=16, rings=10, mat=m_kod, parent=head, loc=tpos(0, 0.34, 0), scale=(1.08, 0.92, 0.96), outline=0.024)
    # Iconic asymmetric cute Kodama eyes + round "o" mouth!
    make_sphere("EyeL", radius=0.078, segs=10, rings=7, mat=m_hole, parent=head, loc=tpos(-0.15, 0.38, 0.35), scale=(1.0, 0.45, 1.15), outline=0.0)
    make_sphere("EyeR", radius=0.064, segs=10, rings=7, mat=m_hole, parent=head, loc=tpos(0.15, 0.35, 0.35), scale=(1.0, 0.45, 1.05), outline=0.0)
    make_sphere("MouthO", radius=0.055, segs=10, rings=7, mat=m_hole, parent=head, loc=tpos(0.01, 0.20, 0.36), scale=(0.95, 0.45, 1.15), outline=0.0)
    # Sprout leaf on top
    make_capsule("SproutStem", r_bot=0.018, r_top=0.015, length=0.14, segs=6, mat=m_leaf, parent=head, loc=tpos(0, 0.76, 0), outline=0.008)
    make_sphere("SproutLeaf", radius=0.11, segs=8, rings=6, mat=m_leaf, parent=head, loc=tpos(0.09, 0.84, 0), scale=(1.4, 0.75, 0.45), rot=(0, -0.35, 0), outline=0.012)
    export_glb(os.path.join(out, "kodama_spirit.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot"), max_tris=9500)

    # 2.3 acorn_gnome.glb — Plump woodland Acorn Spirit!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_nut = make_cel_mat("AcornBody", 0xF2CA86, surface="cel", shadow_hex=0xBA8E56, hi_hex=0xFFE6B0, tint_slot="primary")
    m_cap = make_cel_mat("AcornCap", 0x8C5434, surface="cel_wood", shadow_hex=0x5B3322, hi_hex=0xB87A54, tint_slot="accent")
    m_blush = make_cel_mat("AcornBlush", 0xF4968C, surface="cel")

    make_lathe("NutBody", [(0.0, 0.0), (0.36, 0.06), (0.48, 0.32), (0.46, 0.64), (0.38, 0.86), (0.0, 0.92)], segs=16, mat=m_nut, parent=body, outline=0.024, curve_subdiv=1)
    head = make_pivot("HeadPivot", loc=tpos(0, 0.45, 0), parent=body)
    for tag, sx in (("L", -1), ("R", 1)):
        build_ghibli_eye(head, tag, sx * 0.15, 0.05, -0.45, r=0.056, lid_hex=0xF2CA86, sclera=True)
        make_sphere(f"Cheek{tag}", radius=0.058, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.25, -0.04, 0.42), scale=(1.2, 0.4, 0.72), outline=0.0)
    make_lathe("AcornBeret", [(0.0, 0.78), (0.54, 0.76), (0.56, 0.88), (0.46, 1.06), (0.24, 1.18), (0.0, 1.22)], segs=16, mat=m_cap, parent=body, outline=0.024, curve_subdiv=1)
    make_capsule("BeretTwig", r_bot=0.042, r_top=0.032, length=0.22, segs=8, mat=m_cap, parent=body, loc=tpos(0.03, 1.28, 0), rot=(0, -0.22, 0), outline=0.014)
    export_glb(os.path.join(out, "acorn_gnome.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "LidL", "LidR"), max_tris=9500)

    # 2.4 river_lantern.glb — Carved Mossy Stone Garden Lantern
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("LanternStone", 0x98A49B, surface="cel", shadow_hex=0x657270, hi_hex=0xC8D2C8, tint_slot="primary")
    m_glow = make_cel_mat("LanternCore", 0xFFE684, surface="cel_emissive", glow=0.88, tint_slot="accent")
    m_moss = make_cel_mat("LanternMoss", 0x58BA5C, surface="cel_foliage")

    make_cylinder("Base", r_top=0.40, r_bot=0.48, depth=0.24, segs=8, bevel=0.04, mat=m_st, parent=root, loc=tpos(0, 0.12, 0), outline=0.020)
    make_cylinder("Stem", r_top=0.18, r_bot=0.22, depth=0.34, segs=8, bevel=0.02, mat=m_st, parent=root, loc=tpos(0, 0.40, 0), outline=0.018)
    make_cylinder("FireBox", r_top=0.28, r_bot=0.28, depth=0.36, segs=6, bevel=0.02, mat=m_glow, parent=root, loc=tpos(0, 0.72, 0), outline=0.016)
    make_lathe("PagodaRoof", [(0.0, 0.88), (0.58, 0.86), (0.60, 0.94), (0.36, 1.12), (0.12, 1.24), (0.0, 1.32)], segs=8, mat=m_st, parent=root, outline=0.022, curve_subdiv=1)
    make_sphere("TopMoss", radius=0.18, segs=8, rings=5, mat=m_moss, parent=root, loc=tpos(-0.22, 1.06, 0.12), scale=(1.2, 0.9, 0.55), outline=0.014)
    export_glb(os.path.join(out, "river_lantern.glb"), required_pivots=("Root",), max_tris=9500)

    # 2.5 moss_pedestal.glb — Mossy River Stone Stacking Pedestal
    reset_scene()
    root = make_pivot("Root")
    m_rock = make_cel_mat("PedRock", 0x9AA4A0, surface="cel", shadow_hex=0x657274, hi_hex=0xC8D2CE)
    m_moss = make_cel_mat("PedMoss", 0x62C462, surface="cel_foliage", shadow_hex=0x388850, hi_hex=0x9CE880)
    m_ring = make_cel_mat("PedRing", 0xFFE680, surface="cel_emissive", glow=0.55)

    make_cylinder("RockDisk", r_top=0.88, r_bot=1.02, depth=0.34, segs=16, bevel=0.08, mat=m_rock, parent=root, loc=tpos(0, 0.17, 0), outline=0.024)
    make_cylinder("MossTop", r_top=0.82, r_bot=0.86, depth=0.10, segs=16, bevel=0.04, mat=m_moss, parent=root, loc=tpos(0, 0.36, 0), outline=0.018)
    make_tube_arc("GoldRing", radius=0.62, tube_r=0.032, segs=16, tube_segs=6, mat=m_ring, parent=root, loc=tpos(0, 0.42, 0), plane="XY", outline=0.0)
    export_glb(os.path.join(out, "moss_pedestal.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 3. GAME_COLORS — 《海原海上列車》 Spirited Sea-Railway Station (5 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_colors():
    out = os.path.join(MODELS_ROOT, "game_colors")

    # 3.1 sea_station.glb — Iconic Spirited Away shallow-sea station!
    reset_scene()
    root = make_pivot("Root")
    m_sea = make_cel_mat("SeaWater", 0x4EC2EC, surface="cel_water", shadow_hex=0x2B8BC0, hi_hex=0xA2EEFF)
    m_wood = make_cel_mat("StWood", 0x8F6444, surface="cel_wood", shadow_hex=0x5D3E2E, hi_hex=0xBC8C66)
    m_rail = make_cel_mat("StRail", 0x6A7886, surface="cel", spec=0.45)
    m_wall = make_cel_mat("StPlaster", 0xFAF2E0, surface="cel", shadow_hex=0xC8BFAE, hi_hex=0xFFFDF6)
    m_roof = make_cel_mat("StRoof", 0x468C98, surface="cel", shadow_hex=0x2B5E6C, hi_hex=0x74BAC2)
    m_lamp = make_cel_mat("StLamp", 0xFFE582, surface="cel_emissive", glow=0.85)

    # Expansive shallow turquoise sea plane
    make_rounded_box("ShallowSea", size=(24.0, 12.0, 0.16), bevel=0.02, mat=m_sea, parent=root, loc=tpos(0, -0.10, -0.5), outline=0.0)
    # Submerged railway sleepers & twin tracks skimming the water!
    for i in range(13):
        tx = -6.0 + i * 1.0
        make_rounded_box(f"Sleeper_{i}", size=(0.18, 1.35, 0.08), bevel=0.015, mat=m_wood, parent=root, loc=tpos(tx, -0.01, -0.55), outline=0.0)
    for rz in (-0.98, -0.12):
        make_rounded_box(f"Rail_{rz:.2f}", size=(14.0, 0.08, 0.08), bevel=0.01, mat=m_rail, parent=root, loc=tpos(0, 0.05, rz), outline=0.010)
    # Quaint wooden sea platform & waiting shelter behind track
    make_rounded_box("Platform", size=(7.2, 1.8, 0.36), bevel=0.06, mat=m_wood, parent=root, loc=tpos(0, 0.18, -2.3), outline=0.024)
    make_rounded_box("ShelterWall", size=(3.2, 0.24, 1.85), bevel=0.04, mat=m_wall, parent=root, loc=tpos(-1.4, 1.25, -2.9), outline=0.022)
    make_rounded_box("ShelterRoof", size=(3.9, 1.85, 0.22), bevel=0.05, mat=m_roof, parent=root, loc=tpos(-1.4, 2.24, -2.3), rot=(0.12, 0, 0), outline=0.022)
    for px in (-2.9, 0.1):
        make_cylinder(f"ShelPost_{px}", r_top=0.08, r_bot=0.09, depth=1.9, segs=8, bevel=0.01, mat=m_wood, parent=root, loc=tpos(px, 1.25, -1.6), outline=0.014)
    # Vintage station lamp post
    make_cylinder("LampPole", r_top=0.06, r_bot=0.08, depth=2.3, segs=8, bevel=0.01, mat=m_rail, parent=root, loc=tpos(2.4, 1.45, -1.9), outline=0.014)
    make_sphere("LampGlobe", radius=0.22, segs=10, rings=7, mat=m_lamp, parent=root, loc=tpos(2.4, 2.68, -1.9), outline=0.014)
    export_glb(os.path.join(out, "sea_station.glb"), required_pivots=("Root",), max_tris=9500)

    # 3.2 sea_loco.glb — Iconic Crimson & Cream Ghibli Sea-Rail Tram Locomotive
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_low = make_cel_mat("LocoRed", 0xD95848, surface="cel", shadow_hex=0x963834, hi_hex=0xF5846C, tint_slot="primary")
    m_up = make_cel_mat("LocoCream", 0xFBF3DF, surface="cel", shadow_hex=0xCEC6B4, hi_hex=0xFFFFFF)
    m_roof = make_cel_mat("LocoRoof", 0x7A8892, surface="cel", shadow_hex=0x4E5B68, hi_hex=0xA4B2BC)
    m_win = make_cel_mat("LocoWin", 0x90E2FF, surface="cel", shadow_hex=0x58A6D4, hi_hex=0xD8F8FF, spec=0.65)
    m_gold = make_cel_mat("LocoLamp", 0xFFE582, surface="cel_emissive", glow=0.90)
    m_dark = make_cel_mat("LocoWheel", 0x423A38, surface="cel")

    make_rounded_box("HullLower", size=(2.25, 1.10, 0.56), bevel=0.10, mat=m_low, parent=body, loc=tpos(0, 0.50, 0), outline=0.022)
    make_rounded_box("CabinUpper", size=(2.16, 1.04, 0.62), bevel=0.10, mat=m_up, parent=body, loc=tpos(0, 1.02, 0), outline=0.022)
    make_rounded_box("RoofCap", size=(2.28, 1.12, 0.22), bevel=0.09, mat=m_roof, parent=body, loc=tpos(0, 1.38, 0), outline=0.020)
    # Panoramic side & front windows
    for wx in (-0.65, 0.0, 0.65):
        make_rounded_box(f"SideWin_{wx}", size=(0.44, 1.08, 0.38), bevel=0.04, mat=m_win, parent=body, loc=tpos(wx, 1.02, 0), outline=0.012)
    make_rounded_box("FrontWin", size=(0.12, 0.78, 0.40), bevel=0.03, mat=m_win, parent=body, loc=tpos(1.06, 1.02, 0), outline=0.012)
    # Glowing brass front cyclops headlamp!
    make_cylinder("HeadlampRim", r_top=0.16, r_bot=0.16, depth=0.16, segs=12, bevel=0.02, mat=m_roof, parent=body, loc=tpos(1.12, 0.58, 0), rot=(0, math.pi * 0.5, 0), outline=0.014)
    make_sphere("HeadlampLens", radius=0.13, segs=10, rings=7, mat=m_gold, parent=body, loc=tpos(1.18, 0.58, 0), outline=0.0)
    # Roof diamond pantograph
    panto = make_pivot("PantographPivot", loc=tpos(0, 1.50, 0), parent=body)
    make_rounded_box("PantoArmA", size=(0.68, 0.06, 0.06), bevel=0.01, mat=m_dark, parent=panto, loc=tpos(0, 0.20, 0), rot=(0, 0.45, 0), outline=0.010)
    make_rounded_box("PantoArmB", size=(0.68, 0.06, 0.06), bevel=0.01, mat=m_dark, parent=panto, loc=tpos(0, 0.20, 0), rot=(0, -0.45, 0), outline=0.010)
    make_rounded_box("PantoBar", size=(0.14, 0.82, 0.05), bevel=0.01, mat=m_dark, parent=panto, loc=tpos(0, 0.42, 0), outline=0.010)
    # Wheels
    for tag, wx in (("WheelF", 0.65), ("WheelR", -0.65)):
        wp = make_pivot(tag, loc=tpos(wx, 0.20, 0), parent=body)
        for wz in (-0.48, 0.48):
            make_cylinder(f"{tag}_{wz}", r_top=0.20, r_bot=0.20, depth=0.12, segs=12, bevel=0.02, mat=m_dark, parent=wp, loc=tpos(0, 0, wz), rot=(math.pi * 0.5, 0, 0), outline=0.014)
    export_glb(os.path.join(out, "sea_loco.glb"), required_pivots=("Root", "BodyPivot", "PantographPivot", "WheelF", "WheelR"), max_tris=9500)

    # 3.3 sea_coach.glb — Color-Tinted Vintage Sea-Rail Passenger Coach
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_col = make_cel_mat("CoachBand", 0x56B8E6, surface="cel", tint_slot="primary")
    m_up = make_cel_mat("CoachCream", 0xFBF3DF, surface="cel", shadow_hex=0xCEC6B4, hi_hex=0xFFFFFF)
    m_roof = make_cel_mat("CoachRoof", 0x86929C, surface="cel")
    m_win = make_cel_mat("CoachWin", 0xFFE898, surface="cel_emissive", glow=0.45)
    m_dark = make_cel_mat("CoachWheel", 0x423A38, surface="cel")

    make_rounded_box("CoachLower", size=(2.05, 1.06, 0.56), bevel=0.09, mat=m_col, parent=body, loc=tpos(0, 0.50, 0), outline=0.022)
    make_rounded_box("CoachUpper", size=(1.98, 1.00, 0.58), bevel=0.09, mat=m_up, parent=body, loc=tpos(0, 1.00, 0), outline=0.022)
    make_rounded_box("CoachRoof", size=(2.10, 1.08, 0.20), bevel=0.08, mat=m_roof, parent=body, loc=tpos(0, 1.36, 0), outline=0.020)
    for wx in (-0.60, 0.0, 0.60):
        make_rounded_box(f"CWin_{wx}", size=(0.40, 1.04, 0.34), bevel=0.04, mat=m_win, parent=body, loc=tpos(wx, 1.00, 0), outline=0.012)
    # Roof badge crest
    make_sphere("ColorJewel", radius=0.22, segs=12, rings=8, mat=m_col, parent=body, loc=tpos(0, 1.56, 0), scale=(1.2, 0.85, 0.72), outline=0.016)
    for tag, wx in (("WheelF", 0.58), ("WheelR", -0.58)):
        wp = make_pivot(tag, loc=tpos(wx, 0.19, 0), parent=body)
        for wz in (-0.46, 0.46):
            make_cylinder(f"{tag}_{wz}", r_top=0.19, r_bot=0.19, depth=0.12, segs=12, bevel=0.02, mat=m_dark, parent=wp, loc=tpos(0, 0, wz), rot=(math.pi * 0.5, 0, 0), outline=0.014)
    export_glb(os.path.join(out, "sea_coach.glb"), required_pivots=("Root", "BodyPivot", "WheelF", "WheelR"), max_tris=9500)

    # 3.4 traveler_sprite.glb — Cute Cloaked Sea-Station Passenger Sprite!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_cloak = make_cel_mat("TravCloak", 0xE86858, surface="cel", tint_slot="primary")
    m_face = make_cel_mat("TravFace", 0xFFF5E2, surface="cel_skin")
    m_case = make_cel_mat("TravCase", 0x9C6842, surface="cel_wood", tint_slot="accent")
    m_blush = make_cel_mat("TravBlush", 0xF59894, surface="cel")

    make_lathe("Cloak", [(0.0, 0.0), (0.38, 0.04), (0.42, 0.28), (0.34, 0.62), (0.24, 0.82), (0.0, 0.88)], segs=14, mat=m_cloak, parent=body, outline=0.022, curve_subdiv=1)
    head = make_pivot("HeadPivot", loc=tpos(0, 0.82, 0), parent=body)
    make_sphere("Head", radius=0.30, segs=14, rings=10, mat=m_face, parent=head, loc=tpos(0, 0.22, 0.02), outline=0.020)
    make_lathe("Beret", [(0.0, 0.36), (0.36, 0.34), (0.38, 0.46), (0.24, 0.56), (0.0, 0.58)], segs=14, mat=m_cloak, parent=head, outline=0.018, curve_subdiv=1)
    make_sphere("BeretPom", radius=0.08, segs=8, rings=6, mat=m_face, parent=head, loc=tpos(0, 0.62, 0), outline=0.012)
    for tag, sx in (("L", -1), ("R", 1)):
        build_ghibli_eye(head, tag, sx * 0.11, 0.23, -0.28, r=0.052, lid_hex=0xFFF5E2, sclera=True)
        make_sphere(f"Cheek{tag}", radius=0.048, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.19, 0.16, 0.25), scale=(1.2, 0.4, 0.72), outline=0.0)
    case = make_pivot("SuitcasePivot", loc=tpos(0.42, 0.24, 0.08), parent=body)
    make_rounded_box("Suitcase", size=(0.30, 0.14, 0.22), bevel=0.03, mat=m_case, parent=case, outline=0.014)
    export_glb(os.path.join(out, "traveler_sprite.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "SuitcasePivot", "LidL", "LidR"), max_tris=9500)

    # 3.5 sea_buoy.glb — Floating Maritime Signal Buoy
    reset_scene()
    root = make_pivot("Root")
    m_r = make_cel_mat("BuoyRed", 0xE25648, surface="cel", tint_slot="primary")
    m_w = make_cel_mat("BuoyCream", 0xFFF7E4, surface="cel")
    m_g = make_cel_mat("BuoyBeacon", 0xFFE684, surface="cel_emissive", glow=0.88)

    make_lathe("Float", [(0.0, -0.10), (0.34, 0.0), (0.38, 0.16), (0.28, 0.34), (0.0, 0.38)], segs=14, mat=m_r, parent=root, outline=0.018, curve_subdiv=1)
    make_cylinder("Mast", r_top=0.09, r_bot=0.14, depth=0.45, segs=10, bevel=0.01, mat=m_w, parent=root, loc=tpos(0, 0.56, 0), outline=0.014)
    make_sphere("Beacon", radius=0.14, segs=10, rings=7, mat=m_g, parent=root, loc=tpos(0, 0.88, 0), outline=0.012)
    export_glb(os.path.join(out, "sea_buoy.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 4. GAME_SHADOWS — 《月光皮影森林》 Moonlit Lantern Shadow Theater (6 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_shadows():
    out = os.path.join(MODELS_ROOT, "game_shadows")

    # 4.1 shadow_theater.glb — Carved Cedar & Warm Washi Paper Proscenium Stage!
    reset_scene()
    root = make_pivot("Root")
    m_wood = make_cel_mat("ThWood", 0x7A4E34, surface="cel_wood", shadow_hex=0x4B2F22, hi_hex=0xA67452)
    m_roof = make_cel_mat("ThRoof", 0x3D6270, surface="cel", shadow_hex=0x233D4C, hi_hex=0x64909C)
    m_washi = make_cel_mat("ThWashi", 0xFFF6D6, surface="cel_emissive", glow=0.42)
    m_lant = make_cel_mat("ThLantern", 0xFFAE42, surface="cel_emissive", glow=0.85)
    m_floor = make_cel_mat("ThFloor", 0x9C6C48, surface="cel_wood")

    # Warm glowing shoji backdrop screen
    make_rounded_box("WashiScreen", size=(4.8, 0.14, 3.0), bevel=0.04, mat=m_washi, parent=root, loc=tpos(0, 1.85, -1.6), outline=0.016)
    # Ornate carved wooden stage apron + side pillars + curving Miyazaki eaves
    make_rounded_box("StageApron", size=(6.6, 2.8, 0.42), bevel=0.08, mat=m_floor, parent=root, loc=tpos(0, 0.16, -0.5), outline=0.024)
    for sx in (-1, 1):
        make_cylinder(f"Post_{sx}", r_top=0.16, r_bot=0.19, depth=3.35, segs=10, bevel=0.02, mat=m_wood, parent=root, loc=tpos(sx * 2.65, 1.95, -1.45), outline=0.020)
        # Hanging festival paper lantern!
        make_sphere(f"Lantern_{sx}", radius=0.28, segs=12, rings=8, mat=m_lant, parent=root, loc=tpos(sx * 2.95, 2.85, -0.95), scale=(0.95, 0.95, 1.25), outline=0.018)
        make_cylinder(f"LantCapT_{sx}", r_top=0.14, r_bot=0.16, depth=0.08, segs=10, bevel=0.01, mat=m_wood, parent=root, loc=tpos(sx * 2.95, 3.22, -0.95), outline=0.010)
    make_rounded_box("TopBeam", size=(6.3, 0.56, 0.30), bevel=0.06, mat=m_wood, parent=root, loc=tpos(0, 3.55, -1.40), outline=0.022)
    make_rounded_box("CurvedEave", size=(6.8, 1.25, 0.24), bevel=0.06, mat=m_roof, parent=root, loc=tpos(0, 3.82, -1.35), rot=(0.14, 0, 0), outline=0.024)
    export_glb(os.path.join(out, "shadow_theater.glb"), required_pivots=("Root",), max_tris=9500)

    # 4.2 forest_totoro.glb — Iconic Forest Spirit with Leaf Umbrella (Unmistakable Silhouette!)
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_fur = make_cel_mat("ShTotFur", 0x7A8E98, surface="cel", shadow_hex=0x4E6070, hi_hex=0xACBEC6)
    m_bel = make_cel_mat("ShTotBel", 0xF5EFE0, surface="cel")
    m_umb = make_cel_mat("ShTotLeaf", 0x4CB85C, surface="cel_foliage")
    m_stem = make_cel_mat("ShTotStem", 0x5C402C, surface="cel_wood")

    make_lathe("Body", [(0.0, 0.0), (0.45, 0.04), (0.68, 0.34), (0.64, 0.82), (0.46, 1.22), (0.28, 1.34), (0.0, 1.38)], segs=18, mat=m_fur, parent=body, outline=0.024, curve_subdiv=2)
    make_sphere("Belly", radius=0.52, segs=14, rings=9, mat=m_bel, parent=body, loc=tpos(0, 0.56, 0.30), scale=(0.95, 0.72, 1.02), outline=0.0)
    head = make_pivot("HeadPivot", loc=tpos(0, 1.16, 0), parent=body)
    m_nose = make_cel_mat("ShTotNose", 0x352B28, surface="cel")
    make_sphere("Nose", radius=0.06, segs=8, rings=6, mat=m_nose, parent=head, loc=tpos(0, -0.02, 0.48), scale=(1.3, 0.7, 0.7), outline=0.0)
    for tag, sx in (("L", -1), ("R", 1)):
        make_lathe(f"Ear{tag}", [(0.0, 0.0), (0.10, 0.04), (0.11, 0.26), (0.03, 0.46), (0.0, 0.50)], segs=10, mat=m_fur, parent=head, loc=tpos(sx * 0.26, 0.16, 0), rot=(0, sx * 0.16, 0), outline=0.018, curve_subdiv=2)
        build_ghibli_eye(head, tag, sx * 0.17, 0.04, -0.45, r=0.062, lid_hex=0x7A8E98, sclera=True)
        make_capsule(f"Arm{tag}", r_bot=0.12, r_top=0.14, length=0.36, segs=8, mat=m_fur, parent=body, loc=tpos(sx * 0.58, 0.84, 0.08), rot=(0.2, sx * 0.3, 0), outline=0.018)
    # Tall held leaf umbrella -> makes silhouette INSTANTLY recognizable!
    make_cylinder("UmbHandle", r_top=0.032, r_bot=0.036, depth=1.50, segs=8, bevel=0, mat=m_stem, parent=body, loc=tpos(0.56, 1.28, 0.10), rot=(0, -0.14, 0), outline=0.012)
    make_lathe("UmbCanopy", [(0.0, 0.30), (0.45, 0.24), (0.85, 0.06), (0.94, -0.04), (0.0, 0.06)], segs=18, mat=m_umb, parent=body, loc=tpos(0.45, 1.92, 0.10), rot=(0, -0.14, 0), outline=0.022, curve_subdiv=2)
    export_glb(os.path.join(out, "forest_totoro.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "LidL", "LidR"), max_tris=9500)

    # 4.3 witch_cat.glb — Slender Sitting Witch's Black Cat with Tall Ears & Red Bow!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_blk = make_cel_mat("CatFur", 0x353242, surface="cel", shadow_hex=0x1D1B28, hi_hex=0x5D5872)
    m_bow = make_cel_mat("CatBow", 0xE6484C, surface="cel", shadow_hex=0x9E2B34, hi_hex=0xFA7878)
    m_in = make_cel_mat("CatEarIn", 0x9B6678, surface="cel")

    make_lathe("Body", [(0.0, 0.0), (0.28, 0.04), (0.34, 0.26), (0.26, 0.64), (0.18, 0.88), (0.0, 0.94)], segs=14, mat=m_blk, parent=body, outline=0.020, curve_subdiv=1)
    # Red neck ribbon & bow
    make_tube_arc("Collar", radius=0.20, tube_r=0.045, segs=12, tube_segs=6, mat=m_bow, parent=body, loc=tpos(0, 0.84, 0), plane="XY", outline=0.012)
    for sx in (-1, 1):
        make_sphere(f"Bow_{sx}", radius=0.11, segs=8, rings=6, mat=m_bow, parent=body, loc=tpos(sx * 0.12, 0.80, 0.21), scale=(1.2, 0.65, 0.85), outline=0.012)
    head = make_pivot("HeadPivot", loc=tpos(0, 0.92, 0.02), parent=body)
    make_sphere("Head", radius=0.31, segs=14, rings=10, mat=m_blk, parent=head, loc=tpos(0, 0.24, 0), scale=(1.04, 0.95, 0.96), outline=0.020)
    for tag, sx in (("L", -1), ("R", 1)):
        make_lathe(f"Ear{tag}", [(0.0, 0.0), (0.12, 0.02), (0.13, 0.26), (0.05, 0.56), (0.0, 0.62)], segs=10, mat=m_blk, parent=head, loc=tpos(sx * 0.19, 0.44, -0.02), rot=(0, sx * 0.16, 0), outline=0.018, curve_subdiv=1)
        make_sphere(f"EarIn{tag}", radius=0.06, segs=8, rings=5, mat=m_in, parent=head, loc=tpos(sx * 0.20, 0.60, 0.06), scale=(0.8, 0.4, 2.2), outline=0.0)
        build_ghibli_eye(head, tag, sx * 0.12, 0.26, -0.28, r=0.072, lid_hex=0x353242, sclera=True)
    # Tall curving question-mark tail -> iconic cat silhouette!
    tail = make_pivot("TailPivot", loc=tpos(0.20, 0.16, -0.18), parent=body)
    make_tube_arc("TailArc", radius=0.46, tube_r=0.065, arc_start=-0.35, arc_end=math.pi * 0.92, segs=14, tube_segs=6, mat=m_blk, parent=tail, loc=tpos(0.32, 0.48, 0), plane="XZ", outline=0.016)
    export_glb(os.path.join(out, "witch_cat.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)

    # 4.4 aviator_pig.glb — Porco-inspired Dashing Pilot Pig with Goggles & Flying Scarf!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_pig = make_cel_mat("PigSkin", 0xF5B5A8, surface="cel_skin", shadow_hex=0xC88078, hi_hex=0xFFDCD2)
    m_coat = make_cel_mat("PigJacket", 0xD64C44, surface="cel", shadow_hex=0x942D30, hi_hex=0xF57A6C)
    m_helm = make_cel_mat("PigHelmet", 0x7A4E34, surface="cel_wood")
    m_gogg = make_cel_mat("PigGoggle", 0x8CE2FF, surface="cel", spec=0.75)
    m_brass = make_cel_mat("PigBrass", 0xE6B854, surface="cel", spec=0.55)
    m_scarf = make_cel_mat("PigScarf", 0xFFFBF0, surface="cel")

    make_lathe("Jacket", [(0.0, 0.0), (0.42, 0.04), (0.50, 0.36), (0.44, 0.72), (0.30, 0.88), (0.0, 0.92)], segs=14, mat=m_coat, parent=body, outline=0.022, curve_subdiv=1)
    # Fluttering white pilot scarf!
    scarf = make_pivot("ScarfPivot", loc=tpos(0, 0.84, 0), parent=body)
    make_tube_arc("ScarfCollar", radius=0.32, tube_r=0.085, segs=12, tube_segs=6, mat=m_scarf, parent=scarf, plane="XY", outline=0.014)
    make_rounded_box("ScarfTail", size=(0.68, 0.12, 0.22), bevel=0.04, mat=m_scarf, parent=scarf, loc=tpos(0.55, 0.02, -0.06), rot=(0, -0.18, 0), outline=0.016)

    head = make_pivot("HeadPivot", loc=tpos(0, 0.88, 0), parent=body)
    make_sphere("Head", radius=0.40, segs=14, rings=10, mat=m_pig, parent=head, loc=tpos(0, 0.30, 0), scale=(1.08, 0.96, 0.94), outline=0.022)
    make_sphere("Helmet", radius=0.43, segs=14, rings=9, mat=m_helm, parent=head, loc=tpos(0, 0.36, -0.05), scale=(1.06, 1.0, 0.92), outline=0.022)
    # Iconic round pig snout + brass aviator goggles on forehead!
    make_cylinder("Snout", r_top=0.16, r_bot=0.18, depth=0.22, segs=12, bevel=0.04, mat=m_pig, parent=head, loc=tpos(0, 0.22, 0.38), rot=(math.pi * 0.5, 0, 0), scale=(1.2, 0.9, 1.0), outline=0.016)
    for tag, sx in (("L", -1), ("R", 1)):
        make_sphere(f"Ear{tag}", radius=0.18, segs=10, rings=7, mat=m_pig, parent=head, loc=tpos(sx * 0.42, 0.42, 0.04), scale=(1.1, 0.45, 0.72), rot=(0, sx * 0.4, 0), outline=0.016)
        make_cylinder(f"GogRim{tag}", r_top=0.13, r_bot=0.13, depth=0.10, segs=12, bevel=0.02, mat=m_brass, parent=head, loc=tpos(sx * 0.16, 0.52, 0.32), rot=(math.pi * 0.5, 0, 0), outline=0.012)
        make_sphere(f"GogLens{tag}", radius=0.10, segs=10, rings=6, mat=m_gogg, parent=head, loc=tpos(sx * 0.16, 0.52, 0.36), scale=(1, 0.4, 1), outline=0.0)
        build_ghibli_eye(head, tag, sx * 0.16, 0.32, -0.35, r=0.052, lid_hex=0xF5B5A8, sclera=True)
    export_glb(os.path.join(out, "aviator_pig.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ScarfPivot", "LidL", "LidR"), max_tris=9500)

    # 4.5 soot_sprite.glb — Iconic Fuzzy Star-Spiky Susuwatari Holding Konpeito Candy!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0.62, 0), parent=root)
    m_soot = make_cel_mat("SootFluff", 0x2A262A, surface="cel", shadow_hex=0x161418, hi_hex=0x4E4852)
    m_candy = make_cel_mat("Konpeito", 0xFF88B4, surface="cel_emissive", glow=0.45)

    make_sphere("Core", radius=0.46, segs=14, rings=10, mat=m_soot, parent=body, outline=0.020)
    # 12 fuzzy radiating tufts for unmistakable spiky silhouette!
    for i in range(12):
        a = i * math.tau / 12
        make_cylinder(f"Spike{i}", r_top=0.02, r_bot=0.15, depth=0.34, segs=8, bevel=0.01, mat=m_soot, parent=body, loc=tpos(math.cos(a) * 0.48, math.sin(a) * 0.48, (i % 2 - 0.5) * 0.12), rot=(0, a - math.pi * 0.5, 0), outline=0.014)
    head = make_pivot("HeadPivot", parent=body)
    for tag, sx in (("L", -1), ("R", 1)):
        build_ghibli_eye(head, tag, sx * 0.16, 0.06, -0.44, r=0.105, lid_hex=0x2A262A, sclera=True)
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.42, 0.10, 0.05), parent=body)
        make_capsule(f"Arm{tag}", r_bot=0.032, r_top=0.032, length=0.48, segs=6, mat=m_soot, parent=arm, loc=tpos(sx * 0.02, 0.24, 0), rot=(0, -sx * 0.35, 0), outline=0.010)
        make_capsule(f"Leg{tag}", r_bot=0.032, r_top=0.032, length=0.32, segs=6, mat=m_soot, parent=body, loc=tpos(sx * 0.18, -0.48, 0), outline=0.010)
    # Bright star-candy held proudly overhead!
    pts = [(math.cos(math.pi * 0.5 + k * math.pi / 5) * (0.28 if k % 2 == 0 else 0.13), math.sin(math.pi * 0.5 + k * math.pi / 5) * (0.28 if k % 2 == 0 else 0.13)) for k in range(10)]
    make_extruded_poly("CandyStar", pts, depth=0.16, bevel=0.04, mat=m_candy, parent=body, loc=tpos(0, 0.80, 0.05), outline=0.016, plane="XZ")
    export_glb(os.path.join(out, "soot_sprite.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "LidL", "LidR"), max_tris=9500)

    # 4.6 sky_dragon.glb — Flowing Haku-inspired Jade River Spirit Dragon!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_scale = make_cel_mat("DragWhite", 0xF5FAF8, surface="cel", shadow_hex=0xB8D0D4, hi_hex=0xFFFFFF)
    m_mane = make_cel_mat("DragJade", 0x42B5A4, surface="cel", shadow_hex=0x257474, hi_hex=0x7AE4CE)
    m_horn = make_cel_mat("DragHorn", 0xE6C274, surface="cel")

    # Sinuous S-curved coiled dragon body (distinct vertical dragon silhouette!)
    seg_pts = [(-0.55, 0.22, -0.10, 0.15), (-0.28, 0.38, 0.02, 0.20), (0.12, 0.48, 0.08, 0.23), (0.42, 0.72, 0.04, 0.22), (0.24, 1.02, 0.02, 0.21), (-0.08, 1.24, 0.04, 0.20)]
    for i, (x, y, z, r) in enumerate(seg_pts):
        make_sphere(f"Coil{i}", radius=r, segs=10, rings=7, mat=m_scale, parent=body, loc=tpos(x, y, z), scale=(1.25, 0.95, 1.05), outline=0.018)
        make_sphere(f"Mane{i}", radius=r * 0.72, segs=8, rings=5, mat=m_mane, parent=body, loc=tpos(x - 0.12, y + 0.12, z - 0.06), outline=0.014)
    head = make_pivot("HeadPivot", loc=tpos(-0.10, 1.42, 0.06), parent=body)
    make_sphere("Snout", radius=0.24, segs=12, rings=8, mat=m_scale, parent=head, loc=tpos(0.16, 0.06, 0.12), scale=(1.45, 0.95, 0.82), outline=0.020)
    make_sphere("Crest", radius=0.22, segs=10, rings=7, mat=m_mane, parent=head, loc=tpos(-0.14, 0.14, -0.02), scale=(1.2, 0.9, 1.0), outline=0.018)
    for tag, sx in (("L", -1), ("R", 1)):
        make_capsule(f"Horn{tag}", r_bot=0.04, r_top=0.016, length=0.40, segs=8, mat=m_horn, parent=head, loc=tpos(-0.08 + sx * 0.08, 0.34, -0.04), rot=(-0.25, sx * 0.28, 0), outline=0.012)
        make_tube_arc(f"Whisker{tag}", radius=0.28, tube_r=0.018, arc_start=0, arc_end=math.pi * 0.8, segs=8, tube_segs=5, mat=m_mane, parent=head, loc=tpos(0.32, 0.0, sx * 0.16), plane="XZ", outline=0.0)
        build_ghibli_eye(head, tag, 0.12 + sx * 0.12, 0.14, -0.26, r=0.052, lid_hex=0xF5FAF8, sclera=True)
    tail = make_pivot("TailPivot", loc=tpos(-0.66, 0.22, -0.10), parent=body)
    make_sphere("TailPlume", radius=0.24, segs=10, rings=7, mat=m_mane, parent=tail, loc=tpos(-0.18, 0.04, 0), scale=(1.4, 0.7, 0.9), outline=0.018)
    export_glb(os.path.join(out, "sky_dragon.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 5. GAME_BUBBLES — 《空中花園風車泡泡》 Sky Garden Bubble Pop (5 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_bubbles():
    out = os.path.join(MODELS_ROOT, "game_bubbles")

    # 5.1 sky_fountain.glb — Floating Laputa Sunlit Stone Garden Terrace & Fountain
    reset_scene()
    root = make_pivot("Root")
    m_st = make_cel_mat("FntStone", 0xECE4D2, surface="cel", shadow_hex=0xB8AE9E, hi_hex=0xFFFDF5)
    m_wat = make_cel_mat("FntWater", 0x58CEEC, surface="cel_water", shadow_hex=0x3292C0, hi_hex=0xA6F2FF)
    m_ivy = make_cel_mat("FntIvy", 0x58BC5E, surface="cel_foliage", shadow_hex=0x32824A, hi_hex=0x90E67A)
    m_rose = make_cel_mat("FntRose", 0xFF7B88, surface="cel")

    make_cylinder("Terrace", r_top=3.8, r_bot=3.1, depth=0.72, segs=20, bevel=0.10, mat=m_st, parent=root, loc=tpos(0, -0.36, 0), outline=0.032)
    make_cylinder("BasinRim", r_top=1.65, r_bot=1.55, depth=0.48, segs=18, bevel=0.06, mat=m_st, parent=root, loc=tpos(0, 0.24, -0.6), outline=0.024)
    make_cylinder("BasinWater", r_top=1.42, r_bot=1.42, depth=0.12, segs=18, bevel=0.01, mat=m_wat, parent=root, loc=tpos(0, 0.44, -0.6), outline=0.0)
    make_lathe("TierSpire", [(0.0, 0.35), (0.34, 0.40), (0.24, 0.92), (0.72, 1.05), (0.68, 1.18), (0.18, 1.25), (0.24, 1.65), (0.0, 1.82)], segs=14, mat=m_st, parent=root, loc=tpos(0, 0, -0.6), outline=0.022, curve_subdiv=1)
    # Lush garden rose bushes flanking terrace
    for sx in (-1, 1):
        make_sphere(f"Bush_{sx}", radius=0.88, segs=10, rings=7, mat=m_ivy, parent=root, loc=tpos(sx * 2.55, 0.42, -0.4), scale=(1.1, 0.9, 0.8), outline=0.022)
        for k in range(3):
            make_sphere(f"Rose_{sx}_{k}", radius=0.12, segs=8, rings=5, mat=m_rose, parent=root, loc=tpos(sx * (2.25 + k * 0.28), 0.72 + (k % 2) * 0.18, 0.25 - k * 0.18), outline=0.010)
    export_glb(os.path.join(out, "sky_fountain.glb"), required_pivots=("Root",), max_tris=9500)

    # 5.2 bubble_wand.glb — Artisan Brass & Cedar Bubble Blower Wand
    reset_scene()
    root = make_pivot("Root")
    wand = make_pivot("WandPivot", parent=root)
    m_wood = make_cel_mat("WandWood", 0x8F5C3C, surface="cel_wood")
    m_gold = make_cel_mat("WandBrass", 0xECC058, surface="cel", spec=0.65)
    m_rib = make_cel_mat("WandRib", 0xF27284, surface="cel")

    make_capsule("Handle", r_bot=0.075, r_top=0.055, length=1.10, segs=10, mat=m_wood, parent=wand, loc=tpos(0, -0.45, 0), outline=0.016)
    make_tube_arc("LoopRing", radius=0.42, tube_r=0.055, segs=18, tube_segs=8, mat=m_gold, parent=wand, loc=tpos(0, 0.56, 0), plane="XZ", outline=0.014)
    make_sphere("CollarGem", radius=0.11, segs=10, rings=7, mat=m_rib, parent=wand, loc=tpos(0, 0.12, 0), outline=0.012)
    export_glb(os.path.join(out, "bubble_wand.glb"), required_pivots=("Root", "WandPivot"), max_tris=9500)

    # 5.3 paper_plane.glb — Crisp Hand-Folded Ghibli Origami Paper Glider
    reset_scene()
    root = make_pivot("Root")
    m_pap = make_cel_mat("OrigamiCream", 0xFFFBF0, surface="cel", shadow_hex=0xCBD6E2, hi_hex=0xFFFFFF)
    m_str = make_cel_mat("OrigamiRed", 0xE65C52, surface="cel", tint_slot="primary")

    wing_pts = [(0.0, 0.72), (-0.64, -0.46), (-0.12, -0.34), (0.0, -0.48), (0.12, -0.34), (0.64, -0.46)]
    make_extruded_poly("Wings", wing_pts, depth=0.05, bevel=0.015, mat=m_pap, parent=root, rot=(math.pi * 0.5, 0, 0), outline=0.014, plane="XZ")
    keel_pts = [(0.72, 0.02), (-0.46, 0.02), (-0.38, -0.24)]
    make_extruded_poly("Keel", keel_pts, depth=0.05, bevel=0.012, mat=m_str, parent=root, rot=(0, 0, math.pi * 0.5), outline=0.012, plane="XZ")
    export_glb(os.path.join(out, "paper_plane.glb"), required_pivots=("Root",), max_tris=9500)

    # 5.4 mini_airship.glb — Iconic Laputa / Kiki Miniature Dirigible!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_env = make_cel_mat("AirEnv", 0xFAF1DC, surface="cel", shadow_hex=0xC6BFA8, hi_hex=0xFFFFFF)
    m_band = make_cel_mat("AirBand", 0xDE5A4A, surface="cel", tint_slot="primary")
    m_wood = make_cel_mat("AirGondola", 0x7A5036, surface="cel_wood")
    m_brass = make_cel_mat("AirBrass", 0xECC058, surface="cel", spec=0.60)

    # Plump ribbed zeppelin envelope along X axis
    make_sphere("Envelope", radius=0.58, segs=16, rings=11, mat=m_env, parent=body, loc=tpos(0, 0.52, 0), scale=tscale(1.85, 0.92, 0.92), outline=0.024)
    make_cylinder("BellyStripe", r_top=0.55, r_bot=0.55, depth=0.45, segs=16, bevel=0.02, mat=m_band, parent=body, loc=tpos(0, 0.52, 0), rot=(0, math.pi * 0.5, 0), outline=0.014)
    # Tail stabilizers
    make_rounded_box("FinV", size=(0.45, 0.06, 0.62), bevel=0.02, mat=m_band, parent=body, loc=tpos(-0.92, 0.58, 0), outline=0.014)
    make_rounded_box("FinH", size=(0.42, 0.68, 0.06), bevel=0.02, mat=m_band, parent=body, loc=tpos(-0.92, 0.52, 0), outline=0.014)
    # Gondola cabin hanging below
    make_rounded_box("Gondola", size=(0.68, 0.30, 0.28), bevel=0.06, mat=m_wood, parent=body, loc=tpos(0.05, -0.14, 0), outline=0.018)
    prop = make_pivot("PropPivot", loc=tpos(-0.34, -0.14, 0), parent=body)
    make_rounded_box("PropBladeA", size=(0.04, 0.07, 0.42), bevel=0.01, mat=m_brass, parent=prop, outline=0.010)
    make_rounded_box("PropBladeB", size=(0.04, 0.42, 0.07), bevel=0.01, mat=m_brass, parent=prop, outline=0.010)
    export_glb(os.path.join(out, "mini_airship.glb"), required_pivots=("Root", "BodyPivot", "PropPivot"), max_tris=9500)

    # 5.5 dandelion_seed.glb — Silky Summer Dandelion Parachute Fluff
    reset_scene()
    root = make_pivot("Root")
    m_seed = make_cel_mat("DandSeed", 0x9E764C, surface="cel")
    m_fluff = make_cel_mat("DandFluff", 0xFFFDF8, surface="cel_emissive", glow=0.35)

    make_capsule("Seed", r_bot=0.04, r_top=0.07, length=0.18, segs=8, mat=m_seed, parent=root, loc=tpos(0, -0.28, 0), outline=0.012)
    make_cylinder("Stem", r_top=0.016, r_bot=0.018, depth=0.45, segs=6, bevel=0, mat=m_fluff, parent=root, loc=tpos(0, 0.0, 0), outline=0.0)
    make_sphere("FluffCrown", radius=0.28, segs=12, rings=8, mat=m_fluff, parent=root, loc=tpos(0, 0.30, 0), scale=(1.1, 1.1, 0.55), outline=0.016)
    export_glb(os.path.join(out, "dandelion_seed.glb"), required_pivots=("Root",), max_tris=9500)


def build_all():
    build_game_shapes()
    build_game_sizes()
    build_game_colors()
    build_game_shadows()
    build_game_bubbles()


if __name__ == "__main__":
    build_all()
