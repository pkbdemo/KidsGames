#!/usr/bin/env python3
"""
Builds Sanrio / Animal Crossing grade custom hero props in Blender 4.0:
- Uses Catmull-Clark Subdivision Surface (level 2-3) + Smooth Shading + Soft Bevels for plump, toy-like Nintendo Switch silhouettes.
- Paints crisp high-resolution PIL kawaii face & food textures (rosy cheeks, smiling ^ ◡ ^ eyes, soft wood grain, ceramic speckles, nori texture).
- Exports lean single-file .glb models grounded cleanly at Y=0 into models/props/.
"""

import math
import os
import sys
import tempfile
if "/opt/pyenv/versions/3.12.16/lib/python3.12/site-packages" not in sys.path:
    sys.path.append("/opt/pyenv/versions/3.12.16/lib/python3.12/site-packages")
import bpy
import bmesh
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = "/home/antigravity/pkbdemo/KidsGames/models/props"
os.makedirs(OUT_DIR, exist_ok=True)
TMP_TEX = tempfile.mkdtemp(prefix="sanrio_tex_")


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_smooth(obj):
    if obj.type != "MESH":
        return
    for p in obj.data.polygons:
        p.use_smooth = True


def add_subsurf(obj, levels=2):
    mod = obj.modifiers.new("Subsurf", "SUBSURF")
    mod.levels = levels
    mod.render_levels = levels
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    set_smooth(obj)


