"""
KidsGames Blender — Batch 1A: Six Articulated Stylized Low-Poly Core Animals
Outputs to assets/models/animals/:
  bear.glb, cat.glb, dog.glb, bunny.glb, duck.glb, frog.glb

Every animal uses crisp faceted/chamfered low-poly sculpting, baked vertex AO gradients,
and exact named node-hierarchy pivots compatible with assets/aaa-characters.js!
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models", "animals"))
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


def build_bear():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    fur = lk.make_mat("BearFur", 0xD9985A, surface="plush", sheen=0.72)
    fur_dark = lk.make_mat("BearFurDark", 0xBD7D42, surface="plush", sheen=0.65)
    belly = lk.make_mat("BearBelly", 0xFCE8C5, surface="plush", sheen=0.62)
    ear_in = lk.make_mat("BearEarIn", 0xF5B5A4, surface="plush")
    nose = lk.make_mat("BearNose", 0x4A291A, surface="gloss", roughness=0.10, clearcoat=0.95, raw_color=True)
    blush = lk.make_mat("BearBlush", 0xFF7E8A, surface="vinyl", opacity=0.78)
    mouth_in = lk.make_mat("BearMouthIn", 0x7A1E2C, surface="vinyl", raw_color=True)
    tongue_m = lk.make_mat("BearTongue", 0xFF758E, surface="gloss")
    pad = lk.make_mat("BearPad", 0xF2D2A6, surface="plush")

    # Sculpted plump pear-shaped faceted teddy torso
    torso_prof = [
        (0.0, -0.74),
        (0.36, -0.70),
        (0.55, -0.44),
        (0.54, -0.14),
        (0.45, 0.14),
        (0.32, 0.28),
        (0.0, 0.34),
    ]
    lk.make_lathe("Torso", torso_prof, segs=10, mat=fur, parent=body, sy_ratio=0.88)
    # Sculpted cream belly shield (proud of faceted torso)
    lk.make_faceted_sphere("BellyPatch", radius=0.36, segs=9, rings=6, mat=belly, parent=body, loc=tpos(0, -0.24, 0.33), scale=tscale(0.92, 1.02, 0.56))
    # Faceted fluffy pom-pom tail
    lk.make_icosphere("Tail1", radius=0.16, subdiv=1, mat=fur_dark, parent=body, loc=tpos(0, -0.46, -0.46))

    # Articulated Legs with faceted paw pads & toe beans
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.34, -0.58, 0.16), parent=body)
        lk.make_capsule(f"LegMesh{tag}", r_bot=0.20, r_top=0.17, length=0.22, segs=7, mat=fur, parent=leg, loc=tpos(0, -0.05, 0.14), rot=(math.pi * 0.42, 0, sx * (-0.22)))
        lk.make_faceted_sphere(f"PawPad{tag}", radius=0.15, segs=7, rings=4, mat=pad, parent=leg, loc=tpos(sx * 0.03, -0.06, 0.36), scale=tscale(1.0, 1.12, 0.42))
        for ti, tx in enumerate([-0.08, 0.0, 0.08]):
            lk.make_icosphere(f"Toe{tag}{ti}", radius=0.044, subdiv=1, mat=pad, parent=leg, loc=tpos(sx * 0.03 + tx, 0.10 - abs(ti - 1) * 0.03, 0.37), scale=tscale(1.0, 1.0, 0.6))

    # Articulated Arms (shoulder-pivoted, cute tapered teddy sleeves + paws)
    for tag, sx in [("L", -1), ("R", 1)]:
        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.45, 0.06, 0.06), parent=body)
        lk.make_capsule(
            f"ArmMesh{tag}",
            r_bot=0.15,
            r_top=0.13,
            length=0.34,
            segs=7,
            mat=fur,
            parent=arm,
            loc=tpos(sx * 0.14, -0.20, 0.08),
            rot=(-0.22, sx * (-0.36), 0),
        )
        lk.make_icosphere(f"HandPad{tag}", radius=0.095, subdiv=1, mat=pad, parent=arm, loc=tpos(sx * 0.22, -0.37, 0.18), scale=tscale(1.0, 1.0, 0.65))

    # Coral satin faceted bow-tie
    lk.build_stylized_bow(body, "Bow", 0xF2645A, loc=tpos(0, 0.18, 0.37), scale=0.95)

    # Articulated Head Pivot — sculpted low-poly teddy head (wider cozy cheeks, gently tapered crown)
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.50, 0.02), parent=body)
    head_prof = [
        (0.0, -0.44),
        (0.42, -0.36),
        (0.56, -0.10),
        (0.53, 0.16),
        (0.41, 0.36),
        (0.22, 0.46),
        (0.0, 0.49),
    ]
    lk.make_lathe("HeadMesh", head_prof, segs=9, mat=fur, parent=head, sx_ratio=1.04, sy_ratio=0.92)
    # Sculpted faceted cream muzzle
    lk.make_chamfer_box("Muzzle", size=(0.42, 0.30, 0.28), bevel=0.10, mat=belly, parent=head, loc=tpos(0, -0.07, 0.35))
    # Glossy faceted triangle-oval nose
    lk.make_icosphere("Nose", radius=0.085, subdiv=1, mat=nose, parent=head, loc=tpos(0, 0.03, 0.52), scale=tscale(1.12, 0.78, 0.75))
    # Smile arc (hidden when jaw opens wide in FeedBear)
    lk.make_tube_arc("SmileArc", radius=0.11, tube_r=0.020, arc_start=math.pi * 1.12, arc_end=math.pi * 1.88, segs=6, tube_segs=5, taper_ends=0.35, mat=nose, parent=head, loc=tpos(0, -0.05, 0.50), plane="XZ")

    # Articulated Opening Jaw + Tongue
    jaw = lk.make_pivot("JawPivot", loc=tpos(0, -0.14, 0.30), parent=head)
    lk.make_chamfer_box("JawChin", size=(0.32, 0.28, 0.16), bevel=0.06, mat=belly, parent=jaw, loc=tpos(0, -0.06, 0.10))
    lk.make_icosphere("MouthCavity", radius=0.14, subdiv=1, mat=mouth_in, parent=jaw, loc=tpos(0, 0.02, 0.12), scale=tscale(1.05, 0.78, 0.95))
    lk.make_icosphere("Tongue", radius=0.095, subdiv=1, mat=tongue_m, parent=jaw, loc=tpos(0, -0.01, 0.19), scale=tscale(1.0, 0.48, 1.08))

    # Rosy faceted blush cheeks
    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_icosphere(f"Cheek{tag}", radius=0.095, subdiv=1, mat=blush, parent=head, loc=tpos(sx * 0.31, -0.06, 0.38), scale=tscale(1.15, 0.76, 0.42))

    # Stylized Glossy Eyes + Rotating Eyelids + Happy Crescent Arcs
    lk.build_stylized_eye(head, "L", -0.20, 0.11, -0.42, r=0.076, lid_hex=0xD9985A, surface="plush")
    lk.build_stylized_eye(head, "R", 0.20, 0.11, -0.42, r=0.076, lid_hex=0xD9985A, surface="plush")

    # Sculpted Round Low-Poly Bear Ears
    for tag, sx in [("L", -1), ("R", 1)]:
        ear = lk.make_pivot(f"Ear{tag}", loc=tpos(sx * 0.39, 0.36, -0.02), parent=head)
        lk.make_cylinder(f"EarOuter{tag}", r_top=0.19, r_bot=0.19, depth=0.13, segs=7, bevel=0.04, mat=fur, parent=ear, rot=(math.pi * 0.5, 0, sx * (-0.18)))
        lk.make_cylinder(f"EarInner{tag}", r_top=0.115, r_bot=0.115, depth=0.06, segs=7, bevel=0.0, mat=ear_in, parent=ear, loc=tpos(sx * (-0.01), -0.01, 0.06), rot=(math.pi * 0.5, 0, sx * (-0.18)))

    lk.export_glb(
        os.path.join(OUT_DIR, "bear.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "OpenEyeL", "HappyEyeL", "EarL", "EarR", "ArmL", "ArmR", "LegL", "LegR", "JawPivot", "SmileArc", "Bow"],
        max_tris=1900,
    )


def build_cat():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    fur = lk.make_mat("CatFur", 0xF7B06B, surface="plush", sheen=0.72)
    stripe = lk.make_mat("CatStripe", 0xD9793B, surface="plush")
    cream = lk.make_mat("CatCream", 0xFFF5E6, surface="plush")
    ear_in = lk.make_mat("CatEarIn", 0xFFA2B2, surface="plush")
    nose = lk.make_mat("CatNose", 0xFF7B98, surface="gloss", clearcoat=0.95)
    collar = lk.make_mat("CatCollar", 0x4EC4F0, surface="gloss")
    bell = lk.make_mat("CatBell", 0xFFD94A, surface="metal", roughness=0.18)
    whisker_m = lk.make_mat("CatWhisker", 0x5B3A2A, surface="vinyl", raw_color=True)
    blush = lk.make_mat("CatBlush", 0xFF8C9E, surface="vinyl", opacity=0.75)

    # Graceful sitting-cat faceted torso
    torso_prof = [
        (0.0, -0.68),
        (0.32, -0.64),
        (0.46, -0.36),
        (0.43, -0.06),
        (0.36, 0.18),
        (0.26, 0.30),
        (0.0, 0.34),
    ]
    lk.make_lathe("Torso", torso_prof, segs=9, mat=fur, parent=body, sy_ratio=0.90)
    lk.make_faceted_sphere("ChestFluff", radius=0.29, segs=8, rings=5, mat=cream, parent=body, loc=tpos(0, -0.20, 0.30), scale=tscale(0.92, 1.02, 0.54))

    # Cute Collar & Golden Bell
    lk.make_tube_arc("Collar", radius=0.29, tube_r=0.048, segs=10, tube_segs=6, mat=collar, parent=body, loc=tpos(0, 0.24, 0.02), plane="XY")
    lk.make_icosphere("Bell", radius=0.088, subdiv=1, mat=bell, parent=body, loc=tpos(0, 0.20, 0.33))

    # Articulated Front Paws & Hind Legs
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.28, -0.56, 0.14), parent=body)
        lk.make_capsule(f"LegMesh{tag}", r_bot=0.15, r_top=0.13, length=0.20, segs=7, mat=fur, parent=leg, loc=tpos(0, -0.04, 0.14), rot=(math.pi * 0.44, 0, sx * (-0.18)))
        lk.make_faceted_sphere(f"PawTip{tag}", radius=0.11, segs=7, rings=5, mat=cream, parent=leg, loc=tpos(0, -0.05, 0.28), scale=tscale(1.0, 0.82, 0.72))

        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.38, 0.04, 0.08), parent=body)
        lk.make_capsule(f"ArmMesh{tag}", r_bot=0.11, r_top=0.10, length=0.30, segs=7, mat=fur, parent=arm, loc=tpos(sx * 0.10, -0.18, 0.08), rot=(-0.22, sx * (-0.30), 0))
        lk.make_faceted_sphere(f"Mitt{tag}", radius=0.095, segs=7, rings=4, mat=cream, parent=arm, loc=tpos(sx * 0.16, -0.34, 0.15))

    # 2-Segment Articulated Curly Cat Tail (Tail1 -> Tail2 seamlessly joined!)
    tail1 = lk.make_pivot("Tail1", loc=tpos(0, -0.44, -0.36), parent=body)
    lk.make_capsule("TailSeg1", r_bot=0.095, r_top=0.088, length=0.34, segs=7, mat=fur, parent=tail1, loc=tpos(0, 0.08, -0.16), rot=(-0.92, 0, 0))
    tail2 = lk.make_pivot("Tail2", loc=tpos(0, 0.18, -0.30), parent=tail1)
    lk.make_capsule("TailSeg2", r_bot=0.088, r_top=0.095, length=0.34, segs=7, mat=stripe, parent=tail2, loc=tpos(0, 0.18, -0.02), rot=(0.12, 0, 0))
    lk.make_faceted_sphere("TailTip", radius=0.095, segs=7, rings=5, mat=cream, parent=tail2, loc=tpos(0, 0.37, -0.04))

    # Articulated Round Faceted Cat Head
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.50, 0.02), parent=body)
    head_prof = [
        (0.0, -0.40),
        (0.42, -0.32),
        (0.55, -0.06),
        (0.50, 0.18),
        (0.36, 0.36),
        (0.0, 0.44),
    ]
    lk.make_lathe("HeadMesh", head_prof, segs=10, mat=fur, parent=head, sx_ratio=1.08, sy_ratio=0.90)
    # Tabby forehead stripes (3 crisp faceted bars)
    for si, (sx, sz, srot) in enumerate([(-0.11, 0.31, 0.18), (0.0, 0.34, 0.0), (0.11, 0.31, -0.18)]):
        lk.make_chamfer_box(f"Stripe{si}", size=(0.065, 0.06, 0.16), bevel=0.018, mat=stripe, parent=head, loc=tpos(sx, sz, 0.33), rot=(-0.52, srot, 0))

    # Cute Cream Muzzle Puffs + Pink Triangle Nose + W-Smile
    lk.make_faceted_sphere("MuzzleL", radius=0.12, segs=7, rings=5, mat=cream, parent=head, loc=tpos(-0.09, -0.10, 0.42), scale=tscale(1.1, 0.88, 0.78))
    lk.make_faceted_sphere("MuzzleR", radius=0.12, segs=7, rings=5, mat=cream, parent=head, loc=tpos(0.09, -0.10, 0.42), scale=tscale(1.1, 0.88, 0.78))
    lk.make_extruded_poly("Nose", [(-0.065, 0.04), (0.065, 0.04), (0.0, -0.05)], depth=0.06, bevel=0.015, mat=nose, parent=head, loc=tpos(0, -0.02, 0.49))

    # Low-poly Whiskers (2 per side)
    for tag, sx in [("L", -1), ("R", 1)]:
        for wi, (wy, wr) in enumerate([(-0.06, 0.10), (-0.13, -0.12)]):
            lk.make_cylinder(f"Whisker{tag}{wi}", r_top=0.014, r_bot=0.010, depth=0.28, segs=5, mat=whisker_m, parent=head, loc=tpos(sx * 0.44, wy, 0.30), rot=(0, math.pi * 0.5 + sx * wr, sx * (-0.22)))
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.088, segs=7, rings=4, mat=blush, parent=head, loc=tpos(sx * 0.32, -0.08, 0.36), scale=tscale(1.15, 0.72, 0.4))

    # Bright Emerald-Rim Cat Eyes
    lk.build_stylized_eye(head, "L", -0.20, 0.08, -0.40, r=0.082, lid_hex=0xF7B06B, iris_hex=0x264D2C, sclera=True, surface="plush")
    lk.build_stylized_eye(head, "R", 0.20, 0.08, -0.40, r=0.082, lid_hex=0xF7B06B, iris_hex=0x264D2C, sclera=True, surface="plush")

    # Pointed Faceted Cat Ears
    ear_pts = [(-0.18, 0.0), (0.18, 0.0), (0.02, 0.36)]
    ear_in_pts = [(-0.10, 0.03), (0.10, 0.03), (0.01, 0.24)]
    for tag, sx in [("L", -1), ("R", 1)]:
        ear = lk.make_pivot(f"Ear{tag}", loc=tpos(sx * 0.32, 0.32, 0.0), parent=head, rot=(0.08, sx * (-0.34), sx * 0.15))
        lk.make_extruded_poly(f"EarOuter{tag}", ear_pts, depth=0.12, bevel=0.035, mat=fur, parent=ear)
        lk.make_extruded_poly(f"EarInner{tag}", ear_in_pts, depth=0.06, bevel=0.015, mat=ear_in, parent=ear, loc=tpos(0, 0.02, 0.05))

    lk.export_glb(
        os.path.join(OUT_DIR, "cat.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "EarL", "EarR", "ArmL", "ArmR", "LegL", "LegR", "Tail1", "Tail2"],
        max_tris=2200,
    )


def build_dog():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    fur = lk.make_mat("DogFur", 0xE7B872, surface="plush", sheen=0.70)
    spot = lk.make_mat("DogSpot", 0x9C6338, surface="plush")
    cream = lk.make_mat("DogCream", 0xFFF2D6, surface="plush")
    nose = lk.make_mat("DogNose", 0x352018, surface="gloss", roughness=0.08, clearcoat=1.0, raw_color=True)
    tongue_m = lk.make_mat("DogTongue", 0xFF728E, surface="gloss")
    collar = lk.make_mat("DogCollar", 0xF04B4B, surface="gloss")
    tag_m = lk.make_mat("DogTag", 0xFFD84A, surface="metal", roughness=0.18)
    blush = lk.make_mat("DogBlush", 0xFF8C8E, surface="vinyl", opacity=0.72)

    # Sturdy Puppy Torso
    torso_prof = [
        (0.0, -0.70),
        (0.36, -0.66),
        (0.50, -0.38),
        (0.47, -0.06),
        (0.39, 0.18),
        (0.28, 0.30),
        (0.0, 0.34),
    ]
    lk.make_lathe("Torso", torso_prof, segs=9, mat=fur, parent=body, sy_ratio=0.92)
    lk.make_faceted_sphere("Chest", radius=0.32, segs=8, rings=5, mat=cream, parent=body, loc=tpos(0, -0.20, 0.33), scale=tscale(0.92, 1.02, 0.56))

    # Red Collar & Golden Tag
    lk.make_tube_arc("Collar", radius=0.32, tube_r=0.052, segs=10, tube_segs=6, mat=collar, parent=body, loc=tpos(0, 0.24, 0.02), plane="XY")
    lk.make_cylinder("Tag", r_top=0.085, r_bot=0.085, depth=0.04, segs=8, bevel=0.012, mat=tag_m, parent=body, loc=tpos(0, 0.18, 0.35), rot=(math.pi * 0.5, 0, 0))

    # Legs & Arms
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.30, -0.58, 0.14), parent=body)
        lk.make_capsule(f"LegMesh{tag}", r_bot=0.17, r_top=0.15, length=0.22, segs=8, mat=fur, parent=leg, loc=tpos(0, -0.04, 0.14), rot=(math.pi * 0.44, 0, sx * (-0.18)))
        lk.make_faceted_sphere(f"Paw{tag}", radius=0.12, segs=7, rings=4, mat=cream, parent=leg, loc=tpos(0, -0.06, 0.28), scale=tscale(1.0, 0.80, 0.75))

        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.42, 0.04, 0.06), parent=body)
        lk.make_capsule(f"ArmMesh{tag}", r_bot=0.13, r_top=0.12, length=0.32, segs=8, mat=fur, parent=arm, loc=tpos(sx * 0.12, -0.18, 0.08), rot=(-0.22, sx * (-0.32), 0))
        lk.make_faceted_sphere(f"Hand{tag}", radius=0.10, segs=7, rings=4, mat=cream, parent=arm, loc=tpos(sx * 0.18, -0.35, 0.16))

    # Wagging Puppy Tail
    tail1 = lk.make_pivot("Tail1", loc=tpos(0, -0.42, -0.40), parent=body)
    lk.make_capsule("TailMesh", r_bot=0.08, r_top=0.11, length=0.36, segs=7, mat=spot, parent=tail1, loc=tpos(0, 0.16, -0.14), rot=(0.68, 0, 0))

    # Puppy Head with Sculpted Snout, Eye-Patch & Happy Tongue
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.50, 0.02), parent=body)
    head_prof = [
        (0.0, -0.42),
        (0.42, -0.34),
        (0.52, -0.06),
        (0.48, 0.18),
        (0.36, 0.36),
        (0.0, 0.45),
    ]
    lk.make_lathe("HeadMesh", head_prof, segs=10, mat=fur, parent=head, sx_ratio=1.02, sy_ratio=0.96)
    # Cute brown eye patch around left eye
    lk.make_faceted_sphere("EyePatch", radius=0.17, segs=8, rings=5, mat=spot, parent=head, loc=tpos(-0.20, 0.10, 0.34), scale=tscale(1.05, 1.0, 0.48))
    # Sculpted chamfered puppy snout
    lk.make_chamfer_box("Muzzle", size=(0.44, 0.36, 0.28), bevel=0.10, mat=cream, parent=head, loc=tpos(0, -0.09, 0.38))
    lk.make_faceted_sphere("Nose", radius=0.10, segs=8, rings=5, mat=nose, parent=head, loc=tpos(0, 0.02, 0.56), scale=tscale(1.18, 0.82, 0.78))
    # Wagging Happy Pink Tongue
    tongue = lk.make_pivot("TonguePivot", loc=tpos(0, -0.18, 0.48), parent=head)
    lk.make_capsule("TongueMesh", r_bot=0.075, r_top=0.065, length=0.14, segs=7, mat=tongue_m, parent=tongue, loc=tpos(0, -0.06, 0.04), rot=(-0.28, 0, 0), scale=tscale(1.15, 1.0, 0.55))

    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.088, segs=7, rings=4, mat=blush, parent=head, loc=tpos(sx * 0.32, -0.08, 0.36), scale=tscale(1.1, 0.72, 0.42))

    lk.build_stylized_eye(head, "L", -0.19, 0.11, -0.41, r=0.076, lid_hex=0x9C6338, surface="plush")
    lk.build_stylized_eye(head, "R", 0.19, 0.11, -0.41, r=0.076, lid_hex=0xE7B872, surface="plush")

    # Floppy Articulated Puppy Ears!
    for tag, sx in [("L", -1), ("R", 1)]:
        ear = lk.make_pivot(f"Ear{tag}", loc=tpos(sx * 0.44, 0.24, 0.0), parent=head)
        lk.make_capsule(f"EarFlop{tag}", r_bot=0.15, r_top=0.11, length=0.38, segs=7, mat=spot, parent=ear, loc=tpos(sx * 0.08, -0.24, 0.04), rot=(0.06, sx * 0.18, 0), scale=tscale(0.65, 1.0, 1.05))

    lk.export_glb(
        os.path.join(OUT_DIR, "dog.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "EarL", "EarR", "ArmL", "ArmR", "LegL", "LegR", "Tail1", "TonguePivot"],
        max_tris=1800,
    )


def build_bunny():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    fur = lk.make_mat("BunnyFur", 0xFFF8F4, surface="plush", sheen=0.82, raw_color=True)
    belly = lk.make_mat("BunnyBelly", 0xFFEBF0, surface="plush", sheen=0.72)
    ear_in = lk.make_mat("BunnyEarIn", 0xFFA4BC, surface="plush")
    nose = lk.make_mat("BunnyNose", 0xFF7496, surface="gloss", clearcoat=0.95)
    blush = lk.make_mat("BunnyBlush", 0xFF8AA8, surface="vinyl", opacity=0.74)

    # Plump Snowball Bunny Torso
    torso_prof = [
        (0.0, -0.70),
        (0.36, -0.66),
        (0.52, -0.36),
        (0.46, -0.06),
        (0.35, 0.18),
        (0.0, 0.32),
    ]
    lk.make_lathe("Torso", torso_prof, segs=10, mat=fur, parent=body, sy_ratio=0.90)
    lk.make_faceted_sphere("Belly", radius=0.31, segs=8, rings=5, mat=belly, parent=body, loc=tpos(0, -0.22, 0.33), scale=tscale(0.90, 1.02, 0.56))
    # Fluffy faceted cotton-ball tail
    lk.make_icosphere("Tail1", radius=0.19, subdiv=1, mat=fur, parent=body, loc=tpos(0, -0.44, -0.46))

    # Big Cute Bunny Feet & Arms
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.28, -0.58, 0.16), parent=body)
        lk.make_capsule(f"Foot{tag}", r_bot=0.16, r_top=0.13, length=0.28, segs=8, mat=fur, parent=leg, loc=tpos(0, -0.06, 0.16), rot=(math.pi * 0.46, 0, sx * (-0.18)))
        lk.make_faceted_sphere(f"FootPad{tag}", radius=0.11, segs=7, rings=4, mat=ear_in, parent=leg, loc=tpos(0, -0.07, 0.34), scale=tscale(0.95, 1.0, 0.35))

        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.38, 0.02, 0.08), parent=body)
        lk.make_capsule(f"ArmMesh{tag}", r_bot=0.11, r_top=0.10, length=0.28, segs=7, mat=fur, parent=arm, loc=tpos(sx * 0.10, -0.17, 0.08), rot=(-0.20, sx * (-0.30), 0))

    # Cute Pink Ribbon Bow
    lk.build_stylized_bow(body, "Bow", 0xFF7CA8, loc=tpos(0, 0.20, 0.34), scale=0.88)

    # Round Chubby-Cheeked Bunny Head
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.46, 0.02), parent=body)
    head_prof = [
        (0.0, -0.40),
        (0.42, -0.32),
        (0.54, -0.06),
        (0.47, 0.18),
        (0.33, 0.36),
        (0.0, 0.44),
    ]
    lk.make_lathe("HeadMesh", head_prof, segs=10, mat=fur, parent=head, sx_ratio=1.06, sy_ratio=0.92)
    lk.make_extruded_poly("Nose", [(-0.06, 0.035), (0.06, 0.035), (0.0, -0.045)], depth=0.055, bevel=0.015, mat=nose, parent=head, loc=tpos(0, -0.03, 0.48))
    lk.make_tube_arc("SmileArc", radius=0.09, tube_r=0.018, arc_start=math.pi * 1.15, arc_end=math.pi * 1.85, segs=6, tube_segs=5, taper_ends=0.35, mat=nose, parent=head, loc=tpos(0, -0.08, 0.47), plane="XZ")

    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.10, segs=7, rings=4, mat=blush, parent=head, loc=tpos(sx * 0.31, -0.07, 0.38), scale=tscale(1.15, 0.72, 0.42))

    lk.build_stylized_eye(head, "L", -0.19, 0.08, -0.41, r=0.078, lid_hex=0xFFF8F4, iris_hex=0x2B191E, surface="plush")
    lk.build_stylized_eye(head, "R", 0.19, 0.08, -0.41, r=0.078, lid_hex=0xFFF8F4, iris_hex=0x2B191E, surface="plush")

    # Tall 2-Joint Articulated Bunny Ears (EarL -> EarTipL, EarR -> EarTipR)
    for tag, sx in [("L", -1), ("R", 1)]:
        ear = lk.make_pivot(f"Ear{tag}", loc=tpos(sx * 0.20, 0.38, -0.02), parent=head, rot=(0.06, sx * (-0.16), 0))
        lk.make_capsule(f"EarBase{tag}", r_bot=0.115, r_top=0.125, length=0.32, segs=7, mat=fur, parent=ear, loc=tpos(0, 0.22, 0), scale=tscale(1.0, 1.0, 0.56))
        lk.make_capsule(f"EarInBase{tag}", r_bot=0.065, r_top=0.072, length=0.24, segs=6, mat=ear_in, parent=ear, loc=tpos(0, 0.22, 0.045), scale=tscale(1.0, 1.0, 0.40))
        tip = lk.make_pivot(f"EarTip{tag}", loc=tpos(0, 0.42, 0), parent=ear, rot=(-0.22 if tag == "R" else -0.08, 0, 0))
        lk.make_capsule(f"EarTop{tag}", r_bot=0.12, r_top=0.085, length=0.26, segs=7, mat=fur, parent=tip, loc=tpos(0, 0.16, 0), scale=tscale(1.0, 1.0, 0.54))
        lk.make_capsule(f"EarInTop{tag}", r_bot=0.065, r_top=0.045, length=0.18, segs=6, mat=ear_in, parent=tip, loc=tpos(0, 0.15, 0.042), scale=tscale(1.0, 1.0, 0.38))

    lk.export_glb(
        os.path.join(OUT_DIR, "bunny.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "EarL", "EarR", "EarTipL", "EarTipR", "ArmL", "ArmR", "LegL", "LegR", "Tail1"],
        max_tris=1850,
    )


def build_duck():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    yel = lk.make_mat("DuckYellow", 0xFFD93B, surface="plush", sheen=0.72)
    yel_warm = lk.make_mat("DuckYellowWarm", 0xFFC12A, surface="plush")
    beak = lk.make_mat("DuckBeak", 0xFF8328, surface="gloss", roughness=0.16, clearcoat=0.88)
    blush = lk.make_mat("DuckBlush", 0xFF847A, surface="vinyl", opacity=0.74)

    # Plump Sunny Duckling Body + Upturned Tail Tuft
    torso_prof = [
        (0.0, -0.66),
        (0.38, -0.62),
        (0.55, -0.32),
        (0.50, -0.02),
        (0.38, 0.20),
        (0.0, 0.30),
    ]
    lk.make_lathe("Torso", torso_prof, segs=10, mat=yel, parent=body, sy_ratio=1.08)
    # Cute upturned low-poly duck tail feather
    lk.make_cylinder("Tail1", r_top=0.04, r_bot=0.18, depth=0.34, segs=6, mat=yel_warm, parent=body, loc=tpos(0, -0.26, -0.52), rot=(-0.85, 0, 0))

    # Webbed Orange Feet
    web_pts = [(-0.08, -0.14), (0.08, -0.14), (0.20, 0.16), (0.06, 0.12), (0.0, 0.19), (-0.06, 0.12), (-0.20, 0.16)]
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.26, -0.62, 0.08), parent=body)
        lk.make_extruded_poly(f"WebFoot{tag}", web_pts, depth=0.075, bevel=0.02, mat=beak, parent=leg, loc=tpos(0, -0.05, 0.14), plane="XY")

    # Articulated Flapping Sculpted Wings (WingL/WingR)
    wing_pts = [(0.0, 0.14), (0.32, 0.04), (0.28, -0.16), (0.08, -0.24), (-0.04, -0.06)]
    for tag, sx in [("L", -1), ("R", 1)]:
        wing = lk.make_pivot(f"Wing{tag}", loc=tpos(sx * 0.48, -0.08, 0.0), parent=body)
        pts = [(sx * u, v) for u, v in wing_pts]
        if sx < 0:
            pts = list(reversed(pts))
        lk.make_extruded_poly(f"WingMesh{tag}", pts, depth=0.14, bevel=0.04, mat=yel_warm, parent=wing, loc=tpos(sx * 0.04, -0.06, 0.0), rot=(0.0, sx * 0.22, sx * (-0.18)))

    # Duckling Head + Top Feather Tuft + Articulated Duckbill!
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.46, 0.04), parent=body)
    head_prof = [
        (0.0, -0.38),
        (0.40, -0.30),
        (0.50, -0.04),
        (0.46, 0.20),
        (0.32, 0.36),
        (0.0, 0.43),
    ]
    lk.make_lathe("HeadMesh", head_prof, segs=10, mat=yel, parent=head, sx_ratio=1.02, sy_ratio=0.96)
    # Cute tuft curls on top of head
    lk.make_cylinder("Tuft1", r_top=0.03, r_bot=0.09, depth=0.22, segs=6, mat=yel_warm, parent=head, loc=tpos(-0.04, 0.48, 0.02), rot=(0.18, 0.22, 0))
    lk.make_cylinder("Tuft2", r_top=0.025, r_bot=0.075, depth=0.18, segs=6, mat=yel, parent=head, loc=tpos(0.06, 0.46, -0.03), rot=(-0.10, -0.30, 0))

    # Upper Bill
    lk.make_chamfer_box("UpperBill", size=(0.38, 0.34, 0.13), bevel=0.05, mat=beak, parent=head, loc=tpos(0, -0.04, 0.46))
    # Articulated Lower Bill (quacks!)
    jaw = lk.make_pivot("JawPivot", loc=tpos(0, -0.10, 0.34), parent=head)
    lk.make_chamfer_box("LowerBill", size=(0.31, 0.28, 0.095), bevel=0.038, mat=beak, parent=jaw, loc=tpos(0, -0.03, 0.12))

    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.09, segs=7, rings=4, mat=blush, parent=head, loc=tpos(sx * 0.31, -0.06, 0.35), scale=tscale(1.15, 0.72, 0.42))

    lk.build_stylized_eye(head, "L", -0.20, 0.12, -0.39, r=0.078, lid_hex=0xFFD93B, surface="plush")
    lk.build_stylized_eye(head, "R", 0.20, 0.12, -0.39, r=0.078, lid_hex=0xFFD93B, surface="plush")

    lk.export_glb(
        os.path.join(OUT_DIR, "duck.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "WingL", "WingR", "LegL", "LegR", "JawPivot", "Tail1"],
        max_tris=1700,
    )


def build_frog():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    grn = lk.make_mat("FrogGreen", 0x56CC5C, surface="vinyl", clearcoat=0.58)
    grn_dark = lk.make_mat("FrogDark", 0x3BA646, surface="vinyl", clearcoat=0.50)
    belly = lk.make_mat("FrogBelly", 0xEAFAC8, surface="vinyl", clearcoat=0.38)
    sac_m = lk.make_mat("FrogSac", 0xD8F59C, surface="gloss", clearcoat=0.75)
    blush = lk.make_mat("FrogBlush", 0xFF8B9A, surface="vinyl", opacity=0.78)
    smile = lk.make_mat("FrogSmile", 0x2A5428, surface="gloss", raw_color=True)

    # Squat Bouncy Stylized Frog Torso
    torso_prof = [
        (0.0, -0.62),
        (0.46, -0.58),
        (0.60, -0.28),
        (0.56, 0.04),
        (0.44, 0.24),
        (0.0, 0.32),
    ]
    lk.make_lathe("Torso", torso_prof, segs=10, mat=grn, parent=body, sx_ratio=1.06, sy_ratio=0.88)
    lk.make_faceted_sphere("Belly", radius=0.38, segs=8, rings=5, mat=belly, parent=body, loc=tpos(0, -0.26, 0.35), scale=tscale(1.02, 0.86, 0.52))

    # Inflatable Vocal Throat Sac (puffs up on ribbit!)
    sac = lk.make_pivot("ThroatSac", loc=tpos(0, 0.06, 0.43), parent=body)
    lk.make_faceted_sphere("SacMesh", radius=0.20, segs=8, rings=6, mat=sac_m, parent=sac, scale=tscale(1.15, 0.80, 0.80))

    # Frog Arms & Springy Bent Hind Legs
    for tag, sx in [("L", -1), ("R", 1)]:
        leg = lk.make_pivot(f"Leg{tag}", loc=tpos(sx * 0.44, -0.50, 0.04), parent=body)
        lk.make_capsule(f"Thigh{tag}", r_bot=0.18, r_top=0.14, length=0.26, segs=7, mat=grn_dark, parent=leg, loc=tpos(sx * 0.08, -0.02, 0.06), rot=(0.45, sx * (-0.52), 0))
        lk.make_chamfer_box(f"Foot{tag}", size=(0.24, 0.30, 0.08), bevel=0.03, mat=grn, parent=leg, loc=tpos(sx * 0.14, -0.14, 0.22))

        arm = lk.make_pivot(f"Arm{tag}", loc=tpos(sx * 0.46, -0.04, 0.14), parent=body)
        lk.make_capsule(f"ArmMesh{tag}", r_bot=0.10, r_top=0.09, length=0.28, segs=7, mat=grn, parent=arm, loc=tpos(sx * 0.08, -0.18, 0.10), rot=(-0.25, sx * (-0.30), 0))

    # Frog Head Pivot (wide happy head + twin perched eye-domes!)
    head = lk.make_pivot("HeadPivot", loc=tpos(0, 0.36, 0.04), parent=body)
    lk.make_faceted_sphere("HeadMesh", radius=0.46, segs=10, rings=6, mat=grn, parent=head, scale=tscale(1.22, 0.74, 0.92))
    # Big Joyful Frog Smile
    lk.make_tube_arc("SmileArc", radius=0.26, tube_r=0.024, arc_start=math.pi * 1.16, arc_end=math.pi * 1.84, segs=8, tube_segs=5, taper_ends=0.35, mat=smile, parent=head, loc=tpos(0, 0.03, 0.45), plane="XZ")
    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.095, segs=7, rings=4, mat=blush, parent=head, loc=tpos(sx * 0.36, -0.06, 0.32), scale=tscale(1.15, 0.72, 0.42))
        # Perched green eye turret dome on top of head!
        lk.make_faceted_sphere(f"EyeDome{tag}", radius=0.19, segs=8, rings=6, mat=grn, parent=head, loc=tpos(sx * 0.26, 0.30, 0.12))

    # Big Bright Frog Eyes with White Sclera perched inside the domes!
    lk.build_stylized_eye(head, "L", -0.26, 0.31, -0.24, r=0.115, lid_hex=0x56CC5C, iris_hex=0x161E14, sclera=True, surface="vinyl")
    lk.build_stylized_eye(head, "R", 0.26, 0.31, -0.24, r=0.115, lid_hex=0x56CC5C, iris_hex=0x161E14, sclera=True, surface="vinyl")

    lk.export_glb(
        os.path.join(OUT_DIR, "frog.glb"),
        required_pivots=["BodyPivot", "HeadPivot", "EyeL", "EyeR", "LidL", "LidR", "ArmL", "ArmR", "LegL", "LegR", "ThroatSac"],
        max_tris=2200,
    )


def build_all():
    print("=== Building Batch 1A: 6 Stylized Low-Poly Core Animals ===")
    build_bear()
    build_cat()
    build_dog()
    build_bunny()
    build_duck()
    build_frog()


if __name__ == "__main__":
    build_all()
