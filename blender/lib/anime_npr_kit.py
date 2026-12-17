"""
KidsGames v13.0 — Blender 4.0 Japanese Anime NPR (3D-to-2D) Modeling, UV, DataTransfer Normal & GLB Kit

Core Pipeline (matches user spec exactly):
  1. Sculpted Anime Silhouettes: chibi anime heads (tapered chin, plump cheeks, delicate nose),
     lofted curved hair bangs & side-locks, floating curved eyes/eyelashes/eyebrows/lids,
     organic clothes, flowers, Japanese wooden architecture & Ghibli foods.
  2. Clean UV Unwrapping + Hand-Painted Anime Textures packed into glTF 2.0 (.glb).
  3. Real Blender `DATA_TRANSFER` Normal Editing (transfers smooth UV-sphere normals to character
     faces and hair locks, then APPLIES the modifier so smooth anime cel-shading normals are
     permanently baked into `.glb` vertex normals!).
  4. Inverted-Hull Anime Ink Outlines via Blender `SOLIDIFY` (`use_flip_normals=True`, `offset=1.0`,
     `use_rim=False`, `material_offset=1`, `use_backface_culling=True`) with warm dark espresso ink.
  5. Material-tier `extras` metadata (`skin`, `hair`, `cloth`, `wood`, `stone`, `foliage`, `water`,
     `shiny`, `eye`, `emissive`, `ink`) consumed by Three.js `MeshToonMaterial` + `DirectionalLight`.

Coordinate Mapping (Blender Z-up, -Y forward -> glTF/Three.js Y-up, +Z forward via export_yup=True):
  tpos(x, y_up, z_front) => (x, -z_front, y_up) in Blender space.
"""

import math
import os
import bpy
import bmesh
from mathutils import Vector, Euler, Matrix

LIB_DIR = os.path.dirname(os.path.abspath(__file__))
BLENDER_DIR = os.path.dirname(LIB_DIR)
TEX_DIR = os.path.join(BLENDER_DIR, "textures")

_MAT_CACHE = {}
_IMG_CACHE = {}


def tpos(x, y_up, z_front):
    """Convert Three.js (x, y_up, z_front) to Blender (x, -z_front, y_up)."""
    return (float(x), -float(z_front), float(y_up))


def tscale(sx, sy_up, sz_front):
    """Convert Three.js scale (sx, sy_up, sz_front) to Blender scale (sx, sz_front, sy_up)."""
    return (float(sx), float(sz_front), float(sy_up))


def hex_to_srgb(h):
    return (((h >> 16) & 0xFF) / 255.0, ((h >> 8) & 0xFF) / 255.0, (h & 0xFF) / 255.0)


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_lin_rgba(h, alpha=1.0):
    r, g, b = hex_to_srgb(h)
    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b), float(alpha))


def reset_scene():
    global _MAT_CACHE, _IMG_CACHE
    _MAT_CACHE = {}
    _IMG_CACHE = {}
    bpy.ops.wm.read_factory_settings(use_empty=True)
    # Set EEVEE + Standard Color Management (exact anime NPR setup!)
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_EEVEE"
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    sc.view_settings.exposure = 0.0


def load_tex(filename):
    if filename in _IMG_CACHE:
        return _IMG_CACHE[filename]
    path = os.path.join(TEX_DIR, filename)
    if not os.path.isfile(path):
        raise FileNotFoundError(f"Missing texture: {path}")
    img = bpy.data.images.load(path, check_existing=True)
    img.pack()
    _IMG_CACHE[filename] = img
    return img


def make_ink_mat(name="AnimeInk", hex_color=0x3D2822):
    """Inverted-hull anime outline material (`use_backface_culling=True` -> Three.js FrontSide)."""
    key = f"INK_{name}_{hex_color:06x}"
    if key in _MAT_CACHE:
        return _MAT_CACHE[key]
    mat = bpy.data.materials.new(name=key)
    mat.use_nodes = True
    mat.use_backface_culling = True
    if hasattr(mat, "shadow_method"):
        mat.shadow_method = "NONE"

    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = hex_to_lin_rgba(hex_color, 1.0)
    bsdf.inputs["Roughness"].default_value = 1.0
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.0
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    mat["animeTier"] = "ink"
    mat["hexColor"] = int(hex_color)
    _MAT_CACHE[key] = mat
    return mat


