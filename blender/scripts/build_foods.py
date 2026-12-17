"""
KidsGames Blender — Batch 2A: Six Stylized Low-Poly Gourmet 3D Foods
Outputs to assets/models/foods/:
  strawberry.glb, apple.glb, banana.glb, watermelon.glb, cupcake.glb, cookie.glb
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models", "foods"))
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


def build_strawberry():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    berry = lk.make_mat("BerryRed", 0xF02E48, surface="gloss", roughness=0.14, clearcoat=0.95, sss=0.48)
    seed = lk.make_mat("BerrySeed", 0xFFDE68, surface="metal", roughness=0.22)
    leaf = lk.make_mat("BerryLeaf", 0x4BC258, surface="vinyl", clearcoat=0.55)

    # Plump heart-shaped faceted strawberry body!
    prof = [
        (0.0, -0.46),
        (0.20, -0.40),
        (0.36, -0.20),
        (0.47, 0.06),
        (0.45, 0.28),
        (0.28, 0.42),
        (0.0, 0.45),
    ]
    lk.make_lathe("BerryBody", prof, segs=9, mat=berry, parent=body)

    # Gleaming golden seeds arranged around upper & lower rings
    for ring, (y, rad, n) in enumerate([(0.16, 0.46, 7), (-0.06, 0.39, 6), (-0.25, 0.27, 4)]):
        for k in range(n):
            a = (k / n) * math.tau + ring * 0.45
            lk.make_icosphere(
                f"Seed_{ring}_{k}",
                radius=0.038,
                subdiv=1,
                mat=seed,
                parent=body,
                loc=tpos(math.cos(a) * rad, y, math.sin(a) * rad),
                scale=tscale(0.85, 1.25, 0.85),
            )

    # 6-Leaf Emerald Calyx Crown + Curved Stem
    leaf_pts = [(-0.09, 0.0), (0.09, 0.0), (0.0, 0.28)]
    for k in range(6):
        a = (k / 6.0) * math.tau
        lk.make_extruded_poly(
            f"Calyx{k}",
            leaf_pts,
            depth=0.045,
            bevel=0.012,
            mat=leaf,
            parent=body,
            loc=tpos(math.cos(a) * 0.16, 0.43, math.sin(a) * 0.16),
            rot=(1.15, 0.0, a - math.pi * 0.5),
        )
    lk.make_cylinder("Stem", r_top=0.036, r_bot=0.048, depth=0.22, segs=6, mat=leaf, parent=body, loc=tpos(0.02, 0.54, 0), rot=(0, 0.22, 0))

    lk.export_glb(os.path.join(OUT_DIR, "strawberry.glb"), required_pivots=["BodyPivot"], max_tris=900)


def build_apple():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    red = lk.make_mat("AppleRed", 0xEA2E3B, surface="gloss", roughness=0.10, clearcoat=1.0, sss=0.45)
    stem = lk.make_mat("AppleStem", 0x7C4A26, surface="wood")
    leaf = lk.make_mat("AppleLeaf", 0x4CC450, surface="vinyl", clearcoat=0.60)

    # Sculpted double-dimpled crisp faceted apple body!
    prof = [
        (0.0, -0.34),
        (0.24, -0.46),
        (0.45, -0.34),
        (0.54, -0.02),
        (0.52, 0.26),
        (0.32, 0.46),
        (0.14, 0.36),
        (0.0, 0.30),
    ]
    lk.make_lathe("AppleBody", prof, segs=10, mat=red, parent=body, sx_ratio=1.05, sy_ratio=0.98)
    lk.make_cylinder("Stem", r_top=0.052, r_bot=0.038, depth=0.28, segs=6, mat=stem, parent=body, loc=tpos(0.03, 0.46, 0), rot=(0, -0.22, 0))
    leaf_pts = [(0.0, 0.0), (0.14, 0.09), (0.30, 0.08), (0.18, -0.04)]
    lk.make_extruded_poly("Leaf", leaf_pts, depth=0.045, bevel=0.014, mat=leaf, parent=body, loc=tpos(0.06, 0.48, 0.02), rot=(0.24, 0.18, -0.15))

    lk.export_glb(os.path.join(OUT_DIR, "apple.glb"), required_pivots=["BodyPivot"], max_tris=600)


def build_banana():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    yel = lk.make_mat("BananaYellow", 0xFFD633, surface="gloss", roughness=0.18, clearcoat=0.85, sss=0.42)
    tip = lk.make_mat("BananaTip", 0x6B4423, surface="wood")

    R = 0.56
    a0 = math.pi * 1.12
    a1 = math.pi * 1.88
    # Tapered hexagonal-section curved stylized banana!
    lk.make_tube_arc(
        "BananaArc",
        radius=R,
        tube_r=0.145,
        arc_start=a0,
        arc_end=a1,
        segs=9,
        tube_segs=6,
        taper_ends=0.45,
        mat=yel,
        parent=body,
        loc=tpos(0.0, 0.22, 0.0),
        plane="XZ",
    )
    x0, y0 = math.cos(a0) * R, 0.22 + math.sin(a0) * R
    x1, y1 = math.cos(a1) * R, 0.22 + math.sin(a1) * R
    lk.make_cylinder("Stem", r_top=0.045, r_bot=0.055, depth=0.18, segs=6, mat=tip, parent=body, loc=tpos(x0 - 0.04, y0 + 0.08, 0), rot=(0, 0.42, 0))
    lk.make_icosphere("Tip", radius=0.055, subdiv=1, mat=tip, parent=body, loc=tpos(x1 + 0.04, y1 + 0.04, 0))

    lk.export_glb(os.path.join(OUT_DIR, "banana.glb"), required_pivots=["BodyPivot"], max_tris=500)


def build_watermelon():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    rind = lk.make_mat("WMRind", 0x28A84A, surface="gloss", clearcoat=0.82)
    white = lk.make_mat("WMWhite", 0xF4FAE6, surface="vinyl")
    flesh = lk.make_mat("WMFlesh", 0xFF3E58, surface="gloss", roughness=0.14, clearcoat=0.92, sss=0.52)
    seed = lk.make_mat("WMSeed", 0x231816, surface="gloss", raw_color=True)

    # Crisp faceted wedge polygon with curved bottom arc
    flesh_pts = [(-0.56, -0.18), (-0.30, -0.32), (0.0, -0.36), (0.30, -0.32), (0.56, -0.18), (0.0, 0.54)]
    lk.make_extruded_poly("WedgeFlesh", flesh_pts, depth=0.26, bevel=0.04, mat=flesh, parent=body, loc=tpos(0, 0.06, 0))

    # Crisp white pith & emerald rind arcs wrapping the bottom edge!
    lk.make_tube_arc("WhitePith", radius=0.68, tube_r=0.095, arc_start=math.pi * 1.22, arc_end=math.pi * 1.78, segs=8, tube_segs=6, mat=white, parent=body, loc=tpos(0, 0.34, 0), scale=tscale(1.0, 1.0, 1.45), plane="XZ")
    lk.make_tube_arc("GreenRind", radius=0.75, tube_r=0.105, arc_start=math.pi * 1.20, arc_end=math.pi * 1.80, segs=8, tube_segs=6, mat=rind, parent=body, loc=tpos(0, 0.32, 0), scale=tscale(1.0, 1.0, 1.55), plane="XZ")

    # Faceted black seeds on front & back!
    for idx, (sx, sy) in enumerate([(-0.22, -0.04), (0.0, 0.18), (0.22, -0.04), (-0.11, 0.06), (0.11, 0.06), (0.0, -0.10)]):
        for s_z in (-1, 1):
            lk.make_icosphere(f"Seed_{idx}_{s_z}", radius=0.036, subdiv=1, mat=seed, parent=body, loc=tpos(sx, sy, s_z * 0.17), scale=tscale(0.85, 1.25, 0.55))

    lk.export_glb(os.path.join(OUT_DIR, "watermelon.glb"), required_pivots=["BodyPivot"], max_tris=900)


def build_cupcake():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    cup = lk.make_mat("CupPaper", 0x6EC6F5, surface="vinyl", clearcoat=0.52)
    frost = lk.make_mat("CupFrosting", 0xFF9BB8, surface="gloss", roughness=0.18, clearcoat=0.85, sss=0.48)
    cherry = lk.make_mat("CupCherry", 0xEE1C38, surface="gloss", roughness=0.06, clearcoat=1.0)
    stem = lk.make_mat("CupStem", 0x52B848, surface="vinyl")

    # Fluted faceted cupcake liner
    lk.make_cylinder("PaperCup", r_top=0.44, r_bot=0.31, depth=0.46, segs=10, bevel=0.025, mat=cup, parent=body, loc=tpos(0, -0.26, 0))
    # Sculpted 3-tier whipped strawberry swirl lathe!
    swirl_prof = [
        (0.0, -0.04),
        (0.48, 0.00),
        (0.50, 0.10),
        (0.36, 0.17),
        (0.40, 0.24),
        (0.28, 0.32),
        (0.30, 0.38),
        (0.16, 0.47),
        (0.0, 0.52),
    ]
    lk.make_lathe("FrostingSwirl", swirl_prof, segs=10, mat=frost, parent=body)

    # Rainbow 3D sprinkles!
    sp_cols = [0xFFE04A, 0x5AE286, 0x5AC8FF, 0xFF6B88, 0xC988FF]
    for k in range(8):
        a = (k / 8.0) * math.tau
        rad = 0.45 if k % 2 == 0 else 0.34
        y = 0.10 if k % 2 == 0 else 0.27
        m = lk.make_mat(f"Sprinkle_{k % 5}", sp_cols[k % 5], surface="gloss")
        lk.make_chamfer_box(f"Sprinkle{k}", size=(0.045, 0.045, 0.11), bevel=0.01, mat=m, parent=body, loc=tpos(math.cos(a) * rad, y, math.sin(a) * rad), rot=(0.55, a, 0.45))

    # Glossy faceted cherry & stem on top!
    lk.make_icosphere("Cherry", radius=0.145, subdiv=2, mat=cherry, parent=body, loc=tpos(0, 0.56, 0))
    lk.make_cylinder("Stem", r_top=0.018, r_bot=0.022, depth=0.16, segs=5, mat=stem, parent=body, loc=tpos(0.04, 0.70, 0), rot=(0, -0.35, 0))

    lk.export_glb(os.path.join(OUT_DIR, "cupcake.glb"), required_pivots=["BodyPivot"], max_tris=950)


def build_cookie():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    dough = lk.make_mat("CookieDough", 0xDFA055, surface="plush", roughness=0.52, clearcoat=0.18)
    chip = lk.make_mat("CookieChip", 0x4B2814, surface="gloss", roughness=0.14, clearcoat=0.85, raw_color=True)

    # Chunky chamfered 10-sided golden cookie disc facing front!
    lk.make_cylinder("CookieBase", r_top=0.54, r_bot=0.54, depth=0.19, segs=10, bevel=0.055, mat=dough, parent=body, rot=(math.pi * 0.5, 0, 0))
    # Chunky low-poly chocolate chips on both front & back!
    chips = [(0.0, 0.04), (-0.25, 0.18), (0.24, 0.15), (-0.22, -0.20), (0.21, -0.22), (0.02, 0.32), (-0.04, -0.30)]
    for idx, (cx, cy) in enumerate(chips):
        for sz in (-1, 1):
            lk.make_icosphere(f"Chip_{idx}_{sz}", radius=0.075, subdiv=1, mat=chip, parent=body, loc=tpos(cx, cy, sz * 0.10), scale=tscale(1.05, 0.95, 0.62))

    lk.export_glb(os.path.join(OUT_DIR, "cookie.glb"), required_pivots=["BodyPivot"], max_tris=750)


def build_all():
    print("=== Building Batch 2A: 6 Stylized Low-Poly Gourmet Foods ===")
    build_strawberry()
    build_apple()
    build_banana()
    build_watermelon()
    build_cupcake()
    build_cookie()


if __name__ == "__main__":
    build_all()