def make_mat(name, color_hex=0xFFFFFF, tex_path=None, roughness=0.55):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    r = ((color_hex >> 16) & 255) / 255.0
    g = ((color_hex >> 8) & 255) / 255.0
    b = (color_hex & 255) / 255.0
    # sRGB to linear for Blender
    def s2l(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    bsdf.inputs["Base Color"].default_value = (s2l(r), s2l(g), s2l(b), 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = 0.0

    if tex_path:
        tex_node = nt.nodes.new("ShaderNodeTexImage")
        img = bpy.data.images.load(tex_path)
        img.pack()
        tex_node.image = img
        nt.links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
    return mat


def save_kawaii_face_tex(filename, bg_rgb, cheek_rgb=(255, 152, 174), eye_style="smile", add_speckles=False, nori_bottom=False):
    W = 512
    im = Image.new("RGB", (W, W), bg_rgb)
    draw = ImageDraw.Draw(im)

    if add_speckles:
        # Soft fluffy rice-grain pastel dimples
        import random
        rng = random.Random(42)
        for _ in range(180):
            x = rng.randint(0, W - 1)
            y = rng.randint(0, W - 1)
            r = rng.randint(3, 8)
            c = tuple(max(0, ch - rng.randint(5, 12)) for ch in bg_rgb)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=c)

    if nori_bottom:
        # Bottom roasted seaweed wrap
        draw.rectangle([0, int(W * 0.64), W, W], fill=(38, 52, 42))
        import random
        rng = random.Random(7)
        for _ in range(120):
            x = rng.randint(0, W - 1)
            y = rng.randint(int(W * 0.65), W - 1)
            draw.ellipse([x - 2, y - 2, x + 2, y + 2], fill=(54, 74, 58))

    # Rosy pastel Sanrio blush cheeks (painted cleanly on RGBA overlay with color-matched alpha=0)
    blush = Image.new("RGBA", (W, W), (*cheek_rgb, 0))
    bdraw = ImageDraw.Draw(blush)
    cy = int(W * 0.50)
    bdraw.ellipse([int(W * 0.27) - 34, cy - 18, int(W * 0.27) + 34, cy + 18], fill=(*cheek_rgb, 185))
    bdraw.ellipse([int(W * 0.73) - 34, cy - 18, int(W * 0.73) + 34, cy + 18], fill=(*cheek_rgb, 185))
    blush = blush.filter(ImageFilter.GaussianBlur(10))
    im = Image.alpha_composite(im.convert("RGBA"), blush).convert("RGB")
    draw = ImageDraw.Draw(im)

    ink = (78, 52, 44)  # Warm Sanrio cocoa brown (never harsh black!)
    ey = int(W * 0.43)
    if eye_style == "smile":
        # Happy curved ^ ^ eyes
        for ex in (int(W * 0.36), int(W * 0.64)):
            draw.arc([ex - 24, ey - 16, ex + 24, ey + 24], 200, 340, fill=ink, width=10)
    else:
        # Glossy Sanrio round bead eyes with white sparkle catchlights
        for ex in (int(W * 0.36), int(W * 0.64)):
            draw.ellipse([ex - 18, ey - 20, ex + 18, ey + 20], fill=ink)
            draw.ellipse([ex - 9, ey - 13, ex + 1, ey - 3], fill=(255, 255, 255))
            draw.ellipse([ex + 4, ey + 4, ex + 9, ey + 9], fill=(255, 255, 255))

    # Tiny cute cat-like 'w' or happy 'u' smile mouth
    mx, my = W // 2, int(W * 0.49)
    draw.arc([mx - 20, my - 10, mx + 20, my + 20], 15, 165, fill=ink, width=8)

    fp = os.path.join(TMP_TEX, filename)
    im.save(fp, format="JPEG", quality=92)
    return fp


def save_wood_tex(filename, base_rgb=(235, 194, 138), plank_lines=True):
    W = 512
    im = Image.new("RGB", (W, W), base_rgb)
    draw = ImageDraw.Draw(im)
    # Soft warm horizontal wood grain streaks
    for y in range(0, W, 6):
        delta = int(math.sin(y * 0.08) * 7 + math.sin(y * 0.23) * 4)
        c = tuple(max(0, min(255, ch + delta)) for ch in base_rgb)
        draw.line([(0, y), (W, y)], fill=c, width=4)
    if plank_lines:
        seam = tuple(max(0, ch - 36) for ch in base_rgb)
        for x in range(0, W, 64):
            draw.line([(x, 0), (x, W)], fill=seam, width=3)
    fp = os.path.join(TMP_TEX, filename)
    im.save(fp, format="JPEG", quality=90)
    return fp


def export_glb(name):
    # Ground all meshes so min Z = 0, centered X/Y
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    bpy.context.view_layer.update()
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    for o in meshes:
        for corner in o.bound_box:
            wc = o.matrix_world @ Vector(corner)
            mn.x = min(mn.x, wc.x); mn.y = min(mn.y, wc.y); mn.z = min(mn.z, wc.z)
            mx.x = max(mx.x, wc.x); mx.y = max(mx.y, wc.y); mx.z = max(mx.z, wc.z)
    cx = 0.5 * (mn.x + mx.x)
    cy = 0.5 * (mn.y + mx.y)
    for o in meshes:
        if o.parent is None:
            o.location.x -= cx
            o.location.y -= cy
            o.location.z -= mn.z
    bpy.context.view_layer.update()
    out_path = os.path.join(OUT_DIR, name)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_image_format="AUTO",
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_yup=True,
    )
    print(f"BUILT {name:28s} ({os.path.getsize(out_path)/1024:.1f} KB)")


def uv_front_project(obj, x_range, z_range):
    """Assign clean front planar UV mapping so kawaii face sits right on the front (+Y or -Y facing)."""
    me = obj.data
    if not me.uv_layers:
        me.uv_layers.new(name="UVMap")
    uv_layer = me.uv_layers.active.data
    x0, x1 = x_range
    z0, z1 = z_range
    for poly in me.polygons:
        for li in poly.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co
            u = (v.x - x0) / max(1e-5, (x1 - x0))
            vv = (v.z - z0) / max(1e-5, (z1 - z0))
            uv_layer[li].uv = (max(0.02, min(0.98, u)), max(0.02, min(0.98, vv)))


