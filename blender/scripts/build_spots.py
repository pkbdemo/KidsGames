"""
KidsGames Blender — Batch 2B: Six Articulated Interactive Stylized Low-Poly Hiding Spots
Outputs to assets/models/spots/:
  barn.glb, gift.glb, bush.glb, cloud.glb, tree.glb, mushroom.glb

Each hiding spot includes exact mechanical pivots driven by assets/glb-rigs.js:
  barn     -> DoorL, DoorR
  gift     -> LidPivot
  bush     -> BranchL, BranchR
  cloud    -> PuffL, PuffR, EyeL/R, LidL/R
  tree     -> CanopyPivot
  mushroom -> CapPivot
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models", "spots"))
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


def build_barn():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    red = lk.make_mat("BarnRed", 0xDF3B3B, surface="wood", clearcoat=0.42)
    trim = lk.make_mat("BarnTrim", 0xFFF9EE, surface="vinyl", clearcoat=0.55)
    roof = lk.make_mat("BarnRoof", 0x8E3B32, surface="wood")
    dark = lk.make_mat("BarnDark", 0x3A241B, surface="vinyl", raw_color=True)

    # Barn house shell + dark doorway recess + pitched gable roof
    lk.make_chamfer_box("WallShell", size=(1.34, 0.56, 1.06), bevel=0.05, mat=red, parent=body, loc=tpos(0, -0.10, -0.14))
    lk.make_chamfer_box("DarkInterior", size=(0.92, 0.06, 0.88), bevel=0.01, mat=dark, parent=body, loc=tpos(0, -0.16, 0.14))
    # Gable triangle fill + pitched roof panels
    lk.make_extruded_poly("GableFill", [(-0.67, 0.0), (0.67, 0.0), (0.0, 0.48)], depth=0.56, bevel=0.03, mat=red, parent=body, loc=tpos(0, 0.42, -0.14))
    lk.make_chamfer_box("RoofL", size=(0.92, 0.86, 0.14), bevel=0.035, mat=roof, parent=body, loc=tpos(-0.38, 0.64, -0.06), rot=(0, -0.54, 0))
    lk.make_chamfer_box("RoofR", size=(0.92, 0.86, 0.14), bevel=0.035, mat=roof, parent=body, loc=tpos(0.38, 0.64, -0.06), rot=(0, 0.54, 0))
    # Cute Loft Window Ring
    lk.make_tube_arc("LoftRing", radius=0.13, tube_r=0.032, segs=8, tube_segs=5, mat=trim, parent=body, loc=tpos(0, 0.58, 0.17), plane="XZ")
    lk.make_cylinder("LoftGlass", r_top=0.11, r_bot=0.11, depth=0.04, segs=8, mat=dark, parent=body, loc=tpos(0, 0.58, 0.15), rot=(math.pi * 0.5, 0, 0))

    # Hinged Left & Right Barn Doors with X-Trim!
    for tag, hx, dx in [("L", -0.46, 0.23), ("R", 0.46, -0.23)]:
        door = lk.make_pivot(f"Door{tag}", loc=tpos(hx, -0.16, 0.18), parent=body)
        lk.make_chamfer_box(f"DoorPanel{tag}", size=(0.45, 0.08, 0.86), bevel=0.02, mat=red, parent=door, loc=tpos(dx, 0, 0))
        lk.make_chamfer_box(f"DoorCrossA{tag}", size=(0.40, 0.04, 0.06), bevel=0.01, mat=trim, parent=door, loc=tpos(dx, 0, 0.045), rot=(0, -0.88, 0))
        lk.make_chamfer_box(f"DoorCrossB{tag}", size=(0.40, 0.04, 0.06), bevel=0.01, mat=trim, parent=door, loc=tpos(dx, 0, 0.045), rot=(0, 0.88, 0))

    lk.export_glb(os.path.join(OUT_DIR, "barn.glb"), required_pivots=["BodyPivot", "DoorL", "DoorR"], max_tris=950)


def build_gift():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    box = lk.make_mat("GiftBoxBlue", 0x45B8EC, surface="gloss", clearcoat=0.90)
    rib = lk.make_mat("GiftRibbonGold", 0xFFCF40, surface="metal", roughness=0.16)
    lid_m = lk.make_mat("GiftLidPink", 0xFF6B8B, surface="gloss", clearcoat=0.92)

    # Box Base + Metallic Cross Ribbons
    lk.make_chamfer_box("BoxBody", size=(1.14, 0.86, 0.94), bevel=0.06, mat=box, parent=body, loc=tpos(0, -0.18, 0))
    lk.make_chamfer_box("RibbonV", size=(0.22, 0.90, 0.96), bevel=0.025, mat=rib, parent=body, loc=tpos(0, -0.18, 0))
    lk.make_chamfer_box("RibbonH", size=(1.18, 0.22, 0.96), bevel=0.025, mat=rib, parent=body, loc=tpos(0, -0.18, 0))

    # Hinged Pop-Open Lid + Giant Faceted Gold Ribbon Bow!
    lid = lk.make_pivot("LidPivot", loc=tpos(0, 0.30, -0.44), parent=body)
    lk.make_chamfer_box("LidTop", size=(1.24, 0.96, 0.24), bevel=0.05, mat=lid_m, parent=lid, loc=tpos(0, 0.11, 0.44))
    lk.make_chamfer_box("LidRibV", size=(0.24, 1.00, 0.26), bevel=0.02, mat=rib, parent=lid, loc=tpos(0, 0.12, 0.44))
    lk.make_chamfer_box("LidRibH", size=(1.28, 0.24, 0.26), bevel=0.02, mat=rib, parent=lid, loc=tpos(0, 0.12, 0.44))
    lk.build_stylized_bow(lid, "GiftBow", 0xFFCF40, loc=tpos(0, 0.34, 0.44), scale=1.35)

    lk.export_glb(os.path.join(OUT_DIR, "gift.glb"), required_pivots=["BodyPivot", "LidPivot"], max_tris=950)


def build_bush():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    leaf1 = lk.make_mat("BushLeaf1", 0x47BD5C, surface="plush", sheen=0.72)
    leaf2 = lk.make_mat("BushLeaf2", 0x63D66E, surface="plush", sheen=0.72)
    flw_p = lk.make_mat("BushFlwPink", 0xFF8EB0, surface="gloss")
    flw_y = lk.make_mat("BushFlwYel", 0xFFE04A, surface="gloss")

    for tag, sx in [("L", -1), ("R", 1)]:
        br = lk.make_pivot(f"Branch{tag}", parent=body)
        clusters = [
            (sx * 0.36, -0.10, 0.10, 0.48, leaf1 if sx < 0 else leaf2),
            (sx * 0.56, -0.26, 0.04, 0.36, leaf2 if sx < 0 else leaf1),
            (sx * 0.18, 0.20, 0.14, 0.42, leaf1 if sx < 0 else leaf2),
        ]
        for idx, (cx, cy, cz, r, m) in enumerate(clusters):
            lk.make_icosphere(f"Foliage_{tag}_{idx}", radius=r, subdiv=2, mat=m, parent=br, loc=tpos(cx, cy, cz), jitter=0.06, seed=idx + (0 if sx < 0 else 5))
        flowers = [
            (sx * 0.45, 0.12, 0.48, flw_p if sx < 0 else flw_y),
            (sx * 0.23, -0.16, 0.50, flw_y if sx < 0 else flw_p),
            (sx * 0.61, -0.16, 0.38, flw_p if sx < 0 else flw_y),
        ]
        for idx, (fx, fy, fz, m) in enumerate(flowers):
            lk.make_icosphere(f"Blossom_{tag}_{idx}", radius=0.115, subdiv=1, mat=m, parent=br, loc=tpos(fx, fy, fz))

    lk.export_glb(os.path.join(OUT_DIR, "bush.glb"), required_pivots=["BodyPivot", "BranchL", "BranchR"], max_tris=900)


def build_spot_cloud():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    top_m = lk.make_mat("SpotCloudTop", 0xF0F8FF, surface="plush", sheen=0.90, raw_color=True)
    side_m = lk.make_mat("SpotCloudSide", 0xC4E4FF, surface="plush", sheen=0.75, raw_color=True)
    blush = lk.make_mat("SpotCloudBlush", 0xFF8A9E, surface="vinyl", opacity=0.78)
    smile = lk.make_mat("SpotCloudSmile", 0x4B3628, surface="gloss", raw_color=True)

    # Parting Left & Right Cloud Puffs!
    puff_l = lk.make_pivot("PuffL", loc=tpos(-0.46, -0.06, 0), parent=body)
    lk.make_icosphere("PuffLMesh", radius=0.42, subdiv=2, mat=side_m, parent=puff_l, scale=tscale(1.0, 0.86, 0.86))
    puff_r = lk.make_pivot("PuffR", loc=tpos(0.46, -0.06, 0), parent=body)
    lk.make_icosphere("PuffRMesh", radius=0.42, subdiv=2, mat=side_m, parent=puff_r, scale=tscale(1.0, 0.86, 0.86))

    # Central Smiling Faceted Cloud Dome
    lk.make_icosphere("CloudCenter", radius=0.52, subdiv=2, mat=top_m, parent=body, loc=tpos(0, 0.14, 0.06), scale=tscale(1.05, 0.90, 0.82))
    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_icosphere(f"Cheek{tag}", radius=0.09, subdiv=1, mat=blush, parent=body, loc=tpos(sx * 0.28, -0.04, 0.44), scale=tscale(1.12, 0.72, 0.42))
    lk.make_tube_arc("SmileArc", radius=0.115, tube_r=0.020, arc_start=math.pi * 1.12, arc_end=math.pi * 1.88, segs=6, tube_segs=5, taper_ends=0.35, mat=smile, parent=body, loc=tpos(0, -0.05, 0.46), plane="XZ")

    lk.build_stylized_eye(body, "L", -0.18, 0.10, -0.44, r=0.064, lid_hex=0xF0F8FF, surface="plush")
    lk.build_stylized_eye(body, "R", 0.18, 0.10, -0.44, r=0.064, lid_hex=0xF0F8FF, surface="plush")

    lk.export_glb(
        os.path.join(OUT_DIR, "cloud.glb"),
        required_pivots=["BodyPivot", "PuffL", "PuffR", "EyeL", "EyeR", "LidL", "LidR"],
        max_tris=1200,
    )


def build_spot_tree():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    trunk = lk.make_mat("SpotTreeTrunk", 0x9A6338, surface="wood")
    fol1 = lk.make_mat("SpotTreeFol1", 0x47C258, surface="plush", sheen=0.65)
    fol2 = lk.make_mat("SpotTreeFol2", 0x63D66E, surface="plush", sheen=0.65)
    apple = lk.make_mat("SpotTreeApple", 0xF0323E, surface="gloss", clearcoat=1.0)

    # Tapered faceted wooden tree trunk
    lk.make_cylinder("Trunk", r_top=0.17, r_bot=0.25, depth=0.76, segs=7, mat=trunk, parent=body, loc=tpos(0, -0.34, 0))
    # Tilting Canopy Pivot with gleaming red low-poly apples!
    canopy = lk.make_pivot("CanopyPivot", loc=tpos(0, 0.22, 0), parent=body)
    for idx, (cx, cy, cz, r, m) in enumerate([
        (0.0, 0.22, 0.0, 0.52, fol1),
        (-0.36, 0.02, 0.08, 0.40, fol2),
        (0.36, 0.02, -0.06, 0.40, fol1),
        (0.0, 0.04, 0.22, 0.36, fol2),
    ]):
        lk.make_icosphere(f"Crown{idx}", radius=r, subdiv=2, mat=m, parent=canopy, loc=tpos(cx, cy, cz), jitter=0.05, seed=idx + 30)
    for idx, (ax, ay, az) in enumerate([(-0.28, 0.12, 0.40), (0.30, 0.24, 0.32), (0.06, -0.04, 0.50), (-0.12, 0.42, 0.36)]):
        lk.make_icosphere(f"Apple{idx}", radius=0.115, subdiv=1, mat=apple, parent=canopy, loc=tpos(ax, ay, az))

    lk.export_glb(os.path.join(OUT_DIR, "tree.glb"), required_pivots=["BodyPivot", "CanopyPivot"], max_tris=900)


def build_spot_mushroom():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    stalk = lk.make_mat("MushStalk", 0xFFF1DC, surface="vinyl", clearcoat=0.48)
    cap = lk.make_mat("MushCapRed", 0xE83B44, surface="gloss", clearcoat=0.92, sss=0.48)
    spot = lk.make_mat("MushSpot", 0xFFFDF6, surface="vinyl", raw_color=True)

    # Plump tapered faceted toadstool stalk
    stalk_prof = [(0.0, -0.64), (0.36, -0.60), (0.34, -0.32), (0.28, 0.02), (0.0, 0.06)]
    lk.make_lathe("Stalk", stalk_prof, segs=9, mat=stalk, parent=body)

    # Hinged Pop-Up Mushroom Cap Pivot + White Spots!
    cap_p = lk.make_pivot("CapPivot", loc=tpos(0, 0.02, -0.25), parent=body)
    cap_prof = [
        (0.0, -0.02),
        (0.68, -0.02),
        (0.76, 0.08),
        (0.66, 0.32),
        (0.42, 0.52),
        (0.0, 0.60),
    ]
    lk.make_lathe("CapDome", cap_prof, segs=10, mat=cap, parent=cap_p, loc=tpos(0, -0.04, 0.25), sy_ratio=0.92)
    spots = [(-0.36, 0.26, 0.68), (0.34, 0.28, 0.65), (0.0, 0.48, 0.56), (-0.08, 0.16, 0.85), (0.46, 0.16, 0.46), (-0.44, 0.14, 0.44)]
    for idx, (sx, sy, sz) in enumerate(spots):
        lk.make_icosphere(f"Spot{idx}", radius=0.125, subdiv=1, mat=spot, parent=cap_p, loc=tpos(sx, sy, sz), scale=tscale(1.05, 0.95, 0.55))

    lk.export_glb(os.path.join(OUT_DIR, "mushroom.glb"), required_pivots=["BodyPivot", "CapPivot"], max_tris=800)


def build_all():
    print("=== Building Batch 2B: 6 Articulated Stylized Low-Poly Hiding Spots ===")
    build_barn()
    build_gift()
    build_bush()
    build_spot_cloud()
    build_spot_tree()
    build_spot_mushroom()


if __name__ == "__main__":
    build_all()
