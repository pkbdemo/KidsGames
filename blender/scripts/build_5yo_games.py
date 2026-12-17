"""
KidsGames Blender — Batch 4: All 5yo 3D Adventure Games Stylized Low-Poly Assets
Outputs:
  assets/models/blocks/:
    cube.glb, roof.glb, tower.glb, arch.glb, star.glb
  assets/models/env/:
    blocks-island.glb, driver-barn.glb
  assets/models/props/:
    memory-card.glb, boost-ramp.glb
  assets/models/vehicles/:
    rainbow-car.glb
  assets/models/characters/:
    gingerbread.glb
  assets/models/runner/:
    obs-cane.glb, obs-cake.glb, obs-arch.glb, obs-platform.glb,
    gummy-bear.glb, potion.glb, candy-house.glb
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
MODELS_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models"))
BLOCKS_DIR = os.path.join(MODELS_DIR, "blocks")
ENV_DIR = os.path.join(MODELS_DIR, "env")
PROPS_DIR = os.path.join(MODELS_DIR, "props")
VEH_DIR = os.path.join(MODELS_DIR, "vehicles")
CHAR_DIR = os.path.join(MODELS_DIR, "characters")
RUN_DIR = os.path.join(MODELS_DIR, "runner")
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


# ─────────────────────────────────────────────────────────────────────────────
# 1. 3D Blocks Town (f_) — 5 Dynamic-Color Toy Blocks + Floating Meadow Island
# ─────────────────────────────────────────────────────────────────────────────

def build_blocks_town():
    # 1. Toy House Cube (1.06 x 1.06 x 1.06, bottom at Y = 0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    prim = lk.make_mat("BlockPrim", 0xFF7B7B, surface="vinyl", clearcoat=0.45, tint_slot="primary")
    trim = lk.make_mat("BlockTrim", 0xFFF8EB, surface="vinyl")
    glass = lk.make_mat("BlockGlass", 0x7ED8FF, surface="gloss", clearcoat=0.95)
    lk.make_chamfer_box("CubeMain", size=(1.04, 1.04, 1.04), bevel=0.10, mat=prim, parent=body, loc=tpos(0, 0.52, 0))
    # Cute window frames on front & back so stacked blocks read like charming toy cottages!
    for sz in (1, -1):
        lk.make_chamfer_box(f"WinFrame_{sz}", size=(0.44, 0.06, 0.44), bevel=0.018, mat=trim, parent=body, loc=tpos(0, 0.55, sz * 0.51))
        lk.make_chamfer_box(f"WinGlass_{sz}", size=(0.32, 0.04, 0.32), bevel=0.01, mat=glass, parent=body, loc=tpos(0, 0.55, sz * 0.53))
    lk.export_glb(os.path.join(BLOCKS_DIR, "cube.glb"), required_pivots=["BodyPivot"], max_tris=420)

    # 2. Faceted Pitched Toy Roof with Cute Chimney (bottom at Y = 0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    prim = lk.make_mat("RoofPrim", 0xFF6B6B, surface="vinyl", clearcoat=0.48, tint_slot="primary")
    chim = lk.make_mat("RoofChim", 0xFFF2DE, surface="wood")
    lk.make_cylinder("RoofPyramid", r_top=0.04, r_bot=0.78, depth=1.06, segs=4, bevel=0.04, mat=prim, parent=body, loc=tpos(0, 0.53, 0), rot=(0, 0, math.pi * 0.25))
    lk.make_chamfer_box("Chimney", size=(0.24, 0.24, 0.44), bevel=0.03, mat=chim, parent=body, loc=tpos(0.28, 0.68, -0.18))
    lk.export_glb(os.path.join(BLOCKS_DIR, "roof.glb"), required_pivots=["BodyPivot"], max_tris=240)

    # 3. Castle Turret Tower with 4 Battlements (bottom at Y = 0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    prim = lk.make_mat("TowerPrim", 0x5AC8FF, surface="vinyl", clearcoat=0.45, tint_slot="primary")
    trim = lk.make_mat("TowerTrim", 0xFFF7E6, surface="vinyl")
    lk.make_cylinder("TowerShaft", r_top=0.45, r_bot=0.49, depth=0.92, segs=8, bevel=0.04, mat=prim, parent=body, loc=tpos(0, 0.46, 0))
    lk.make_cylinder("TowerCollar", r_top=0.52, r_bot=0.48, depth=0.14, segs=8, bevel=0.025, mat=trim, parent=body, loc=tpos(0, 0.90, 0))
    for i in range(4):
        a = i * math.pi * 0.5 + math.pi * 0.25
        lk.make_chamfer_box(f"Merlon{i}", size=(0.22, 0.22, 0.18), bevel=0.025, mat=prim, parent=body, loc=tpos(math.cos(a) * 0.36, 1.03, math.sin(a) * 0.36))
    lk.export_glb(os.path.join(BLOCKS_DIR, "tower.glb"), required_pivots=["BodyPivot"], max_tris=420)

    # 4. Sculpted Wooden Archway Block (bottom at Y = 0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    prim = lk.make_mat("ArchPrim", 0xFFC84A, surface="vinyl", clearcoat=0.45, tint_slot="primary")
    trim = lk.make_mat("ArchKeystone", 0xFFF7E4, surface="vinyl")
    for sx in (-0.36, 0.36):
        lk.make_chamfer_box(f"Pillar_{sx:.1f}", size=(0.30, 0.86, 0.86), bevel=0.055, mat=prim, parent=body, loc=tpos(sx, 0.43, 0))
    lk.make_chamfer_box("Lintel", size=(1.06, 0.90, 0.32), bevel=0.06, mat=prim, parent=body, loc=tpos(0, 0.90, 0))
    lk.make_chamfer_box("Keystone", size=(0.24, 0.94, 0.28), bevel=0.04, mat=trim, parent=body, loc=tpos(0, 0.92, 0))
    lk.export_glb(os.path.join(BLOCKS_DIR, "arch.glb"), required_pivots=["BodyPivot"], max_tris=320)

    # 5. Spinning Star Monument Block (bottom at Y = 0, SpinStar pivot at Y = 0.82)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    ped = lk.make_mat("StarPed", 0xFFF4DC, surface="wood")
    gold = lk.make_mat("StarGold", 0xFFD54A, surface="metal", roughness=0.16, glow=0.28)
    lk.make_cylinder("StandBase", r_top=0.24, r_bot=0.34, depth=0.16, segs=8, bevel=0.03, mat=ped, parent=body, loc=tpos(0, 0.08, 0))
    lk.make_cylinder("StandPost", r_top=0.065, r_bot=0.085, depth=0.52, segs=6, mat=ped, parent=body, loc=tpos(0, 0.38, 0))
    spin = lk.make_pivot("SpinStar", loc=tpos(0, 0.84, 0), parent=body)
    pts = []
    for i in range(10):
        a = i * math.pi / 5.0 + math.pi * 0.5
        r = 0.46 if i % 2 == 0 else 0.22
        pts.append((math.cos(a) * r, math.sin(a) * r))
    lk.make_extruded_poly("StarMesh", pts, depth=0.18, bevel=0.05, mat=gold, parent=spin)
    lk.export_glb(os.path.join(BLOCKS_DIR, "star.glb"), required_pivots=["BodyPivot", "SpinStar"], max_tris=380)

    # 6. Floating Polygonal Cliff Base Island for 6x6 Blocks Town (top surface Y = 0.0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    grass = lk.make_mat("BlkGrass", 0x62D868, surface="plush", sheen=0.55)
    soil = lk.make_mat("BlkSoil", 0xCC8D59, surface="wood")
    rock = lk.make_mat("BlkRock", 0xB2764A, surface="wood")
    lk.make_chamfer_box("MeadowDeck", size=(8.6, 8.6, 0.56), bevel=0.24, mat=grass, parent=body, loc=tpos(0, -0.28, 0))
    lk.make_cylinder("CliffUnder", r_top=5.65, r_bot=2.1, depth=1.85, segs=8, bevel=0.16, mat=soil, parent=body, loc=tpos(0, -1.42, 0), rot=(0, 0, math.pi / 8.0))
    for idx, (rx, ry, rz) in enumerate([(-2.8, -1.5, 2.2), (2.9, -1.4, -2.0), (-2.2, -1.6, -2.6), (2.5, -1.5, 2.4)]):
        lk.make_icosphere(f"Rock{idx}", radius=0.85, subdiv=1, mat=rock, parent=body, loc=tpos(rx, ry, rz), jitter=0.14, seed=idx + 40)
    lk.export_glb(os.path.join(ENV_DIR, "blocks-island.glb"), required_pivots=["BodyPivot"], max_tris=650)


# ─────────────────────────────────────────────────────────────────────────────
# 2. 3D Flipping Memory Card Shell (m_) — 2.0 x 0.28 x 2.0 (Scaled per level!)
#    Note: Front image plane at Y = -0.168 stays in m_ per AGENTS.md!
# ─────────────────────────────────────────────────────────────────────────────

def build_memory_card():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    card_m = lk.make_mat("CardBack", 0x9E84FF, surface="gloss", roughness=0.22, clearcoat=0.78, tint_slot="primary")
    frame = lk.make_mat("CardFrame", 0xFFF7E8, surface="vinyl")
    star_m = lk.make_mat("CardStar", 0xFFDF5C, surface="metal", roughness=0.18, glow=0.22)

    lk.make_chamfer_box("CardShell", size=(2.0, 2.0, 0.28), bevel=0.09, mat=card_m, parent=body, loc=tpos(0, 0, 0))
    lk.make_chamfer_box("CardFaceRim", size=(1.88, 1.88, 0.05), bevel=0.02, mat=frame, parent=body, loc=tpos(0, -0.135, 0))
    # Faceted raised gold star ornament on the top (+Y) back of the card!
    pts = []
    for i in range(10):
        a = i * math.pi / 5.0 + math.pi * 0.5
        r = 0.42 if i % 2 == 0 else 0.20
        pts.append((math.cos(a) * r, math.sin(a) * r))
    lk.make_extruded_poly("BackStar", pts, depth=0.08, bevel=0.022, mat=star_m, parent=body, loc=tpos(0, 0.16, 0), plane="XY")
    lk.export_glb(os.path.join(PROPS_DIR, "memory-card.glb"), required_pivots=["BodyPivot"], max_tris=320)


# ─────────────────────────────────────────────────────────────────────────────
# 3. 3D Rainbow Car (g_) — Articulated Convertible + Driver + Barn + Ramp
# ─────────────────────────────────────────────────────────────────────────────

def build_rainbow_car_assets():
    # 1. Stylized Low-Poly Rainbow Toy Convertible Car (facing +Z!)
    lk.reset_scene()
    car = lk.make_pivot("CarRoot")
    body = lk.make_pivot("BodyPivot", parent=car)

    red = lk.make_mat("CarCoral", 0xFF6B5B, surface="gloss", roughness=0.16, clearcoat=0.95)
    stripe_y = lk.make_mat("CarStripeY", 0xFFD94A, surface="gloss", clearcoat=0.88)
    stripe_b = lk.make_mat("CarStripeB", 0x4BC8FF, surface="gloss", clearcoat=0.88)
    wind = lk.make_mat("CarWindshield", 0x9CE0FF, surface="gloss", roughness=0.08, clearcoat=1.0)
    chrome = lk.make_mat("CarChrome", 0xF5F7FA, surface="metal", roughness=0.15)
    lamp = lk.make_mat("CarHeadlight", 0xFFF28A, surface="emissive", glow=0.78)
    tail_l = lk.make_mat("CarTaillight", 0xFF3A4A, surface="emissive", glow=0.52)
    bear_m = lk.make_mat("DriverBear", 0xD9985A, surface="plush")
    snout_m = lk.make_mat("DriverSnout", 0xFCE8C5, surface="plush")
    eye_m = lk.make_mat("DriverEye", 0x221612, surface="gloss", raw_color=True)
    tire_m = lk.make_mat("CarTire", 0x3A3D45, surface="vinyl", roughness=0.65)
    hub_m = lk.make_mat("CarHub", 0xFFE680, surface="metal", roughness=0.18)

    # Sculpted rounded-chamfer racing toy chassis
    lk.make_chamfer_box("ChassisLower", size=(1.42, 2.12, 0.56), bevel=0.16, mat=red, parent=body, loc=tpos(0, 0.50, 0))
    lk.make_chamfer_box("Hood", size=(1.22, 0.84, 0.26), bevel=0.10, mat=red, parent=body, loc=tpos(0, 0.72, 0.52))
    # Playful rainbow trim stripes along sides & spoiler
    lk.make_chamfer_box("StripeYellow", size=(1.48, 1.72, 0.11), bevel=0.03, mat=stripe_y, parent=body, loc=tpos(0, 0.50, 0))
    lk.make_chamfer_box("StripeBlue", size=(1.46, 1.62, 0.08), bevel=0.02, mat=stripe_b, parent=body, loc=tpos(0, 0.39, 0))
    # Rear Spoiler Wing
    lk.make_chamfer_box("Spoiler", size=(1.36, 0.30, 0.10), bevel=0.03, mat=stripe_y, parent=body, loc=tpos(0, 0.96, -0.88), rot=(0.18, 0, 0))
    for sx in (-0.42, 0.42):
        lk.make_chamfer_box(f"SpoilerStrut{sx:.1f}", size=(0.10, 0.16, 0.28), bevel=0.02, mat=red, parent=body, loc=tpos(sx, 0.80, -0.86))
    # Chrome Front & Rear Bumpers + Glowing Headlights & Taillights
    lk.make_chamfer_box("FrontBumper", size=(1.32, 0.18, 0.16), bevel=0.06, mat=chrome, parent=body, loc=tpos(0, 0.34, 1.06))
    lk.make_chamfer_box("RearBumper", size=(1.32, 0.16, 0.15), bevel=0.05, mat=chrome, parent=body, loc=tpos(0, 0.34, -1.06))
    for sx in (-0.44, 0.44):
        lk.make_cylinder(f"Headlight_{sx:.1f}", r_top=0.16, r_bot=0.16, depth=0.12, segs=8, mat=lamp, parent=body, loc=tpos(sx, 0.58, 1.04), rot=(math.pi * 0.5, 0, 0))
        lk.make_chamfer_box(f"Taillight_{sx:.1f}", size=(0.24, 0.10, 0.14), bevel=0.03, mat=tail_l, parent=body, loc=tpos(sx, 0.56, -1.04))
    # Tilted Sky-Blue Windshield with Chrome Frame
    lk.make_chamfer_box("WindshieldFrame", size=(1.18, 0.14, 0.48), bevel=0.04, mat=chrome, parent=body, loc=tpos(0, 0.96, 0.36), rot=(-0.28, 0, 0))
    lk.make_chamfer_box("WindshieldGlass", size=(1.04, 0.16, 0.36), bevel=0.02, mat=wind, parent=body, loc=tpos(0, 0.96, 0.36), rot=(-0.28, 0, 0))

    # Cute Stylized Bear Driver peeking happily above the cockpit!
    lk.make_faceted_sphere("DriverHead", radius=0.34, segs=8, rings=6, mat=bear_m, parent=body, loc=tpos(0, 1.12, -0.14))
    for sx in (-0.26, 0.26):
        lk.make_cylinder(f"DriverEar_{sx:.1f}", r_top=0.12, r_bot=0.12, depth=0.08, segs=7, bevel=0.02, mat=bear_m, parent=body, loc=tpos(sx, 1.40, -0.14), rot=(math.pi * 0.5, 0, 0))
        lk.make_icosphere(f"DriverEye_{sx:.1f}", radius=0.055, subdiv=1, mat=eye_m, parent=body, loc=tpos(sx * 0.5, 1.16, 0.16))
    lk.make_chamfer_box("DriverMuzzle", size=(0.24, 0.16, 0.16), bevel=0.05, mat=snout_m, parent=body, loc=tpos(0, 1.04, 0.16))

    # 4 Articulated Spinning Wheel Pivots (exact coords matching g_._buildCar!)
    for name, wx, wz in [("WheelFL", -0.74, 0.62), ("WheelFR", 0.74, 0.62), ("WheelRL", -0.74, -0.62), ("WheelRR", 0.74, -0.62)]:
        wp = lk.make_pivot(name, loc=tpos(wx, 0.32, wz), parent=car)
        lk.make_cylinder(f"{name}_Tire", r_top=0.33, r_bot=0.33, depth=0.26, segs=10, bevel=0.05, mat=tire_m, parent=wp, rot=(0, math.pi * 0.5, 0))
        lk.make_cylinder(f"{name}_Hub", r_top=0.17, r_bot=0.17, depth=0.29, segs=6, mat=hub_m, parent=wp, rot=(0, math.pi * 0.5, 0))

    lk.export_glb(
        os.path.join(VEH_DIR, "rainbow-car.glb"),
        required_pivots=["CarRoot", "BodyPivot", "WheelFL", "WheelFR", "WheelRL", "WheelRR"],
        max_tris=1400,
    )

    # 2. Center Hill Mini Toy Barn Landmark (driver-barn.glb, bottom at Y = 0)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    wall = lk.make_mat("DrvBarnWall", 0xEE5448, surface="wood")
    roof = lk.make_mat("DrvBarnRoof", 0xA83D32, surface="wood")
    trim = lk.make_mat("DrvBarnTrim", 0xFFF7E4, surface="vinyl")
    lk.make_chamfer_box("BarnBox", size=(2.0, 1.8, 1.4), bevel=0.10, mat=wall, parent=body, loc=tpos(0, 0.70, 0))
    lk.make_cylinder("BarnRoof", r_top=0.08, r_bot=1.65, depth=1.12, segs=4, bevel=0.05, mat=roof, parent=body, loc=tpos(0, 1.92, 0), rot=(0, 0, math.pi * 0.25))
    lk.make_chamfer_box("BarnDoor", size=(0.76, 0.16, 0.90), bevel=0.04, mat=trim, parent=body, loc=tpos(0, 0.46, 0.88))
    lk.make_chamfer_box("Cupola", size=(0.42, 0.42, 0.42), bevel=0.04, mat=trim, parent=body, loc=tpos(0, 2.48, 0))
    lk.export_glb(os.path.join(ENV_DIR, "driver-barn.glb"), required_pivots=["BodyPivot"], max_tris=420)

    # 3. Rainbow Boost Jump Ramp (boost-ramp.glb)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    base_m = lk.make_mat("RampBase", 0xFF9F38, surface="gloss", clearcoat=0.78)
    chev = lk.make_mat("RampChevron", 0xFFF05A, surface="emissive", glow=0.58)
    ramp_pts = [(-0.95, 0.0), (0.95, 0.0), (0.95, 0.56)]
    lk.make_extruded_poly("RampWedge", ramp_pts, depth=1.35, bevel=0.05, mat=base_m, parent=body, loc=tpos(0, 0.02, 0), rot=(0, 0, math.pi * 0.5))
    lk.make_chamfer_box("BoostStrip", size=(0.95, 1.25, 0.06), bevel=0.015, mat=chev, parent=body, loc=tpos(0, 0.32, 0.04), rot=(0.28, 0, 0))
    lk.export_glb(os.path.join(PROPS_DIR, "boost-ramp.glb"), required_pivots=["BodyPivot"], max_tris=240)


# ─────────────────────────────────────────────────────────────────────────────
# 4. Gingerbread Cookie Runner (L_) — Full 3D Articulated Gingerbread Man + Obstacles + Collectibles!
# ─────────────────────────────────────────────────────────────────────────────

def build_gingerbread_runner():
    # 1. FULL 3D ARTICULATED STYLIZED LOW-POLY GINGERBREAD MAN (char-gingerbread.glb)
    #    Height ~1.85 units, feet right near Y = 0.0 so he runs smoothly right on groundY!
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    cookie = lk.make_mat("GingerCookie", 0xCF8342, surface="plush", roughness=0.52, clearcoat=0.18, sheen=0.42)
    icing = lk.make_mat("RoyalIcing", 0xFFFDF8, surface="gloss", roughness=0.14, clearcoat=0.90, raw_color=True)
    scarf_m = lk.make_mat("ScarfRed", 0xF03D4D, surface="plush", sheen=0.72)
    scarf_s = lk.make_mat("ScarfGold", 0xFFD94A, surface="vinyl")
    btn_r = lk.make_mat("BtnCherry", 0xFF4566, surface="gloss", clearcoat=1.0)
    btn_g = lk.make_mat("BtnMint", 0x45DF82, surface="gloss", clearcoat=1.0)
    blush = lk.make_mat("GingerBlush", 0xFF8294, surface="vinyl", opacity=0.78)
    smile = lk.make_mat("GingerSmile", 0xFFFDF8, surface="gloss", raw_color=True)

    # Plump Chamfered Cookie Torso (centered at Y = 0.72 so legs reach Y = 0.0!)
    lk.make_chamfer_box("Torso", size=(0.56, 0.28, 0.62), bevel=0.11, mat=cookie, parent=body, loc=tpos(0, 0.72, 0))
    # Two Gleaming Gumdrop Candy Buttons!
    lk.make_icosphere("Button1", radius=0.078, subdiv=1, mat=btn_r, parent=body, loc=tpos(0, 0.80, 0.16), scale=tscale(1.0, 1.0, 0.65))
    lk.make_icosphere("Button2", radius=0.078, subdiv=1, mat=btn_g, parent=body, loc=tpos(0, 0.60, 0.16), scale=tscale(1.0, 1.0, 0.65))

    # Cozy Red Scarf Collar + Articulated 2-Segment Flowing Scarf Tails (trailing toward -Z back!)
    lk.make_tube_arc("ScarfCollar", radius=0.25, tube_r=0.078, segs=9, tube_segs=6, mat=scarf_m, parent=body, loc=tpos(0, 1.02, 0), plane="XY")
    sc1 = lk.make_pivot("Scarf1", loc=tpos(0, 1.00, -0.22), parent=body)
    lk.make_chamfer_box("ScarfTail1", size=(0.18, 0.42, 0.08), bevel=0.025, mat=scarf_m, parent=sc1, loc=tpos(0, -0.04, -0.20), rot=(-0.22, 0, 0))
    lk.make_chamfer_box("ScarfStripe1", size=(0.19, 0.08, 0.09), bevel=0.015, mat=scarf_s, parent=sc1, loc=tpos(0, -0.06, -0.32), rot=(-0.22, 0, 0))
    sc2 = lk.make_pivot("Scarf2", loc=tpos(0, -0.08, -0.38), parent=sc1)
    lk.make_chamfer_box("ScarfTail2", size=(0.16, 0.36, 0.075), bevel=0.022, mat=scarf_m, parent=sc2, loc=tpos(0, -0.02, -0.16), rot=(-0.15, 0, 0))

    # Articulated Hip-Pivoted Cookie Legs + Royal Icing Ankle Cuffs!
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.17, 0.44, 0), parent=body)
        lk.make_capsule(f"LegMesh{tag}", r_bot=0.115, r_top=0.12, length=0.28, segs=7, mat=cookie, parent=leg, loc=tpos(0, -0.22, 0))
        lk.make_tube_arc(f"AnkleIcing{tag}", radius=0.115, tube_r=0.032, segs=8, tube_segs=5, mat=icing, parent=leg, loc=tpos(0, -0.28, 0), plane="XY")

    # Articulated Shoulder-Pivoted Cookie Arms + Royal Icing Wrist Cuffs!
    for tag, sx in [("L", -1), ("R", 1)]:
        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.34, 0.90, 0), parent=body)
        lk.make_capsule(f"ArmMesh{tag}", r_bot=0.095, r_top=0.105, length=0.28, segs=7, mat=cookie, parent=arm, loc=tpos(sx * 0.06, -0.18, 0), rot=(0, sx * (-0.28), 0))
        lk.make_tube_arc(f"WristIcing{tag}", radius=0.098, tube_r=0.028, segs=7, tube_segs=5, mat=icing, parent=arm, loc=tpos(sx * 0.10, -0.24, 0), plane="XY")

    # Articulated Expressive Round Cookie Head + Frosting Hair Swirl + Eyes!
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 1.38, 0.02), parent=body)
    lk.make_cylinder("HeadCookie", r_top=0.40, r_bot=0.40, depth=0.28, segs=10, bevel=0.10, mat=cookie, parent=head, rot=(math.pi * 0.5, 0, 0))
    # Playful Royal Icing Hair Swirl Curl seated snugly on crown of head!
    lk.make_tube_arc("HairSwirl", radius=0.14, tube_r=0.068, arc_start=0.05, arc_end=math.pi * 1.15, segs=7, tube_segs=5, taper_ends=0.45, mat=icing, parent=head, loc=tpos(0.02, 0.29, 0.04), plane="XZ")
    # Expressive Icing Eyebrows & Big Joyful White Icing Smile!
    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_chamfer_box(f"Brow{tag}", size=(0.14, 0.05, 0.045), bevel=0.015, mat=icing, parent=head, loc=tpos(sx * 0.15, 0.19, 0.17), rot=(0, sx * (-0.22), 0))
        lk.make_icosphere(f"Cheek{tag}", radius=0.072, subdiv=1, mat=blush, parent=head, loc=tpos(sx * 0.23, -0.05, 0.16), scale=tscale(1.15, 0.72, 0.42))
    lk.make_tube_arc("SmileArc", radius=0.14, tube_r=0.028, arc_start=math.pi * 1.12, arc_end=math.pi * 1.88, segs=7, tube_segs=5, taper_ends=0.35, mat=smile, parent=head, loc=tpos(0, -0.04, 0.18), plane="XZ")

    lk.build_stylized_eye(head, "L", -0.14, 0.07, -0.17, r=0.068, lid_hex=0xCF8342, iris_hex=0x26150E, surface="plush")
    lk.build_stylized_eye(head, "R", 0.14, 0.07, -0.17, r=0.068, lid_hex=0xCF8342, iris_hex=0x26150E, surface="plush")

    lk.export_glb(
        os.path.join(CHAR_DIR, "gingerbread.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "OpenEyeL", "HappyEyeL", "ArmL", "ArmR", "LegL", "LegR", "Scarf1", "Scarf2"],
        max_tris=1850,
    )

    # 2. Obstacle: Low Candy Cane & Mint Swirl (obs-cane.glb, bottom=0, top~1.15)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    base_m = lk.make_mat("CaneBase", 0xFFF5E6, surface="vinyl")
    red = lk.make_mat("CaneRed", 0xF04556, surface="gloss", clearcoat=0.92)
    mint = lk.make_mat("CaneMint", 0x6BE388, surface="gloss", clearcoat=0.88)
    lk.make_chamfer_box("SnowBase", size=(0.95, 0.68, 0.24), bevel=0.07, mat=base_m, parent=body, loc=tpos(0, 0.12, 0))
    lk.make_cylinder("CaneShaft", r_top=0.13, r_bot=0.15, depth=0.86, segs=8, mat=red, parent=body, loc=tpos(-0.18, 0.54, 0))
    lk.make_cylinder("CaneStripe", r_top=0.15, r_bot=0.15, depth=0.22, segs=8, mat=base_m, parent=body, loc=tpos(-0.18, 0.56, 0))
    lk.make_tube_arc("CaneHook", radius=0.22, tube_r=0.12, arc_start=0.0, arc_end=math.pi, segs=8, tube_segs=6, mat=red, parent=body, loc=tpos(0.04, 0.96, 0), plane="XZ")
    lk.make_cylinder("MintCandy", r_top=0.31, r_bot=0.31, depth=0.15, segs=8, bevel=0.04, mat=mint, parent=body, loc=tpos(0.24, 0.44, 0.08), rot=(math.pi * 0.5, 0, 0))
    lk.export_glb(os.path.join(RUN_DIR, "obs-cane.glb"), required_pivots=["BodyPivot"], max_tris=650)

    # 3. Obstacle: 2-Tier Strawberry Cake Tower (obs-cake.glb, bottom=0, top~2.15)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    sponge = lk.make_mat("CakeSponge", 0xF6C69C, surface="plush")
    cream = lk.make_mat("CakeCream", 0xFFF9EE, surface="gloss", clearcoat=0.72)
    pink = lk.make_mat("CakePink", 0xFF8FB0, surface="gloss", clearcoat=0.82)
    cherry = lk.make_mat("CakeCherry", 0xE62840, surface="gloss", clearcoat=1.0)
    lk.make_cylinder("Tier1", r_top=0.56, r_bot=0.62, depth=0.92, segs=10, bevel=0.05, mat=sponge, parent=body, loc=tpos(0, 0.46, 0))
    lk.make_cylinder("Frost1", r_top=0.60, r_bot=0.58, depth=0.22, segs=10, bevel=0.05, mat=cream, parent=body, loc=tpos(0, 0.96, 0))
    lk.make_cylinder("Tier2", r_top=0.42, r_bot=0.46, depth=0.82, segs=10, bevel=0.05, mat=pink, parent=body, loc=tpos(0, 1.46, 0))
    lk.make_cylinder("Frost2", r_top=0.46, r_bot=0.44, depth=0.20, segs=10, bevel=0.04, mat=cream, parent=body, loc=tpos(0, 1.92, 0))
    lk.make_icosphere("TopCherry", radius=0.20, subdiv=2, mat=cherry, parent=body, loc=tpos(0, 2.16, 0))
    lk.export_glb(os.path.join(RUN_DIR, "obs-cake.glb"), required_pivots=["BodyPivot"], max_tris=650)

    # 4. Obstacle: Hanging Chocolate Wafer Slide Arch (obs-arch.glb, clear tunnel under Y=1.08!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    choco = lk.make_mat("ArchChoco", 0x8F5638, surface="wood")
    cream = lk.make_mat("ArchCream", 0xFFF5E0, surface="gloss")
    pink = lk.make_mat("ArchPink", 0xFF7FA4, surface="gloss", clearcoat=0.88)
    rod = lk.make_mat("ArchRod", 0xF0A84A, surface="metal", roughness=0.22)
    lk.make_chamfer_box("WaferBlock", size=(1.76, 0.72, 0.96), bevel=0.10, mat=choco, parent=body, loc=tpos(0, 1.62, 0))
    lk.make_chamfer_box("CreamLayer", size=(1.82, 0.76, 0.24), bevel=0.05, mat=cream, parent=body, loc=tpos(0, 1.20, 0))
    lk.make_chamfer_box("PinkBand", size=(1.80, 0.76, 0.20), bevel=0.04, mat=pink, parent=body, loc=tpos(0, 1.66, 0))
    for sx in (-0.58, 0.58):
        lk.make_cylinder(f"HangRod_{sx:.1f}", r_top=0.055, r_bot=0.055, depth=4.2, segs=6, mat=rod, parent=body, loc=tpos(sx, 4.10, 0))
    lk.export_glb(os.path.join(RUN_DIR, "obs-arch.glb"), required_pivots=["BodyPivot"], max_tris=420)

    # 5. Obstacle: Elevated Frosted Biscuit Platform (obs-platform.glb, top at Y=2.20)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    bisc = lk.make_mat("PlatBiscuit", 0xD69D5E, surface="wood")
    icing = lk.make_mat("PlatIcing", 0xFFF8EC, surface="gloss", clearcoat=0.78)
    lk.make_chamfer_box("BiscuitSlab", size=(2.90, 0.96, 0.36), bevel=0.08, mat=bisc, parent=body, loc=tpos(0, 1.92, 0))
    lk.make_chamfer_box("IcingTop", size=(2.96, 1.00, 0.16), bevel=0.05, mat=icing, parent=body, loc=tpos(0, 2.12, 0))
    lk.export_glb(os.path.join(RUN_DIR, "obs-platform.glb"), required_pivots=["BodyPivot"], max_tris=240)

    # 6. Collectible: 3D Faceted Glossy Gummy Bear Jelly (gummy-bear.glb, tintSlot="primary"!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    gm = lk.make_mat("GummyMat", 0xFF7FA8, surface="gloss", roughness=0.08, clearcoat=1.0, sss=0.58, glow=0.14, tint_slot="primary")
    lk.make_faceted_sphere("GummyBelly", radius=0.24, segs=7, rings=5, mat=gm, parent=body, loc=tpos(0, -0.10, 0), scale=tscale(1.0, 1.15, 0.80))
    lk.make_faceted_sphere("GummyHead", radius=0.21, segs=7, rings=5, mat=gm, parent=body, loc=tpos(0, 0.22, 0))
    for sx in (-1, 1):
        lk.make_icosphere(f"GEar{sx}", radius=0.08, subdiv=1, mat=gm, parent=body, loc=tpos(sx * 0.15, 0.38, 0))
        lk.make_icosphere(f"GArm{sx}", radius=0.09, subdiv=1, mat=gm, parent=body, loc=tpos(sx * 0.24, 0.02, 0.06))
        lk.make_icosphere(f"GLeg{sx}", radius=0.10, subdiv=1, mat=gm, parent=body, loc=tpos(sx * 0.14, -0.32, 0.06))
    lk.export_glb(os.path.join(RUN_DIR, "gummy-bear.glb"), required_pivots=["BodyPivot"], max_tris=420)

    # 7. Collectible: Faceted Glowing Heart Energy Potion Bottle (potion.glb)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    liq = lk.make_mat("PotionPink", 0xFF5C8D, surface="emissive", glow=0.45, clearcoat=1.0)
    cork = lk.make_mat("PotionCork", 0xC68A4C, surface="wood")
    neck = lk.make_mat("PotionGlass", 0xFFF6FA, surface="gloss", clearcoat=1.0)
    lk.make_icosphere("Flask", radius=0.34, subdiv=2, mat=liq, parent=body, loc=tpos(0, -0.06, 0), scale=tscale(1.05, 0.96, 0.72))
    lk.make_cylinder("Neck", r_top=0.14, r_bot=0.12, depth=0.20, segs=7, mat=neck, parent=body, loc=tpos(0, 0.30, 0))
    lk.make_cylinder("Cork", r_top=0.12, r_bot=0.10, depth=0.14, segs=7, mat=cork, parent=body, loc=tpos(0, 0.44, 0))
    lk.export_glb(os.path.join(RUN_DIR, "potion.glb"), required_pivots=["BodyPivot"], max_tris=320)

    # 8. Background Prop: Whimsical Stylized Low-Poly Gingerbread Candy House (candy-house.glb)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    wall = lk.make_mat("CHWall", 0xD99A60, surface="wood")
    roof = lk.make_mat("CHRoof", 0xFF7FA8, surface="gloss", clearcoat=0.82)
    snow = lk.make_mat("CHSnow", 0xFFFDF8, surface="plush")
    win = lk.make_mat("CHWin", 0xFFE26A, surface="emissive", glow=0.78)
    lk.make_chamfer_box("HouseBox", size=(1.18, 0.72, 0.96), bevel=0.06, mat=wall, parent=body, loc=tpos(0, 0.48, 0))
    lk.make_cylinder("HouseRoof", r_top=0.04, r_bot=0.96, depth=0.72, segs=4, bevel=0.04, mat=roof, parent=body, loc=tpos(0, 1.30, 0), rot=(0, 0, math.pi * 0.25))
    lk.make_cylinder("SnowCap", r_top=0.04, r_bot=0.52, depth=0.32, segs=4, mat=snow, parent=body, loc=tpos(0, 1.54, 0), rot=(0, 0, math.pi * 0.25))
    lk.make_chamfer_box("HouseWin", size=(0.34, 0.08, 0.34), bevel=0.02, mat=win, parent=body, loc=tpos(0, 0.56, 0.36))
    lk.export_glb(os.path.join(RUN_DIR, "candy-house.glb"), required_pivots=["BodyPivot"], max_tris=380)


def build_all():
    print("=== Building Batch 4: 18 Stylized Low-Poly 5yo 3D Game Models ===")
    build_blocks_town()
    build_memory_card()
    build_rainbow_car_assets()
    build_gingerbread_runner()


if __name__ == "__main__":
    build_all()