def build_sanrio_onigiri():
    clear_scene()
    # Plump rounded triangle rice ball via subdivided prism
    bm = bmesh.new()
    # Build 2 rings of a soft rounded triangle
    pts = [
        (0.0, 0.24),
        (0.19, 0.04),
        (0.22, -0.14),
        (0.0, -0.17),
        (-0.22, -0.14),
        (-0.19, 0.04),
    ]
    depth = 0.105
    front_v = [bm.verts.new((x, -depth, z + 0.19)) for x, z in pts]
    back_v = [bm.verts.new((x, depth, z + 0.19)) for x, z in pts]
    bm.faces.new(front_v)
    bm.faces.new(list(reversed(back_v)))
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([front_v[i], back_v[i], back_v[j], front_v[j]])
    me = bpy.data.meshes.new("Onigiri")
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new("Onigiri", me)
    bpy.context.collection.objects.link(obj)
    add_subsurf(obj, levels=3)

    # Front face UV + kawaii rice texture
    tex_rice = save_kawaii_face_tex("onigiri_face.jpg", (255, 252, 244), cheek_rgb=(255, 162, 182), eye_style="bead", add_speckles=True, nori_bottom=False)
    mat_rice = make_mat("RiceMat", 0xFFFDF8, tex_path=tex_rice, roughness=0.6)
    obj.data.materials.append(mat_rice)
    uv_front_project(obj, (-0.19, 0.19), (0.04, 0.40))

    # Separate plump curved Nori seaweed wrap hugging the bottom center!
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.085))
    nori = bpy.context.active_object
    nori.scale = (0.17, 0.215, 0.13)
    bpy.ops.object.transform_apply(scale=True)
    add_subsurf(nori, levels=2)
    nori.data.materials.append(make_mat("NoriMat", 0x26382B, roughness=0.75))

    # Cute pink umeboshi plum blossom on top!
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.042, location=(0, -0.02, 0.39))
    plum = bpy.context.active_object
    plum.scale = (1.15, 0.85, 0.65)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(plum)
    plum.data.materials.append(make_mat("PlumMat", 0xFF7B9C, roughness=0.35))

    export_glb("sanrio_onigiri.glb")


def build_sanrio_dango():
    clear_scene()
    # Bamboo skewer tilted playfully
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.012, depth=0.62, location=(0, 0, 0.31))
    stick = bpy.context.active_object
    set_smooth(stick)
    stick.data.materials.append(make_mat("Skewer", 0xE6C38E, roughness=0.7))

    # 3 glossy plump pastel mochi balls: Matcha, Milk White, Sakura Pink
    colors = [0x8ED887, 0xFFF9EE, 0xFFA8C5]
    for i, col in enumerate(colors):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.095, location=(0, 0, 0.22 + i * 0.155))
        ball = bpy.context.active_object
        ball.scale = (1.06, 1.06, 0.88)
        bpy.ops.object.transform_apply(scale=True)
        set_smooth(ball)
        if i == 2:
            # Cute kawaii smile on top pink dango!
            tex = save_kawaii_face_tex("dango_face.jpg", (255, 174, 202), cheek_rgb=(255, 120, 155), eye_style="smile")
            ball.data.materials.append(make_mat("DangoPink", col, tex_path=tex, roughness=0.3))
            uv_front_project(ball, (-0.11, 0.11), (0.43, 0.63))
        else:
            ball.data.materials.append(make_mat(f"Dango_{i}", col, roughness=0.32))

    # Tilt slightly so it looks appetizing in bento
    for o in bpy.context.scene.objects:
        o.rotation_euler[1] = math.radians(24)
        o.rotation_euler[0] = math.radians(-12)
    export_glb("sanrio_dango.glb")