def make_anime_mat(
    name,
    hex_color=0xFFFFFF,
    tier="cloth",
    tex_file=None,
    uv_scale=(1.0, 1.0),
    shadow_tint=None,
    rim=0.28,
    opacity=1.0,
    double_side=False,
    emissive=0.0,
):
    """
    Create glTF-2.0-compatible Principled BSDF material carrying anime NPR tier metadata & packed UV texture.
    Three.js replaces this with `THREE.MeshToonMaterial` + tiered NearestFilter gradientMap,
    while Blender EEVEE Preview swaps it to `Diffuse -> ShaderToRGB -> Constant ColorRamp -> Mix Color`.
    """
    if name in _MAT_CACHE:
        return _MAT_CACHE[name]

    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    mat.use_backface_culling = not double_side

    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.85 if tier != "shiny" else 0.25
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.0 if tier != "shiny" else 0.5

    if tex_file:
        img = load_tex(tex_file)
        tex_node = nt.nodes.new("ShaderNodeTexImage")
        tex_node.image = img
        tex_node.extension = "REPEAT"

        if uv_scale != (1.0, 1.0):
            uv_node = nt.nodes.new("ShaderNodeTexCoord")
            map_node = nt.nodes.new("ShaderNodeMapping")
            map_node.inputs["Scale"].default_value = (float(uv_scale[0]), float(uv_scale[1]), 1.0)
            nt.links.new(uv_node.outputs["UV"], map_node.inputs["Vector"])
            nt.links.new(map_node.outputs["Vector"], tex_node.inputs["Vector"])

        if hex_color != 0xFFFFFF:
            mix = nt.nodes.new("ShaderNodeMix")
            mix.data_type = "RGBA"
            mix.blend_type = "MULTIPLY"
            mix.inputs["Factor"].default_value = 1.0
            mix.inputs[6].default_value = hex_to_lin_rgba(hex_color, 1.0)
            nt.links.new(tex_node.outputs["Color"], mix.inputs[7])
            nt.links.new(mix.outputs[2], bsdf.inputs["Base Color"])
        else:
            nt.links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = hex_to_lin_rgba(hex_color, 1.0)

    if opacity < 0.99:
        mat.blend_method = "BLEND"
        bsdf.inputs["Alpha"].default_value = float(opacity)

    if emissive > 0.0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = hex_to_lin_rgba(hex_color, 1.0)
            bsdf.inputs["Emission Strength"].default_value = float(emissive)

    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    mat["animeTier"] = str(tier)
    mat["hexColor"] = int(hex_color)
    if shadow_tint is not None:
        mat["shadowTint"] = int(shadow_tint)
    mat["rim"] = float(rim)
    mat["opacity"] = float(opacity)
    mat["doubleSide"] = bool(double_side)
    mat["emissive"] = float(emissive)
    if tex_file:
        mat["texFile"] = str(tex_file)
        mat["uvScaleX"] = float(uv_scale[0])
        mat["uvScaleY"] = float(uv_scale[1])

    _MAT_CACHE[name] = mat
    return mat


def make_pivot(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0), scale=(1, 1, 1)):
    empty = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(empty)
    empty.location = Vector(loc)
    empty.rotation_euler = Euler(rot, "XYZ")
    empty.scale = Vector(scale)
    if parent is not None:
        empty.parent = parent
    return empty


def set_smooth(obj, smooth=True):
    if not obj or obj.type != "MESH":
        return
    n = len(obj.data.polygons)
    if n:
        obj.data.polygons.foreach_set("use_smooth", [bool(smooth)] * n)
    obj.data.update()


def apply_sphere_normal_transfer(obj, sphere_center_local=(0.0, 0.0, 0.0), sphere_radius=1.0, blend_factor=1.0):
    """
    Core Blender Anime NPR Technique (#4):
    Transfer smooth normals from a centered reference UV sphere onto face/hair mesh via
    Blender's `DATA_TRANSFER` modifier, then APPLY the modifier so the smooth normals
    are permanently baked into the mesh's custom split normals (exported cleanly to `.glb`!).
    """
    if not obj or obj.type != "MESH":
        return obj

    bpy.context.view_layer.update()
    set_smooth(obj, True)
    if hasattr(obj.data, "use_auto_smooth"):
        obj.data.use_auto_smooth = True

    # Build smooth reference sphere in obj's world space
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=24, radius=float(sphere_radius))
    ref_mesh = bpy.data.meshes.new(f"__RefNormSphere_{obj.name}")
    bm.to_mesh(ref_mesh)
    bm.free()
    ref_mesh.polygons.foreach_set("use_smooth", [True] * len(ref_mesh.polygons))
    ref_mesh.update()

    ref_obj = bpy.data.objects.new(f"__RefNormSphere_{obj.name}", ref_mesh)
    bpy.context.scene.collection.objects.link(ref_obj)
    # Match world location of target center
    world_center = obj.matrix_world @ Vector(sphere_center_local)
    ref_obj.location = world_center
    bpy.context.view_layer.update()

    # Attach DATA_TRANSFER modifier for CUSTOM_NORMAL
    mod = obj.modifiers.new(name="AnimeNormalTransfer", type="DATA_TRANSFER")
    mod.object = ref_obj
    mod.use_loop_data = True
    mod.data_types_loops = {"CUSTOM_NORMAL"}
    mod.loop_mapping = "POLYINTERP_NEAREST"
    mod.mix_mode = "REPLACE"
    mod.mix_factor = float(blend_factor)

    # Apply the modifier (Blender 4.0)
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)

    # Mark metadata so verification tests can confirm normal transfer was applied!
    obj["normalTransferred"] = True

    # Clean up temporary reference sphere
    bpy.data.objects.remove(ref_obj, do_unlink=True)
    bpy.data.meshes.remove(ref_mesh, do_unlink=True)
    bpy.context.view_layer.update()
    return obj


