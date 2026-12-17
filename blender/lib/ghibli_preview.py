"""
KidsGames v12.0 — Blender EEVEE Ghibli NPR Cel-Shaded Preview Renderer.
Renders imported .glb (rebuilding Blender NPR Cel-Shading + Backface-Culled Ink Outlines from glTF extras)
into a crisp 2x2 turntable sheet so we can visually QA both Cel Shading and Inverted-Hull outlines!
"""

import os
import sys
import bpy
from mathutils import Vector
from PIL import Image

LIB_DIR = os.path.dirname(os.path.abspath(__file__))
if LIB_DIR not in sys.path:
    sys.path.insert(0, LIB_DIR)
import ghibli_npr_kit as gk


def _rebuild_npr_materials_from_extras():
    """Rebuild crisp Blender NPR ShaderToRGB ColorRamp & Backface-Culled Ink materials after glTF import."""
    for mat in list(bpy.data.materials):
        if not mat.use_nodes:
            continue
        surf = mat.get("surface")
        hex_c = mat.get("hexColor")
        if not surf or hex_c is None:
            continue
        nt = mat.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        if surf == "ink":
            mat.use_backface_culling = True
            mat.shadow_method = "NONE"
            em = nt.nodes.new("ShaderNodeEmission")
            em.inputs["Color"].default_value = gk.hex_to_linear_rgba(int(hex_c), 1.0)
            em.inputs["Strength"].default_value = 1.0
            nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
        elif surf == "cel_emissive":
            em = nt.nodes.new("ShaderNodeEmission")
            em.inputs["Color"].default_value = gk.hex_to_linear_rgba(int(hex_c), 1.0)
            em.inputs["Strength"].default_value = 1.15
            nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
        else:
            mat.use_backface_culling = not bool(mat.get("doubleSide", False))
            shd = int(mat.get("shadowHex", gk.derive_ghibli_shadow_hex(int(hex_c))))
            hi = int(mat.get("hiHex", gk.derive_ghibli_hi_hex(int(hex_c))))
            diff = nt.nodes.new("ShaderNodeBsdfDiffuse")
            diff.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
            s2rgb = nt.nodes.new("ShaderNodeShaderToRGB")
            ramp = nt.nodes.new("ShaderNodeValToRGB")
            ramp.color_ramp.interpolation = "CONSTANT"
            ramp.color_ramp.elements[0].position = 0.0
            ramp.color_ramp.elements[0].color = gk.hex_to_linear_rgba(shd, 1.0)
            ramp.color_ramp.elements[1].position = 0.34
            ramp.color_ramp.elements[1].color = gk.hex_to_linear_rgba(int(hex_c), 1.0)
            el2 = ramp.color_ramp.elements.new(0.76)
            el2.color = gk.hex_to_linear_rgba(hi, 1.0)
            em = nt.nodes.new("ShaderNodeEmission")
            em.inputs["Strength"].default_value = 1.0
            nt.links.new(diff.outputs["BSDF"], s2rgb.inputs["Shader"])
            nt.links.new(s2rgb.outputs["Color"], ramp.inputs["Fac"])
            nt.links.new(ramp.outputs["Color"], em.inputs["Color"])
            nt.links.new(em.outputs["Emission"], out.inputs["Surface"])


def render_ghibli_sheet(glb_path, out_png, tile_size=260):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glb_path)
    _rebuild_npr_materials_from_extras()

    bpy.context.view_layer.update()
    min_v = Vector((1e9, 1e9, 1e9))
    max_v = Vector((-1e9, -1e9, -1e9))
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        for c in obj.bound_box:
            wc = obj.matrix_world @ Vector(c)
            min_v.x, min_v.y, min_v.z = min(min_v.x, wc.x), min(min_v.y, wc.y), min(min_v.z, wc.z)
            max_v.x, max_v.y, max_v.z = max(max_v.x, wc.x), max(max_v.y, wc.y), max(max_v.z, wc.z)

    center = (min_v + max_v) * 0.5
    radius = max(0.35, (max_v - min_v).length * 0.52)

    world = bpy.data.worlds.new("GhibliSky")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = gk.hex_to_linear_rgba(0xB8E4F9, 1.0)
        bg.inputs["Strength"].default_value = 0.25

    # Crisp directional Ghibli Sun light (drives ShaderToRGB Cel-Shading bands cleanly!)
    sun_d = bpy.data.lights.new("GhibliSun", type="SUN")
    sun_d.energy = 3.2
    sun_o = bpy.data.objects.new("GhibliSun", sun_d)
    bpy.context.scene.collection.objects.link(sun_o)
    sun_o.rotation_euler = (0.72, 0.22, -0.58)

    cam_d = bpy.data.cameras.new("Cam")
    cam_d.lens = 48
    cam_o = bpy.data.objects.new("Cam", cam_d)
    bpy.context.scene.collection.objects.link(cam_o)
    bpy.context.scene.camera = cam_o

    sc = bpy.context.scene
    sc.render.engine = "BLENDER_EEVEE"
    sc.eevee.taa_render_samples = 16
    sc.render.resolution_x = tile_size
    sc.render.resolution_y = tile_size
    sc.render.image_settings.file_format = "PNG"
    sc.view_settings.view_transform = "Standard"

    dist = radius * 3.05
    angles = [
        ("front", Vector((0.0, -dist, dist * 0.16))),
        ("hero", Vector((dist * 0.62, -dist * 0.76, dist * 0.30))),
        ("side", Vector((dist, 0.0, dist * 0.16))),
        ("back", Vector((-dist * 0.35, dist * 0.92, dist * 0.26))),
    ]

    tmp_dir = os.path.dirname(os.path.abspath(out_png))
    os.makedirs(tmp_dir, exist_ok=True)
    sheet = Image.new("RGB", (tile_size * 2, tile_size * 2), (184, 228, 249))
    coords = [(0, 0), (tile_size, 0), (0, tile_size), (tile_size, tile_size)]

    for i, (tag, off) in enumerate(angles):
        cam_o.location = center + off
        cam_o.rotation_euler = (center - cam_o.location).to_track_quat("-Z", "Y").to_euler()
        tp = os.path.join(tmp_dir, f"_gtmp_{tag}.png")
        sc.render.filepath = tp
        bpy.ops.render.render(write_still=True)
        sheet.paste(Image.open(tp).convert("RGB"), coords[i])
        try:
            os.remove(tp)
        except OSError:
            pass
    sheet.save(out_png)
    print(f"[NPR PREVIEW] {out_png}")


if __name__ == "__main__":
    argv = sys.argv
    if "--" in argv:
        args = argv[argv.index("--") + 1 :]
        if len(args) >= 2:
            render_ghibli_sheet(args[0], args[1], int(args[2]) if len(args) >= 3 else 260)