def build_sanrio_bento_box():
    clear_scene()
    wood_tex = save_wood_tex("bento_hinoki.jpg", (236, 194, 140), plank_lines=False)
    mat_wood = make_mat("HinokiWood", 0xECC28C, tex_path=wood_tex, roughness=0.6)
    mat_lacquer = make_mat("SakuraLacquer", 0xFF8AA8, roughness=0.35)
    mat_inner = make_mat("InnerCream", 0xFFF6E8, roughness=0.55)
    mat_lettuce = make_mat("Lettuce", 0x7DD87D, roughness=0.5)

    # Outer rounded tray base
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.08))
    base = bpy.context.active_object
    base.scale = (1.65, 1.18, 0.16)
    bpy.ops.object.transform_apply(scale=True)
    bev = base.modifiers.new("Bevel", "BEVEL")
    bev.width = 0.075
    bev.segments = 4
    bpy.ops.object.modifier_apply(modifier=bev.name)
    set_smooth(base)
    base.data.materials.append(mat_lacquer)

    # Thick smooth rim walls (4 rounded border rails around inner tray)
    wall_h = 0.24
    wall_t = 0.085
    for pos, sc in [
        ((0, -0.55, 0.14), (1.65, wall_t, wall_h)),
        ((0, 0.55, 0.14), (1.65, wall_t, wall_h)),
        ((-0.785, 0, 0.14), (wall_t, 1.18, wall_h)),
        ((0.785, 0, 0.14), (wall_t, 1.18, wall_h)),
    ]:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=pos)
        w = bpy.context.active_object
        w.scale = sc
        bpy.ops.object.transform_apply(scale=True)
        bv = w.modifiers.new("Bevel", "BEVEL")
        bv.width = 0.032
        bv.segments = 3
        bpy.ops.object.modifier_apply(modifier=bv.name)
        set_smooth(w)
        w.data.materials.append(mat_wood)

    # Inner cream liner
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.135))
    inner = bpy.context.active_object
    inner.scale = (1.48, 1.01, 0.06)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(inner)
    inner.data.materials.append(mat_inner)

    # Cute wavy wooden divider cross
    for pos, sc in [((0, 0, 0.18), (0.045, 1.0, 0.12)), ((0, 0, 0.18), (1.48, 0.045, 0.12))]:
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=pos)
        dv = bpy.context.active_object
        dv.scale = sc
        bpy.ops.object.transform_apply(scale=True)
        bv = dv.modifiers.new("Bevel", "BEVEL")
        bv.width = 0.015
        bv.segments = 2
        bpy.ops.object.modifier_apply(modifier=bv.name)
        set_smooth(dv)
        dv.data.materials.append(mat_wood)

    # Cute lettuce leaf frills tucked in corners
    for cx, cy in [(-0.52, -0.32), (0.52, -0.32), (-0.52, 0.32), (0.52, 0.32)]:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=0.14, location=(cx, cy, 0.17))
        lf = bpy.context.active_object
        lf.scale = (1.2, 0.9, 0.22)
        bpy.ops.object.transform_apply(scale=True)
        set_smooth(lf)
        lf.data.materials.append(mat_lettuce)

    export_glb("sanrio_bento_box.glb")


def build_sanrio_watering_can():
    clear_scene()
    mat_mint = make_mat("PastelMint", 0x7CE0C3, roughness=0.4)
    mat_pink = make_mat("PastelPink", 0xFFA2BE, roughness=0.38)
    mat_gold = make_mat("PastelGold", 0xFFE07A, roughness=0.35)
    mat_white = make_mat("CreamWhite", 0xFFFDF7, roughness=0.4)

    # Plump rounded belly body
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.19, depth=0.28, location=(0, 0, 0.15))
    body = bpy.context.active_object
    # Slightly taper top & round edges
    bv = body.modifiers.new("Bevel", "BEVEL")
    bv.width = 0.045
    bv.segments = 4
    bpy.ops.object.modifier_apply(modifier=bv.name)
    set_smooth(body)
    body.data.materials.append(mat_mint)

    # Cute pink collar rim at top
    bpy.ops.mesh.primitive_torus_add(major_radius=0.145, minor_radius=0.024, major_segments=28, minor_segments=14, location=(0, 0, 0.285))
    rim = bpy.context.active_object
    set_smooth(rim)
    rim.data.materials.append(mat_pink)

    # Curved spout extending +X
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.032, depth=0.30, location=(0.24, 0, 0.20))
    spout = bpy.context.active_object
    spout.rotation_euler[1] = math.radians(52)
    set_smooth(spout)
    spout.data.materials.append(mat_mint)

    # Cute round pastel pink rose nozzle
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.08, radius2=0.032, depth=0.08, location=(0.37, 0, 0.30))
    noz = bpy.context.active_object
    noz.rotation_euler[1] = math.radians(-128)
    set_smooth(noz)
    noz.data.materials.append(mat_pink)

    # Rounded handle arc on -X and top
    bpy.ops.mesh.primitive_torus_add(major_radius=0.155, minor_radius=0.022, major_segments=28, minor_segments=12, location=(-0.15, 0, 0.19))
    handle = bpy.context.active_object
    handle.rotation_euler[0] = math.radians(90)
    set_smooth(handle)
    handle.data.materials.append(mat_pink)

    # Cute daisy flower emblem on the side of the watering can!
    for a in range(5):
        ang = a * 2 * math.pi / 5
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.034, location=(math.cos(ang)*0.045, -0.19, 0.145 + math.sin(ang)*0.045))
        p = bpy.context.active_object
        p.scale = (1.0, 0.45, 1.0)
        set_smooth(p)
        p.data.materials.append(mat_white)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=0.032, location=(0, -0.198, 0.145))
    c = bpy.context.active_object
    c.scale = (1.0, 0.55, 1.0)
    set_smooth(c)
    c.data.materials.append(mat_gold)

    export_glb("sanrio_watering_can.glb")


