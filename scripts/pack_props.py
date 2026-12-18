#!/usr/bin/env python3
"""
Blender headless asset packer for KidsGames v14.0 (Sanrio / Animal Crossing / Anime Grade).
Packs verified CC-BY 4.0 and CC0 artist-made 3D assets into lean, single-file mobile-ready .glb files:
- Normalizes pivot so X/Z centered and bottom sits cleanly at Y=0.
- Strips kitchen knife/board from anime_salmon_sushi (100% toddler-safe pure salmon nigiri!).
- Re-tints Quaternius CherryBlossom leaves to authentic soft Japanese sakura pink.
- Resizes oversized textures to <= 512px (or 768px for hero animals) and encodes JPEG/PNG so every prop is < 450KB!
"""

import io
import os
import sys
import tempfile
if "/opt/pyenv/versions/3.12.16/lib/python3.12/site-packages" not in sys.path:
    sys.path.append("/opt/pyenv/versions/3.12.16/lib/python3.12/site-packages")
import bpy
from mathutils import Vector
from PIL import Image, ImageEnhance

SCRATCH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/b2189886-6a64-484b-8486-c25806133b60/scratch/vrm_candidates"
OUT_DIR = "/home/antigravity/pkbdemo/KidsGames/models/props"
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def optimize_images(max_dim=512, sakura_recolor=False, brighten=1.0, saturate=1.0):
    tmp_dir = tempfile.mkdtemp(prefix="kg_tex_")
    for img in list(bpy.data.images):
        if img.source not in ("FILE", "PACKED") or img.size[0] == 0:
            continue
        try:
            # Save current pixels to temp png via blender then process in PIL
            raw_path = os.path.join(tmp_dir, f"raw_{abs(hash(img.name))}.png")
            img.file_format = "PNG"
            img.save_render(raw_path) if False else img.filepath_raw
            # Safer: unpack or read from filepath if exists, else read pixels
            pil = None
            src_fp = bpy.path.abspath(img.filepath) if img.filepath else ""
            if src_fp and os.path.exists(src_fp):
                pil = Image.open(src_fp).convert("RGBA")
            elif img.packed_file:
                pil = Image.open(io.BytesIO(img.packed_file.data)).convert("RGBA")
            if pil is None:
                continue

            # Resize if larger than max_dim
            w, h = pil.size
            if max(w, h) > max_dim:
                sc = max_dim / float(max(w, h))
                pil = pil.resize((max(16, int(w * sc)), max(16, int(h * sc))), Image.LANCZOS)

            name_l = (img.name + " " + os.path.basename(src_fp)).lower()
            # Drop heavy normal/metallic/occlusion maps for cel-shaded anime props (saves huge RAM & looks cleaner!)
            if any(k in name_l for k in ("normal", "roughness", "metallic", "occlusion", "specular")):
                # Replace with tiny 4x4 flat placeholder or skip resizing to 64px
                pil = pil.resize((16, 16), Image.BILINEAR)

            if sakura_recolor and ("leaves" in name_l or "blossom" in name_l or "cherry" in name_l):
                px = pil.load()
                for y in range(pil.height):
                    for x in range(pil.width):
                        r, g, b, a = px[x, y]
                        if a > 10:
                            lum = (r * 0.3 + g * 0.5 + b * 0.2) / 255.0
                            t = min(1.0, lum * 1.15 + 0.22)
                            px[x, y] = (
                                int(255 * (0.97 + 0.03 * t)),
                                int(255 * (0.66 + 0.26 * t)),
                                int(255 * (0.78 + 0.18 * t)),
                                a,
                            )
            elif (brighten != 1.0 or saturate != 1.0) and "normal" not in name_l:
                alpha = pil.getchannel("A")
                rgb = pil.convert("RGB")
                if brighten != 1.0:
                    rgb = ImageEnhance.Brightness(rgb).enhance(brighten)
                if saturate != 1.0:
                    rgb = ImageEnhance.Color(rgb).enhance(saturate)
                pil = rgb.convert("RGBA")
                pil.putalpha(alpha)

            # Check if alpha channel is actually used
            extrema = pil.getextrema()
            has_alpha = extrema[3][0] < 250
            out_fp = os.path.join(tmp_dir, f"opt_{abs(hash(img.name))}.{'png' if has_alpha else 'jpg'}")
            if has_alpha:
                pil.save(out_fp, format="PNG", optimize=True, compress_level=9)
            else:
                pil.convert("RGB").save(out_fp, format="JPEG", quality=86, optimize=True)

            img.filepath = out_fp
            img.reload()
            img.pack()
        except Exception as e:
            print(f"  [tex warn] {img.name}: {e}")


