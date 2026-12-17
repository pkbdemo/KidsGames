"""
KidsGames v12.0 — Studio Ghibli NPR Cel-Shading & Solidify Inverted-Hull Outline Blender 4.0 Kit

Key Techniques:
  1. Genuine Blender NPR Shader Nodes (Diffuse BSDF -> ShaderToRGB -> Constant 3-Band ColorRamp)
     for crisp anime cel-shading color blocks in EEVEE previews, PLUS glTF `extras` metadata
     that drives our matching 60fps 3-band Ghibli Cel Shader in Three.js (`assets/ghibli-npr.js`).
  2. Real 3D Hand-Inked Contours via Blender `Solidify` Modifier (`use_flip_normals=True`,
     `offset=1.0`, `use_rim=False`, `material_offset=1`) backed by a backface-culled warm
     sepia/forest-ink outline material (`surface="ink"`, `use_backface_culling=True`).
  3. Smooth, organic Studio Ghibli silhouettes (smooth-shaded lathes, organic sculpted curves,
     softly rounded foliage clouds).
  4. Strict per-game asset isolation: every game outputs ONLY to its own `assets/models/<game>/`
     folder with ZERO shared `.glb` dependencies across games!

Coordinate Convention (Blender -> glTF 2.0 / Three.js with export_yup=True):
  tpos(x, y_up, z_front) == (x, -z_front, y_up) in Blender space.
"""

import math
import os
import struct
import bpy
import bmesh
from mathutils import Vector, Euler


def tpos(x, y_up, z_front):
    """Convert Three.js (x, y_up, z_front) to Blender (x, y, z)."""
    return (float(x), -float(z_front), float(y_up))


def tscale(sx, sy_up, sz_front):
    """Convert Three.js (sx, sy_up, sz_front) to Blender (sx, sy, sz)."""
    return (float(sx), float(sz_front), float(sy_up))


def hex_to_srgb(hex_val):
    return (
        ((hex_val >> 16) & 0xFF) / 255.0,
        ((hex_val >> 8) & 0xFF) / 255.0,
        (hex_val & 0xFF) / 255.0,
    )


def srgb_to_lin_ch(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear_rgba(hex_val, alpha=1.0):
    r, g, b = hex_to_srgb(hex_val)
    return (srgb_to_lin_ch(r), srgb_to_lin_ch(g), srgb_to_lin_ch(b), float(alpha))


def derive_ghibli_shadow_hex(hex_val, cool_shift=True):
    """Luminous Ghibli cool-indigo/teal shadow tone (never muddy gray!)."""
    r, g, b = hex_to_srgb(hex_val)
    if cool_shift:
        sr = max(0.0, min(1.0, r * 0.62 + 0.02))
        sg = max(0.0, min(1.0, g * 0.66 + 0.03))
        sb = max(0.0, min(1.0, b * 0.78 + 0.07))
    else:
        sr = max(0.0, min(1.0, r * 0.72 + 0.03))
        sg = max(0.0, min(1.0, g * 0.64 + 0.02))
        sb = max(0.0, min(1.0, b * 0.66 + 0.03))
    return (int(sr * 255) << 16) | (int(sg * 255) << 8) | int(sb * 255)


def derive_ghibli_hi_hex(hex_val):
    """Warm sunlit Ghibli highlight cel band."""
    r, g, b = hex_to_srgb(hex_val)
    hr = min(1.0, r * 0.86 + 0.20)
    hg = min(1.0, g * 0.89 + 0.19)
    hb = min(1.0, b * 0.83 + 0.13)
    return (int(hr * 255) << 16) | (int(hg * 255) << 8) | int(hb * 255)


_MAT_CACHE = {}


def reset_scene():
    global _MAT_CACHE
    _MAT_CACHE = {}
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_ink_mat(name="GhibliInk", hex_color=0x382820):
    """Inverted-hull anime contour line material (`use_backface_culling=True` in EEVEE, `FrontSide` in Three.js)."""
    key = f"INK_{name}_{hex_color:06x}"
    if key in _MAT_CACHE:
        return _MAT_CACHE[key]

    mat = bpy.data.materials.new(name=key)
    mat.use_nodes = True
    mat.use_backface_culling = True
    mat.shadow_method = "NONE"

    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = hex_to_linear_rgba(hex_color, 1.0)
    em.inputs["Strength"].default_value = 1.0
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])

    mat["surface"] = "ink"
    mat["hexColor"] = int(hex_color)
    mat["rawColor"] = True
    mat["doubleSide"] = False
    _MAT_CACHE[key] = mat
    return mat


