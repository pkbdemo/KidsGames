"""
KidsGames v12.0 — Remaining 4 Toddler Games Independent Ghibli NPR Assets (31 GLBs)
Each game writes STRICTLY to its own folder with ZERO cross-game asset sharing:
  - assets/models/game_peekaboo/  (13 GLBs) — 《森林樹洞捉迷藏》 3D Woodland Courtyard Diorama
  - assets/models/game_fireworks/  (5 GLBs) — 《星夜飛船煙火祭》 Starry Night Harbor Festival
  - assets/models/game_xylophone/  (5 GLBs) — 《風之谷流水竹琴》 Valley Bamboo Water-Chime Orchestra
  - assets/models/game_feedbear/   (8 GLBs) — 《森林烘焙坊下午茶》 Woodland Bakery Tea-Party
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
# 6. GAME_PEEKABOO — 《森林樹洞捉迷藏》 Full 3D Woodland Courtyard (13 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_peekaboo():
    out = os.path.join(MODELS_ROOT, "game_peekaboo")

    # 6.1 woodland_yard.glb
    reset_scene()
    root = make_pivot("Root")
    m_gr = make_cel_mat("PkGrass", 0x62C460, surface="cel_foliage", shadow_hex=0x388852, hi_hex=0x9CE87A)
    m_gr_d = make_cel_mat("PkGrassD", 0x4AA654, surface="cel_foliage")
    m_path = make_cel_mat("PkPath", 0xE6CCA4, surface="cel")
    m_bark = make_cel_mat("PkBark", 0x7A543A, surface="cel_wood")
    m_fl = make_cel_mat("PkFlower", 0xFFE26A, surface="cel_emissive", glow=0.35)

    make_cylinder("Lawn", r_top=6.2, r_bot=5.6, depth=0.65, segs=24, bevel=0.14, mat=m_gr, parent=root, loc=tpos(0, -0.32, -0.4), scale=(1.15, 0.85, 1.0), outline=0.036)
    for i, (x, y, z, sx, sy, sz) in enumerate([(-4.5, 0.35, -3.2, 2.2, 0.95, 1.5), (0.0, 0.45, -3.8, 2.8, 1.10, 1.5), (4.5, 0.35, -3.2, 2.2, 0.95, 1.5)]):
        make_sphere(f"BackHill{i}", radius=1.0, segs=12, rings=7, mat=m_gr_d, parent=root, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.028)
    for i in range(6):
        px = -2.4 + i * 0.96
        pz = 1.6 + math.sin(i * 0.9) * 0.35
        make_cylinder(f"Step{i}", r_top=0.38, r_bot=0.40, depth=0.08, segs=10, bevel=0.02, mat=m_path, parent=root, loc=tpos(px, 0.04, pz), outline=0.014)
    # Framing background saplings
    for sx in (-1, 1):
        make_cylinder(f"BgTrk{sx}", r_top=0.22, r_bot=0.30, depth=2.0, segs=10, bevel=0.02, mat=m_bark, parent=root, loc=tpos(sx * 5.2, 1.0, -2.5), outline=0.022)
        make_sphere(f"BgCan{sx}", radius=1.25, segs=12, rings=8, mat=m_gr_d, parent=root, loc=tpos(sx * 5.2, 2.4, -2.5), scale=(1.1, 0.9, 0.9), outline=0.026)
    for i, (fx, fz) in enumerate([(-3.5, 1.8), (-1.4, 2.3), (1.6, 2.2), (3.4, 1.7)]):
        make_sphere(f"PkFl{i}", radius=0.10, segs=8, rings=5, mat=m_fl, parent=root, loc=tpos(fx, 0.08, fz), scale=(1, 1, 0.5), outline=0.010)
    export_glb(os.path.join(out, "woodland_yard.glb"), required_pivots=("Root",), max_tris=9500)

    # 6.2 hide_hollow.glb — Ancient Hollow Oak Stump with Swinging DoorPivot
    reset_scene()
    root = make_pivot("Root")
    m_bark = make_cel_mat("HolBark", 0x7A543A, surface="cel_wood", shadow_hex=0x4E3224, hi_hex=0xA67858)
    m_moss = make_cel_mat("HolMoss", 0x58BC5E, surface="cel_foliage")
    m_door = make_cel_mat("HolDoor", 0xC68854, surface="cel_wood")
    m_knob = make_cel_mat("HolKnob", 0xECC058, surface="cel", spec=0.6)

    make_lathe("Stump", [(0.0, 0.0), (0.86, 0.0), (0.74, 0.35), (0.64, 0.95), (0.70, 1.38), (0.0, 1.44)], segs=14, mat=m_bark, parent=root, outline=0.024, curve_subdiv=1)
    make_sphere("MossCap", radius=0.72, segs=12, rings=8, mat=m_moss, parent=root, loc=tpos(0, 1.48, 0), scale=(1.08, 1.0, 0.52), outline=0.022)
    door = make_pivot("DoorPivot", loc=tpos(-0.34, 0.56, 0.64), parent=root)
    make_rounded_box("DoorPanel", size=(0.68, 0.10, 0.96), bevel=0.03, mat=m_door, parent=door, loc=tpos(0.34, 0, 0), outline=0.016)
    make_sphere("DoorKnob", radius=0.07, segs=8, rings=6, mat=m_knob, parent=door, loc=tpos(0.56, 0, 0.08), outline=0.010)
    export_glb(os.path.join(out, "hide_hollow.glb"), required_pivots=("Root", "DoorPivot"), max_tris=9500)

    # 6.3 hide_mailbox.glb — Kiki/Totoro Hillside Crimson Postbox with LidPivot
    reset_scene()
    root = make_pivot("Root")
    m_red = make_cel_mat("MailRed", 0xDE5648, surface="cel", shadow_hex=0x963432, hi_hex=0xF7846C)
    m_wood = make_cel_mat("MailPost", 0x8C5E3E, surface="cel_wood")
    m_gold = make_cel_mat("MailGold", 0xF2CA64, surface="cel")

    make_cylinder("Post", r_top=0.12, r_bot=0.14, depth=0.82, segs=10, bevel=0.02, mat=m_wood, parent=root, loc=tpos(0, 0.41, 0), outline=0.018)
    make_rounded_box("BoxBody", size=(0.86, 0.96, 0.68), bevel=0.12, mat=m_red, parent=root, loc=tpos(0, 1.14, 0), outline=0.022)
    make_cylinder("RoofArch", r_top=0.43, r_bot=0.43, depth=0.96, segs=14, bevel=0.04, mat=m_red, parent=root, loc=tpos(0, 1.42, 0), rot=(math.pi * 0.5, 0, 0), outline=0.020)
    lid = make_pivot("LidPivot", loc=tpos(0, 0.84, 0.49), parent=root)
    make_rounded_box("FrontFlap", size=(0.74, 0.08, 0.58), bevel=0.04, mat=m_red, parent=lid, loc=tpos(0, 0.30, 0.02), outline=0.016)
    make_sphere("FlapHandle", radius=0.08, segs=8, rings=6, mat=m_gold, parent=lid, loc=tpos(0, 0.48, 0.08), outline=0.010)
    export_glb(os.path.join(out, "hide_mailbox.glb"), required_pivots=("Root", "LidPivot"), max_tris=9500)

    # 6.4 hide_hydrangea.glb — Lush Japanese Hydrangea Bush with PartLPivot / PartRPivot
    reset_scene()
    root = make_pivot("Root")
    m_leaf = make_cel_mat("HydLeaf", 0x4AB45C, surface="cel_foliage", shadow_hex=0x2B7448, hi_hex=0x80DC74)
    m_bl_a = make_cel_mat("HydBlue", 0x7AB4F2, surface="cel", shadow_hex=0x4E7AC0, hi_hex=0xB4DAFF)
    m_bl_b = make_cel_mat("HydLav", 0xB696EE, surface="cel", shadow_hex=0x7A60BA, hi_hex=0xDFCEFF)

    for tag, sx in (("L", -1), ("R", 1)):
        pv = make_pivot(f"Part{tag}Pivot", loc=tpos(sx * 0.34, 0.55, 0), parent=root)
        make_sphere(f"Bush{tag}", radius=0.68, segs=12, rings=8, mat=m_leaf, parent=pv, loc=tpos(sx * 0.08, 0.04, 0), scale=(1.05, 0.95, 0.92), outline=0.024)
        make_sphere(f"BloomA{tag}", radius=0.30, segs=10, rings=7, mat=m_bl_a if sx < 0 else m_bl_b, parent=pv, loc=tpos(sx * 0.22, 0.36, 0.36), outline=0.016)
        make_sphere(f"BloomB{tag}", radius=0.26, segs=10, rings=7, mat=m_bl_b if sx < 0 else m_bl_a, parent=pv, loc=tpos(sx * 0.36, -0.06, 0.44), outline=0.016)
    export_glb(os.path.join(out, "hide_hydrangea.glb"), required_pivots=("Root", "PartLPivot", "PartRPivot"), max_tris=9500)

    # 6.5 hide_basket.glb — Woven Wicker Picnic Hamper with LidPivot
    reset_scene()
    root = make_pivot("Root")
    m_wick = make_cel_mat("BaskWicker", 0xDBA25C, surface="cel_wood", shadow_hex=0x9E6B38, hi_hex=0xF7CC84)
    m_rim = make_cel_mat("BaskRim", 0xB87A3E, surface="cel_wood")
    m_cloth = make_cel_mat("BaskCloth", 0xE65C58, surface="cel")

    make_rounded_box("Body", size=(1.18, 0.88, 0.78), bevel=0.10, mat=m_wick, parent=root, loc=tpos(0, 0.40, 0), outline=0.022)
    make_rounded_box("ClothBand", size=(1.22, 0.92, 0.16), bevel=0.04, mat=m_cloth, parent=root, loc=tpos(0, 0.72, 0), outline=0.014)
    lid = make_pivot("LidPivot", loc=tpos(0, 0.82, -0.44), parent=root)
    make_rounded_box("LidTop", size=(1.24, 0.94, 0.16), bevel=0.06, mat=m_rim, parent=lid, loc=tpos(0, 0.06, 0.44), outline=0.020)
    make_tube_arc("Handle", radius=0.34, tube_r=0.055, arc_start=0, arc_end=math.pi, segs=12, tube_segs=6, mat=m_rim, parent=lid, loc=tpos(0, 0.12, 0.44), plane="XZ", outline=0.014)
    export_glb(os.path.join(out, "hide_basket.glb"), required_pivots=("Root", "LidPivot"), max_tris=9500)

    # 6.6 hide_toadstool.glb — Giant Spotted Ghibli Forest Mushroom with CapPivot
    reset_scene()
    root = make_pivot("Root")
    m_stem = make_cel_mat("MushStem", 0xFAF0D8, surface="cel", shadow_hex=0xC8BCAA, hi_hex=0xFFFFFF)
    m_cap = make_cel_mat("MushRed", 0xE2544A, surface="cel", shadow_hex=0x9B3234, hi_hex=0xFA8472)
    m_dot = make_cel_mat("MushDot", 0xFFFDF5, surface="cel")

    make_lathe("Stem", [(0.0, 0.0), (0.52, 0.0), (0.46, 0.35), (0.40, 0.85), (0.0, 0.92)], segs=14, mat=m_stem, parent=root, outline=0.022, curve_subdiv=1)
    cap = make_pivot("CapPivot", loc=tpos(0, 0.88, 0), parent=root)
    make_lathe("Dome", [(0.0, 0.68), (0.48, 0.62), (0.86, 0.32), (0.98, 0.02), (0.82, -0.06), (0.0, 0.04)], segs=16, mat=m_cap, parent=cap, outline=0.026, curve_subdiv=1)
    for i in range(6):
        a = i * math.tau / 6
        make_sphere(f"Spot{i}", radius=0.14, segs=8, rings=5, mat=m_dot, parent=cap, loc=tpos(math.cos(a) * 0.64, 0.34, math.sin(a) * 0.64), scale=(1, 1, 0.75), outline=0.0)
    make_sphere("SpotTop", radius=0.18, segs=8, rings=5, mat=m_dot, parent=cap, loc=tpos(0, 0.64, 0.14), scale=(1, 1, 0.6), outline=0.0)
    export_glb(os.path.join(out, "hide_toadstool.glb"), required_pivots=("Root", "CapPivot"), max_tris=9500)

    # 6.7 hide_mill.glb — Miniature Riverside Mill Shed with DoorPivot & WheelPivot
    reset_scene()
    root = make_pivot("Root")
    m_wall = make_cel_mat("MilWall", 0xFAF2DE, surface="cel")
    m_roof = make_cel_mat("MilRoof", 0x4E8A78, surface="cel", shadow_hex=0x2F5E58, hi_hex=0x7EB8A2)
    m_wood = make_cel_mat("MilWood", 0x82563A, surface="cel_wood")
    m_door = make_cel_mat("MilDoor", 0xC88A52, surface="cel_wood")

    make_rounded_box("Walls", size=(1.22, 1.04, 1.05), bevel=0.06, mat=m_wall, parent=root, loc=tpos(0, 0.52, 0), outline=0.022)
    roof_pts = [(-0.78, 0.0), (0.78, 0.0), (0.0, 0.64)]
    make_extruded_poly("GableRoof", roof_pts, depth=1.20, bevel=0.04, mat=m_roof, parent=root, loc=tpos(0, 1.04, 0), outline=0.022, plane="XZ")
    door = make_pivot("DoorPivot", loc=tpos(-0.30, 0.44, 0.54), parent=root)
    make_rounded_box("Door", size=(0.60, 0.08, 0.78), bevel=0.03, mat=m_door, parent=door, loc=tpos(0.30, 0, 0), outline=0.016)
    wheel = make_pivot("WheelPivot", loc=tpos(0.70, 0.56, 0), parent=root)
    make_tube_arc("WaterRim", radius=0.40, tube_r=0.055, segs=12, tube_segs=6, mat=m_wood, parent=wheel, rot=(0, 0, math.pi * 0.5), plane="XZ", outline=0.014)
    for k in range(4):
        a = k * math.pi * 0.25
        make_rounded_box(f"Spoke{k}", size=(0.06, 0.80, 0.06), bevel=0.01, mat=m_wood, parent=wheel, rot=(a, 0, 0), outline=0.0)
    export_glb(os.path.join(out, "hide_mill.glb"), required_pivots=("Root", "DoorPivot", "WheelPivot"), max_tris=9500)

    # 6.8–6.13 Six Charming Independent Woodland Critters!
    def build_critter(fname, kind):
        reset_scene()
        root = make_pivot("Root")
        body = make_pivot("BodyPivot", parent=root)
        m_blush = make_cel_mat("CrBlush", 0xF59692, surface="cel")

        if kind == "squirrel":
            m_a = make_cel_mat("SqFur", 0xC67844, surface="cel", shadow_hex=0x884A2C, hi_hex=0xEBAA70)
            m_b = make_cel_mat("SqBel", 0xFFF3DC, surface="cel")
            m_ac = make_cel_mat("SqAcorn", 0x7A4B2E, surface="cel_wood")
            make_lathe("Body", [(0.0, 0.0), (0.30, 0.06), (0.36, 0.32), (0.28, 0.64), (0.0, 0.74)], segs=14, mat=m_a, parent=body, outline=0.020, curve_subdiv=1)
            make_sphere("Belly", radius=0.25, segs=10, rings=7, mat=m_b, parent=body, loc=tpos(0, 0.34, 0.16), scale=(0.9, 0.7, 1.1), outline=0.0)
            make_sphere("Acorn", radius=0.14, segs=10, rings=7, mat=m_ac, parent=body, loc=tpos(0, 0.36, 0.38), outline=0.014)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.72, 0.04), parent=body)
            make_sphere("Head", radius=0.30, segs=14, rings=10, mat=m_a, parent=head, loc=tpos(0, 0.18, 0), scale=(1.08, 0.96, 0.96), outline=0.020)
            for tag, sx in (("L", -1), ("R", 1)):
                make_sphere(f"Ear{tag}", radius=0.11, segs=8, rings=6, mat=m_a, parent=head, loc=tpos(sx * 0.22, 0.42, -0.02), scale=(0.85, 0.6, 1.2), outline=0.014)
                build_ghibli_eye(head, tag, sx * 0.12, 0.20, -0.27, r=0.056, lid_hex=0xC67844, sclera=True)
                make_sphere(f"Chk{tag}", radius=0.05, segs=6, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.22, 0.12, 0.24), scale=(1.2, 0.4, 0.7), outline=0.0)
            tail = make_pivot("TailPivot", loc=tpos(0, 0.22, -0.26), parent=body)
            make_capsule("FluffTail", r_bot=0.14, r_top=0.26, length=0.68, segs=12, mat=m_a, parent=tail, loc=tpos(0, 0.34, -0.20), rot=(0.45, 0, 0), outline=0.020)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)

        elif kind == "fox":
            m_a = make_cel_mat("FxFur", 0xEB8A44, surface="cel")
            m_b = make_cel_mat("FxCr", 0xFFF5E0, surface="cel")
            m_sc = make_cel_mat("FxKerf", 0x52B86A, surface="cel_foliage")
            make_lathe("Body", [(0.0, 0.0), (0.30, 0.05), (0.35, 0.30), (0.26, 0.66), (0.0, 0.74)], segs=14, mat=m_a, parent=body, outline=0.020, curve_subdiv=1)
            make_tube_arc("Kerchief", radius=0.24, tube_r=0.07, segs=12, tube_segs=6, mat=m_sc, parent=body, loc=tpos(0, 0.66, 0), plane="XY", outline=0.014)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.72, 0.04), parent=body)
            make_sphere("Head", radius=0.31, segs=14, rings=10, mat=m_a, parent=head, loc=tpos(0, 0.18, 0), scale=(1.14, 0.96, 0.92), outline=0.020)
            make_sphere("Muzzle", radius=0.14, segs=10, rings=7, mat=m_b, parent=head, loc=tpos(0, 0.12, 0.25), scale=(1.15, 1.0, 0.75), outline=0.012)
            for tag, sx in (("L", -1), ("R", 1)):
                make_lathe(f"Ear{tag}", [(0.0, 0.0), (0.11, 0.03), (0.09, 0.26), (0.0, 0.42)], segs=10, mat=m_a, parent=head, loc=tpos(sx * 0.22, 0.38, -0.02), rot=(0, sx * 0.34, 0), outline=0.016, curve_subdiv=1)
                build_ghibli_eye(head, tag, sx * 0.13, 0.20, -0.26, r=0.055, lid_hex=0xEB8A44, sclera=True)
            tail = make_pivot("TailPivot", loc=tpos(0, 0.22, -0.26), parent=body)
            make_capsule("Tail", r_bot=0.12, r_top=0.22, length=0.58, segs=10, mat=m_a, parent=tail, loc=tpos(0, 0.22, -0.24), rot=(0.75, 0, 0), outline=0.018)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)

        elif kind == "owl":
            m_a = make_cel_mat("OwlFeat", 0x9C7E68, surface="cel", shadow_hex=0x6A5248, hi_hex=0xC8AA92)
            m_b = make_cel_mat("OwlBel", 0xFAF3E2, surface="cel")
            m_bk = make_cel_mat("OwlBeak", 0xF2B848, surface="cel")
            make_sphere("Body", radius=0.44, segs=16, rings=10, mat=m_a, parent=body, loc=tpos(0, 0.46, 0), scale=(1.0, 0.92, 1.15), outline=0.022)
            make_sphere("Belly", radius=0.34, segs=12, rings=8, mat=m_b, parent=body, loc=tpos(0, 0.42, 0.18), scale=(0.92, 0.72, 1.05), outline=0.0)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.72, 0), parent=body)
            make_sphere("Beak", radius=0.09, segs=8, rings=6, mat=m_bk, parent=head, loc=tpos(0, 0.04, 0.42), scale=(0.85, 1.2, 0.85), outline=0.012)
            for tag, sx in (("L", -1), ("R", 1)):
                make_lathe(f"Tuft{tag}", [(0.0, 0.0), (0.09, 0.04), (0.06, 0.22), (0.0, 0.28)], segs=8, mat=m_a, parent=head, loc=tpos(sx * 0.26, 0.26, 0), rot=(0, sx * 0.45, 0), outline=0.014, curve_subdiv=1)
                build_ghibli_eye(head, tag, sx * 0.15, 0.10, -0.37, r=0.082, lid_hex=0x9C7E68, sclera=True)
                wp = make_pivot(f"Wing{tag}Pivot", loc=tpos(sx * 0.42, 0.52, 0), parent=body)
                make_sphere(f"Wing{tag}", radius=0.22, segs=10, rings=7, mat=m_a, parent=wp, loc=tpos(sx * 0.06, -0.06, 0), scale=(0.55, 0.85, 1.45), outline=0.016)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "WingLPivot", "WingRPivot", "LidL", "LidR"), max_tris=9500)

        elif kind == "hedgehog":
            m_q = make_cel_mat("HedQuill", 0x6E503E, surface="cel")
            m_f = make_cel_mat("HedFace", 0xF2D4B0, surface="cel_skin")
            m_br = make_cel_mat("HedBerry", 0xE64C58, surface="cel")
            make_sphere("Quills", radius=0.46, segs=14, rings=10, mat=m_q, parent=body, loc=tpos(0, 0.42, -0.06), scale=(1.08, 1.15, 0.94), outline=0.022)
            make_sphere("Berry", radius=0.13, segs=8, rings=6, mat=m_br, parent=body, loc=tpos(0.16, 0.86, -0.10), outline=0.012)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.36, 0.22), parent=body)
            make_sphere("Face", radius=0.32, segs=14, rings=10, mat=m_f, parent=head, loc=tpos(0, 0.04, 0.08), scale=(1.02, 1.05, 0.92), outline=0.018)
            make_sphere("Nose", radius=0.06, segs=8, rings=6, mat=m_q, parent=head, loc=tpos(0, 0.02, 0.42), outline=0.008)
            for tag, sx in (("L", -1), ("R", 1)):
                make_sphere(f"Ear{tag}", radius=0.09, segs=8, rings=5, mat=m_f, parent=head, loc=tpos(sx * 0.28, 0.22, 0.04), scale=(0.9, 0.5, 0.9), outline=0.012)
                build_ghibli_eye(head, tag, sx * 0.13, 0.10, -0.34, r=0.056, lid_hex=0xF2D4B0, sclera=True)
                make_sphere(f"Chk{tag}", radius=0.055, segs=6, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.22, 0.0, 0.31), scale=(1.2, 0.4, 0.7), outline=0.0)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "LidL", "LidR"), max_tris=9500)

        elif kind == "deer":
            m_d = make_cel_mat("DeerCoat", 0xD89A62, surface="cel", shadow_hex=0x9A6642, hi_hex=0xF6C68E)
            m_sp = make_cel_mat("DeerSpot", 0xFFF7E4, surface="cel")
            m_ant = make_cel_mat("DeerAnt", 0x7A5438, surface="cel_wood")
            make_lathe("Body", [(0.0, 0.0), (0.28, 0.04), (0.34, 0.30), (0.24, 0.68), (0.0, 0.76)], segs=14, mat=m_d, parent=body, outline=0.020, curve_subdiv=1)
            for sx in (-0.18, 0.18):
                make_sphere(f"Spot{sx}", radius=0.07, segs=8, rings=5, mat=m_sp, parent=body, loc=tpos(sx, 0.40, 0.24), scale=(1, 0.5, 1), outline=0.0)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.74, 0.04), parent=body)
            make_sphere("Head", radius=0.30, segs=14, rings=10, mat=m_d, parent=head, loc=tpos(0, 0.18, 0.02), scale=(1.02, 1.06, 0.94), outline=0.020)
            make_sphere("Nose", radius=0.06, segs=8, rings=6, mat=m_ant, parent=head, loc=tpos(0, 0.14, 0.34), outline=0.008)
            for tag, sx in (("L", -1), ("R", 1)):
                make_capsule(f"Antler{tag}", r_bot=0.036, r_top=0.020, length=0.28, segs=6, mat=m_ant, parent=head, loc=tpos(sx * 0.12, 0.50, 0), rot=(0, sx * 0.24, 0), outline=0.010)
                make_sphere(f"Ear{tag}", radius=0.14, segs=8, rings=6, mat=m_d, parent=head, loc=tpos(sx * 0.32, 0.28, -0.02), scale=(1.2, 0.5, 0.65), rot=(0, sx * 0.3, 0), outline=0.014)
                build_ghibli_eye(head, tag, sx * 0.13, 0.21, -0.27, r=0.058, lid_hex=0xD89A62, sclera=True)
            tail = make_pivot("TailPivot", loc=tpos(0, 0.24, -0.30), parent=body)
            make_sphere("Tail", radius=0.11, segs=8, rings=6, mat=m_sp, parent=tail, outline=0.012)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)

        elif kind == "frogking":
            m_g = make_cel_mat("FrgGreen", 0x62C462, surface="cel", shadow_hex=0x36884C, hi_hex=0x9CE880)
            m_b = make_cel_mat("FrgBel", 0xF5F4CE, surface="cel")
            m_v = make_cel_mat("FrgVest", 0xDE544C, surface="cel")
            m_cr = make_cel_mat("FrgCrown", 0xFFCE48, surface="cel", spec=0.6)
            make_sphere("Body", radius=0.40, segs=14, rings=9, mat=m_v, parent=body, loc=tpos(0, 0.36, 0), scale=(1.08, 0.96, 0.96), outline=0.020)
            make_sphere("Belly", radius=0.28, segs=10, rings=7, mat=m_b, parent=body, loc=tpos(0, 0.34, 0.22), scale=(0.95, 0.6, 1.0), outline=0.0)
            head = make_pivot("HeadPivot", loc=tpos(0, 0.68, 0), parent=body)
            make_sphere("Head", radius=0.38, segs=14, rings=10, mat=m_g, parent=head, loc=tpos(0, 0.14, 0.02), scale=(1.22, 0.96, 0.78), outline=0.020)
            make_cylinder("Crown", r_top=0.18, r_bot=0.14, depth=0.18, segs=8, bevel=0.02, mat=m_cr, parent=head, loc=tpos(0, 0.48, 0), outline=0.014)
            for tag, sx in (("L", -1), ("R", 1)):
                make_sphere(f"EyeBump{tag}", radius=0.14, segs=10, rings=7, mat=m_g, parent=head, loc=tpos(sx * 0.22, 0.34, 0.14), outline=0.014)
                build_ghibli_eye(head, tag, sx * 0.22, 0.36, -0.25, r=0.068, lid_hex=0x62C462, sclera=True)
                make_sphere(f"Chk{tag}", radius=0.06, segs=6, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.32, 0.10, 0.28), scale=(1.2, 0.4, 0.7), outline=0.0)
            export_glb(os.path.join(out, fname), required_pivots=("Root", "BodyPivot", "HeadPivot", "LidL", "LidR"), max_tris=9500)

    for k in ("squirrel", "fox", "owl", "hedgehog", "deer", "frogking"):
        build_critter(f"critter_{k}.glb", k)


# ═════════════════════════════════════════════════════════════════════════════
# 7. GAME_FIREWORKS — 《星夜飛船煙火祭》 Starry Night Harbor Festival (5 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_fireworks():
    out = os.path.join(MODELS_ROOT, "game_fireworks")

    # 7.1 harbor_town.glb — Moonlit Mediterranean Red-Roof Harbor Hillside!
    reset_scene()
    root = make_pivot("Root")
    m_sea = make_cel_mat("NightSea", 0x1A3868, surface="cel_water", shadow_hex=0x0E2044, hi_hex=0x3A68A6)
    m_hill = make_cel_mat("NightHill", 0x264458, surface="cel_foliage", shadow_hex=0x162A3C, hi_hex=0x3E687E)
    m_wall = make_cel_mat("NightWall", 0x4A5878, surface="cel")
    m_roof = make_cel_mat("NightRoof", 0x7A424E, surface="cel")
    m_win = make_cel_mat("NightGlow", 0xFFE27A, surface="cel_emissive", glow=0.92)
    m_wall2 = make_cel_mat("NightPier", 0x3C4A66, surface="cel")

    make_rounded_box("HarborSea", size=(24.0, 10.0, 0.20), bevel=0.02, mat=m_sea, parent=root, loc=tpos(0, -2.55, -2.0), outline=0.0)
    make_rounded_box("Seawall", size=(15.0, 1.4, 0.55), bevel=0.06, mat=m_wall2, parent=root, loc=tpos(0, -2.28, -4.6), outline=0.022)
    for i, (hx, hy, hz, sx, sy, sz) in enumerate([(-4.8, -1.6, -5.8, 3.2, 1.6, 2.2), (0.2, -1.8, -6.2, 3.8, 1.4, 2.2), (4.8, -1.5, -5.8, 3.2, 1.7, 2.2)]):
        make_sphere(f"Hill{i}", radius=1.0, segs=12, rings=7, mat=m_hill, parent=root, loc=tpos(hx, hy, hz), scale=tscale(sx, sy, sz), outline=0.028)
    # Cozy glowing harbor cottages perched along the hillside!
    houses = [(-4.2, -1.55, -5.0, 1.1, 1.2), (-2.4, -1.70, -4.8, 1.2, 1.0), (1.8, -1.70, -4.9, 1.1, 1.1), (3.8, -1.50, -5.0, 1.3, 1.3)]
    for i, (x, y, z, w, h) in enumerate(houses):
        make_rounded_box(f"House{i}", size=(w, 0.9, h), bevel=0.04, mat=m_wall, parent=root, loc=tpos(x, y + h * 0.5, z), outline=0.020)
        pts = [(-w * 0.62, 0.0), (w * 0.62, 0.0), (0.0, 0.52)]
        make_extruded_poly(f"Roof{i}", pts, depth=1.0, bevel=0.03, mat=m_roof, parent=root, loc=tpos(x, y + h, z), outline=0.018, plane="XZ")
        for wx in (-0.22, 0.22):
            make_rounded_box(f"Win{i}_{wx}", size=(0.18, 0.08, 0.24), bevel=0.01, mat=m_win, parent=root, loc=tpos(x + wx, y + h * 0.58, z + 0.46), outline=0.0)
    # Iconic harbor lighthouse beacon on far right cliff!
    make_cylinder("LightTower", r_top=0.26, r_bot=0.38, depth=2.1, segs=12, bevel=0.02, mat=m_wall, parent=root, loc=tpos(5.6, -0.8, -4.7), outline=0.020)
    make_sphere("LightBeacon", radius=0.24, segs=10, rings=7, mat=m_win, parent=root, loc=tpos(5.6, 0.36, -4.7), outline=0.014)
    export_glb(os.path.join(out, "harbor_town.glb"), required_pivots=("Root",), max_tris=9500)

    # 7.2 night_airship.glb — Illuminated Ghibli Festival Dirigible!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_hull = make_cel_mat("NDirHull", 0xD96458, surface="cel", shadow_hex=0x883238, hi_hex=0xF7927A)
    m_trim = make_cel_mat("NDirGold", 0xF2C864, surface="cel")
    m_glow = make_cel_mat("NDirWin", 0xFFE684, surface="cel_emissive", glow=0.90)
    m_cab = make_cel_mat("NDirCab", 0x5A3E36, surface="cel_wood")

    make_sphere("Balloon", radius=0.62, segs=16, rings=10, mat=m_hull, parent=body, loc=tpos(0, 0.54, 0), scale=tscale(1.9, 0.92, 0.92), outline=0.022)
    make_cylinder("GoldRing", r_top=0.58, r_bot=0.58, depth=0.26, segs=16, bevel=0.02, mat=m_trim, parent=body, loc=tpos(0, 0.54, 0), rot=(0, math.pi * 0.5, 0), outline=0.012)
    make_rounded_box("Cabin", size=(0.76, 0.32, 0.30), bevel=0.06, mat=m_cab, parent=body, loc=tpos(0.05, -0.14, 0), outline=0.016)
    for wx in (-0.20, 0.05, 0.30):
        make_sphere(f"CabWin{wx}", radius=0.08, segs=8, rings=5, mat=m_glow, parent=body, loc=tpos(wx, -0.14, 0.16), scale=(1, 0.4, 1), outline=0.0)
    prop = make_pivot("PropPivot", loc=tpos(-0.38, -0.14, 0), parent=body)
    make_rounded_box("PropA", size=(0.04, 0.06, 0.42), bevel=0.01, mat=m_trim, parent=prop, outline=0.010)
    make_rounded_box("PropB", size=(0.04, 0.42, 0.06), bevel=0.01, mat=m_trim, parent=prop, outline=0.010)
    export_glb(os.path.join(out, "night_airship.glb"), required_pivots=("Root", "BodyPivot", "PropPivot"), max_tris=9500)

    # 7.3 crescent_moon.glb — Glowing Storybook Ghibli Crescent Moon!
    reset_scene()
    root = make_pivot("Root")
    moon = make_pivot("MoonPivot", parent=root)
    m_moon = make_cel_mat("StoryMoon", 0xFFE684, surface="cel_emissive", glow=0.72)
    m_star = make_cel_mat("MoonStar", 0xFFFDF0, surface="cel_emissive", glow=0.92)
    make_tube_arc("Crescent", radius=0.76, tube_r=0.30, arc_start=math.pi * 0.26, arc_end=math.pi * 1.74, segs=18, tube_segs=10, taper_ends=0.86, mat=m_moon, parent=moon, plane="XZ", outline=0.022)
    make_sphere("MiniStar", radius=0.14, segs=8, rings=6, mat=m_star, parent=moon, loc=tpos(0.46, 0.08, 0.05), outline=0.010)
    export_glb(os.path.join(out, "crescent_moon.glb"), required_pivots=("Root", "MoonPivot"), max_tris=9500)

    # 7.4 sky_lantern.glb — Floating Glowing Kongming Sky Lantern!
    reset_scene()
    root = make_pivot("Root")
    m_pap = make_cel_mat("LantShell", 0xFFAE4A, surface="cel_emissive", glow=0.78, tint_slot="primary")
    m_rim = make_cel_mat("LantRim", 0x6E442C, surface="cel_wood")
    m_flm = make_cel_mat("LantFlame", 0xFFFBE0, surface="cel_emissive", glow=0.95)
    make_lathe("Shell", [(0.0, 0.62), (0.30, 0.56), (0.38, 0.34), (0.32, 0.08), (0.22, -0.08), (0.0, -0.06)], segs=12, mat=m_pap, parent=root, outline=0.018, curve_subdiv=1)
    make_tube_arc("Rim", radius=0.22, tube_r=0.028, segs=12, tube_segs=6, mat=m_rim, parent=root, loc=tpos(0, -0.08, 0), plane="XY", outline=0.0)
    make_sphere("Flame", radius=0.08, segs=8, rings=5, mat=m_flm, parent=root, loc=tpos(0, 0.02, 0), outline=0.0)
    export_glb(os.path.join(out, "sky_lantern.glb"), required_pivots=("Root",), max_tris=9500)

    # 7.5 fw_burst.glb — 3D Cel Starburst Firework Blossom!
    reset_scene()
    root = make_pivot("Root")
    m_fw = make_cel_mat("FwStar", 0xFF889C, surface="cel_emissive", glow=0.90, tint_slot="primary")
    m_core = make_cel_mat("FwCore", 0xFFFDF0, surface="cel_emissive", glow=0.95)
    make_sphere("Core", radius=0.18, segs=10, rings=7, mat=m_core, parent=root, outline=0.0)
    for i in range(10):
        a = i * math.tau / 10
        make_capsule(f"Ray{i}", r_bot=0.03, r_top=0.07, length=0.45, segs=6, mat=m_fw, parent=root, loc=tpos(math.cos(a) * 0.42, math.sin(a) * 0.42, (i % 2 - 0.5) * 0.14), rot=(0, a - math.pi * 0.5, 0), outline=0.010)
    export_glb(os.path.join(out, "fw_burst.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 8. GAME_XYLOPHONE — 《風之谷流水竹琴》 Valley Bamboo Water-Chime (5 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_xylophone():
    out = os.path.join(MODELS_ROOT, "game_xylophone")

    # 8.1 stream_stage.glb
    reset_scene()
    root = make_pivot("Root")
    m_wat = make_cel_mat("XylWater", 0x5CCAEF, surface="cel_water", shadow_hex=0x328EC0, hi_hex=0xA8F4FF)
    m_moss = make_cel_mat("XylMoss", 0x5CC062, surface="cel_foliage", shadow_hex=0x34824E, hi_hex=0x94E87A)
    m_wood = make_cel_mat("XylFrame", 0x8A5C3C, surface="cel_wood", shadow_hex=0x583826, hi_hex=0xBA8660)
    m_lily = make_cel_mat("XylLily", 0x4CAE54, surface="cel_foliage")
    m_lotus = make_cel_mat("XylLotus", 0xFF9EB4, surface="cel")

    make_rounded_box("StreamPool", size=(13.5, 6.2, 0.25), bevel=0.06, mat=m_wat, parent=root, loc=tpos(0, -0.58, -0.6), outline=0.0)
    for sx in (-1, 1):
        make_sphere(f"Bank{sx}", radius=2.6, segs=12, rings=7, mat=m_moss, parent=root, loc=tpos(sx * 5.6, -0.10, -1.2), scale=tscale(1.1, 0.42, 1.4), outline=0.028)
    # Cedar bridge rail cradle supporting the 8 bamboo keys!
    for rz in (-0.75, 0.75):
        make_rounded_box(f"CradleRail_{rz}", size=(8.4, 0.24, 0.24), bevel=0.04, mat=m_wood, parent=root, loc=tpos(0, -0.10, rz), outline=0.018)
    for lx, lz in ((-4.2, 1.3), (4.4, 1.2), (-2.6, -2.0), (2.8, -1.9)):
        make_cylinder(f"Lily_{lx}", r_top=0.46, r_bot=0.46, depth=0.06, segs=12, bevel=0.01, mat=m_lily, parent=root, loc=tpos(lx, -0.44, lz), outline=0.012)
    make_sphere("LotusBloom", radius=0.18, segs=10, rings=6, mat=m_lotus, parent=root, loc=tpos(4.4, -0.32, 1.2), scale=(1.1, 1.1, 0.7), outline=0.012)
    export_glb(os.path.join(out, "stream_stage.glb"), required_pivots=("Root",), max_tris=9500)

    # 8.2 bamboo_key.glb — Resonant Painted Lacquer Bamboo Chime Bar!
    reset_scene()
    root = make_pivot("Root")
    m_lac = make_cel_mat("BamKeyColor", 0xF2685C, surface="cel", tint_slot="primary")
    m_rim = make_cel_mat("BamEndRing", 0xF5E6C4, surface="cel")
    m_pin = make_cel_mat("BamPeg", 0x7A4F34, surface="cel_wood")

    make_cylinder("BamTube", r_top=0.34, r_bot=0.34, depth=2.30, segs=14, bevel=0.06, mat=m_lac, parent=root, rot=(math.pi * 0.5, 0, 0), outline=0.022)
    for bz in (-0.82, 0.82):
        make_cylinder(f"NodeRing_{bz}", r_top=0.37, r_bot=0.37, depth=0.10, segs=14, bevel=0.02, mat=m_rim, parent=root, loc=tpos(0, 0, bz), rot=(math.pi * 0.5, 0, 0), outline=0.012)
        make_sphere(f"Peg_{bz}", radius=0.08, segs=8, rings=5, mat=m_pin, parent=root, loc=tpos(0, 0.35, bz), outline=0.010)
    export_glb(os.path.join(out, "bamboo_key.glb"), required_pivots=("Root",), max_tris=9500)

    # 8.3 wood_hammer.glb — Artisan Wooden Chime Mallet
    reset_scene()
    root = make_pivot("Root")
    mal = make_pivot("MalletPivot", parent=root)
    m_st = make_cel_mat("MalStick", 0xE6C486, surface="cel_wood")
    m_hd = make_cel_mat("MalHead", 0xD85648, surface="cel", spec=0.45)
    make_capsule("Stick", r_bot=0.045, r_top=0.036, length=1.25, segs=8, mat=m_st, parent=mal, loc=tpos(0, 0, 0.62), rot=(math.pi * 0.5, 0, 0), outline=0.012)
    make_sphere("Head", radius=0.22, segs=12, rings=8, mat=m_hd, parent=mal, loc=tpos(0, 0, -0.05), outline=0.018)
    export_glb(os.path.join(out, "wood_hammer.glb"), required_pivots=("Root", "MalletPivot"), max_tris=9500)

    # 8.4 songbird.glb — Adorable Cobalt & Buttercup Ghibli Songbird!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_blu = make_cel_mat("BirdBlue", 0x4EA6E8, surface="cel", shadow_hex=0x2B6AA8, hi_hex=0x8CD4FF)
    m_yel = make_cel_mat("BirdBelly", 0xFFE886, surface="cel")
    m_bk = make_cel_mat("BirdBeak", 0xF2A63C, surface="cel")

    make_sphere("Body", radius=0.34, segs=14, rings=10, mat=m_blu, parent=body, loc=tpos(0, 0.36, 0), scale=(1.0, 1.15, 0.96), outline=0.020)
    make_sphere("Chest", radius=0.26, segs=10, rings=7, mat=m_yel, parent=body, loc=tpos(0, 0.30, 0.16), scale=(0.95, 0.72, 0.95), outline=0.0)
    head = make_pivot("HeadPivot", loc=tpos(0, 0.56, 0.08), parent=body)
    make_sphere("Head", radius=0.24, segs=12, rings=8, mat=m_blu, parent=head, loc=tpos(0, 0.12, 0), outline=0.018)
    make_sphere("Beak", radius=0.075, segs=8, rings=5, mat=m_bk, parent=head, loc=tpos(0, 0.10, 0.26), scale=(0.9, 1.35, 0.8), outline=0.010)
    for tag, sx in (("L", -1), ("R", 1)):
        build_ghibli_eye(head, tag, sx * 0.12, 0.16, -0.20, r=0.052, lid_hex=0x4EA6E8, sclera=True)
        wp = make_pivot(f"Wing{tag}Pivot", loc=tpos(sx * 0.32, 0.38, -0.02), parent=body)
        make_sphere(f"Wing{tag}", radius=0.18, segs=8, rings=6, mat=m_blu, parent=wp, loc=tpos(sx * 0.06, 0, -0.04), scale=(0.45, 1.35, 0.85), outline=0.014)
    make_rounded_box("TailFan", size=(0.24, 0.34, 0.06), bevel=0.02, mat=m_blu, parent=body, loc=tpos(0, 0.36, -0.44), rot=(0.35, 0, 0), outline=0.014)
    export_glb(os.path.join(out, "songbird.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "WingLPivot", "WingRPivot", "LidL", "LidR"), max_tris=9500)

    # 8.5 chime_note.glb — Floating Musical Eighth-Note Crystal!
    reset_scene()
    root = make_pivot("Root")
    m_nt = make_cel_mat("NoteGlow", 0xFFE266, surface="cel_emissive", glow=0.82, tint_slot="primary")
    make_sphere("NoteHead", radius=0.20, segs=10, rings=7, mat=m_nt, parent=root, loc=tpos(-0.08, -0.22, 0), scale=(1.2, 0.65, 0.9), rot=(0, 0.3, 0), outline=0.016)
    make_capsule("NoteStem", r_bot=0.045, r_top=0.045, length=0.68, segs=8, mat=m_nt, parent=root, loc=tpos(0.10, 0.12, 0), outline=0.012)
    make_rounded_box("NoteFlag", size=(0.34, 0.08, 0.16), bevel=0.03, mat=m_nt, parent=root, loc=tpos(0.24, 0.42, 0), rot=(0, -0.38, 0), outline=0.012)
    export_glb(os.path.join(out, "chime_note.glb"), required_pivots=("Root",), max_tris=9500)


# ═════════════════════════════════════════════════════════════════════════════
# 9. GAME_FEEDBEAR — 《森林烘焙坊下午茶》 Woodland Bakery Tea-Party (8 GLBs)
# ═════════════════════════════════════════════════════════════════════════════

def build_game_feedbear():
    out = os.path.join(MODELS_ROOT, "game_feedbear")

    # 9.1 bakery_counter.glb — Warm Timber Gütiokipänjä Bakery Counter & Awning!
    reset_scene()
    root = make_pivot("Root")
    m_oak = make_cel_mat("BakOak", 0x9C6842, surface="cel_wood", shadow_hex=0x68422A, hi_hex=0xCA9466)
    m_top = make_cel_mat("BakTop", 0xE6C494, surface="cel_wood", shadow_hex=0xB49068, hi_hex=0xFFF0CE)
    m_wall = make_cel_mat("BakPlast", 0xFAF1DC, surface="cel")
    m_aw_r = make_cel_mat("BakAwnR", 0xDE584C, surface="cel")
    m_aw_w = make_cel_mat("BakAwnW", 0xFFFDF4, surface="cel")
    m_pot = make_cel_mat("BakTea", 0x6EB8C8, surface="cel", spec=0.55)

    # Cozy serving counter foreground
    make_rounded_box("CounterBase", size=(7.6, 2.2, 1.35), bevel=0.08, mat=m_oak, parent=root, loc=tpos(0, -0.78, 1.2), outline=0.026)
    make_rounded_box("CounterSlab", size=(8.0, 2.45, 0.20), bevel=0.06, mat=m_top, parent=root, loc=tpos(0, -0.02, 1.2), outline=0.022)
    # Warm timber bakery back frame + striped cafe awning!
    make_rounded_box("BackArchL", size=(1.5, 0.5, 4.2), bevel=0.06, mat=m_wall, parent=root, loc=tpos(-3.6, 1.6, -1.8), outline=0.024)
    make_rounded_box("BackArchR", size=(1.5, 0.5, 4.2), bevel=0.06, mat=m_wall, parent=root, loc=tpos(3.6, 1.6, -1.8), outline=0.024)
    for i in range(7):
        ax = -3.0 + i * 1.0
        make_rounded_box(f"Awning_{i}", size=(0.98, 1.45, 0.24), bevel=0.06, mat=m_aw_r if i % 2 == 0 else m_aw_w, parent=root, loc=tpos(ax, 3.25, -1.1), rot=(0.24, 0, 0), outline=0.016)
    # Cute porcelain teapot sitting on corner of counter!
    make_sphere("Teapot", radius=0.30, segs=12, rings=8, mat=m_pot, parent=root, loc=tpos(-2.8, 0.34, 1.0), scale=(1.1, 1.1, 0.92), outline=0.016)
    make_sphere("TeapotLid", radius=0.14, segs=8, rings=5, mat=m_pot, parent=root, loc=tpos(-2.8, 0.62, 1.0), outline=0.012)
    export_glb(os.path.join(out, "bakery_counter.glb"), required_pivots=("Root",), max_tris=9500)

    # 9.2 baker_bear.glb — Heartwarming Master Baker Bear with Articulated JawPivot!
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", parent=root)
    m_fur = make_cel_mat("BearFur", 0xB87A4E, surface="cel", shadow_hex=0x7E4E34, hi_hex=0xE2AA78)
    m_muz = make_cel_mat("BearMuz", 0xF7E4C6, surface="cel", shadow_hex=0xC8B29A, hi_hex=0xFFF8E8)
    m_apr = make_cel_mat("BearApron", 0x4E9664, surface="cel_foliage", shadow_hex=0x2F6648, hi_hex=0x7CC68A)
    m_hat = make_cel_mat("BearToque", 0xFFFDF6, surface="cel", shadow_hex=0xCFD4DC, hi_hex=0xFFFFFF)
    m_nose = make_cel_mat("BearNose", 0x3D261C, surface="cel")
    m_mouth = make_cel_mat("BearMouth", 0xE6646C, surface="cel")
    m_blush = make_cel_mat("BearBlush", 0xF69690, surface="cel")

    make_lathe("Torso", [(0.0, 0.0), (0.58, 0.04), (0.76, 0.38), (0.74, 0.85), (0.56, 1.22), (0.0, 1.32)], segs=16, mat=m_fur, parent=body, outline=0.026, curve_subdiv=1)
    # Forest-green baker's apron front bib
    make_rounded_box("ApronBib", size=(0.82, 0.24, 0.90), bevel=0.08, mat=m_apr, parent=body, loc=tpos(0, 0.64, 0.64), outline=0.018)

    head = make_pivot("HeadPivot", loc=tpos(0, 1.28, 0.04), parent=body)
    make_sphere("Head", radius=0.58, segs=16, rings=11, mat=m_fur, parent=head, loc=tpos(0, 0.38, 0), scale=(1.08, 0.96, 0.94), outline=0.026)
    make_sphere("SnoutTop", radius=0.26, segs=12, rings=8, mat=m_muz, parent=head, loc=tpos(0, 0.28, 0.44), scale=(1.15, 0.92, 0.72), outline=0.016)
    make_sphere("Nose", radius=0.095, segs=10, rings=7, mat=m_nose, parent=head, loc=tpos(0, 0.34, 0.64), scale=(1.25, 0.85, 0.8), outline=0.010)
    # Articulated chewing lower jaw!
    jaw = make_pivot("JawPivot", loc=tpos(0, 0.16, 0.38), parent=head)
    make_sphere("LowerJaw", radius=0.21, segs=10, rings=7, mat=m_muz, parent=jaw, loc=tpos(0, -0.06, 0.12), scale=(1.15, 0.92, 0.68), outline=0.016)
    make_sphere("Tongue", radius=0.14, segs=8, rings=5, mat=m_mouth, parent=jaw, loc=tpos(0, 0.01, 0.14), scale=(1.1, 0.9, 0.45), outline=0.0)

    for tag, sx in (("L", -1), ("R", 1)):
        make_sphere(f"Ear{tag}", radius=0.18, segs=10, rings=7, mat=m_fur, parent=head, loc=tpos(sx * 0.46, 0.78, -0.02), scale=(1.0, 0.65, 1.0), outline=0.018)
        make_sphere(f"EarIn{tag}", radius=0.11, segs=8, rings=5, mat=m_muz, parent=head, loc=tpos(sx * 0.46, 0.78, 0.08), scale=(1.0, 0.45, 1.0), outline=0.0)
        build_ghibli_eye(head, tag, sx * 0.22, 0.46, -0.52, r=0.072, lid_hex=0xB87A4E, sclera=True)
        make_sphere(f"Chk{tag}", radius=0.085, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.36, 0.32, 0.46), scale=(1.25, 0.4, 0.72), outline=0.0)
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.72, 1.04, 0.08), parent=body)
        make_capsule(f"Arm{tag}", r_bot=0.15, r_top=0.17, length=0.48, segs=10, mat=m_fur, parent=arm, loc=tpos(sx * 0.06, -0.22, 0.14), rot=(0.45, sx * 0.25, 0), outline=0.020)

    # Tall puffy white Ghibli chef toque hat!
    make_cylinder("ToqueBand", r_top=0.34, r_bot=0.32, depth=0.22, segs=14, bevel=0.02, mat=m_hat, parent=head, loc=tpos(0, 0.94, 0), outline=0.018)
    for k in range(5):
        a = k * math.tau / 5
        make_sphere(f"ToquePuff{k}", radius=0.22, segs=10, rings=7, mat=m_hat, parent=head, loc=tpos(math.cos(a) * 0.16, 1.18, math.sin(a) * 0.16), outline=0.018)
    export_glb(os.path.join(out, "baker_bear.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "JawPivot", "ArmLPivot", "ArmRPivot", "LidL", "LidR"), max_tris=9500)

    # 9.3–9.8 Six Iconic Ghibli Anime Dishes!
    def build_dish(fname, kind):
        reset_scene()
        root = make_pivot("Root")
        m_plate = make_cel_mat("DishPlate", 0xFFFDF6, surface="cel", shadow_hex=0xCBD4DC, hi_hex=0xFFFFFF)
        make_cylinder("Plate", r_top=0.58, r_bot=0.42, depth=0.09, segs=16, bevel=0.03, mat=m_plate, parent=root, loc=tpos(0, 0.04, 0), outline=0.018)

        if kind == "toast":
            # Iconic Laputa Pazu's Fried Egg Toast!
            m_crust = make_cel_mat("ToastCrust", 0xB8743A, surface="cel")
            m_crumb = make_cel_mat("ToastCrumb", 0xFBE4A8, surface="cel")
            m_eggw = make_cel_mat("EggWhite", 0xFFFDF8, surface="cel")
            m_yolk = make_cel_mat("EggYolk", 0xFFB02E, surface="cel", spec=0.75)
            make_rounded_box("ToastBase", size=(0.76, 0.72, 0.18), bevel=0.06, mat=m_crust, parent=root, loc=tpos(0, 0.18, 0), outline=0.018)
            make_rounded_box("ToastTop", size=(0.66, 0.62, 0.06), bevel=0.02, mat=m_crumb, parent=root, loc=tpos(0, 0.26, 0), outline=0.0)
            make_cylinder("EggWhite", r_top=0.28, r_bot=0.30, depth=0.06, segs=14, bevel=0.02, mat=m_eggw, parent=root, loc=tpos(0.02, 0.31, 0), scale=(1.1, 0.92, 1.0), outline=0.012)
            make_sphere("EggYolk", radius=0.14, segs=12, rings=8, mat=m_yolk, parent=root, loc=tpos(0.02, 0.38, 0), scale=(1.0, 1.0, 0.72), outline=0.012)
        elif kind == "pudding":
            m_cust = make_cel_mat("PudCust", 0xFFE272, surface="cel", spec=0.45)
            m_car = make_cel_mat("PudCar", 0x7A3A1E, surface="cel", spec=0.72)
            m_ch = make_cel_mat("PudCherry", 0xE63C44, surface="cel", spec=0.80)
            make_lathe("Custard", [(0.0, 0.08), (0.36, 0.08), (0.32, 0.32), (0.26, 0.48), (0.0, 0.50)], segs=16, mat=m_cust, parent=root, outline=0.018, curve_subdiv=1)
            make_lathe("Caramel", [(0.0, 0.38), (0.30, 0.36), (0.27, 0.49), (0.0, 0.53)], segs=16, mat=m_car, parent=root, outline=0.014, curve_subdiv=1)
            make_sphere("Cherry", radius=0.10, segs=10, rings=7, mat=m_ch, parent=root, loc=tpos(0, 0.62, 0), outline=0.012)
        elif kind == "shortcake":
            m_crm = make_cel_mat("CakeCream", 0xFFFDF8, surface="cel")
            m_spg = make_cel_mat("CakeSpg", 0xF8D280, surface="cel")
            m_str = make_cel_mat("CakeBerry", 0xEB4450, surface="cel", spec=0.55)
            pts = [(-0.34, -0.30), (0.34, -0.30), (0.0, 0.42)]
            make_extruded_poly("Wedge", pts, depth=0.46, bevel=0.04, mat=m_crm, parent=root, loc=tpos(0, 0.32, 0), rot=(math.pi * 0.5, 0, 0), outline=0.018, plane="XZ")
            make_extruded_poly("SpongeMid", pts, depth=0.12, bevel=0.01, mat=m_spg, parent=root, loc=tpos(0, 0.30, 0), rot=(math.pi * 0.5, 0, 0), scale=(0.98, 1.0, 0.98), outline=0.0, plane="XZ")
            make_sphere("Berry", radius=0.14, segs=10, rings=7, mat=m_str, parent=root, loc=tpos(0, 0.64, 0.04), scale=(0.95, 0.95, 1.2), outline=0.014)
        elif kind == "dorayaki":
            m_pan = make_cel_mat("DoraPan", 0xC6783A, surface="cel")
            m_red = make_cel_mat("DoraBean", 0x5E2A2A, surface="cel")
            make_sphere("BunBot", radius=0.40, segs=14, rings=8, mat=m_pan, parent=root, loc=tpos(0, 0.19, 0), scale=(1.0, 1.0, 0.38), outline=0.016)
            make_cylinder("BeanFill", r_top=0.34, r_bot=0.34, depth=0.10, segs=14, bevel=0.02, mat=m_red, parent=root, loc=tpos(0, 0.28, 0), outline=0.012)
            make_sphere("BunTop", radius=0.40, segs=14, rings=8, mat=m_pan, parent=root, loc=tpos(0, 0.38, 0), scale=(1.0, 1.0, 0.40), outline=0.016)
        elif kind == "croissant":
            m_cr = make_cel_mat("CroisGold", 0xE29E48, surface="cel", shadow_hex=0xA4682E, hi_hex=0xFACB76)
            make_tube_arc("Crescent", radius=0.30, tube_r=0.17, arc_start=0.15, arc_end=math.pi - 0.15, segs=12, tube_segs=8, taper_ends=0.65, mat=m_cr, parent=root, loc=tpos(0, 0.26, -0.06), rot=(math.pi * 0.5, 0, 0), plane="XZ", outline=0.018)
        elif kind == "onigiri":
            m_ric = make_cel_mat("OniRice", 0xFFFDF8, surface="cel", shadow_hex=0xCED8E2, hi_hex=0xFFFFFF)
            m_nor = make_cel_mat("OniNori", 0x264030, surface="cel")
            pts = [(0.0, 0.42), (-0.42, -0.26), (0.42, -0.26)]
            make_extruded_poly("RiceTri", pts, depth=0.32, bevel=0.11, mat=m_ric, parent=root, loc=tpos(0, 0.36, 0), outline=0.018, plane="XZ")
            make_rounded_box("NoriWrap", size=(0.34, 0.36, 0.30), bevel=0.03, mat=m_nor, parent=root, loc=tpos(0, 0.24, 0), outline=0.014)

        export_glb(os.path.join(out, fname), required_pivots=("Root",), max_tris=9500)

    for k in ("toast", "pudding", "shortcake", "dorayaki", "croissant", "onigiri"):
        build_dish(f"dish_{k}.glb", k)


def build_all():
    build_game_peekaboo()
    build_game_fireworks()
    build_game_xylophone()
    build_game_feedbear()


if __name__ == "__main__":
    build_all()