def add_inverted_hull_outline(obj, thickness=0.018, ink_hex=0x3D2822, apply_now=False):
    """
    Attach Blender Solidify Inverted-Hull Outline Modifier (`use_flip_normals=True`, `offset=1.0`,
    `use_rim=False`, `material_offset=1`).
    """
    if not obj or obj.type != "MESH" or thickness <= 0.0:
        return obj

    ink_mat = make_ink_mat("AnimeInk", ink_hex)
    if len(obj.data.materials) == 0:
        obj.data.materials.append(make_anime_mat("FallbackMat", 0xFFF4E4))
    ink_idx = len(obj.data.materials)
    obj.data.materials.append(ink_mat)

    mod = obj.modifiers.new(name="AnimeInkOutline", type="SOLIDIFY")
    mod.thickness = float(abs(thickness))
    mod.offset = 1.0
    mod.use_even_offset = False
    mod.use_rim = False
    mod.use_flip_normals = True
    mod.material_offset = ink_idx
    mod.thickness_clamp = 0.65

    if apply_now:
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj


def _assign_box_uvs(bm, scale=1.0):
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay and ax >= az:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u, v)


def _assign_spherical_front_uvs(bm, radius=1.0, flip_y=False):
    """
    Map spherical UVs centered cleanly on the front face (-Y in Blender space -> u=0.5, v=0.5)
    so hand-painted anime face/blush/Shiba/Calico textures line up symmetrically!
    """
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        # Compute face center azimuth to avoid seam wrap artifacts
        fc = face.calc_center_median()
        fc_az = math.atan2(fc.x, -fc.y)  # 0 at front (-Y), +pi/2 at +X, -pi/2 at -X
        for loop in face.loops:
            co = loop.vert.co
            r = max(1e-5, co.length)
            az = math.atan2(co.x, -co.y)
            # Keep vertices of the same face on the same side of the ±pi seam
            if az - fc_az > math.pi:
                az -= math.tau
            elif az - fc_az < -math.pi:
                az += math.tau
            # Map front ±90° gently into u in [0.15, 0.85] for spacious face detail
            u = 0.5 + (az / math.pi) * 0.50
            el = math.asin(max(-1.0, min(1.0, co.z / r)))  # -pi/2..+pi/2
            v = 0.5 + (el / math.pi) * (-1.0 if flip_y else 1.0)
            loop[uv_layer].uv = (u, v)


def _assign_planar_front_uvs(bm, half_w=0.5, half_h=0.5, center_z=0.0):
    """Direct orthographic front (-Y) UV mapping: (-half_w..+half_w, center_z-half_h..+half_h) -> (0..1, 0..1)."""
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = 0.5 + co.x / max(1e-5, 2.0 * half_w)
            v = 0.5 + (co.z - center_z) / max(1e-5, 2.0 * half_h)
            loop[uv_layer].uv = (max(0.0, min(1.0, u)), max(0.0, min(1.0, v)))


def _bm_to_obj(
    name,
    bm,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.0,
    ink_hex=0x3D2822,
    auto_box_uv=False,
    uv_scale=1.0,
):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if auto_box_uv and not bm.loops.layers.uv:
        _assign_box_uvs(bm, uv_scale)
    elif not bm.loops.layers.uv:
        _assign_box_uvs(bm, uv_scale)

    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    obj.scale = Vector(scale)
    if parent is not None:
        obj.parent = parent
    if mat is not None:
        obj.data.materials.append(mat)
    set_smooth(obj, smooth)
    if outline > 0.0:
        add_inverted_hull_outline(obj, outline, ink_hex=ink_hex)
    return obj


# ─────────────────────────────────────────────────────────────────────────────
# Sculpted Anime Geometry Builders (Clean UVs + Organic Anime Proportions!)
# ─────────────────────────────────────────────────────────────────────────────

def make_anime_chibi_head(
    name,
    radius=0.38,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    outline=0.017,
    ink_hex=0x452A22,
    chin_taper=0.14,
    cheek_puff=0.10,
    nose_bump=0.032,
    apply_normal_transfer=True,
):
    """
    Sculpted Japanese Anime Chibi Head:
      - Plump soft lower cheeks + delicate tapered anime chin (not a rigid sphere!)
      - Gentle flattened eye area so floating anime eyes sit flush without distortion
      - Subtle cute anime nose nub
      - Front-centered spherical UVs matching `tex_face_*.png`
      - APPLIED Blender `DATA_TRANSFER` from smooth centered reference sphere!
    """
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=22, radius=float(radius))

    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        nx, ny, nz = x / radius, y / radius, z / radius

        # Gentle oval anime head proportions (slightly wider cheeks, delicate chin)
        sx = 1.04
        sy = 0.94
        sz = 0.96

        # Soft cheek plumpness around lower-mid sides (nz in [-0.55, 0.05])
        cheek_zone = math.exp(-((nz + 0.24) / 0.34) ** 2) * (abs(nx) ** 1.3)
        sx += cheek_puff * cheek_zone

        # Delicate chin narrowing at bottom (nz < -0.35)
        if nz < -0.30:
            t = min(1.0, (-nz - 0.30) / 0.70)
            sx -= chin_taper * (t ** 1.5)
            sy -= 0.08 * (t ** 1.4)
            # Subtle forward-down chin point at front center
            if ny < -0.2:
                sz += 0.05 * t * (-ny)

        # Gentle flattening of upper-front eye region (-Y front, nz in [-0.15, 0.30])
        if ny < -0.45 and -0.20 < nz < 0.35 and abs(nx) < 0.72:
            flat_k = math.exp(-((nz - 0.06) / 0.28) ** 2) * math.exp(-(nx / 0.58) ** 2)
            sy -= 0.045 * flat_k

        # Delicate anime nose nub at front center (x=0, y=-R, z=-0.09*R)
        if ny < -0.75:
            nose_k = math.exp(-(nx / 0.14) ** 2) * math.exp(-((nz + 0.09) / 0.12) ** 2)
            y_extra = -nose_bump * radius * nose_k
        else:
            y_extra = 0.0

        v.co.x = x * sx
        v.co.y = y * sy + y_extra
        v.co.z = z * sz

    _assign_spherical_front_uvs(bm, radius=radius)

    # Create mesh WITHOUT outline first so DATA_TRANSFER applies cleanly to base mesh!
    obj = _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, smooth=True, outline=0.0)

    if apply_normal_transfer:
        apply_sphere_normal_transfer(obj, sphere_center_local=(0.0, 0.04 * radius, 0.04 * radius), sphere_radius=radius * 1.15)

    if outline > 0.0:
        add_inverted_hull_outline(obj, thickness=outline, ink_hex=ink_hex)
    return obj