def make_cel_mat(
    name,
    hex_color,
    surface="cel",
    shadow_hex=None,
    hi_hex=None,
    rim=0.32,
    spec=0.16,
    glow=0.0,
    opacity=1.0,
    double_side=False,
    tint_slot=None,
    raw_color=False,
):
    """Genuine Blender NPR Cel-Shading node tree (Diffuse -> ShaderToRGB -> Constant 3-band ColorRamp)."""
    if name in _MAT_CACHE:
        return _MAT_CACHE[name]

    shd = shadow_hex if shadow_hex is not None else derive_ghibli_shadow_hex(hex_color, cool_shift=(surface != "cel_skin"))
    hi = hi_hex if hi_hex is not None else derive_ghibli_hi_hex(hex_color)

    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    mat.use_backface_culling = not double_side

    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")

    if surface == "cel_emissive" or glow >= 0.65:
        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Color"].default_value = hex_to_linear_rgba(hex_color, 1.0)
        em.inputs["Strength"].default_value = 1.15
        nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    else:
        diff = nt.nodes.new("ShaderNodeBsdfDiffuse")
        diff.inputs["Color"].default_value = (1.0, 1.0, 1.0, 1.0)
        s2rgb = nt.nodes.new("ShaderNodeShaderToRGB")
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.interpolation = "CONSTANT"
        ramp.color_ramp.elements[0].position = 0.0
        ramp.color_ramp.elements[0].color = hex_to_linear_rgba(shd, opacity)
        ramp.color_ramp.elements[1].position = 0.34
        ramp.color_ramp.elements[1].color = hex_to_linear_rgba(hex_color, opacity)
        el2 = ramp.color_ramp.elements.new(0.76)
        el2.color = hex_to_linear_rgba(hi, opacity)

        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Strength"].default_value = 1.0
        nt.links.new(diff.outputs["BSDF"], s2rgb.inputs["Shader"])
        nt.links.new(s2rgb.outputs["Color"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], em.inputs["Color"])
        nt.links.new(em.outputs["Emission"], out.inputs["Surface"])

    if opacity < 0.99:
        mat.blend_method = "BLEND"

    mat["surface"] = str(surface)
    mat["hexColor"] = int(hex_color)
    mat["shadowHex"] = int(shd)
    mat["hiHex"] = int(hi)
    mat["rim"] = float(rim)
    mat["spec"] = float(spec)
    if glow > 0.0:
        mat["glow"] = float(glow)
    if opacity < 0.99:
        mat["opacity"] = float(opacity)
    if double_side:
        mat["doubleSide"] = True
    if tint_slot:
        mat["tintSlot"] = str(tint_slot)
    if raw_color:
        mat["rawColor"] = True

    _MAT_CACHE[name] = mat
    return mat


def add_ink_outline(obj, thickness=0.024, ink_hex=0x382820):
    """Attach Blender Solidify Inverted-Hull Outline Modifier (`use_flip_normals=True`, `offset=1.0`)."""
    if not obj or obj.type != "MESH" or thickness <= 0.0:
        return obj
    ink_mat = make_ink_mat("GhibliInk", ink_hex)
    if len(obj.data.materials) == 0:
        obj.data.materials.append(make_cel_mat("FallbackCel", 0xF5EFE2))
    ink_idx = len(obj.data.materials)
    obj.data.materials.append(ink_mat)

    mod = obj.modifiers.new(name="InkOutline", type="SOLIDIFY")
    mod.thickness = float(abs(thickness))
    mod.offset = 1.0
    mod.use_even_offset = False
    mod.use_rim = False
    mod.use_flip_normals = True
    mod.material_offset = ink_idx
    return obj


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
    vals = [bool(smooth)] * len(obj.data.polygons)
    if vals:
        obj.data.polygons.foreach_set("use_smooth", vals)
    obj.data.update()


