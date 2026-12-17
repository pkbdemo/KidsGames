"""
KidsGames Blender — Headless EEVEE 4-Angle Turntable Contact-Sheet Renderer.
Renders Front / 3-4 Hero / Side / Back views of any exported .glb into a crisp 2x2 PNG sheet
for immediate visual QA before integrating into Three.js.

Usage (under xvfb-run -a):
  xvfb-run -a blender --background --python blender/lib/preview_render.py -- model.glb out.png
"""

import math
import os
import sys
import bpy
from mathutils import Vector
from PIL import Image


def render_glb_sheet(glb_path, out_png, tile_size=360):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glb_path)

    # Compute combined world bounding box of all imported meshes
    bpy.context.view_layer.update()
    min_v = Vector((1e9, 1e9, 1e9))
    max_v = Vector((-1e9, -1e9, -1e9))
    found = False
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        found = True
        # Hook vertex color attribute into Principled BSDF for accurate stylized preview
        for mat in obj.data.materials:
            if not mat or not mat.use_nodes:
                continue
            nt = mat.node_tree
            bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
            if bsdf and len(obj.data.color_attributes) > 0:
                if not bsdf.inputs["Base Color"].is_linked:
                    base_rgba = tuple(bsdf.inputs["Base Color"].default_value)
                    vc = nt.nodes.new("ShaderNodeVertexColor")
                    vc.layer_name = obj.data.color_attributes[0].name
                    mix = nt.nodes.new("ShaderNodeMix")
                    mix.data_type = "RGBA"
                    mix.blend_type = "MULTIPLY"
                    mix.inputs["Factor"].default_value = 1.0
                    mix.inputs[6].default_value = base_rgba
                    nt.links.new(vc.outputs["Color"], mix.inputs[7])
                    nt.links.new(mix.outputs[2], bsdf.inputs["Base Color"])
        for corner in obj.bound_box:
            wc = obj.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)

    if not found:
        raise RuntimeError(f"No meshes imported from {glb_path}")

    center = (min_v + max_v) * 0.5
    extent = max_v - min_v
    radius = max(0.35, extent.length * 0.52)

    # Bright sunlit Pixar studio world background
    world = bpy.data.worlds.new("StudioWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.68, 0.85, 0.98, 1.0)
        bg.inputs["Strength"].default_value = 0.85

    # Three-point warm Pixar softbox studio rig
    def add_area(name, loc, energy, size, color):
        ld = bpy.data.lights.new(name=name, type="AREA")
        ld.energy = energy * (radius * radius)
        ld.size = size * radius
        ld.color = color
        lo = bpy.data.objects.new(name, ld)
        bpy.context.scene.collection.objects.link(lo)
        lo.location = center + Vector(loc) * radius
        direction = center - lo.location
        lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    add_area("KeyLight", (2.2, -2.6, 2.8), 115.0, 2.2, (1.0, 0.96, 0.88))
    add_area("FillLight", (-2.6, -1.8, 1.4), 52.0, 2.8, (0.78, 0.90, 1.0))
    add_area("RimLight", (-1.0, 2.8, 2.4), 75.0, 1.8, (1.0, 0.94, 0.78))

    # Camera
    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 45
    cam_obj = bpy.data.objects.new("PreviewCam", cam_data)
    bpy.context.scene.collection.objects.link(cam_obj)
    bpy.context.scene.camera = cam_obj

    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE"
    scene.eevee.taa_render_samples = 24
    scene.render.resolution_x = tile_size
    scene.render.resolution_y = tile_size
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "Standard"

    # 4 angles: Front (-Y), 3/4 Hero (+X,-Y), Side (+X), Back (+Y)
    dist = radius * 3.1
    angles = [
        ("front", Vector((0.0, -dist, dist * 0.18))),
        ("hero", Vector((dist * 0.62, -dist * 0.76, dist * 0.32))),
        ("side", Vector((dist, 0.0, dist * 0.16))),
        ("back", Vector((-dist * 0.35, dist * 0.92, dist * 0.28))),
    ]

    tmp_dir = os.path.dirname(os.path.abspath(out_png))
    os.makedirs(tmp_dir, exist_ok=True)
    sheet = Image.new("RGB", (tile_size * 2, tile_size * 2), (220, 238, 252))
    coords = [(0, 0), (tile_size, 0), (0, tile_size), (tile_size, tile_size)]

    for idx, (tag, offset) in enumerate(angles):
        cam_obj.location = center + offset
        cam_obj.rotation_euler = (center - cam_obj.location).to_track_quat("-Z", "Y").to_euler()
        tile_path = os.path.join(tmp_dir, f"_tmp_{tag}.png")
        scene.render.filepath = tile_path
        bpy.ops.render.render(write_still=True)
        im = Image.open(tile_path).convert("RGB")
        sheet.paste(im, coords[idx])
        try:
            os.remove(tile_path)
        except OSError:
            pass

    sheet.save(out_png)
    print(f"[PREVIEW OK] {out_png} ({tile_size*2}x{tile_size*2})")


if __name__ == "__main__":
    argv = sys.argv
    if "--" in argv:
        args = argv[argv.index("--") + 1 :]
        if len(args) >= 2:
            render_glb_sheet(args[0], args[1], int(args[2]) if len(args) >= 3 else 360)