def make_anime_animal_head(
    name,
    radius=0.38,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    species="shiba",
    outline=0.017,
    ink_hex=0x422A22,
    apply_normal_transfer=True,
):
    """
    Sculpted Japanese Anime Chibi Shiba Inu / Calico Cat Head:
      - Plump wide anime cheek puffs (`mochi` cheeks!), rounded forehead, soft integrated muzzle bump
      - Front-centered spherical UVs aligned with `tex_shiba_face.png` / `tex_calico_face.png`
      - APPLIED Blender `DATA_TRANSFER` smooth sphere normal transfer!
    """
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=22, radius=float(radius))

    for v in bm.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        nx, ny, nz = x / radius, y / radius, z / radius

        sx = 1.14 if species == "shiba" else 1.12
        sy = 0.96
        sz = 0.92 if species == "shiba" else 0.90

        # Adorable plump mochi cheeks at lower sides!
        cheek_k = math.exp(-((nz + 0.22) / 0.34) ** 2) * (abs(nx) ** 1.15)
        sx += 0.16 * cheek_k

        # Slight crown taper so ears sit naturally
        if nz > 0.35:
            t = (nz - 0.35) / 0.65
            sx -= 0.12 * t

        # Soft cute anime snout protrusion (more pronounced on Shiba, delicate on Cat)
        if ny < -0.45:
            snout_amp = 0.22 if species == "shiba" else 0.09
            snout_k = math.exp(-(nx / 0.42) ** 2) * math.exp(-((nz + 0.14) / 0.30) ** 2)
            y_extra = -snout_amp * radius * snout_k
        else:
            y_extra = 0.0

        v.co.x = x * sx
        v.co.y = y * sy + y_extra
        v.co.z = z * sz

    _assign_spherical_front_uvs(bm, radius=radius)
    obj = _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, smooth=True, outline=0.0)

    if apply_normal_transfer:
        apply_sphere_normal_transfer(obj, sphere_center_local=(0.0, 0.05 * radius, 0.02 * radius), sphere_radius=radius * 1.25)

    if outline > 0.0:
        add_inverted_hull_outline(obj, thickness=outline, ink_hex=ink_hex)
    return obj