def _bm_to_mesh(bm, name, recalc_normals=True):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    if recalc_normals:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def link_obj(
    name,
    mesh_data,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.022,
    ink_hex=0x382820,
):
    obj = bpy.data.objects.new(name, mesh_data)
    bpy.context.scene.collection.objects.link(obj)
    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    obj.scale = Vector(scale)
    if parent is not None:
        obj.parent = parent
    if mat is not None:
        if len(obj.data.materials) == 0:
            obj.data.materials.append(mat)
        else:
            obj.data.materials[0] = mat
    set_smooth(obj, smooth=smooth)
    if outline and outline > 0.0:
        add_ink_outline(obj, thickness=outline, ink_hex=ink_hex)
    return obj


def make_sphere(
    name,
    radius=1.0,
    segs=16,
    rings=11,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.022,
    ink_hex=0x382820,
    squash_bot=0.0,
    taper_top=0.0,
):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    if squash_bot > 0.0 or taper_top != 0.0:
        for v in bm.verts:
            zn = v.co.z / max(1e-5, radius)
            if squash_bot > 0.0 and v.co.z < -radius * (1.0 - squash_bot):
                v.co.z = -radius * (1.0 - squash_bot)
            if taper_top != 0.0:
                t = max(0.0, (zn + 1.0) * 0.5)
                f = 1.0 - taper_top * t
                v.co.x *= f
                v.co.y *= f
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_rounded_box(
    name,
    size=(1.0, 1.0, 1.0),
    bevel=0.10,
    bevel_segs=2,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.020,
    ink_hex=0x382820,
):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    if bevel > 0.0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=min(bevel, min(sx, sy, sz) * 0.42),
            offset_type="OFFSET",
            segments=bevel_segs,
            profile=0.55,
            affect="EDGES",
            clamp_overlap=True,
        )
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_cylinder(
    name,
    r_top=0.5,
    r_bot=0.5,
    depth=1.0,
    segs=14,
    bevel=0.03,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.020,
    ink_hex=0x382820,
    cap_ends=True,
):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap_ends, cap_tris=False, segments=segs, radius1=r_bot, radius2=r_top, depth=depth)
    if bevel > 0.0 and cap_ends:
        cap_edges = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-4]
        if cap_edges:
            bmesh.ops.bevel(
                bm,
                geom=cap_edges,
                offset=min(bevel, depth * 0.32, max(r_top, r_bot) * 0.35),
                offset_type="OFFSET",
                segments=2,
                profile=0.55,
                affect="EDGES",
                clamp_overlap=True,
            )
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def _smooth_profile_rz(profile_rz, subdiv=2):
    """Interpolate organic Studio Ghibli curves between (r, z) lathe control points."""
    if subdiv <= 1 or len(profile_rz) < 4:
        return profile_rz
    pts = list(profile_rz)
    out = [pts[0]]
    n = len(pts)
    for i in range(n - 1):
        p0 = pts[max(0, i - 1)]
        p1 = pts[i]
        p2 = pts[i + 1]
        p3 = pts[min(n - 1, i + 2)]
        for s in range(1, subdiv + 1):
            t = s / subdiv
            t2 = t * t
            t3 = t2 * t
            r = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            z = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((max(0.0, r), z))
    return out


