"""
KidsGames Blender — Batch 3: All 1-2yo Games Exclusive Stylized Low-Poly 3D Props & Vehicles
Outputs:
  assets/models/props/:
    shape-circle.glb, shape-square.glb, shape-triangle.glb,
    shape-star.glb, shape-heart.glb, shape-moon.glb,
    pedestal.glb, charm-star.glb, charm-heart.glb, charm-flower.glb, gem-crystal.glb,
    xylo-bar.glb, xylo-mallet.glb, music-note.glb, honey-jar.glb
  assets/models/vehicles/:
    tram-loco.glb, tram-wagon.glb
  assets/models/env/:
    viaduct-arch.glb
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
MODELS_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models"))
PROPS_DIR = os.path.join(MODELS_DIR, "props")
VEH_DIR = os.path.join(MODELS_DIR, "vehicles")
ENV_DIR = os.path.join(MODELS_DIR, "env")
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


# ─────────────────────────────────────────────────────────────────────────────
# 1. Six Chamfered Wooden-Toy Shape Blocks (Dynamic tintSlot="primary" & "accent"!)
# ─────────────────────────────────────────────────────────────────────────────

def _shape_poly(kind, s=0.78):
    if kind == "circle":
        return [(math.cos(i / 14 * math.tau) * s * 0.90, math.sin(i / 14 * math.tau) * s * 0.90) for i in range(14)]
    if kind == "square":
        r = s * 0.78
        c = s * 0.18
        return [(-r + c, -r), (r - c, -r), (r, -r + c), (r, r - c), (r - c, r), (-r + c, r), (-r, r - c), (-r, -r + c)]
    if kind == "triangle":
        return [(0.0, s * 0.90), (-s * 0.90, -s * 0.70), (s * 0.90, -s * 0.70)]
    if kind == "star":
        pts = []
        for i in range(10):
            a = i * math.pi / 5.0 + math.pi * 0.5
            r = s * 0.96 if i % 2 == 0 else s * 0.46
            pts.append((math.cos(a) * r, math.sin(a) * r))
        return pts
    if kind == "heart":
        return [
            (0.0, -s * 0.78),
            (-s * 0.58, -s * 0.24),
            (-s * 0.84, s * 0.22),
            (-s * 0.66, s * 0.64),
            (-s * 0.26, s * 0.68),
            (0.0, s * 0.36),
            (s * 0.26, s * 0.68),
            (s * 0.66, s * 0.64),
            (s * 0.84, s * 0.22),
            (s * 0.58, -s * 0.24),
        ]
    # moon
    outer, inner = [], []
    for i in range(9):
        t = i / 8.0
        ang = math.pi * 0.34 + t * (math.pi * 1.32)
        outer.append((math.cos(ang) * s * 0.92 + s * 0.08, math.sin(ang) * s * 0.92))
    for i in range(7, 0, -1):
        t = i / 8.0
        ang = math.pi * 0.42 + t * (math.pi * 1.16)
        inner.append((math.cos(ang) * s * 0.62 + s * 0.38, math.sin(ang) * s * 0.64))
    return outer + inner


def build_shapes():
    for kind in ["circle", "square", "triangle", "star", "heart", "moon"]:
        lk.reset_scene()
        body = lk.make_pivot("BodyPivot")
        m_main = lk.make_mat(f"ShapeMain_{kind}", 0xFF6B6B, surface="gloss", roughness=0.22, clearcoat=0.78, tint_slot="primary")
        m_rim = lk.make_mat(f"ShapeRim_{kind}", 0xD44848, surface="vinyl", roughness=0.38, tint_slot="accent")
        pts = _shape_poly(kind, 0.78)
        lk.make_extruded_poly("ShapeFront", pts, depth=0.30, bevel=0.075, mat=m_main, parent=body, loc=tpos(0, 0, 0.05))
        lk.make_extruded_poly("ShapeLip", pts, depth=0.14, bevel=0.04, mat=m_rim, parent=body, loc=tpos(0, 0, -0.14), scale=tscale(1.06, 1.06, 1.0))
        lk.export_glb(os.path.join(PROPS_DIR, f"shape-{kind}.glb"), required_pivots=["BodyPivot"], max_tris=420)


# ─────────────────────────────────────────────────────────────────────────────
# 2. Pedestal, Bubble/Firework Charms & Crystal Gem
# ─────────────────────────────────────────────────────────────────────────────

def build_pedestal():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    wood = lk.make_mat("PedestalWood", 0xE8C294, surface="wood", tint_slot="primary")
    rim = lk.make_mat("PedestalRim", 0xFFF4DF, surface="vinyl", tint_slot="accent")
    lk.make_cylinder("Base", r_top=0.92, r_bot=1.02, depth=0.26, segs=10, bevel=0.045, mat=wood, parent=body, loc=tpos(0, 0, 0))
    lk.make_cylinder("TopPad", r_top=0.80, r_bot=0.84, depth=0.08, segs=10, bevel=0.02, mat=rim, parent=body, loc=tpos(0, 0.14, 0))
    lk.export_glb(os.path.join(PROPS_DIR, "pedestal.glb"), required_pivots=["BodyPivot"], max_tris=320)


def build_charms():
    # Gold Faceted Star Charm
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    m = lk.make_mat("CharmStar", 0xFFD54A, surface="metal", roughness=0.16, glow=0.22, tint_slot="primary")
    lk.make_extruded_poly("StarMesh", _shape_poly("star", 0.56), depth=0.20, bevel=0.06, mat=m, parent=body)
    lk.export_glb(os.path.join(PROPS_DIR, "charm-star.glb"), required_pivots=["BodyPivot"], max_tris=300)

    # Ruby Glossy Heart Charm
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    m = lk.make_mat("CharmHeart", 0xFF4D7A, surface="gloss", clearcoat=1.0, glow=0.18, tint_slot="primary")
    lk.make_extruded_poly("HeartMesh", _shape_poly("heart", 0.56), depth=0.20, bevel=0.06, mat=m, parent=body)
    lk.export_glb(os.path.join(PROPS_DIR, "charm-heart.glb"), required_pivots=["BodyPivot"], max_tris=320)

    # Low-Poly 5-Petal Blossom Charm
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    pet = lk.make_mat("CharmPetal", 0xFF8EB4, surface="gloss", clearcoat=0.85, tint_slot="primary")
    ctr = lk.make_mat("CharmCenter", 0xFFD84D, surface="emissive", glow=0.35)
    for i in range(5):
        a = (i / 5.0) * math.tau
        lk.make_icosphere(f"P{i}", radius=0.20, subdiv=1, mat=pet, parent=body, loc=tpos(math.cos(a) * 0.26, math.sin(a) * 0.26, 0), scale=tscale(1.15, 0.92, 0.65), rot=(0, a, 0))
    lk.make_icosphere("Center", radius=0.16, subdiv=1, mat=ctr, parent=body, loc=tpos(0, 0, 0.04))
    lk.export_glb(os.path.join(PROPS_DIR, "charm-flower.glb"), required_pivots=["BodyPivot"], max_tris=300)

    # Faceted Glowing Crystal Gem (for Fireworks 3D rainbow spheres/bursts!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    gem = lk.make_mat("CrystalGem", 0x72D8FF, surface="emissive", glow=0.52, clearcoat=0.95, tint_slot="primary")
    lk.make_icosphere("GemBody", radius=0.45, subdiv=1, mat=gem, parent=body)
    lk.export_glb(os.path.join(PROPS_DIR, "gem-crystal.glb"), required_pivots=["BodyPivot"], max_tris=120)


# ─────────────────────────────────────────────────────────────────────────────
# 3. Xylophone Bar, Felt Mallet, Music Note & Honey Jar
# ─────────────────────────────────────────────────────────────────────────────

def build_xylophone_and_honey():
    # Unit-normalized Stylized Chamfered Xylophone Bar (1x1x0.34, scaled per note in V_!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    bar_m = lk.make_mat("XyloBar", 0xFF6B6B, surface="gloss", roughness=0.18, clearcoat=0.90, tint_slot="primary")
    lk.make_chamfer_box("BarSlab", size=(1.0, 0.34, 1.0), bevel=0.10, mat=bar_m, parent=body)
    lk.export_glb(os.path.join(PROPS_DIR, "xylo-bar.glb"), required_pivots=["BodyPivot"], max_tris=180)

    # Stylized Felt Xylophone Mallet (head centered at 0, handle hanging down -Y like V_._buildMallet!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    wood = lk.make_mat("MalletWood", 0xD8A26B, surface="wood")
    head_m = lk.make_mat("MalletFelt", 0xFF6B7B, surface="plush", sheen=0.75)
    ring_m = lk.make_mat("MalletCollar", 0xFFF7E8, surface="gloss")
    brass = lk.make_mat("MalletBrass", 0xFFD24A, surface="metal", roughness=0.20)
    lk.make_cylinder("Handle", r_top=0.062, r_bot=0.082, depth=2.15, segs=8, bevel=0.02, mat=wood, parent=body, loc=tpos(0, -1.12, 0))
    lk.make_cylinder("Collar", r_top=0.11, r_bot=0.09, depth=0.14, segs=8, mat=brass, parent=body, loc=tpos(0, -0.24, 0))
    lk.make_icosphere("MalletHead", radius=0.29, subdiv=2, mat=head_m, parent=body, loc=tpos(0, 0, 0))
    lk.make_tube_arc("MalletBand", radius=0.27, tube_r=0.042, segs=10, tube_segs=6, mat=ring_m, parent=body, loc=tpos(0, 0, 0), plane="XY")
    lk.export_glb(os.path.join(PROPS_DIR, "xylo-mallet.glb"), required_pivots=["BodyPivot"], max_tris=450)

    # Stylized Low-Poly 3D Eighth Music Note (E_)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    note_m = lk.make_mat("NoteMat", 0xFFCF56, surface="gloss", clearcoat=0.88, glow=0.22, tint_slot="primary")
    lk.make_icosphere("NoteHead", radius=0.23, subdiv=1, mat=note_m, parent=body, loc=tpos(-0.08, -0.24, 0), scale=tscale(1.24, 0.88, 0.72), rot=(0, -0.35, 0))
    lk.make_cylinder("NoteStem", r_top=0.055, r_bot=0.055, depth=0.76, segs=6, mat=note_m, parent=body, loc=tpos(0.12, 0.10, 0))
    lk.make_tube_arc("NoteFlag", radius=0.19, tube_r=0.052, arc_start=0.0, arc_end=math.pi * 0.92, segs=7, tube_segs=5, taper_ends=0.3, mat=note_m, parent=body, loc=tpos(0.28, 0.34, 0), rot=(0, 0.42, 0), plane="XZ")
    lk.export_glb(os.path.join(PROPS_DIR, "music-note.glb"), required_pivots=["BodyPivot"], max_tris=280)

    # Stylized Honey Jar with Wooden Dipper (FeedBear Kitchen Shelf!)
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    pot = lk.make_mat("HoneyGlass", 0xFFB830, surface="gloss", roughness=0.12, clearcoat=1.0, sss=0.45)
    drip = lk.make_mat("HoneyDrip", 0xFFD94A, surface="gloss", roughness=0.08, clearcoat=1.0)
    lid = lk.make_mat("HoneyLid", 0xFF6B6B, surface="vinyl", clearcoat=0.52)
    wood = lk.make_mat("DipperWood", 0xC68A4C, surface="wood")
    pot_prof = [(0.0, 0.0), (0.34, 0.0), (0.44, 0.24), (0.42, 0.50), (0.28, 0.64), (0.32, 0.72), (0.0, 0.74)]
    lk.make_lathe("PotBody", pot_prof, segs=9, mat=pot, parent=body)
    lk.make_cylinder("PotRim", r_top=0.35, r_bot=0.35, depth=0.13, segs=9, bevel=0.03, mat=lid, parent=body, loc=tpos(0, 0.76, 0))
    for i in range(4):
        a = i * 1.45 + 0.3
        lk.make_capsule(f"Drip{i}", r_bot=0.055, r_top=0.045, length=0.14 + (i % 2) * 0.08, segs=6, mat=drip, parent=body, loc=tpos(math.cos(a) * 0.34, 0.60, math.sin(a) * 0.34))
    lk.make_cylinder("DipperStick", r_top=0.035, r_bot=0.035, depth=0.65, segs=6, mat=wood, parent=body, loc=tpos(0.22, 0.88, 0), rot=(0, 0.42, 0))
    lk.make_faceted_sphere("DipperHead", radius=0.11, segs=7, rings=5, mat=drip, parent=body, loc=tpos(0.36, 1.15, 0))
    lk.export_glb(os.path.join(PROPS_DIR, "honey-jar.glb"), required_pivots=["BodyPivot"], max_tris=550)


# ─────────────────────────────────────────────────────────────────────────────
# 4. Retro Japanese Stylized Low-Poly Toy Tram Locomotive, Wagon & Brick Viaduct!
# ─────────────────────────────────────────────────────────────────────────────

def _make_wheel(name, parent, loc, r=0.22, w=0.12):
    piv = lk.make_pivot(name, loc=loc, parent=parent)
    tire = lk.make_mat("WheelTire", 0x323338, surface="metal", roughness=0.42)
    hub = lk.make_mat("WheelHub", 0xFFD978, surface="metal", roughness=0.20)
    lk.make_cylinder(f"{name}_Tire", r_top=r, r_bot=r, depth=w, segs=10, bevel=0.02, mat=tire, parent=piv, rot=(math.pi * 0.5, 0, 0))
    lk.make_cylinder(f"{name}_Rim", r_top=r * 0.58, r_bot=r * 0.58, depth=w + 0.02, segs=6, mat=hub, parent=piv, rot=(math.pi * 0.5, 0, 0))
    return piv


def build_tram_loco():
    lk.reset_scene()
    root = lk.make_pivot("BodyPivot")
    cream = lk.make_mat("TramCream", 0xFFF4E2, surface="gloss", roughness=0.22, clearcoat=0.72)
    red = lk.make_mat("TramRed", 0xE85A50, surface="gloss", roughness=0.20, clearcoat=0.82)
    roof_m = lk.make_mat("TramRoof", 0x4C6073, surface="vinyl", clearcoat=0.38)
    brass = lk.make_mat("TramBrass", 0xF2C95B, surface="metal", roughness=0.18)
    iron = lk.make_mat("TramIron", 0x363B42, surface="metal", roughness=0.45)
    glow = lk.make_mat("TramGlow", 0xFFDF7E, surface="emissive", glow=0.72)
    wood = lk.make_mat("TramWood", 0x6E462D, surface="wood")

    e, w = 2.65, 1.25
    # Undercarriage chassis & bogies
    lk.make_chamfer_box("Chassis", size=(e + 0.16, w * 0.92, 0.22), bevel=0.04, mat=iron, parent=root, loc=tpos(0, 0.34, 0))
    for bx in (-0.78, 0.78):
        lk.make_chamfer_box(f"Bogie_{bx:.1f}", size=(0.94, w * 0.80, 0.18), bevel=0.02, mat=iron, parent=root, loc=tpos(bx, 0.24, 0))

    # 8 Named Spinning Wheels (Wheel0..7)
    w_idx = 0
    for bx in (-0.78, 0.78):
        for dx in (-0.30, 0.30):
            for sz in (1, -1):
                _make_wheel(f"Wheel{w_idx}", root, tpos(bx + dx, 0.22, sz * w * 0.44), r=0.22, w=0.12)
                w_idx += 1

    # Lower Red Skirt + Upper Cream Cab + Brass Beltline Trim!
    lk.make_chamfer_box("LowerBody", size=(e, w, 0.72), bevel=0.08, mat=red, parent=root, loc=tpos(0, 0.78, 0))
    lk.make_chamfer_box("UpperCab", size=(e - 0.06, w - 0.04, 0.96), bevel=0.08, mat=cream, parent=root, loc=tpos(0, 1.54, 0))
    lk.make_chamfer_box("BrassBelt", size=(e + 0.05, w + 0.05, 0.08), bevel=0.015, mat=brass, parent=root, loc=tpos(0, 1.13, 0))
    # Warm Glowing Panoramic Tram Windows (Front + Sides)
    for wx in (-0.76, 0.0, 0.76):
        lk.make_chamfer_box(f"SideWin_{wx:.1f}", size=(0.56, w + 0.04, 0.56), bevel=0.02, mat=glow, parent=root, loc=tpos(wx, 1.56, 0))
    lk.make_chamfer_box("FrontWin", size=(0.12, w * 0.74, 0.56), bevel=0.02, mat=glow, parent=root, loc=tpos(e * 0.5 - 0.02, 1.56, 0))

    # Curved Layered Clerestory Roof + Cute Brass Chimney + Pantograph!
    lk.make_chamfer_box("RoofMain", size=(e + 0.14, w + 0.10, 0.20), bevel=0.07, mat=roof_m, parent=root, loc=tpos(0, 2.08, 0))
    lk.make_chamfer_box("RoofMonitor", size=(e * 0.62, w * 0.58, 0.16), bevel=0.05, mat=cream, parent=root, loc=tpos(-0.15, 2.22, 0))
    # Brass Funnel Chimney at x = 0.84 (matches puffOrigin!)
    lk.make_cylinder("Chimney", r_top=0.17, r_bot=0.12, depth=0.46, segs=8, bevel=0.025, mat=iron, parent=root, loc=tpos(0.84, 2.38, 0))
    lk.make_cylinder("ChimneyRim", r_top=0.20, r_bot=0.18, depth=0.08, segs=8, mat=brass, parent=root, loc=tpos(0.84, 2.60, 0))

    # Articulated Roof Pantograph Pivot!
    panto = lk.make_pivot("PantographPivot", loc=tpos(-0.52, 2.30, 0), parent=root)
    lk.make_chamfer_box("PantoArm1", size=(0.54, 0.06, 0.06), bevel=0.01, mat=iron, parent=panto, loc=tpos(0, 0.20, 0), rot=(0, -0.62, 0))
    lk.make_chamfer_box("PantoArm2", size=(0.54, 0.06, 0.06), bevel=0.01, mat=iron, parent=panto, loc=tpos(0, 0.20, 0), rot=(0, 0.62, 0))
    lk.make_chamfer_box("PantoShoe", size=(0.14, 0.72, 0.06), bevel=0.01, mat=brass, parent=panto, loc=tpos(0, 0.38, 0))

    # Glowing Front Headlight + Cowcatcher Bumper + Rear Coupler + Side Emblem
    headlight = lk.make_pivot("HeadlightMesh", loc=tpos(e * 0.5 + 0.06, 1.02, 0), parent=root)
    lk.make_cylinder("HeadlightHousing", r_top=0.18, r_bot=0.16, depth=0.14, segs=8, mat=brass, parent=headlight, rot=(0, math.pi * 0.5, 0))
    lk.make_icosphere("HeadlightLens", radius=0.13, subdiv=1, mat=glow, parent=headlight, loc=tpos(0.06, 0, 0))
    lk.make_chamfer_box("Cowcatcher", size=(0.34, w * 0.94, 0.24), bevel=0.05, mat=red, parent=root, loc=tpos(e * 0.5 + 0.14, 0.42, 0))
    lk.make_cylinder("RearCoupler", r_top=0.055, r_bot=0.055, depth=0.42, segs=6, mat=iron, parent=root, loc=tpos(-e * 0.5 - 0.18, 0.42, 0), rot=(0, math.pi * 0.5, 0))
    lk.make_cylinder("SideMedallion", r_top=0.17, r_bot=0.17, depth=0.05, segs=8, mat=brass, parent=root, loc=tpos(0, 0.82, w * 0.5 + 0.02), rot=(math.pi * 0.5, 0, 0))

    lk.export_glb(
        os.path.join(VEH_DIR, "tram-loco.glb"),
        required_pivots=["BodyPivot", "PantographPivot", "HeadlightMesh", "Wheel0", "Wheel1", "Wheel2", "Wheel3"],
        max_tris=1850,
    )


def build_tram_wagon():
    lk.reset_scene()
    root = lk.make_pivot("BodyPivot")
    prim = lk.make_mat("WagonPrimary", 0xFF6B6B, surface="gloss", roughness=0.22, clearcoat=0.78, tint_slot="primary")
    acc = lk.make_mat("WagonAccent", 0xD44848, surface="vinyl", roughness=0.36, tint_slot="accent")
    cream = lk.make_mat("WagonRim", 0xFFF7E6, surface="gloss", clearcoat=0.65)
    brass = lk.make_mat("WagonBrass", 0xF2C95B, surface="metal", roughness=0.18)
    iron = lk.make_mat("WagonIron", 0x363B42, surface="metal", roughness=0.45)
    wood = lk.make_mat("WagonDeck", 0xC99865, surface="wood")

    r, h, a = 2.08, 0.78, 1.20
    lk.make_chamfer_box("Chassis", size=(r + 0.16, a * 0.90, 0.20), bevel=0.04, mat=iron, parent=root, loc=tpos(0, 0.34, 0))
    w_idx = 0
    for wx in (-0.58, 0.58):
        for sz in (1, -1):
            _make_wheel(f"Wheel{w_idx}", root, tpos(wx, 0.22, sz * a * 0.44), r=0.22, w=0.12)
            w_idx += 1

    # Wooden Deck + Open-Top Colored Carriage Walls (Front/Back/Left/Right) + Brass Trim!
    lk.make_chamfer_box("Deck", size=(r - 0.08, a - 0.10, 0.14), bevel=0.02, mat=wood, parent=root, loc=tpos(0, 0.50, 0))
    lk.make_chamfer_box("FrontWall", size=(r, 0.14, h), bevel=0.045, mat=prim, parent=root, loc=tpos(0, 0.84, a * 0.5 - 0.07))
    lk.make_chamfer_box("BackWall", size=(r, 0.14, h + 0.18), bevel=0.045, mat=acc, parent=root, loc=tpos(0, 0.92, -a * 0.5 + 0.07))
    for sx in (-1, 1):
        lk.make_chamfer_box(f"SideWall{sx}", size=(0.14, a, h), bevel=0.04, mat=prim, parent=root, loc=tpos(sx * (r * 0.5 - 0.07), 0.84, 0))
        lk.make_cylinder(f"Coupler{sx}", r_top=0.05, r_bot=0.05, depth=0.30, segs=6, mat=iron, parent=root, loc=tpos(sx * (r * 0.5 + 0.14), 0.42, 0), rot=(0, math.pi * 0.5, 0))
    lk.make_chamfer_box("TopCap", size=(r + 0.08, 0.18, 0.11), bevel=0.03, mat=cream, parent=root, loc=tpos(0, 1.24, a * 0.5 - 0.07))
    lk.make_chamfer_box("BrassRail", size=(r + 0.05, 0.06, 0.06), bevel=0.01, mat=brass, parent=root, loc=tpos(0, 0.64, a * 0.5 + 0.01))

    lk.export_glb(
        os.path.join(VEH_DIR, "tram-wagon.glb"),
        required_pivots=["BodyPivot", "Wheel0", "Wheel1", "Wheel2", "Wheel3"],
        max_tris=1150,
    )


def build_viaduct_arch():
    """Tileable 3.2-unit Stylized Brick Viaduct Arch + Track Rails + Warm Hanging Lantern Pole!"""
    lk.reset_scene()
    root = lk.make_pivot("BodyPivot")
    rail = lk.make_mat("TrackRail", 0x889298, surface="metal", roughness=0.25)
    tie = lk.make_mat("TrackTie", 0x8A5B38, surface="wood")
    deck = lk.make_mat("ViaductDeck", 0xF7E4C8, surface="vinyl")
    brick = lk.make_mat("ViaductBrick", 0xD47B6A, surface="wood")
    brick_l = lk.make_mat("ViaductBrickLite", 0xE89B86, surface="wood")
    pole = lk.make_mat("CatenaryPole", 0x4B5A6E, surface="metal", roughness=0.40)
    lantern = lk.make_mat("PaperLantern", 0xFFDF7E, surface="emissive", glow=0.88)

    span = 3.2
    # Twin steel rails & wooden sleepers
    for rz in (-0.42, 0.42):
        lk.make_chamfer_box(f"Rail_{rz:.1f}", size=(span, 0.09, 0.08), bevel=0.015, mat=rail, parent=root, loc=tpos(0, -0.04, rz))
    for i in range(5):
        tx = -span * 0.5 + (i + 0.5) * (span / 5.0)
        lk.make_chamfer_box(f"Tie_{i}", size=(0.24, 1.38, 0.09), bevel=0.015, mat=tie, parent=root, loc=tpos(tx, -0.11, 0))

    # Stone cornice deck + carved brick arch bridge piers!
    lk.make_chamfer_box("DeckTop", size=(span, 1.76, 0.24), bevel=0.04, mat=deck, parent=root, loc=tpos(0, -0.26, 0))
    lk.make_chamfer_box("Spandrel", size=(span, 1.56, 0.54), bevel=0.04, mat=brick, parent=root, loc=tpos(0, -0.65, -0.04))
    lk.make_chamfer_box("PierL", size=(0.74, 1.24, 1.70), bevel=0.05, mat=brick_l, parent=root, loc=tpos(-span * 0.5 + 0.37, -1.62, -0.18))
    lk.make_chamfer_box("PierR", size=(0.74, 1.24, 1.70), bevel=0.05, mat=brick_l, parent=root, loc=tpos(span * 0.5 - 0.37, -1.62, -0.18))
    lk.make_tube_arc("BrickArch", radius=0.95, tube_r=0.22, arc_start=0.0, arc_end=math.pi, segs=8, tube_segs=6, mat=deck, parent=root, loc=tpos(0, -1.48, 0.54), scale=tscale(1.0, 0.80, 0.48), plane="XZ")

    # Retro Japanese Overhead Catenary Mast + Glowing Warm Lantern!
    lk.make_cylinder("Mast", r_top=0.062, r_bot=0.085, depth=3.75, segs=6, mat=pole, parent=root, loc=tpos(0, 1.72, -1.04))
    lk.make_chamfer_box("MastArm", size=(0.09, 1.28, 0.09), bevel=0.015, mat=pole, parent=root, loc=tpos(0, 3.24, -0.46))
    lk.make_icosphere("Lantern", radius=0.17, subdiv=1, mat=lantern, parent=root, loc=tpos(0, 2.94, 0.06), scale=tscale(0.88, 1.18, 0.88))

    lk.export_glb(os.path.join(ENV_DIR, "viaduct-arch.glb"), required_pivots=["BodyPivot"], max_tris=900)


def build_all():
    print("=== Building Batch 3: 18 Stylized Low-Poly 1-2yo Props, Shapes & Train ===")
    build_shapes()
    build_pedestal()
    build_charms()
    build_xylophone_and_honey()
    build_tram_loco()
    build_tram_wagon()
    build_viaduct_arch()


if __name__ == "__main__":
    build_all()