def make_hair_lock(
    name,
    spine_pts,
    widths,
    thicknesses,
    mat=None,
    parent=None,
    outline=0.012,
    ink_hex=0x3B231C,
    normal_transfer_center=None,
    normal_transfer_radius=0.45,
):
    """
    Lofted smooth 3D anime hair strand/bang ribbon with crescent cross-section and pointed tip.
    `spine_pts` are in Blender space (list of (x,y,z)).
    Applies smooth UV (u across width, v root-to-tip) + optional Sphere DataTransfer normal smoothing!
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()
    n_sec = len(spine_pts)
    profile_n = 6  # crescent-diamond cross-section: outer ridge, side, inner concave, side
    rings = []

    for i in range(n_sec):
        p = Vector(spine_pts[i])
        if i == 0:
            tang = (Vector(spine_pts[1]) - p).normalized()
        elif i == n_sec - 1:
            tang = (p - Vector(spine_pts[i - 1])).normalized()
        else:
            tang = (Vector(spine_pts[i + 1]) - Vector(spine_pts[i - 1])).normalized()

        # Outward radial direction from origin (or head center)
        ref = p.normalized() if p.length > 1e-4 else Vector((0, -1, 0))
        side = tang.cross(ref)
        if side.length < 1e-4:
            side = tang.cross(Vector((0, 0, 1)))
        side.normalize()
        out = side.cross(tang).normalized()
        if out.dot(ref) < 0:
            out = -out

        w = float(widths[i])
        th = float(thicknesses[i])
        # 6-point plump crescent section
        sec_coords = [
            (0.0, th * 0.65),
            (w * 0.48, th * 0.25),
            (w * 0.50, -th * 0.25),
            (0.0, -th * 0.45),
            (-w * 0.50, -th * 0.25),
            (-w * 0.48, th * 0.25),
        ]
        ring = []
        for sx, so in sec_coords:
            v = bm.verts.new(p + side * sx + out * so)
            ring.append(v)
        rings.append(ring)

    # Stitch quads with clean longitudinal UVs
    for i in range(n_sec - 1):
        v0 = i / max(1, n_sec - 1)
        v1 = (i + 1) / max(1, n_sec - 1)
        for j in range(profile_n):
            jn = (j + 1) % profile_n
            try:
                f = bm.faces.new((rings[i][j], rings[i][jn], rings[i + 1][jn], rings[i + 1][j]))
                u0 = j / profile_n
                u1 = (j + 1) / profile_n
                f.loops[0][uv_layer].uv = (u0, 1.0 - v0)
                f.loops[1][uv_layer].uv = (u1, 1.0 - v0)
                f.loops[2][uv_layer].uv = (u1, 1.0 - v1)
                f.loops[3][uv_layer].uv = (u0, 1.0 - v1)
            except ValueError:
                pass

    # Cap ends
    try:
        bm.faces.new(list(reversed(rings[0])))
        bm.faces.new(rings[-1])
    except ValueError:
        pass

    obj = _bm_to_obj(name, bm, mat=mat, parent=parent, smooth=True, outline=0.0)
    if normal_transfer_center is not None:
        apply_sphere_normal_transfer(obj, sphere_center_local=normal_transfer_center, sphere_radius=normal_transfer_radius, blend_factor=0.82)
    if outline > 0.0:
        add_inverted_hull_outline(obj, thickness=outline, ink_hex=ink_hex)
    return obj


def make_curved_patch(name, rx, rz, bend_r=0.38, segs_u=12, segs_v=10, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), outline=0.0):
    """
    Gently curved elliptical patch hugging a sphere of radius `bend_r`, facing Blender -Y (Three.js +Z),
    with exact 0..1 planar UVs! Perfect for floating anime sclera, gaze-tracking irises, and curved petals!
    """
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()

    verts_grid = []
    for iv in range(segs_v + 1):
        tv = iv / segs_v  # 0..1 bottom to top
        row = []
        for iu in range(segs_u + 1):
            tu = iu / segs_u  # 0..1 left to right
            # Map square [-1, 1]^2 smoothly onto unit disk (Shirley-Chiu / elliptical square-to-disc)
            sx = (tu - 0.5) * 2.0
            sz = (tv - 0.5) * 2.0
            dx = sx * math.sqrt(max(0.0, 1.0 - 0.5 * sz * sz))
            dz = sz * math.sqrt(max(0.0, 1.0 - 0.5 * sx * sx))
            px = dx * rx
            pz = dz * rz
            # Curve backward (+Y) along sphere surface
            py = (px * px + pz * pz) / max(0.08, 2.0 * bend_r)
            v = bm.verts.new((px, py, pz))
            row.append((v, 0.5 + dx * 0.5, 0.5 + dz * 0.5))
        verts_grid.append(row)

    for iv in range(segs_v):
        for iu in range(segs_u):
            v00, u00, w00 = verts_grid[iv][iu]
            v10, u10, w10 = verts_grid[iv][iu + 1]
            v11, u11, w11 = verts_grid[iv + 1][iu + 1]
            v01, u01, w01 = verts_grid[iv + 1][iu]
            f = bm.faces.new((v00, v10, v11, v01))
            f.loops[0][uv_layer].uv = (u00, w00)
            f.loops[1][uv_layer].uv = (u10, w10)
            f.loops[2][uv_layer].uv = (u11, w11)
            f.loops[3][uv_layer].uv = (u01, w01)

    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, smooth=True, outline=outline)


def build_floating_anime_eyes(
    head_pivot,
    eye_tex="tex_eye_warm.png",
    eye_x=0.145,
    eye_y_up=0.04,
    eye_z_front=0.345,
    eye_rx=0.082,
    eye_rz=0.096,
    bend_r=0.38,
    lid_hex=0xFFE0C6,
    brow_hex=0x5A3828,
    lash_hex=0x2E1A16,
    show_brows=True,
):
    """
    Floating separate anime eye assembly (User Spec #4):
      - `EyeSocketL/R` pivot containing:
        - Curved floating white sclera patch
        - `EyeIrisL/R` (movable floating textured anime iris for real-time cursor gaze tracking!)
        - Sculpted crisp anime upper eyelash arch (`LashL/R`)
        - `LidL/R` (blinking eyelid curtain)
      - Separate floating curved anime eyebrows (`BrowL/R`)
    """
    m_sclera = make_anime_mat(f"Sclera_{eye_tex}", 0xFFFDF8, tier="eye", rim=0.0, double_side=True)
    m_iris = make_anime_mat(f"Iris_{eye_tex}", 0xFFFFFF, tier="eye", tex_file=eye_tex, rim=0.0, double_side=True)
    m_lash = make_anime_mat(f"Lash_{lash_hex:06x}", lash_hex, tier="eye", rim=0.0)
    m_lid = make_anime_mat(f"Lid_{lid_hex:06x}", lid_hex, tier="skin", rim=0.08)
    m_brow = make_anime_mat(f"Brow_{brow_hex:06x}", brow_hex, tier="hair", rim=0.0)

    for tag, sx in (("L", -1), ("R", 1)):
        # Subtle outward yaw so eyes hug the curved anime face naturally
        yaw = -sx * 0.24
        sock = make_pivot(f"EyeSocket{tag}", loc=tpos(sx * eye_x, eye_y_up, eye_z_front), rot=(0, 0, yaw), parent=head_pivot)

        # 1. Floating white sclera
        make_curved_patch(f"Sclera{tag}", eye_rx * 1.06, eye_rz * 1.04, bend_r=bend_r, mat=m_sclera, parent=sock, loc=(0, 0.004, 0))

        # 2. Movable Gaze-Tracking Anime Iris (sits cleanly 0.006 in front of sclera!)
        iris_p = make_pivot(f"EyeIris{tag}", loc=(0, -0.005, 0), parent=sock)
        make_curved_patch(f"IrisMesh{tag}", eye_rx * 0.88, eye_rz * 0.90, bend_r=bend_r, mat=m_iris, parent=iris_p)

        # 3. Crisp Upper Anime Eyelash Arch with dainty outer wing flick!
        lash_pts = []
        lash_w = []
        lash_t = []
        for i in range(9):
            t = i / 8.0
            ang = math.pi * (0.12 + 0.76 * t)  # right to left arch
            lx = math.cos(ang) * eye_rx * 1.18 * (-sx)  # flip symmetrically
            lz = math.sin(ang) * eye_rz * 1.04 + eye_rz * 0.04
            ly = (lx * lx + lz * lz) / max(0.1, 2.0 * bend_r) - 0.011
            # Slight cute outer wing flick at t=0
            if i == 0:
                lx += sx * eye_rx * 0.16
                lz += eye_rz * 0.12
            lash_pts.append((lx, ly, lz))
            thick = 0.013 + 0.010 * math.sin(t * math.pi)
            lash_w.append(thick)
            lash_t.append(thick * 0.7)
        make_hair_lock(f"Lash{tag}", lash_pts, lash_w, lash_t, mat=m_lash, parent=sock, outline=0.0)

        # 4. Blinking Eyelid Curtain (tucked cleanly at 0.001 scale when open, scaled to 1.0 during blinks!)
        lid_p = make_pivot(f"Lid{tag}", loc=(0, -0.016, eye_rz * 1.05), scale=(0.001, 0.001, 0.001), parent=sock)
        make_curved_patch(f"LidMesh{tag}", eye_rx * 1.18, eye_rz * 1.15, bend_r=bend_r, mat=m_lid, parent=lid_p, loc=(0, 0, -eye_rz * 1.05))

        # 5. Expressive Floating Eyebrow
        if show_brows:
            brow_p = make_pivot(f"Brow{tag}", loc=tpos(sx * eye_x, eye_y_up + eye_rz * 1.38, eye_z_front - 0.01), rot=(0, 0, yaw), parent=head_pivot)
            b_pts = []
            for i in range(5):
                u = (i / 4.0) * 2.0 - 1.0
                bx = u * eye_rx * 0.82
                bz = (1.0 - u * u) * eye_rz * 0.22
                by = (bx * bx) / max(0.12, 2.0 * bend_r) - 0.016
                b_pts.append((bx, by, bz))
            make_hair_lock(f"BrowMesh{tag}", b_pts, [0.008, 0.013, 0.015, 0.012, 0.007], [0.008]*5, mat=m_brow, parent=brow_p, outline=0.0)


def build_anime_smile_mouth(head_pivot, y_up=-0.12, z_front=0.355, width=0.072, ink_hex=0x5A2E28, open_pink=0xF07882):
    """Cute expressive anime smile + toggleable happy open mouth (`MouthOpen`)."""
    m_line = make_anime_mat("MouthLine", ink_hex, tier="eye", rim=0.0)
    m_open = make_anime_mat("MouthInner", open_pink, tier="eye", rim=0.0, double_side=True)

    # Gentle curved smile line
    pts = []
    for i in range(7):
        u = (i / 6.0) * 2.0 - 1.0
        mx = u * width
        mz = (u * u) * width * 0.34
        my = (mx * mx) / 0.72
        pts.append((mx, my, mz))
    make_hair_lock("MouthSmile", pts, [0.006, 0.009, 0.010, 0.010, 0.010, 0.009, 0.006], [0.006]*7, mat=m_line, parent=head_pivot, outline=0.0)
    # Position the smile properly
    bpy.data.objects["MouthSmile"].location = Vector(tpos(0, y_up, z_front))

    # Joyful open anime D-mouth (visible during cheer / giggle!)
    mo = make_pivot("MouthOpen", loc=tpos(0, y_up + 0.005, z_front + 0.005), scale=(1.0, 1.0, 0.05), parent=head_pivot)
    make_curved_patch("MouthOpenPatch", width * 0.82, width * 0.68, bend_r=0.36, mat=m_open, parent=mo)


def make_uv_sphere(name, radius=0.5, segs=20, rings=14, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), outline=0.016, ink_hex=0x3D2822, uv_scale=1.0):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=float(radius))
    uv_layer = bm.loops.layers.uv.verify()
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            r = max(1e-5, co.length)
            u = (math.atan2(co.y, co.x) / math.tau + 0.5) * uv_scale
            v = (math.asin(max(-1.0, min(1.0, co.z / r))) / math.pi + 0.5) * uv_scale
            loop[uv_layer].uv = (u, v)
    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=True, outline=outline, ink_hex=ink_hex)


def make_uv_lathe(name, profile_rz, segs=20, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), sx_ratio=1.0, sy_ratio=1.0, outline=0.016, ink_hex=0x3D2822, uv_repeat_u=1.0, uv_repeat_v=1.0):
    """Smooth revolved silhouette with clean cylindrical UVs (u around, v along profile height)."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()
    n_p = len(profile_rz)
    rings = []
    # Compute cumulative arc length for distortion-free V
    arc = [0.0]
    for i in range(1, n_p):
        dr = profile_rz[i][0] - profile_rz[i - 1][0]
        dz = profile_rz[i][1] - profile_rz[i - 1][1]
        arc.append(arc[-1] + math.hypot(dr, dz))
    tot_arc = max(1e-5, arc[-1])

    for i, (r, z) in enumerate(profile_rz):
        if r <= 1e-4:
            v = bm.verts.new((0.0, 0.0, float(z)))
            rings.append(([v], arc[i] / tot_arc))
        else:
            ring = []
            for s in range(segs):
                a = (s / segs) * math.tau
                x = math.cos(a) * r * sx_ratio
                y = math.sin(a) * r * sy_ratio
                ring.append(bm.verts.new((x, y, float(z))))
            rings.append((ring, arc[i] / tot_arc))

    for i in range(n_p - 1):
        r0, v0 = rings[i]
        r1, v1 = rings[i + 1]
        if len(r0) == 1 and len(r1) == 1:
            continue
        elif len(r0) == 1:
            for s in range(segs):
                sn = (s + 1) % segs
                try:
                    f = bm.faces.new((r0[0], r1[sn], r1[s]))
                    f.loops[0][uv_layer].uv = ((s + 0.5) / segs * uv_repeat_u, v0 * uv_repeat_v)
                    f.loops[1][uv_layer].uv = ((s + 1) / segs * uv_repeat_u, v1 * uv_repeat_v)
                    f.loops[2][uv_layer].uv = (s / segs * uv_repeat_u, v1 * uv_repeat_v)
                except ValueError:
                    pass
        elif len(r1) == 1:
            for s in range(segs):
                sn = (s + 1) % segs
                try:
                    f = bm.faces.new((r0[s], r0[sn], r1[0]))
                    f.loops[0][uv_layer].uv = (s / segs * uv_repeat_u, v0 * uv_repeat_v)
                    f.loops[1][uv_layer].uv = ((s + 1) / segs * uv_repeat_u, v0 * uv_repeat_v)
                    f.loops[2][uv_layer].uv = ((s + 0.5) / segs * uv_repeat_u, v1 * uv_repeat_v)
                except ValueError:
                    pass
        else:
            for s in range(segs):
                sn = (s + 1) % segs
                try:
                    f = bm.faces.new((r0[s], r0[sn], r1[sn], r1[s]))
                    f.loops[0][uv_layer].uv = (s / segs * uv_repeat_u, v0 * uv_repeat_v)
                    f.loops[1][uv_layer].uv = ((s + 1) / segs * uv_repeat_u, v0 * uv_repeat_v)
                    f.loops[2][uv_layer].uv = ((s + 1) / segs * uv_repeat_u, v1 * uv_repeat_v)
                    f.loops[3][uv_layer].uv = (s / segs * uv_repeat_u, v1 * uv_repeat_v)
                except ValueError:
                    pass

    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=True, outline=outline, ink_hex=ink_hex)