def make_lathe(
    name,
    profile_rz,
    segs=16,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.022,
    ink_hex=0x382820,
    sx_ratio=1.0,
    sy_ratio=1.0,
    curve_subdiv=2,
):
    profile_rz = _smooth_profile_rz(profile_rz, subdiv=curve_subdiv)
    bm = bmesh.new()
    rings = []
    for r, z in profile_rz:
        if r <= 1e-4:
            rings.append([bm.verts.new((0.0, 0.0, float(z)))])
        else:
            ring = []
            for i in range(segs):
                a = (i / segs) * math.tau
                ring.append(bm.verts.new((math.cos(a) * r * sx_ratio, math.sin(a) * r * sy_ratio, float(z))))
            rings.append(ring)

    for k in range(len(rings) - 1):
        r0, r1 = rings[k], rings[k + 1]
        if len(r0) == 1 and len(r1) > 1:
            n = len(r1)
            for i in range(n):
                try:
                    bm.faces.new((r0[0], r1[(i + 1) % n], r1[i]))
                except ValueError:
                    pass
        elif len(r0) > 1 and len(r1) == 1:
            n = len(r0)
            for i in range(n):
                try:
                    bm.faces.new((r0[i], r0[(i + 1) % n], r1[0]))
                except ValueError:
                    pass
        elif len(r0) > 1 and len(r1) > 1:
            n = len(r0)
            for i in range(n):
                ni = (i + 1) % n
                try:
                    bm.faces.new((r0[i], r0[ni], r1[ni], r1[i]))
                except ValueError:
                    pass

    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_capsule(
    name,
    r_bot=0.14,
    r_top=0.14,
    length=0.5,
    segs=12,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.018,
    ink_hex=0x382820,
    anchor="center",
):
    half = length * 0.5
    prof = [
        (0.0, -half - r_bot),
        (r_bot * 0.62, -half - r_bot * 0.78),
        (r_bot * 0.94, -half - r_bot * 0.30),
        (r_bot, -half),
        (r_top, half),
        (r_top * 0.94, half + r_top * 0.30),
        (r_top * 0.62, half + r_top * 0.78),
        (0.0, half + r_top),
    ]
    if anchor == "top":
        shift = -(half + r_top)
        prof = [(r, z + shift) for r, z in prof]
    elif anchor == "bottom":
        shift = half + r_bot
        prof = [(r, z + shift) for r, z in prof]
    return make_lathe(name, prof, segs=segs, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_extruded_poly(
    name,
    pts_2d,
    depth=0.25,
    bevel=0.05,
    bevel_segs=2,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.020,
    ink_hex=0x382820,
    plane="XZ",
):
    bm = bmesh.new()
    verts = []
    for u, v in pts_2d:
        verts.append(bm.verts.new((float(u), 0.0, float(v)) if plane == "XZ" else (float(u), float(v), 0.0)))
    face = bm.faces.new(verts)
    bmesh.ops.recalc_face_normals(bm, faces=[face])
    res = bmesh.ops.extrude_face_region(bm, geom=[face])
    ex_v = [g for g in res["geom"] if isinstance(g, bmesh.types.BMVert)]
    axis = Vector((0.0, depth, 0.0)) if plane == "XZ" else Vector((0.0, 0.0, depth))
    bmesh.ops.translate(bm, verts=ex_v, vec=axis)
    bmesh.ops.translate(bm, verts=bm.verts, vec=-axis * 0.5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0.0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=min(bevel, depth * 0.42),
            offset_type="OFFSET",
            segments=bevel_segs,
            profile=0.55,
            affect="EDGES",
            clamp_overlap=True,
        )
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def make_tube_arc(
    name,
    radius=0.5,
    tube_r=0.09,
    arc_start=0.0,
    arc_end=math.tau,
    segs=14,
    tube_segs=8,
    taper_ends=0.0,
    cap_ends=True,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    smooth=True,
    outline=0.014,
    ink_hex=0x382820,
    plane="XZ",
):
    bm = bmesh.new()
    closed = abs((arc_end - arc_start) - math.tau) < 1e-3
    n_rings = segs if closed else segs + 1
    rings = []
    for i in range(n_rings):
        t = i / segs
        ang = arc_start + (arc_end - arc_start) * t
        r_mult = 1.0
        if not closed and taper_ends > 0.0:
            ed = min(t, 1.0 - t) * 2.0
            r_mult = (1.0 - taper_ends) + taper_ends * math.sin(ed * math.pi * 0.5)
        tr = tube_r * r_mult
        if plane == "XZ":
            center = Vector((math.cos(ang) * radius, 0.0, math.sin(ang) * radius))
            radial = Vector((math.cos(ang), 0.0, math.sin(ang)))
            binorm = Vector((0.0, 1.0, 0.0))
        else:
            center = Vector((math.cos(ang) * radius, math.sin(ang) * radius, 0.0))
            radial = Vector((math.cos(ang), math.sin(ang), 0.0))
            binorm = Vector((0.0, 0.0, 1.0))
        ring = []
        for j in range(tube_segs):
            b = (j / tube_segs) * math.tau
            ring.append(bm.verts.new(center + radial * (math.cos(b) * tr) + binorm * (math.sin(b) * tr)))
        rings.append(ring)

    rc = len(rings)
    limit = rc if closed else rc - 1
    for i in range(limit):
        r0, r1 = rings[i], rings[(i + 1) % rc]
        for j in range(tube_segs):
            nj = (j + 1) % tube_segs
            try:
                bm.faces.new((r0[j], r0[nj], r1[nj], r1[j]))
            except ValueError:
                pass
    if not closed and cap_ends:
        try:
            bm.faces.new(list(reversed(rings[0])))
        except ValueError:
            pass
        try:
            bm.faces.new(rings[-1])
        except ValueError:
            pass
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, smooth=smooth, outline=outline, ink_hex=ink_hex)