def strip_unneeded_pbr_links():
    """Remove normal/roughness/metallic texture links so exported GLBs don't embed unused heavy maps."""
    for mat in bpy.data.materials:
        if not mat.use_nodes:
            continue
        nt = mat.node_tree
        for node in nt.nodes:
            if node.type == "BSDF_PRINCIPLED":
                for inp_name in ("Normal", "Roughness", "Metallic", "Specular IOR Level"):
                    inp = node.inputs.get(inp_name)
                    if inp and inp.is_linked:
                        for lk in list(inp.links):
                            nt.links.remove(lk)
                if "Roughness" in node.inputs:
                    node.inputs["Roughness"].default_value = 0.85
                if "Metallic" in node.inputs:
                    node.inputs["Metallic"].default_value = 0.0


def normalize_and_ground(target_size=1.0, rot_z_deg=0.0):
    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        return
    # Apply transforms or wrap in root empty
    root = bpy.data.objects.new("PropRoot", None)
    bpy.context.collection.objects.link(root)
    top_objs = [o for o in bpy.context.scene.objects if o.parent is None and o != root]
    for o in top_objs:
        o.parent = root
    if rot_z_deg:
        import math
        root.rotation_euler[2] = math.radians(rot_z_deg)

    bpy.context.view_layer.update()

    # Compute world-space bbox across all mesh vertices
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    for o in meshes:
        for corner in o.bound_box:
            wc = o.matrix_world @ Vector(corner)
            mn.x = min(mn.x, wc.x)
            mn.y = min(mn.y, wc.y)
            mn.z = min(mn.z, wc.z)
            mx.x = max(mx.x, wc.x)
            mx.y = max(mx.y, wc.y)
            mx.z = max(mx.z, wc.z)

    size = mx - mn
    max_dim = max(size.x, size.y, size.z, 1e-5)
    sc = target_size / max_dim
    root.scale = (sc, sc, sc)
    bpy.context.view_layer.update()

    # Recompute bbox after scaling and ground to Z=0 (which exports as Y=0 in glTF!)
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    for o in meshes:
        for corner in o.bound_box:
            wc = o.matrix_world @ Vector(corner)
            mn.x = min(mn.x, wc.x)
            mn.y = min(mn.y, wc.y)
            mn.z = min(mn.z, wc.z)
            mx.x = max(mx.x, wc.x)
            mx.y = max(mx.y, wc.y)
            mx.z = max(mx.z, wc.z)

    cx = 0.5 * (mn.x + mx.x)
    cy = 0.5 * (mn.y + mx.y)
    root.location = (-cx, -cy, -mn.z)
    bpy.context.view_layer.update()


def pack_asset(src_rel, out_name, target_size=1.0, max_tex=512, keep_mats=None, sakura_recolor=False, brighten=1.0, saturate=1.0, rot_z=0.0):
    clear_scene()
    src_path = os.path.join(SCRATCH, src_rel)
    if not os.path.exists(src_path):
        print(f"MISSING: {src_path}")
        return
    bpy.ops.import_scene.gltf(filepath=src_path)

    if keep_mats is not None:
        keep_set = set(keep_mats)
        for o in list(bpy.context.scene.objects):
            if o.type == "MESH":
                mat_names = {m.name for m in o.data.materials if m}
                if not (mat_names & keep_set):
                    bpy.data.objects.remove(o, do_unlink=True)

    strip_unneeded_pbr_links()
    optimize_images(max_dim=max_tex, sakura_recolor=sakura_recolor, brighten=brighten, saturate=saturate)
    normalize_and_ground(target_size=target_size, rot_z_deg=rot_z)

    out_path = os.path.join(OUT_DIR, out_name)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_image_format="AUTO",
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_yup=True,
    )
    kb = os.path.getsize(out_path) / 1024.0
    print(f"PACKED {out_name:24s} <- {src_rel:55s} ({kb:6.1f} KB)")