def make_uv_box(name, size=(1, 1, 1), bevel=0.02, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), outline=0.015, ink_hex=0x3D2822, uv_scale=1.0, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0.0:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=float(bevel), segments=2, affect="EDGES", clamp_overlap=True)
    _assign_box_uvs(bm, uv_scale)
    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_uv_cylinder(name, r_top=0.5, r_bot=0.5, depth=1.0, segs=20, bevel=0.015, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), outline=0.015, ink_hex=0x3D2822, uv_scale=1.0):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=float(r_bot), radius2=float(r_top), depth=float(depth))
    if bevel > 0.0:
        cap_edges = [e for e in bm.edges if len(e.link_faces) == 2 and abs(e.link_faces[0].normal.dot(e.link_faces[1].normal)) < 0.5]
        if cap_edges:
            bmesh.ops.bevel(bm, geom=cap_edges, offset=float(bevel), segments=2, affect="EDGES", clamp_overlap=True)
    _assign_box_uvs(bm, uv_scale)
    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=True, outline=outline, ink_hex=ink_hex)


def make_uv_capsule(name, r_bot=0.1, r_top=0.1, length=0.4, segs=14, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), outline=0.014, ink_hex=0x3D2822):
    half = max(0.02, length * 0.5)
    prof = []
    # Bottom hemisphere
    for i in range(5):
        a = -math.pi * 0.5 + (i / 4.0) * math.pi * 0.5
        prof.append((max(0.0, math.cos(a) * r_bot), -half + math.sin(a) * r_bot))
    # Top hemisphere
    for i in range(5):
        a = (i / 4.0) * math.pi * 0.5
        prof.append((max(0.0, math.cos(a) * r_top), half + math.sin(a) * r_top))
    return make_uv_lathe(name, prof, segs=segs, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, outline=outline, ink_hex=ink_hex)