def build_sanrio_flower_pot():
    clear_scene()
    mat_pot = make_mat("PastelTerracotta", 0xFFB09C, roughness=0.5)
    mat_rim = make_mat("CreamRim", 0xFFF3E2, roughness=0.45)
    mat_soil = make_mat("SoftSoil", 0x8C6248, roughness=0.85)

    # Plump tapered pot
    bpy.ops.mesh.primitive_cone_add(vertices=28, radius1=0.22, radius2=0.30, depth=0.34, location=(0, 0, 0.17))
    pot = bpy.context.active_object
    bv = pot.modifiers.new("Bevel", "BEVEL")
    bv.width = 0.03
    bv.segments = 3
    bpy.ops.object.modifier_apply(modifier=bv.name)
    set_smooth(pot)
    pot.data.materials.append(mat_pot)

    # Smooth thick creamy rim
    bpy.ops.mesh.primitive_torus_add(major_radius=0.295, minor_radius=0.048, major_segments=28, minor_segments=16, location=(0, 0, 0.33))
    rim = bpy.context.active_object
    set_smooth(rim)
    rim.data.materials.append(mat_rim)

    # Soft soil dome inside
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=0.27, location=(0, 0, 0.31))
    soil = bpy.context.active_object
    soil.scale = (1.0, 1.0, 0.24)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(soil)
    soil.data.materials.append(mat_soil)

    export_glb("sanrio_flower_pot.glb")


def build_sanrio_sprout():
    clear_scene()
    mat_leaf = make_mat("FreshMintLeaf", 0x74DA76, roughness=0.45)
    # Curved stem
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.025, depth=0.24, location=(0, 0, 0.12))
    stem = bpy.context.active_object
    set_smooth(stem)
    stem.data.materials.append(mat_leaf)

    # Two plump teardrop leaves
    for side in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=0.095, location=(side * 0.10, 0, 0.25))
        lf = bpy.context.active_object
        lf.scale = (1.35, 0.72, 0.42)
        lf.rotation_euler[1] = math.radians(-side * 24)
        bpy.ops.object.transform_apply(scale=True)
        set_smooth(lf)
        lf.data.materials.append(mat_leaf)

    export_glb("sanrio_sprout.glb")