def build_ghibli_eye(parent, side_tag, x, z_up, y_front, r=0.078, lid_hex=0xF5D2B5, iris_hex=0x261A16, sclera=True):
    eye = make_pivot(f"Eye{side_tag}", loc=(x, y_front, z_up), parent=parent)
    open_w = make_pivot(f"OpenEye{side_tag}", parent=eye)
    happy_w = make_pivot(f"HappyEye{side_tag}", parent=eye)

    mat_iris = make_cel_mat(f"GhibliIris_{iris_hex:06x}", iris_hex, surface="cel", spec=0.85, rim=0.0, raw_color=True)
    mat_glint = make_cel_mat("GhibliGlint", 0xFFFFFF, surface="cel_emissive", glow=0.95, raw_color=True)
    mat_lid = make_cel_mat(f"GhibliLid_{lid_hex:06x}", lid_hex, surface="cel")

    if sclera:
        mat_sc = make_cel_mat("GhibliSclera", 0xFFFDF8, surface="cel", shadow_hex=0xD8E2EE, rim=0.0, raw_color=True)
        make_sphere(f"Sclera{side_tag}", radius=r * 1.15, segs=12, rings=8, mat=mat_sc, parent=open_w, scale=(1.0, 0.65, 1.05), outline=0.010)
        make_sphere(f"Pupil{side_tag}", radius=r * 0.78, segs=12, rings=8, mat=mat_iris, parent=open_w, loc=(0, -r * 0.42, 0), scale=(1.0, 0.72, 1.04), outline=0.0)
        make_sphere(f"GlintA{side_tag}", radius=r * 0.30, segs=8, rings=5, mat=mat_glint, parent=open_w, loc=(r * 0.24, -r * 0.96, r * 0.28), outline=0.0)
        make_sphere(f"GlintB{side_tag}", radius=r * 0.14, segs=6, rings=4, mat=mat_glint, parent=open_w, loc=(-r * 0.20, -r * 0.94, -r * 0.20), outline=0.0)
    else:
        make_sphere(f"Iris{side_tag}", radius=r, segs=12, rings=8, mat=mat_iris, parent=open_w, scale=(1.0, 0.78, 1.06), outline=0.0)
        make_sphere(f"GlintA{side_tag}", radius=r * 0.32, segs=8, rings=5, mat=mat_glint, parent=open_w, loc=(r * 0.26, -r * 0.74, r * 0.28), outline=0.0)
        make_sphere(f"GlintB{side_tag}", radius=r * 0.15, segs=6, rings=4, mat=mat_glint, parent=open_w, loc=(-r * 0.20, -r * 0.76, -r * 0.20), outline=0.0)

    lid = make_pivot(f"Lid{side_tag}", parent=open_w)
    lid_r = r * (1.28 if sclera else 1.14)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=lid_r)
    to_del = [v for v in bm.verts if v.co.z < -0.02 * lid_r]
    if to_del:
        bmesh.ops.delete(bm, geom=to_del, context="VERTS")
    mesh = _bm_to_mesh(bm, f"LidCap{side_tag}")
    link_obj(f"LidMesh{side_tag}", mesh, mat=mat_lid, parent=lid, scale=(1.04, 0.92, 1.04), smooth=True, outline=0.0)
    lid.rotation_euler = Euler((-1.32, 0.0, 0.0), "XYZ")

    make_tube_arc(
        f"HappyArc{side_tag}",
        radius=r * 1.05,
        tube_r=r * 0.26,
        arc_start=math.pi * 0.15,
        arc_end=math.pi * 0.85,
        segs=8,
        tube_segs=6,
        taper_ends=0.45,
        mat=mat_iris,
        parent=happy_w,
        loc=(0.0, -r * 0.38, -r * 0.36),
        outline=0.0,
        plane="XZ",
    )
    return eye, lid