def make_uv_plane(name, w=1.0, h=1.0, segs_x=1, segs_y=1, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), uv_repeat=(1.0, 1.0)):
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()
    grid = []
    for iy in range(segs_y + 1):
        row = []
        for ix in range(segs_x + 1):
            u = ix / segs_x
            v = iy / segs_y
            x = (u - 0.5) * w
            y = (v - 0.5) * h
            row.append((bm.verts.new((x, y, 0.0)), u * uv_repeat[0], v * uv_repeat[1]))
        grid.append(row)
    for iy in range(segs_y):
        for ix in range(segs_x):
            v00, u00, w00 = grid[iy][ix]
            v10, u10, w10 = grid[iy][ix + 1]
            v11, u11, w11 = grid[iy + 1][ix + 1]
            v01, u01, w01 = grid[iy + 1][ix]
            f = bm.faces.new((v00, v10, v11, v01))
            f.loops[0][uv_layer].uv = (u00, w00)
            f.loops[1][uv_layer].uv = (u10, w10)
            f.loops[2][uv_layer].uv = (u11, w11)
            f.loops[3][uv_layer].uv = (u01, w01)
    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, smooth=True, outline=0.0)


def make_curved_petal(name, length=0.35, width=0.22, cup=0.05, notch=0.0, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), outline=0.008, ink_hex=0x6A3A48):
    """Delicate cupped 3D anime flower petal (supports sakura V-notch tip!)."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.verify()
    rows = 5
    cols = 4
    grid = []
    for r in range(rows + 1):
        t = r / rows  # 0 base -> 1 tip
        w_t = width * math.sin(min(1.0, t * 0.92 + 0.08) * math.pi) * (0.65 + 0.55 * t)
        row = []
        for c in range(cols + 1):
            u = (c / cols) * 2.0 - 1.0  # -1..1
            x = u * w_t * 0.5
            y = t * length
            if notch > 0.0 and r == rows and abs(u) < 0.35:
                y -= notch * length * (1.0 - abs(u) / 0.35)
            # Gentle upward cup along edges & arch along length
            z = cup * (u * u * 0.7 + math.sin(t * math.pi) * 0.5)
            row.append((bm.verts.new((x, y, z)), (u + 1) * 0.5, t))
        grid.append(row)

    for r in range(rows):
        for c in range(cols):
            v00, u00, w00 = grid[r][c]
            v10, u10, w10 = grid[r][c + 1]
            v11, u11, w11 = grid[r + 1][c + 1]
            v01, u01, w01 = grid[r + 1][c]
            f = bm.faces.new((v00, v10, v11, v01))
            f.loops[0][uv_layer].uv = (u00, w00)
            f.loops[1][uv_layer].uv = (u10, w10)
            f.loops[2][uv_layer].uv = (u11, w11)
            f.loops[3][uv_layer].uv = (u01, w01)
    return _bm_to_obj(name, bm, mat=mat, parent=parent, loc=loc, rot=rot, smooth=True, outline=outline, ink_hex=ink_hex)


def export_glb(filepath, required_pivots=("Root",), max_tris=22000):
    """Export current scene cleanly to binary glTF 2.0 (.glb) with baked custom normals & packed textures."""
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    bpy.context.view_layer.update()

    # Check required pivots
    names = {o.name for o in bpy.data.objects}
    for p in required_pivots:
        if p not in names:
            raise RuntimeError(f"Missing required pivot '{p}' before exporting {filepath}")

    # Apply remaining modifiers (like Solidify) cleanly & inspect triangle count
    deps = bpy.context.evaluated_depsgraph_get()
    total_tris = 0
    normal_transferred_count = 0
    for obj in bpy.data.objects:
        if obj.type == "MESH":
            if obj.get("normalTransferred"):
                normal_transferred_count += 1
            eo = obj.evaluated_get(deps)
            me = eo.to_mesh()
            total_tris += sum(max(0, len(p.vertices) - 2) for p in me.polygons)
            eo.to_mesh_clear()

    if total_tris > max_tris:
        print(f"WARN: {os.path.basename(filepath)} has {total_tris} tris (> {max_tris})")

    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_extras=True,
        export_image_format="JPEG",
        export_image_quality=86,
        export_cameras=False,
        export_lights=False,
    )
    kb = os.path.getsize(filepath) // 1024
    print(f"Exported {os.path.relpath(filepath)} | {total_tris} tris | {kb}KB | normalTransferred={normal_transferred_count}")
