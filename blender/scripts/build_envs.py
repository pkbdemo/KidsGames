"""
KidsGames Blender — Batch 1B: Celestial Bodies, Hub Floating Toyland Island & Shared Nature Kit
Outputs to assets/models/env/:
  sun.glb, moon.glb, hub-island.glb, cloud.glb, tree-round.glb, tree-pine.glb, flower.glb
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
LIB_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "lib"))
OUT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", "assets", "models", "env"))
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)

import lowpoly_kit as lk
from lowpoly_kit import tpos, tscale


def _star_points(r_out=0.52, r_in=0.24, n=5):
    pts = []
    for i in range(n * 2):
        a = (i * math.pi) / n + math.pi * 0.5
        r = r_out if i % 2 == 0 else r_in
        pts.append((math.cos(a) * r, math.sin(a) * r))
    return pts


def build_sun():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    sun_m = lk.make_mat("SunCore", 0xFFCF33, surface="emissive", glow=0.35, clearcoat=0.65)
    ray_m = lk.make_mat("SunRay", 0xFFA624, surface="emissive", glow=0.28, clearcoat=0.52)
    blush = lk.make_mat("SunBlush", 0xFF7268, surface="vinyl", opacity=0.78)
    smile = lk.make_mat("SunSmile", 0x6B3A16, surface="gloss", raw_color=True)

    # Faceted glowing sun orb
    lk.make_icosphere("SunOrb", radius=0.49, subdiv=2, mat=sun_m, parent=body)

    # Rotating 12-beam stylized sun rays!
    rays = lk.make_pivot("RaysPivot", parent=body)
    for i in range(12):
        a = (i / 12.0) * math.tau
        length = 0.30 if i % 2 == 0 else 0.21
        rad = 0.63
        # Cone pointing radially outward in X-Z plane!
        lk.make_cylinder(
            f"Ray{i}",
            r_top=0.012,
            r_bot=0.095 if i % 2 == 0 else 0.075,
            depth=length,
            segs=5,
            mat=ray_m,
            parent=rays,
            loc=tpos(math.cos(a) * rad, math.sin(a) * rad, 0.0),
            rot=(0.0, -(a - math.pi * 0.5), 0.0),
        )

    # Cute smiling face
    lk.build_stylized_eye(body, "L", -0.17, 0.08, -0.44, r=0.068, lid_hex=0xFFCF33, surface="vinyl")
    lk.build_stylized_eye(body, "R", 0.17, 0.08, -0.44, r=0.068, lid_hex=0xFFCF33, surface="vinyl")
    for tag, sx in [("L", -1), ("R", 1)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.075, segs=7, rings=4, mat=blush, parent=body, loc=tpos(sx * 0.27, -0.05, 0.42), scale=tscale(1.15, 0.72, 0.42))
    lk.make_tube_arc("SmileArc", radius=0.125, tube_r=0.022, arc_start=math.pi * 1.12, arc_end=math.pi * 1.88, segs=7, tube_segs=5, taper_ends=0.35, mat=smile, parent=body, loc=tpos(0, -0.05, 0.46), plane="XZ")

    lk.export_glb(
        os.path.join(OUT_DIR, "sun.glb"),
        required_pivots=["BodyPivot", "RaysPivot", "EyeL", "EyeR", "LidL", "LidR"],
        max_tris=1200,
    )


def build_moon():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")

    moon_m = lk.make_mat("MoonGold", 0xFFE066, surface="emissive", glow=0.48, clearcoat=0.65)
    blush = lk.make_mat("MoonBlush", 0xFF8E9E, surface="vinyl", opacity=0.74)
    smile = lk.make_mat("MoonSmile", 0x6B3F18, surface="gloss", raw_color=True)
    star_m = lk.make_mat("OrbitStarGold", 0xFFF5A8, surface="emissive", glow=0.85)

    # Clean sculpted faceted crescent moon polygon (20 pts -> bold low-poly silhouette!)
    outer = []
    inner = []
    steps = 10
    for i in range(steps + 1):
        t = i / steps
        ang = math.pi * 0.34 + t * (math.pi * 1.32)
        outer.append((math.cos(ang) * 0.78 + 0.08, math.sin(ang) * 0.78))
    for i in range(steps - 1, 0, -1):
        t = i / steps
        ang = math.pi * 0.42 + t * (math.pi * 1.16)
        inner.append((math.cos(ang) * 0.52 + 0.34, math.sin(ang) * 0.56))
    pts = outer + inner
    lk.make_extruded_poly("MoonBody", pts, depth=0.30, bevel=0.08, mat=moon_m, parent=body)

    # Cute Eyes, Blush & Smile nestled cleanly in the crescent cheek
    lk.build_stylized_eye(body, "L", -0.44, 0.08, -0.19, r=0.056, lid_hex=0xFFE066, surface="vinyl")
    lk.build_stylized_eye(body, "R", -0.26, 0.08, -0.19, r=0.056, lid_hex=0xFFE066, surface="vinyl")
    for tag, sx in [("L", -0.51), ("R", -0.19)]:
        lk.make_faceted_sphere(f"Cheek{tag}", radius=0.055, segs=6, rings=4, mat=blush, parent=body, loc=tpos(sx, -0.04, 0.18), scale=tscale(1.1, 0.75, 0.4))
    lk.make_tube_arc("SmileArc", radius=0.085, tube_r=0.017, arc_start=math.pi * 1.12, arc_end=math.pi * 1.88, segs=6, tube_segs=5, taper_ends=0.35, mat=smile, parent=body, loc=tpos(-0.35, -0.04, 0.20), plane="XZ")

    # Orbiting miniature low-poly star!
    orbit = lk.make_pivot("OrbitStar", loc=tpos(0.46, 0.24, 0.15), parent=body)
    lk.make_extruded_poly("OrbitStarMesh", _star_points(0.20, 0.095), depth=0.08, bevel=0.025, mat=star_m, parent=orbit)

    lk.export_glb(
        os.path.join(OUT_DIR, "moon.glb"),
        required_pivots=["BodyPivot", "OrbitStar", "EyeL", "EyeR", "LidL", "LidR"],
        max_tris=1200,
    )


def build_cloud():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    mat_top = lk.make_mat("CloudTop", 0xFFFFFF, surface="plush", sheen=0.72, raw_color=True)
    mat_bot = lk.make_mat("CloudShade", 0xE6F4FF, surface="plush", sheen=0.65, raw_color=True)

    puffs = [
        ("CMain", (0.0, 0.16, 0.0), 0.62, (1.15, 0.92, 0.84), mat_top, 1),
        ("CL", (-0.54, 0.02, 0.04), 0.44, (1.05, 0.85, 0.80), mat_bot, 2),
        ("CR", (0.56, 0.00, -0.02), 0.46, (1.08, 0.84, 0.82), mat_bot, 3),
        ("CBack", (-0.22, -0.04, -0.18), 0.36, (1.1, 0.8, 0.78), mat_bot, 4),
        ("CFront", (0.24, -0.06, 0.18), 0.34, (1.05, 0.78, 0.78), mat_top, 5),
    ]
    for name, p, r, sc, m, sd in puffs:
        lk.make_icosphere(name, radius=r, subdiv=1, mat=m, parent=body, loc=tpos(*p), scale=tscale(*sc), jitter=0.06, seed=sd)

    lk.export_glb(os.path.join(OUT_DIR, "cloud.glb"), required_pivots=["BodyPivot"], max_tris=450)


def build_tree_round():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    trunk = lk.make_mat("TreeTrunk", 0x9C633B, surface="wood")
    leaf1 = lk.make_mat("LeafEmerald", 0x4BC85B, surface="plush", sheen=0.62)
    leaf2 = lk.make_mat("LeafMint", 0x70DF6D, surface="plush", sheen=0.68)
    berry = lk.make_mat("TreeBerry", 0xFF6B7B, surface="gloss", clearcoat=0.92)

    # Tapered faceted trunk with root flare (base at Y=0!)
    trunk_prof = [(0.0, 0.0), (0.24, 0.0), (0.16, 0.22), (0.13, 0.72), (0.10, 0.96), (0.0, 1.0)]
    lk.make_lathe("Trunk", trunk_prof, segs=7, mat=trunk, parent=body)
    # 3 layered low-poly faceted icosphere foliage clusters
    lk.make_icosphere("CanopyMain", radius=0.52, subdiv=2, mat=leaf1, parent=body, loc=tpos(0, 1.24, 0), scale=tscale(1.06, 0.96, 1.02), jitter=0.05, seed=11)
    lk.make_icosphere("CanopyL", radius=0.35, subdiv=1, mat=leaf2, parent=body, loc=tpos(-0.34, 1.02, 0.12), jitter=0.06, seed=12)
    lk.make_icosphere("CanopyR", radius=0.34, subdiv=1, mat=leaf2, parent=body, loc=tpos(0.32, 1.06, -0.08), jitter=0.06, seed=13)
    # 3 cheerful glossy blossoms/fruits
    for idx, p in enumerate([(-0.26, 1.16, 0.42), (0.28, 1.28, 0.32), (0.04, 1.54, 0.34)]):
        lk.make_icosphere(f"Fruit{idx}", radius=0.09, subdiv=1, mat=berry, parent=body, loc=tpos(*p))

    lk.export_glb(os.path.join(OUT_DIR, "tree-round.glb"), required_pivots=["BodyPivot"], max_tris=650)


def build_tree_pine():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    trunk = lk.make_mat("PineTrunk", 0x945D36, surface="wood")
    p1 = lk.make_mat("PineTier1", 0x35AC57, surface="vinyl", clearcoat=0.35, tint_slot="primary")
    p2 = lk.make_mat("PineTier2", 0x4DC866, surface="vinyl", clearcoat=0.38, tint_slot="primary")
    p3 = lk.make_mat("PineTier3", 0x6BE078, surface="vinyl", clearcoat=0.40, tint_slot="primary")

    lk.make_cylinder("Trunk", r_top=0.11, r_bot=0.18, depth=0.52, segs=6, mat=trunk, parent=body, loc=tpos(0, 0.26, 0))
    lk.make_cylinder("Tier1", r_top=0.12, r_bot=0.58, depth=0.56, segs=7, bevel=0.03, mat=p1, parent=body, loc=tpos(0, 0.66, 0))
    lk.make_cylinder("Tier2", r_top=0.09, r_bot=0.46, depth=0.52, segs=7, bevel=0.03, mat=p2, parent=body, loc=tpos(0, 1.04, 0), rot=(0, 0, 0.42))
    lk.make_cylinder("Tier3", r_top=0.01, r_bot=0.34, depth=0.50, segs=7, mat=p3, parent=body, loc=tpos(0, 1.40, 0), rot=(0, 0, 0.85))

    lk.export_glb(os.path.join(OUT_DIR, "tree-pine.glb"), required_pivots=["BodyPivot"], max_tris=420)


def build_flower():
    lk.reset_scene()
    body = lk.make_pivot("BodyPivot")
    stem = lk.make_mat("FlowerStem", 0x47B856, surface="vinyl")
    petal = lk.make_mat("FlowerPetal", 0xFF7FA8, surface="gloss", clearcoat=0.85, tint_slot="primary")
    center = lk.make_mat("FlowerCenter", 0xFFD94A, surface="emissive", glow=0.32)

    lk.make_cylinder("Stem", r_top=0.032, r_bot=0.042, depth=0.34, segs=5, mat=stem, parent=body, loc=tpos(0, 0.17, 0))
    for sx in (-1, 1):
        lk.make_extruded_poly(f"Leaf{sx}", [(0, 0), (sx * 0.14, 0.06), (sx * 0.18, 0.02), (sx * 0.08, -0.04)], depth=0.03, bevel=0.008, mat=stem, parent=body, loc=tpos(0, 0.10, 0))
    bloom = lk.make_pivot("BloomHead", loc=tpos(0, 0.36, 0.02), parent=body, rot=(0.25, 0, 0))
    for i in range(5):
        a = (i / 5.0) * math.tau
        lk.make_faceted_sphere(f"Petal{i}", radius=0.11, segs=6, rings=4, mat=petal, parent=bloom, loc=tpos(math.cos(a) * 0.14, math.sin(a) * 0.14, 0), scale=tscale(1.12, 0.88, 0.55), rot=(0, a, 0))
    lk.make_icosphere("Center", radius=0.095, subdiv=1, mat=center, parent=bloom, loc=tpos(0, 0, 0.04))

    lk.export_glb(os.path.join(OUT_DIR, "flower.glb"), required_pivots=["BodyPivot", "BloomHead"], max_tris=380)


def build_hub_island():
    """
    Showpiece Stylized Low-Poly Floating Toyland Island for AAAHubScene!
    Top surface sits at Y = 0.0 so all characters & props stand right on the faceted grass!
    """
    lk.reset_scene()
    root = lk.make_pivot("IslandRoot")

    grass_top = lk.make_mat("HubGrassTop", 0x62D867, surface="plush", sheen=0.55)
    grass_rim = lk.make_mat("HubGrassRim", 0x4EC458, surface="vinyl", clearcoat=0.28)
    soil = lk.make_mat("HubSoil", 0xD4935E, surface="wood")
    rock_bot = lk.make_mat("HubRock", 0xB87A4E, surface="wood")
    stone = lk.make_mat("HubStone", 0xFFF2D6, surface="vinyl", clearcoat=0.35)
    wood_fence = lk.make_mat("HubFence", 0xFFF8EC, surface="wood")

    # Main Sculpted Floating Polygonal Island (Y top = 0.0, tapered rocky crystal cliff underside down to Y = -2.45!)
    island_prof = [
        (0.0, -2.45),
        (1.65, -2.10),
        (3.40, -1.45),
        (4.85, -0.78),
        (5.45, -0.34),
        (5.55, -0.14),
        (0.0, -0.14),
    ]
    lk.make_lathe("CliffBase", island_prof, segs=14, mat=soil, parent=root, sx_ratio=1.18, sy_ratio=0.76)

    # Faceted Green Meadow Cap overhanging cliff rim slightly (top exactly at Y = 0.0!)
    grass_prof = [
        (0.0, -0.34),
        (5.65, -0.30),
        (5.82, -0.12),
        (5.62, 0.0),
        (3.20, 0.06),
        (0.0, 0.08),
    ]
    lk.make_lathe("MeadowTop", grass_prof, segs=14, mat=grass_top, parent=root, sx_ratio=1.18, sy_ratio=0.76)

    # Secondary gentle back meadow mound (gives scenic Toyland depth behind characters!)
    lk.make_faceted_sphere("BackHillL", radius=1.9, segs=9, rings=5, mat=grass_rim, parent=root, loc=tpos(-3.6, -0.25, -1.6), scale=tscale(1.35, 0.44, 0.92))
    lk.make_faceted_sphere("BackHillR", radius=1.7, segs=9, rings=5, mat=grass_rim, parent=root, loc=tpos(3.5, -0.28, -1.5), scale=tscale(1.28, 0.40, 0.88))

    # Carved Low-Poly Rock Accents under cliff edge
    for idx, (rx, ry, rz, rsc) in enumerate([(-3.2, -1.1, 1.8, 0.72), (3.4, -1.0, 1.5, 0.68), (0.2, -1.5, 2.2, 0.82), (-1.8, -1.6, -1.2, 0.75)]):
        lk.make_icosphere(f"Rock{idx}", radius=rsc, subdiv=1, mat=rock_bot, parent=root, loc=tpos(rx, ry, rz), scale=tscale(1.15, 0.85, 0.95), jitter=0.14, seed=idx + 20)

    # Cheerful Chamfered Stepping-Stone Garden Path leading across the meadow!
    stones = [(-2.2, 0.06, 1.4, 0.56), (-1.1, 0.07, 1.55, 0.48), (0.0, 0.08, 1.62, 0.60), (1.15, 0.07, 1.52, 0.50), (2.25, 0.06, 1.35, 0.52)]
    for idx, (sx, sy, sz, sr) in enumerate(stones):
        lk.make_cylinder(f"StepStone{idx}", r_top=sr * 0.92, r_bot=sr, depth=0.10, segs=7, bevel=0.025, mat=stone, parent=root, loc=tpos(sx, sy, sz), scale=tscale(1.15, 1.0, 0.78))

    # Cute Stylized White Picket Fence Segments on Left & Right Wings
    for side, x0 in [("L", -5.0), ("R", 4.1)]:
        for i in range(3):
            px = x0 + i * 0.46
            lk.make_chamfer_box(f"Post{side}{i}", size=(0.13, 0.13, 0.56), bevel=0.025, mat=wood_fence, parent=root, loc=tpos(px, 0.28, -0.55))
        lk.make_chamfer_box(f"Rail{side}1", size=(1.12, 0.07, 0.09), bevel=0.015, mat=wood_fence, parent=root, loc=tpos(x0 + 0.46, 0.36, -0.55))
        lk.make_chamfer_box(f"Rail{side}2", size=(1.12, 0.07, 0.09), bevel=0.015, mat=wood_fence, parent=root, loc=tpos(x0 + 0.46, 0.18, -0.55))

    # Vibrant 6-Band Faceted Low-Poly Rainbow Arch framing the island!
    rb_pivot = lk.make_pivot("RainbowArch", loc=tpos(0, -0.15, -2.55), parent=root)
    rb_cols = [0xFF5D6C, 0xFF9F38, 0xFFE042, 0x4BD670, 0x45B8FF, 0xA875FF]
    for idx, col in enumerate(rb_cols):
        r_band = 5.45 - idx * 0.24
        m = lk.make_mat(f"Rainbow_{idx}", col, surface="gloss", roughness=0.22, clearcoat=0.72)
        lk.make_tube_arc(
            f"RainbowBand{idx}",
            radius=r_band,
            tube_r=0.135,
            arc_start=0.04,
            arc_end=math.pi - 0.04,
            segs=16,
            tube_segs=6,
            mat=m,
            parent=rb_pivot,
            plane="XZ",
        )

    lk.export_glb(
        os.path.join(OUT_DIR, "hub-island.glb"),
        required_pivots=["IslandRoot", "RainbowArch"],
        max_tris=2400,
    )


def build_all():
    print("=== Building Batch 1B: Celestial, Hub Island & Shared Nature Kit ===")
    build_sun()
    build_moon()
    build_cloud()
    build_tree_round()
    build_tree_pine()
    build_flower()
    build_hub_island()


if __name__ == "__main__":
    build_all()