def _apply_modifiers_and_batch(required_pivots):
    req = set(required_pivots or ())
    bpy.context.view_layer.update()

    for obj in list(bpy.data.objects):
        if obj.type != "MESH" or len(obj.modifiers) == 0:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        for mod in list(obj.modifiers):
            bpy.ops.object.modifier_apply(modifier=mod.name)

    groups = {}
    for obj in list(bpy.data.objects):
        if obj.type != "MESH" or obj.name in req or len(obj.children) > 0:
            continue
        key = obj.parent.name if obj.parent else "__ROOT__"
        groups.setdefault(key, []).append(obj)

    for _pname, objs in groups.items():
        if len(objs) < 2:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
    bpy.ops.object.select_all(action="DESELECT")


def export_glb(filepath, required_pivots=(), max_tris=9500):
    _apply_modifiers_and_batch(required_pivots)
    bpy.context.view_layer.update()

    total_tris = 0
    mesh_count = 0
    node_names = set()
    min_x = min_y = min_z = 1e9
    max_x = max_y = max_z = -1e9
    depsgraph = bpy.context.evaluated_depsgraph_get()

    for obj in bpy.data.objects:
        node_names.add(obj.name)
        if obj.type != "MESH":
            continue
        mesh_count += 1
        ev = obj.evaluated_get(depsgraph)
        me = ev.to_mesh()
        me.calc_loop_triangles()
        total_tris += len(me.loop_triangles)
        for v in me.vertices:
            wp = ev.matrix_world @ v.co
            tx, ty, tz = wp.x, wp.z, -wp.y
            min_x, max_x = min(min_x, tx), max(max_x, tx)
            min_y, max_y = min(min_y, ty), max(max_y, ty)
            min_z, max_z = min(min_z, tz), max(max_z, tz)
        ev.to_mesh_clear()

    missing = [p for p in required_pivots if p not in node_names]
    if missing:
        raise ValueError(f"[{os.path.basename(filepath)}] Missing required pivots: {missing}")
    if total_tris > max_tris:
        raise ValueError(f"[{os.path.basename(filepath)}] Triangle budget exceeded: {total_tris} > {max_tris}")

    os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        export_yup=True,
        export_extras=True,
        export_colors=False,
        export_normals=True,
        export_texcoords=False,
        export_materials="EXPORT",
        export_apply=True,
        export_animations=False,
    )

    with open(filepath, "rb") as f:
        magic, version, length = struct.unpack("<4sII", f.read(12))
    if magic != b"glTF" or version != 2:
        raise RuntimeError(f"Invalid GLB header in {filepath}")

    sz = (round(max_x - min_x, 2), round(max_y - min_y, 2), round(max_z - min_z, 2))
    print(f"[GHIBLI GLB] {os.path.relpath(filepath):42s} | {total_tris:4d} tris | {mesh_count:2d} msh | {length/1024:5.1f} KB | sz={sz}")
    return {"tris": total_tris, "bytes": length, "size": sz}