def build_sanrio_bloom(out_name, petal_hex, center_rgb, n_petals=5):
    clear_scene()
    mat_stem = make_mat("StemGreen", 0x67CE6E, roughness=0.45)
    mat_petal = make_mat("Petal", petal_hex, roughness=0.38)
    tex_face = save_kawaii_face_tex(f"face_{out_name}.jpg", center_rgb, cheek_rgb=(255, 130, 160), eye_style="smile")
    mat_center = make_mat("SmileCenter", 0xFFE680, tex_path=tex_face, roughness=0.38)

    # Plump stem + 2 cute leaves
    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.032, depth=0.52, location=(0, 0, 0.26))
    stem = bpy.context.active_object
    set_smooth(stem)
    stem.data.materials.append(mat_stem)

    for side in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=18, ring_count=12, radius=0.11, location=(side * 0.13, 0, 0.20))
        lf = bpy.context.active_object
        lf.scale = (1.45, 0.75, 0.36)
        lf.rotation_euler[1] = math.radians(-side * 26)
        set_smooth(lf)
        lf.data.materials.append(mat_stem)

    # Flower head tilted warmly toward camera (-Y in Blender -> +Z in glTF!)
    head = bpy.data.objects.new("FlowerHead", None)
    bpy.context.collection.objects.link(head)
    head.location = (0, 0, 0.56)
    head.rotation_euler[0] = math.radians(-22)

    # Plump smiling center cushion
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=20, radius=0.175, location=(0, 0, 0))
    center = bpy.context.active_object
    center.scale = (1.0, 0.58, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(center)
    center.data.materials.append(mat_center)
    uv_front_project(center, (-0.17, 0.17), (-0.17, 0.17))
    center.parent = head

    # Plump overlapping Sanrio flower petals!
    pr = 0.25 if n_petals <= 6 else 0.24
    pw = 0.145 if n_petals <= 6 else 0.095
    for i in range(n_petals):
        ang = i * 2 * math.pi / n_petals + math.pi / 2
        px = math.cos(ang) * pr
        pz = math.sin(ang) * pr
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=pw, location=(px, 0.03, pz))
        pt = bpy.context.active_object
        pt.scale = (1.18, 0.42, 1.0)
        pt.rotation_euler[1] = -ang
        set_smooth(pt)
        pt.data.materials.append(mat_petal)
        pt.parent = head

    export_glb(out_name)


def build_sanrio_onsen_tub():
    clear_scene()
    wood_tex = save_wood_tex("hinoki_tub.jpg", (232, 186, 128), plank_lines=True)
    mat_wood = make_mat("HinokiCedar", 0xE8BA80, tex_path=wood_tex, roughness=0.58)
    mat_brass = make_mat("WarmBrass", 0xE9BC62, roughness=0.32)
    mat_water = make_mat("OnsenMilkyWater", 0x8DE6F5, roughness=0.18)

    # Hollow wooden barrel built from 24 rounded staves (looks genuinely crafted!)
    R = 0.92
    H = 0.72
    n_staves = 24
    for i in range(n_staves):
        ang = i * 2 * math.pi / n_staves
        x = math.cos(ang) * R
        y = math.sin(ang) * R
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(x, y, H * 0.5))
        st = bpy.context.active_object
        st.scale = (0.12, 0.255, H)
        st.rotation_euler[2] = ang
        bpy.ops.object.transform_apply(scale=True)
        bv = st.modifiers.new("Bevel", "BEVEL")
        bv.width = 0.024
        bv.segments = 2
        bpy.ops.object.modifier_apply(modifier=bv.name)
        set_smooth(st)
        st.data.materials.append(mat_wood)

    # Smooth thick rounded top lip torus
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=0.075, major_segments=36, minor_segments=16, location=(0, 0, H))
    lip = bpy.context.active_object
    set_smooth(lip)
    lip.data.materials.append(mat_wood)

    # Two warm brass barrel hoops
    for hz in (0.18, 0.52):
        bpy.ops.mesh.primitive_torus_add(major_radius=R + 0.055, minor_radius=0.022, major_segments=36, minor_segments=12, location=(0, 0, hz))
        hoop = bpy.context.active_object
        set_smooth(hoop)
        hoop.data.materials.append(mat_brass)

    # Solid wooden bottom & luminous milky-aqua hot spring water surface!
    bpy.ops.mesh.primitive_cylinder_add(vertices=36, radius=R, depth=0.08, location=(0, 0, 0.04))
    btm = bpy.context.active_object
    set_smooth(btm)
    btm.data.materials.append(mat_wood)

    bpy.ops.mesh.primitive_cylinder_add(vertices=36, radius=R - 0.04, depth=0.04, location=(0, 0, H - 0.10))
    wat = bpy.context.active_object
    set_smooth(wat)
    wat.data.materials.append(mat_water)

    export_glb("sanrio_onsen_tub.glb")


