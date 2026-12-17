"""
KidsGames v12.0 — Hub Scene Independent Ghibli NPR Assets (`assets/models/hub/`)
  1. hilltop_island.glb  — Sunlit Miyazaki emerald hilltop meadow + cobblestone garden path
  2. windmill.glb        — Cream-plaster & terracotta hilltop windmill with spinning `SailsPivot`
  3. camphor_tree.glb    — Giant sacred camphor tree with billowing multi-cloud foliage & shimenawa
  4. meadow_spirit.glb   — Gentle slate-sage Ghibli forest spirit with lotus leaf hat & blinking eyes
  5. explorer_kid.glb    — Sun-hat young Ghibli explorer with red ribbon & coral tunic
  6. little_fox.glb      — Golden fox-squirrel companion with fluffy curved tail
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

OUT_DIR = os.path.join(REPO_ROOT, "assets", "models", "hub")


def build_hilltop_island():
    reset_scene()
    root = make_pivot("Root")

    m_grass = make_cel_mat("HubGrass", 0x62C462, surface="cel_foliage", shadow_hex=0x3B8A56, hi_hex=0x9BE378)
    m_grass_d = make_cel_mat("HubGrassDeep", 0x4AA856, surface="cel_foliage", shadow_hex=0x2F7448, hi_hex=0x78CE6A)
    m_cliff = make_cel_mat("HubCliff", 0xBA9470, surface="cel", shadow_hex=0x7E6254, hi_hex=0xDEC09A)
    m_cliff_d = make_cel_mat("HubCliffDeep", 0x95745A, surface="cel", shadow_hex=0x634D46, hi_hex=0xBA987C)
    m_path = make_cel_mat("HubCobble", 0xE6C9A2, surface="cel", shadow_hex=0xB29274, hi_hex=0xFAF0D8)
    m_wood = make_cel_mat("HubFence", 0x8F6242, surface="cel_wood", shadow_hex=0x5D3E2E, hi_hex=0xBC8C64)
    m_fl_y = make_cel_mat("HubFlowerY", 0xFFE266, surface="cel_emissive", glow=0.35)
    m_fl_w = make_cel_mat("HubFlowerW", 0xFFFDF5, surface="cel")
    m_fl_p = make_cel_mat("HubFlowerP", 0xFF8C8E, surface="cel")

    # Main lush terraced meadow mound (smooth sculpted profile)
    prof = [
        (0.0, -1.65),
        (1.60, -1.45),
        (3.20, -1.05),
        (4.35, -0.50),
        (4.75, -0.08),
        (4.65, 0.14),
        (3.95, 0.24),
        (2.40, 0.30),
        (0.0, 0.34),
    ]
    make_lathe("IslandBase", prof, segs=24, mat=m_cliff, parent=root, scale=(1.18, 0.88, 1.0), outline=0.040, curve_subdiv=1)

    # Thick grassy crown cap draped over top
    grass_prof = [
        (0.0, -0.05),
        (4.78, -0.05),
        (4.84, 0.10),
        (4.45, 0.26),
        (3.30, 0.38),
        (1.50, 0.44),
        (0.0, 0.46),
    ]
    make_lathe("MeadowCrown", grass_prof, segs=24, mat=m_grass, parent=root, loc=(0, 0, 0.02), scale=(1.18, 0.88, 1.0), outline=0.036, curve_subdiv=1)

    # Rolling grassy hillock puffs around back rim
    hill_puffs = [
        (-3.1, 0.42, -1.5, 1.85, 0.72, 1.35, m_grass_d),
        (2.9, 0.44, -1.6, 1.95, 0.78, 1.45, m_grass_d),
        (-0.2, 0.48, -2.2, 2.30, 0.82, 1.40, m_grass),
        (-4.1, 0.22, 0.2, 1.20, 0.46, 1.00, m_grass_d),
        (4.0, 0.24, 0.1, 1.25, 0.48, 1.05, m_grass_d),
    ]
    for i, (x, y, z, sx, sy, sz, mt) in enumerate(hill_puffs):
        make_sphere(f"HillPuff{i}", radius=1.0, segs=12, rings=8, mat=mt, parent=root, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.030)

    # Floating cliff boulders tucked underneath for Studio Ghibli Laputa charm
    for i, (x, y, z, r) in enumerate([(-2.8, -0.95, 1.2, 0.55), (2.6, -1.02, 1.0, 0.62), (0.3, -1.25, 1.6, 0.50), (-1.4, -1.10, -1.3, 0.58)]):
        make_sphere(f"UnderRock{i}", radius=r, segs=10, rings=7, mat=m_cliff_d, parent=root, loc=tpos(x, y, z), scale=(1.15, 0.9, 0.75), outline=0.026)

    # Winding cobblestone garden stepping stones
    stones = [
        (-1.6, 0.45, 1.35, 0.42, 0.30), (-0.85, 0.47, 1.15, 0.46, 0.32),
        (-0.05, 0.49, 0.95, 0.52, 0.36), (0.82, 0.48, 0.80, 0.48, 0.34),
        (1.62, 0.46, 0.62, 0.42, 0.30), (2.25, 0.44, 0.30, 0.38, 0.28),
    ]
    for i, (x, y, z, rx, rz) in enumerate(stones):
        make_cylinder(f"Cobble{i}", r_top=rx, r_bot=rx * 1.05, depth=0.10, segs=10, bevel=0.025, mat=m_path, parent=root, loc=tpos(x, y, z), scale=(1.0, rz / rx, 1.0), outline=0.015)

    # Charming rustic wooden fence on left hill slope
    for i in range(4):
        fx = -3.7 + i * 0.62
        fz = 0.75 - i * 0.28
        make_cylinder(f"FencePost{i}", r_top=0.055, r_bot=0.065, depth=0.55, segs=8, bevel=0.015, mat=m_wood, parent=root, loc=tpos(fx, 0.62, fz), outline=0.014)
    make_rounded_box("FenceRailA", size=(2.05, 0.06, 0.08), bevel=0.015, mat=m_wood, parent=root, loc=tpos(-2.78, 0.74, 0.33), rot=(0, 0, 0.42), outline=0.012)
    make_rounded_box("FenceRailB", size=(2.05, 0.06, 0.08), bevel=0.015, mat=m_wood, parent=root, loc=tpos(-2.78, 0.54, 0.33), rot=(0, 0, 0.42), outline=0.012)

    # Dainty wildflowers scattered along the grass
    flowers = [
        (-2.3, 0.52, 1.5, m_fl_y), (-1.9, 0.50, 1.7, m_fl_w), (1.3, 0.52, 1.6, m_fl_p),
        (2.4, 0.50, 1.3, m_fl_y), (3.1, 0.48, 0.9, m_fl_w), (-0.6, 0.52, 1.9, m_fl_p),
        (0.5, 0.51, 1.8, m_fl_y), (-3.1, 0.48, 1.1, m_fl_w),
    ]
    for i, (x, y, z, fm) in enumerate(flowers):
        make_sphere(f"Flower{i}", radius=0.09, segs=8, rings=5, mat=fm, parent=root, loc=tpos(x, y, z), scale=(1.0, 1.0, 0.55), outline=0.010)

    export_glb(os.path.join(OUT_DIR, "hilltop_island.glb"), required_pivots=("Root",), max_tris=9500)


def build_windmill():
    reset_scene()
    root = make_pivot("Root")

    m_plaster = make_cel_mat("MillPlaster", 0xFAF1DE, surface="cel", shadow_hex=0xC8BCAA, hi_hex=0xFFFDF6)
    m_stone = make_cel_mat("MillStone", 0xB8ADA0, surface="cel", shadow_hex=0x827874, hi_hex=0xDED5C8)
    m_roof = make_cel_mat("MillRoof", 0xD45A48, surface="cel", shadow_hex=0x913836, hi_hex=0xF2846A)
    m_wood = make_cel_mat("MillTimber", 0x7A4F34, surface="cel_wood", shadow_hex=0x4E3224, hi_hex=0xA67452)
    m_sail = make_cel_mat("MillSail", 0xFFFDF2, surface="cel", shadow_hex=0xD4D4CE, hi_hex=0xFFFFFF, double_side=True)
    m_win = make_cel_mat("MillGlow", 0xFFE382, surface="cel_emissive", glow=0.75)
    m_door = make_cel_mat("MillDoor", 0x5B8C85, surface="cel", shadow_hex=0x395E60, hi_hex=0x82B8AD)

    # Tapered stone base + cream plaster tower body
    make_cylinder("StoneFoundation", r_top=0.88, r_bot=1.02, depth=0.65, segs=16, bevel=0.03, mat=m_stone, parent=root, loc=tpos(0, 0.32, 0), outline=0.024)
    make_cylinder("TowerBody", r_top=0.68, r_bot=0.88, depth=1.95, segs=16, bevel=0.03, mat=m_plaster, parent=root, loc=tpos(0, 1.58, 0), outline=0.024)
    # Timber balcony collar
    make_cylinder("TimberCollar", r_top=0.78, r_bot=0.76, depth=0.14, segs=16, bevel=0.02, mat=m_wood, parent=root, loc=tpos(0, 2.48, 0), outline=0.018)

    # Iconic Miyazaki scalloped terracotta conical cap roof
    roof_prof = [
        (0.0, 0.0), (0.98, 0.0), (1.02, 0.08), (0.86, 0.35),
        (0.58, 0.78), (0.28, 1.18), (0.07, 1.44), (0.0, 1.50),
    ]
    make_lathe("ConicalRoof", roof_prof, segs=16, mat=m_roof, parent=root, loc=tpos(0, 2.52, 0), outline=0.026, curve_subdiv=1)
    make_sphere("RoofFinial", radius=0.11, segs=10, rings=7, mat=m_wood, parent=root, loc=tpos(0, 4.04, 0), outline=0.016)

    # Quaint arched door + glowing dormer windows
    make_rounded_box("DoorFrame", size=(0.46, 0.14, 0.72), bevel=0.04, mat=m_wood, parent=root, loc=tpos(0, 0.42, 0.88), outline=0.016)
    make_rounded_box("DoorLeaf", size=(0.36, 0.10, 0.62), bevel=0.03, mat=m_door, parent=root, loc=tpos(0, 0.40, 0.92), outline=0.012)
    for wy, ang in [(1.35, 0.0), (1.92, 0.75), (1.92, -0.75)]:
        wx = math.sin(ang) * 0.76
        wz = math.cos(ang) * 0.76
        make_rounded_box(f"WinFrame_{wy:.1f}_{ang:.1f}", size=(0.34, 0.10, 0.38), bevel=0.03, mat=m_wood, parent=root, loc=tpos(wx, wy, wz), rot=(0, 0, -ang), outline=0.014)
        make_rounded_box(f"WinGlass_{wy:.1f}_{ang:.1f}", size=(0.24, 0.08, 0.28), bevel=0.02, mat=m_win, parent=root, loc=tpos(wx * 1.03, wy, wz * 1.03), rot=(0, 0, -ang), outline=0.0)

    # Articulated Spinning Windmill Sails! (Rotates around local Z in Three.js = Blender Y!)
    sails = make_pivot("SailsPivot", loc=tpos(0, 2.50, 0.88), parent=root)
    make_cylinder("HubAxle", r_top=0.14, r_bot=0.16, depth=0.38, segs=12, bevel=0.03, mat=m_wood, parent=sails, rot=(math.pi * 0.5, 0, 0), outline=0.018)
    make_sphere("HubCap", radius=0.16, segs=10, rings=7, mat=m_roof, parent=sails, loc=tpos(0, 0, 0.18), outline=0.016)

    for i in range(4):
        ang = i * math.pi * 0.5 + math.pi * 0.25
        arm = make_pivot(f"Blade_{i}", rot=(0, ang, 0), parent=sails)
        # Main wooden spar extending along +Z (Blender Z = Three.js +Y)
        make_rounded_box(f"Spar_{i}", size=(0.08, 0.07, 1.85), bevel=0.015, mat=m_wood, parent=arm, loc=(0, 0, 0.96), outline=0.014)
        # Cream billowing cloth sail panel offset slightly to one side of spar
        make_rounded_box(f"Canvas_{i}", size=(0.46, 0.03, 1.38), bevel=0.01, mat=m_sail, parent=arm, loc=(0.24, -0.02, 1.15), rot=(0, 0.14, 0), outline=0.015)
        # Cross slats for authentic Ghibli lattice detail
        for s in range(3):
            make_rounded_box(f"Slat_{i}_{s}", size=(0.48, 0.05, 0.04), bevel=0.008, mat=m_wood, parent=arm, loc=(0.24, 0.0, 0.65 + s * 0.45), outline=0.0)

    export_glb(os.path.join(OUT_DIR, "windmill.glb"), required_pivots=("Root", "SailsPivot"), max_tris=9500)


def build_camphor_tree():
    reset_scene()
    root = make_pivot("Root")

    m_bark = make_cel_mat("CamphorBark", 0x73513A, surface="cel_wood", shadow_hex=0x483126, hi_hex=0x9B7256)
    m_hole = make_cel_mat("CamphorHole", 0x261B16, surface="cel", shadow_hex=0x160F0D, hi_hex=0x382820)
    m_leaf_a = make_cel_mat("CamphorLeafA", 0x4CB35A, surface="cel_foliage", shadow_hex=0x2B724A, hi_hex=0x82DA74)
    m_leaf_b = make_cel_mat("CamphorLeafB", 0x62C864, surface="cel_foliage", shadow_hex=0x378552, hi_hex=0xA2EA82)
    m_leaf_c = make_cel_mat("CamphorLeafC", 0x39944E, surface="cel_foliage", shadow_hex=0x215B3E, hi_hex=0x64BA66)
    m_rope = make_cel_mat("Shimenawa", 0xE8C872, surface="cel", shadow_hex=0xB2904A, hi_hex=0xFFF0A6)
    m_paper = make_cel_mat("ShidePaper", 0xFFFDF5, surface="cel", double_side=True)

    # Organic sculpted camphor trunk with flared root buttress
    trunk_prof = [
        (0.0, 0.0), (1.15, 0.0), (0.98, 0.25), (0.68, 0.72),
        (0.56, 1.35), (0.62, 1.95), (0.85, 2.38), (0.0, 2.55),
    ]
    make_lathe("Trunk", trunk_prof, segs=16, mat=m_bark, parent=root, outline=0.028, curve_subdiv=1)

    # Root flares
    for i in range(5):
        a = i * math.tau / 5 + 0.3
        make_capsule(
            f"RootButtress{i}", r_bot=0.22, r_top=0.12, length=0.65, segs=10,
            mat=m_bark, parent=root, loc=(math.cos(a) * 0.72, math.sin(a) * 0.72, 0.22),
            rot=(math.sin(a) * 0.65, -math.cos(a) * 0.65, 0), outline=0.020,
        )

    # Totoro-style cozy tree knothole + sacred shimenawa rope around waist
    make_sphere("Knothole", radius=0.22, segs=10, rings=7, mat=m_hole, parent=root, loc=tpos(0.06, 0.92, 0.56), scale=(0.95, 0.55, 1.25), outline=0.012)
    make_tube_arc("ShimenawaRope", radius=0.62, tube_r=0.075, segs=16, tube_segs=8, mat=m_rope, parent=root, loc=tpos(0, 1.48, 0), plane="XY", outline=0.014)
    for i in (-1, 0, 1):
        make_rounded_box(f"Shide{i}", size=(0.12, 0.03, 0.26), bevel=0.006, mat=m_paper, parent=root, loc=tpos(i * 0.26, 1.30, 0.66), rot=(0.15, 0, i * 0.2), outline=0.010)

    # Towering billowing Studio Ghibli foliage clouds (smooth lush dome cluster!)
    canopy = make_pivot("CanopyPivot", loc=tpos(0, 2.55, 0), parent=root)
    clouds = [
        (0.0, 1.05, 0.0, 1.75, 1.25, 1.65, m_leaf_b),
        (-1.25, 0.55, 0.35, 1.32, 0.96, 1.22, m_leaf_a),
        (1.28, 0.60, 0.25, 1.35, 0.98, 1.25, m_leaf_a),
        (0.0, 0.45, -1.05, 1.48, 1.00, 1.28, m_leaf_c),
        (-0.85, 0.35, 0.92, 1.08, 0.82, 1.02, m_leaf_b),
        (0.92, 0.32, 0.85, 1.12, 0.84, 1.04, m_leaf_b),
        (-0.45, 1.55, 0.25, 1.05, 0.78, 0.98, m_leaf_b),
        (0.55, 1.48, -0.15, 0.98, 0.72, 0.92, m_leaf_a),
    ]
    for i, (x, y, z, sx, sy, sz, mt) in enumerate(clouds):
        make_sphere(f"LeafCloud{i}", radius=1.0, segs=12, rings=8, mat=mt, parent=canopy, loc=tpos(x, y, z), scale=tscale(sx, sy, sz), outline=0.032)

    export_glb(os.path.join(OUT_DIR, "camphor_tree.glb"), required_pivots=("Root", "CanopyPivot"), max_tris=9500)


def build_meadow_spirit():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0.0, 0), parent=root)

    m_fur = make_cel_mat("SpiritFur", 0x82959E, surface="cel", shadow_hex=0x526476, hi_hex=0xB2C4CC)
    m_belly = make_cel_mat("SpiritBelly", 0xF5EFE0, surface="cel", shadow_hex=0xC8C2B8, hi_hex=0xFFFDF6)
    m_mark = make_cel_mat("SpiritChevron", 0x5D6F7A, surface="cel")
    m_leaf = make_cel_mat("SpiritLeaf", 0x56BD5E, surface="cel_foliage", shadow_hex=0x337D4C, hi_hex=0x8CE37A)
    m_nose = make_cel_mat("SpiritNose", 0x352B28, surface="cel")
    m_blush = make_cel_mat("SpiritBlush", 0xF29B98, surface="cel")

    # Iconic plump Totoro-like silhouette (smooth organic lathe)
    tor_prof = [
        (0.0, 0.02), (0.48, 0.04), (0.72, 0.20), (0.82, 0.48),
        (0.80, 0.82), (0.68, 1.15), (0.54, 1.42), (0.36, 1.56), (0.0, 1.62),
    ]
    make_lathe("Body", tor_prof, segs=20, mat=m_fur, parent=body, sx_ratio=1.04, sy_ratio=0.92, outline=0.026, curve_subdiv=2)
    make_sphere("BellyPatch", radius=0.66, segs=16, rings=10, mat=m_belly, parent=body, loc=tpos(0, 0.64, 0.28), scale=tscale(0.95, 1.02, 0.82), outline=0.0)

    # Classic Ghibli belly crescent chevrons
    for row, (y, xs) in enumerate([(0.88, (-0.22, 0.0, 0.22)), (0.66, (-0.30, -0.10, 0.10, 0.30))]):
        for j, cx in enumerate(xs):
            make_tube_arc(f"Chevron_{row}_{j}", radius=0.075, tube_r=0.020, arc_start=math.pi * 0.15, arc_end=math.pi * 0.85, segs=6, tube_segs=5, mat=m_mark, parent=body, loc=tpos(cx, y, 0.78), plane="XZ", outline=0.0)

    # Expressive Head area pivot
    head = make_pivot("HeadPivot", loc=tpos(0, 1.38, 0), parent=body)
    make_sphere("HeadDome", radius=0.52, segs=16, rings=10, mat=m_fur, parent=head, loc=tpos(0, 0.10, 0.02), scale=tscale(1.06, 0.84, 0.94), outline=0.026)

    for tag, sx in (("L", -1), ("R", 1)):
        ear = make_pivot(f"Ear{tag}", loc=tpos(sx * 0.30, 0.42, -0.02), rot=(0, sx * 0.18, 0), parent=head)
        ear_p = [(0.0, 0.0), (0.11, 0.02), (0.14, 0.14), (0.11, 0.32), (0.04, 0.48), (0.0, 0.52)]
        make_lathe(f"EarMesh{tag}", ear_p, segs=10, mat=m_fur, parent=ear, outline=0.020, curve_subdiv=1)
        build_ghibli_eye(head, tag, sx * 0.21, 0.15, -0.45, r=0.072, lid_hex=0x82959E, sclera=True)
        make_sphere(f"Cheek{tag}", radius=0.07, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.32, 0.02, 0.41), scale=(1.2, 0.4, 0.75), outline=0.0)
        # Whiskers
        for w in (-1, 0, 1):
            make_cylinder(f"Whisker{tag}_{w}", r_top=0.009, r_bot=0.011, depth=0.34, segs=6, bevel=0.0, mat=m_nose, parent=head, loc=tpos(sx * 0.44, 0.03 + w * 0.055, 0.34), rot=(0, math.pi * 0.5 + sx * w * 0.14, 0), outline=0.0)

    make_sphere("Nose", radius=0.068, segs=10, rings=7, mat=m_nose, parent=head, loc=tpos(0, 0.10, 0.49), scale=(1.3, 0.75, 0.75), outline=0.010)
    make_tube_arc("Smile", radius=0.14, tube_r=0.020, arc_start=math.pi * 1.15, arc_end=math.pi * 1.85, segs=8, tube_segs=5, mat=m_nose, parent=head, loc=tpos(0, 0.05, 0.47), plane="XZ", outline=0.0)

    # Charming green lotus-leaf cap perched on head!
    leaf_p = make_pivot("LeafHat", loc=tpos(0, 0.56, 0.02), rot=(0.08, -0.10, 0), parent=head)
    make_lathe("LeafCap", [(0.0, 0.14), (0.28, 0.12), (0.50, 0.04), (0.58, -0.02), (0.0, 0.02)], segs=14, mat=m_leaf, parent=leaf_p, outline=0.018, curve_subdiv=1)
    make_capsule("LeafStem", r_bot=0.025, r_top=0.020, length=0.18, segs=6, mat=m_leaf, parent=leaf_p, loc=tpos(0, 0.20, 0), rot=(0.15, 0.12, 0), outline=0.010)

    # Plump arms + short feet + chunky tail
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.68, 1.06, 0.05), parent=body)
        make_capsule(f"Arm{tag}", r_bot=0.15, r_top=0.18, length=0.44, segs=10, mat=m_fur, parent=arm, loc=tpos(sx * 0.06, -0.22, 0.06), rot=(0.18, sx * 0.25, 0), outline=0.022)
        make_sphere(f"Foot{tag}", radius=0.22, segs=10, rings=7, mat=m_fur, parent=body, loc=tpos(sx * 0.34, 0.10, 0.18), scale=(1.05, 1.25, 0.55), outline=0.018)
    tail = make_pivot("TailPivot", loc=tpos(0, 0.30, -0.68), parent=body)
    make_capsule("Tail", r_bot=0.22, r_top=0.16, length=0.42, segs=10, mat=m_fur, parent=tail, loc=tpos(0, 0.04, -0.22), rot=(1.35, 0, 0), outline=0.022)

    export_glb(os.path.join(OUT_DIR, "meadow_spirit.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "TailPivot", "LeafHat", "LidL", "LidR"), max_tris=9500)


def build_explorer_kid():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_skin = make_cel_mat("KidSkin", 0xF9D3B4, surface="cel_skin", shadow_hex=0xD8A286, hi_hex=0xFFEBD8)
    m_hair = make_cel_mat("KidHair", 0x4E3326, surface="cel", shadow_hex=0x301E18, hi_hex=0x785440)
    m_dress = make_cel_mat("KidDress", 0xE86652, surface="cel", shadow_hex=0xA63E3B, hi_hex=0xFA9278)
    m_shirt = make_cel_mat("KidShirt", 0xFFF7E4, surface="cel", shadow_hex=0xD6CEBF, hi_hex=0xFFFFFF)
    m_hat = make_cel_mat("KidHat", 0xF2D478, surface="cel", shadow_hex=0xC29F50, hi_hex=0xFFF0A6)
    m_ribbon = make_cel_mat("KidRibbon", 0xDF4844, surface="cel", shadow_hex=0x9B2D32, hi_hex=0xF7786E)
    m_boot = make_cel_mat("KidBoot", 0x6E4630, surface="cel", shadow_hex=0x44291E, hi_hex=0x98684C)
    m_blush = make_cel_mat("KidBlush", 0xF69692, surface="cel")

    # Boots + legs
    for tag, sx in (("L", -1), ("R", 1)):
        make_capsule(f"Leg{tag}", r_bot=0.085, r_top=0.095, length=0.28, segs=10, mat=m_skin, parent=body, loc=tpos(sx * 0.16, 0.24, 0), outline=0.014)
        make_sphere(f"Boot{tag}", radius=0.12, segs=10, rings=7, mat=m_boot, parent=body, loc=tpos(sx * 0.16, 0.08, 0.05), scale=(0.95, 1.25, 0.72), outline=0.016)

    # A-line coral pinafore dress over cream blouse
    dress_p = [(0.0, 0.30), (0.42, 0.32), (0.38, 0.56), (0.28, 0.88), (0.22, 0.98), (0.0, 1.02)]
    make_lathe("Dress", dress_p, segs=16, mat=m_dress, parent=body, outline=0.022, curve_subdiv=1)
    make_sphere("Collar", radius=0.25, segs=12, rings=7, mat=m_shirt, parent=body, loc=tpos(0, 0.92, 0.02), scale=(1.05, 0.95, 0.45), outline=0.014)

    # Arms
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.26, 0.90, 0.02), parent=body)
        make_sphere(f"Sleeve{tag}", radius=0.11, segs=10, rings=6, mat=m_shirt, parent=arm, loc=tpos(sx * 0.04, -0.04, 0), outline=0.014)
        make_capsule(f"Arm{tag}", r_bot=0.065, r_top=0.072, length=0.24, segs=8, mat=m_skin, parent=arm, loc=tpos(sx * 0.10, -0.18, 0.04), rot=(0.2, sx * 0.35, 0), outline=0.014)

    # Cute Miyazaki round head + bob haircut + big straw sunhat!
    head = make_pivot("HeadPivot", loc=tpos(0, 1.02, 0), parent=body)
    make_sphere("Head", radius=0.35, segs=16, rings=11, mat=m_skin, parent=head, loc=tpos(0, 0.26, 0.02), scale=(1.02, 0.96, 0.98), outline=0.022)
    make_sphere("HairCap", radius=0.37, segs=16, rings=10, mat=m_hair, parent=head, loc=tpos(0, 0.30, -0.05), scale=(1.06, 1.02, 0.96), outline=0.022)
    # Two cute pigtails (Mei style!)
    for tag, sx in (("L", -1), ("R", 1)):
        make_sphere(f"Pigtail{tag}", radius=0.14, segs=10, rings=7, mat=m_hair, parent=head, loc=tpos(sx * 0.36, 0.28, -0.08), scale=(0.9, 0.85, 1.2), outline=0.016)
        build_ghibli_eye(head, tag, sx * 0.13, 0.27, -0.32, r=0.056, lid_hex=0xF9D3B4, sclera=True)
        make_sphere(f"Cheek{tag}", radius=0.055, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.22, 0.18, 0.29), scale=(1.2, 0.4, 0.72), outline=0.0)
    make_tube_arc("Smile", radius=0.075, tube_r=0.014, arc_start=math.pi * 1.15, arc_end=math.pi * 1.85, segs=8, tube_segs=5, mat=m_hair, parent=head, loc=tpos(0, 0.18, 0.34), plane="XZ", outline=0.0)

    # Big straw sunhat with red ribbon
    hat = make_pivot("HatPivot", loc=tpos(0, 0.52, -0.02), rot=(-0.10, 0, 0), parent=head)
    hat_p = [(0.0, 0.0), (0.64, -0.02), (0.62, 0.04), (0.36, 0.06), (0.33, 0.24), (0.20, 0.30), (0.0, 0.32)]
    make_lathe("StrawHat", hat_p, segs=18, mat=m_hat, parent=hat, outline=0.020, curve_subdiv=1)
    make_cylinder("HatRibbon", r_top=0.35, r_bot=0.36, depth=0.075, segs=16, bevel=0.01, mat=m_ribbon, parent=hat, loc=tpos(0, 0.10, 0), outline=0.012)

    export_glb(os.path.join(OUT_DIR, "explorer_kid.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "LidL", "LidR"), max_tris=9500)


def build_little_fox():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_coat = make_cel_mat("FoxCoat", 0xE68E42, surface="cel", shadow_hex=0xA4582E, hi_hex=0xFAB96E)
    m_cream = make_cel_mat("FoxCream", 0xFFF4DE, surface="cel", shadow_hex=0xD2C4B0, hi_hex=0xFFFFFF)
    m_tip = make_cel_mat("FoxDark", 0x4E3224, surface="cel", shadow_hex=0x301E18, hi_hex=0x76503C)
    m_blush = make_cel_mat("FoxBlush", 0xF59690, surface="cel")

    # Sitting woodland fox-squirrel body
    b_prof = [(0.0, 0.02), (0.26, 0.04), (0.34, 0.20), (0.32, 0.42), (0.24, 0.62), (0.14, 0.72), (0.0, 0.76)]
    make_lathe("Body", b_prof, segs=14, mat=m_coat, parent=body, sy_ratio=1.08, outline=0.020, curve_subdiv=1)
    make_sphere("ChestTuft", radius=0.24, segs=12, rings=8, mat=m_cream, parent=body, loc=tpos(0, 0.36, 0.18), scale=(0.95, 0.72, 1.15), outline=0.014)

    for tag, sx in (("L", -1), ("R", 1)):
        make_capsule(f"Paw{tag}", r_bot=0.06, r_top=0.065, length=0.16, segs=8, mat=m_tip, parent=body, loc=tpos(sx * 0.14, 0.12, 0.24), rot=(0.4, 0, 0), outline=0.012)

    head = make_pivot("HeadPivot", loc=tpos(0, 0.72, 0.06), parent=body)
    make_sphere("Head", radius=0.30, segs=14, rings=10, mat=m_coat, parent=head, loc=tpos(0, 0.16, 0.02), scale=(1.12, 0.96, 0.92), outline=0.020)
    make_sphere("Snout", radius=0.14, segs=12, rings=8, mat=m_cream, parent=head, loc=tpos(0, 0.10, 0.26), scale=(1.15, 1.05, 0.78), outline=0.014)
    make_sphere("Nose", radius=0.048, segs=8, rings=6, mat=m_tip, parent=head, loc=tpos(0, 0.13, 0.38), outline=0.008)

    for tag, sx in (("L", -1), ("R", 1)):
        ear = make_pivot(f"Ear{tag}", loc=tpos(sx * 0.21, 0.34, -0.02), rot=(0, sx * 0.42, 0), parent=head)
        make_lathe(f"EarOuter{tag}", [(0.0, 0.0), (0.11, 0.04), (0.10, 0.22), (0.04, 0.38), (0.0, 0.42)], segs=10, mat=m_coat, parent=ear, outline=0.016, curve_subdiv=1)
        make_sphere(f"EarTip{tag}", radius=0.055, segs=8, rings=5, mat=m_tip, parent=ear, loc=(0, 0, 0.35), outline=0.0)
        build_ghibli_eye(head, tag, sx * 0.13, 0.19, -0.25, r=0.052, lid_hex=0xE68E42, sclera=True)
        make_sphere(f"Cheek{tag}", radius=0.05, segs=8, rings=5, mat=m_blush, parent=head, loc=tpos(sx * 0.22, 0.11, 0.23), scale=(1.2, 0.4, 0.7), outline=0.0)

    # Big fluffy curved Teto tail!
    tail = make_pivot("TailPivot", loc=tpos(0, 0.20, -0.28), parent=body)
    make_capsule("TailMain", r_bot=0.12, r_top=0.22, length=0.58, segs=12, mat=m_coat, parent=tail, loc=tpos(0, 0.22, -0.24), rot=(0.68, 0, 0), outline=0.020)
    make_sphere("TailTip", radius=0.20, segs=10, rings=7, mat=m_cream, parent=tail, loc=tpos(0, 0.50, -0.44), scale=(0.95, 1.15, 0.95), outline=0.018)

    export_glb(os.path.join(OUT_DIR, "little_fox.glb"), required_pivots=("Root", "BodyPivot", "HeadPivot", "TailPivot", "LidL", "LidR"), max_tris=9500)


def build_all():
    build_hilltop_island()
    build_windmill()
    build_camphor_tree()
    build_meadow_spirit()
    build_explorer_kid()
    build_little_fox()


if __name__ == "__main__":
    build_all()