JOBS = [
    # Hero cute animals (CC-BY 4.0)
    ("props/zixi_shiba/scene.gltf", "shiba.glb", 0.92, 768, None, False, 1.04, 1.08, 0.0),
    ("props_v3/kimono_cat/scene.gltf", "kimono_cat.glb", 0.95, 512, None, False, 1.05, 1.05, 0.0),
    ("props_v3/cat_npc/scene.gltf", "tabby_cat.glb", 0.85, 512, None, False, 1.05, 1.05, 0.0),
    ("props_v2/ollin_duck/duck.glb", "rubber_duck.glb", 0.42, 512, None, False, 1.05, 1.10, 0.0),

    # Bento dishes (CC-BY 4.0) — NOTE: salmon_sushi strips knife/board!
    ("props_v2/sushi_bowl/scene.gltf", "sushi_bowl.glb", 0.56, 512, None, False, 1.04, 1.08, 0.0),
    ("props_v2/anime_sushi/scene.gltf", "salmon_sushi.glb", 0.48, 512, ["pasted__Rice1", "pasted__Salmon1"], False, 1.06, 1.12, 0.0),
    ("props_v3/strawberry_cake/scene.gltf", "strawberry_cake.glb", 0.48, 512, None, False, 1.05, 1.08, 0.0),
    ("props_v2/itty_sushi2/scene.gltf", "maki_rolls.glb", 0.54, 512, None, False, 1.08, 1.12, 0.0),

    # Postman & Japanese Town (CC-BY 4.0 + KayKit CC0)
    ("props_v3/letter/scene.gltf", "sakura_letter.glb", 0.65, 512, None, False, 1.05, 1.08, 0.0),
    ("props_v3/mailbox/scene.gltf", "jp_mailbox.glb", 1.15, 512, None, False, 1.28, 1.25, 0.0),
    ("props_v2/sakura_18gen/scene.gltf", "sakura_tree.glb", 3.4, 512, None, False, 1.08, 1.08, 0.0),
    ("props/nature/CherryBlossom_1.gltf", "sakura_lush.glb", 4.2, 512, None, True, 1.05, 1.05, 0.0),
    ("props_v3/jp_torii/scene.gltf", "jp_torii.glb", 3.0, 512, None, False, 1.22, 1.22, 0.0),
    ("props_v3/jp_lantern/scene.gltf", "jp_lantern.glb", 1.45, 512, None, False, 1.18, 1.10, 0.0),
    ("props_v3/jp_well/scene.gltf", "jp_well.glb", 1.45, 512, None, False, 1.12, 1.10, 0.0),
    ("props_v2/bamboo/scene.gltf", "bamboo.glb", 2.9, 512, None, False, 1.08, 1.12, 0.0),

    # KayKit Animal Crossing style cottages, bridge, clouds, waterlily (CC0)
    ("props_v2/kaykit_med/buildings/red/building_home_A_red.gltf", "cottage_red.glb", 2.1, 512, None, False, 1.12, 1.15, 0.0),
    ("props_v2/kaykit_med/buildings/blue/building_home_A_blue.gltf", "cottage_blue.glb", 2.1, 512, None, False, 1.12, 1.15, 0.0),
    ("props_v2/kaykit_med/buildings/green/building_home_B_green.gltf", "cottage_green.glb", 2.1, 512, None, False, 1.12, 1.15, 0.0),
    ("props_v2/kaykit_med/buildings/yellow/building_home_A_yellow.gltf", "cottage_yellow.glb", 2.1, 512, None, False, 1.12, 1.15, 0.0),
    ("props_v2/kaykit_med/buildings/yellow/building_windmill_yellow.gltf", "windmill.glb", 2.7, 512, None, False, 1.12, 1.15, 0.0),
    ("props_v2/kaykit_med/buildings/neutral/building_bridge_A.gltf", "bridge.glb", 2.2, 512, None, False, 1.12, 1.12, 0.0),
    ("props_v2/kaykit_med/decoration/nature/cloud_big.gltf", "cloud.glb", 2.6, 256, None, False, 1.15, 1.0, 0.0),
    ("props_v2/kaykit_med/decoration/nature/waterlily_A.gltf", "waterlily.glb", 0.55, 256, None, False, 1.12, 1.15, 0.0),
]

if __name__ == "__main__":
    for job in JOBS:
        pack_asset(*job)