def build_sanrio_onsen_accessories():
    # 1) Folded cozy white Japanese Onsen head towel
    clear_scene()
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.045))
    towel = bpy.context.active_object
    towel.scale = (0.34, 0.22, 0.075)
    bpy.ops.object.transform_apply(scale=True)
    add_subsurf(towel, levels=3)
    towel.data.materials.append(make_mat("SoftTowel", 0xFFFDF8, roughness=0.82))
    # Subtle pastel sky stripe band
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.046))
    band = bpy.context.active_object
    band.scale = (0.345, 0.04, 0.078)
    bpy.ops.object.transform_apply(scale=True)
    add_subsurf(band, levels=2)
    band.data.materials.append(make_mat("TowelStripe", 0x9AD8F5, roughness=0.75))
    export_glb("sanrio_head_towel.glb")

    # 2) Glossy plump Japanese Yuzu citrus with two green leaves!
    clear_scene()
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.11, location=(0, 0, 0.10))
    yuzu = bpy.context.active_object
    yuzu.scale = (1.06, 1.06, 0.90)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(yuzu)
    yuzu.data.materials.append(make_mat("YuzuGold", 0xFFD23F, roughness=0.28))

    mat_leaf = make_mat("YuzuLeaf", 0x5EC962, roughness=0.45)
    for side in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=14, ring_count=10, radius=0.048, location=(side * 0.055, 0, 0.205))
        lf = bpy.context.active_object
        lf.scale = (1.35, 0.7, 0.35)
        lf.rotation_euler[1] = math.radians(-side * 22)
        set_smooth(lf)
        lf.data.materials.append(mat_leaf)
    export_glb("sanrio_yuzu.glb")


def build_postman_cap():
    clear_scene()
    mat_blue = make_mat("PostmanSkyNavy", 0x3867A8, roughness=0.45)
    mat_gold = make_mat("PostmanGold", 0xFFD166, roughness=0.35)
    mat_red = make_mat("PostmanRed", 0xF25C66, roughness=0.4)

    # Rounded kepi/postman crown
    bpy.ops.mesh.primitive_cylinder_add(vertices=28, radius=0.115, depth=0.075, location=(0, 0, 0.045))
    crown = bpy.context.active_object
    bv = crown.modifiers.new("Bevel", "BEVEL")
    bv.width = 0.028
    bv.segments = 4
    bpy.ops.object.modifier_apply(modifier=bv.name)
    set_smooth(crown)
    crown.data.materials.append(mat_blue)

    # Gold band
    bpy.ops.mesh.primitive_torus_add(major_radius=0.114, minor_radius=0.011, major_segments=28, minor_segments=10, location=(0, 0, 0.022))
    band = bpy.context.active_object
    set_smooth(band)
    band.data.materials.append(mat_gold)

    # Curved visor pointing +Y or -Y (front in glTF is +Z -> -Y in Blender)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.10, depth=0.016, location=(0, -0.078, 0.014))
    visor = bpy.context.active_object
    visor.scale = (1.05, 0.72, 1.0)
    visor.rotation_euler[0] = math.radians(14)
    bpy.ops.object.transform_apply(scale=True)
    set_smooth(visor)
    visor.data.materials.append(mat_red)

    # Cute red badge on front
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=12, radius=0.024, location=(0, -0.114, 0.052))
    badge = bpy.context.active_object
    badge.scale = (1.0, 0.45, 1.0)
    set_smooth(badge)
    badge.data.materials.append(mat_gold)

    export_glb("postman_cap.glb")


if __name__ == "__main__":
    build_sanrio_onigiri()
    build_sanrio_dango()
    build_sanrio_bento_box()
    build_sanrio_watering_can()
    build_sanrio_flower_pot()
    build_sanrio_sprout()
    build_sanrio_bloom("sanrio_bloom_sakura.glb", 0xFFA8C8, (255, 240, 175), n_petals=5)
    build_sanrio_bloom("sanrio_bloom_tulip.glb", 0xFF7B93, (255, 232, 145), n_petals=6)
    build_sanrio_bloom("sanrio_bloom_sunflower.glb", 0xFFD447, (255, 212, 128), n_petals=10)
    build_sanrio_onsen_tub()
    build_sanrio_onsen_accessories()
    build_postman_cap()
