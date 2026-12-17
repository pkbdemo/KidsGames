"""
KidsGames Blender 4.0.2 — Stylized Low-Poly Sculpting, Vertex-AO Baking & GLB Export Kit.

Coordinate Convention (Blender -> glTF 2.0 / Three.js with export_yup=True):
  Blender +X (Right)   -> Three.js +X (Right)
  Blender -Y (Front)   -> Three.js +Z (Front / Toward Camera)
  Blender +Z (Up)      -> Three.js +Y (Up)

Tip: Use tpos(x, y_up, z_front) to express positions directly in Three.js coordinates!
     tpos(x, y, z) == (x, -z, y) in Blender space.
"""

import math
import os
import struct
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler


# ─────────────────────────────────────────────────────────────────────────────
# Coordinate & Color Helpers
# ─────────────────────────────────────────────────────────────────────────────

def tpos(x, y_up, z_front):
    """Convert Three.js (x, y_up, z_front) position to Blender (x, y, z)."""
    return (float(x), -float(z_front), float(y_up))


def tscale(sx, sy_up, sz_front):
    """Convert Three.js (sx, sy_up, sz_front) scale to Blender (sx, sy, sz)."""
    return (float(sx), float(sz_front), float(sy_up))


def hex_to_linear_rgba(hex_val, alpha=1.0):
    """Convert 0xRRGGBB integer to Blender linear RGBA tuple."""
    r = ((hex_val >> 16) & 0xFF) / 255.0
    g = ((hex_val >> 8) & 0xFF) / 255.0
    b = (hex_val & 0xFF) / 255.0

    def srgb_to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return (srgb_to_lin(r), srgb_to_lin(g), srgb_to_lin(b), float(alpha))


# ─────────────────────────────────────────────────────────────────────────────
# Scene Reset & Material Factory
# ─────────────────────────────────────────────────────────────────────────────

_MAT_CACHE = {}


def reset_scene():
    """Completely reset Blender scene & data blocks for clean deterministic export."""
    global _MAT_CACHE
    _MAT_CACHE = {}
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(
    name,
    hex_color,
    surface="vinyl",
    roughness=None,
    clearcoat=None,
    sheen=None,
    sss=None,
    glow=0.0,
    raw_color=False,
    opacity=1.0,
    double_side=False,
    tint_slot=None,
    emissive_hex=None,
):
    """Create a Blender Principled BSDF material tagged with KidsGames PBR extras."""
    if name in _MAT_CACHE:
        return _MAT_CACHE[name]

    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")

    rgba = hex_to_linear_rgba(hex_color, opacity)
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        default_rough = {
            "vinyl": 0.36,
            "plush": 0.78,
            "gloss": 0.12,
            "wood": 0.40,
            "metal": 0.22,
            "emissive": 0.24,
        }.get(surface, 0.36)
        bsdf.inputs["Roughness"].default_value = float(
            roughness if roughness is not None else default_rough
        )
        if surface == "metal":
            bsdf.inputs["Metallic"].default_value = 0.88
        if glow > 0.0 or surface == "emissive":
            em_rgba = hex_to_linear_rgba(
                emissive_hex if emissive_hex is not None else hex_color, 1.0
            )
            if "Emission Color" in bsdf.inputs:
                bsdf.inputs["Emission Color"].default_value = em_rgba
            if "Emission Strength" in bsdf.inputs:
                bsdf.inputs["Emission Strength"].default_value = float(
                    max(glow, 0.45 if surface == "emissive" else 0.0)
                )
        if opacity < 0.99:
            bsdf.inputs["Alpha"].default_value = float(opacity)
            mat.blend_method = "BLEND"

        # Hook Vertex Color attribute ("Color") into Base Color for accurate EEVEE previews!
        # Note: For GLB export, glTF automatically exports Base Color factor + COLOR_0 attribute
        # if we keep Base Color clean on the Principled BSDF, OR we only hook it during preview.
        # Keeping Base Color clean ensures pbrMetallicRoughness.baseColorFactor == exact hex_color!

    # Export custom properties via glTF `materials[i].extras` -> parsed by assets/glb-loader.js!
    mat["surface"] = str(surface)
    mat["hexColor"] = int(hex_color)
    if roughness is not None:
        mat["roughness"] = float(roughness)
    if clearcoat is not None:
        mat["clearcoat"] = float(clearcoat)
    if sheen is not None:
        mat["sheen"] = float(sheen)
    if sss is not None:
        mat["sss"] = float(sss)
    if glow > 0.0:
        mat["glow"] = float(glow)
    if raw_color:
        mat["rawColor"] = True
    if opacity < 0.99:
        mat["opacity"] = float(opacity)
    if double_side:
        mat["doubleSide"] = True
    if tint_slot:
        mat["tintSlot"] = str(tint_slot)
    if emissive_hex is not None:
        mat["emissiveHex"] = int(emissive_hex)

    _MAT_CACHE[name] = mat
    return mat


# ─────────────────────────────────────────────────────────────────────────────
# Pivot & Hierarchy Helpers
# ─────────────────────────────────────────────────────────────────────────────

def make_pivot(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0), scale=(1, 1, 1)):
    """Create a named Empty pivot node exported verbatim to glTF hierarchy."""
    empty = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(empty)
    empty.location = Vector(loc)
    empty.rotation_euler = Euler(rot, "XYZ")
    empty.scale = Vector(scale)
    if parent is not None:
        empty.parent = parent
    return empty


def link_obj(name, mesh_data, mat=None, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), flat=True):
    """Link a Mesh object into the scene with Stylized Low-Poly shading and optional parent."""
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
    set_shading(obj, flat=flat)
    return obj


def set_shading(obj, flat=True):
    """Apply crisp flat facet shading or smooth shading on a mesh."""
    if not obj or obj.type != "MESH":
        return
    mesh = obj.data
    vals = [not flat] * len(mesh.polygons)
    if vals:
        mesh.polygons.foreach_set("use_smooth", vals)
    mesh.update()


def apply_bevel(obj, width=0.04, segments=1, angle_limit=0.52):
    """Apply clean chamfered low-poly bevel modifier to crisp edges."""
    mod = obj.modifiers.new(name="StylizedBevel", type="BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = angle_limit
    mod.harden_normals = False
    return mod


# ─────────────────────────────────────────────────────────────────────────────
# Stylized Low-Poly Procedural Mesh Primitives (Pure BMesh — Super Fast & Clean)
# ─────────────────────────────────────────────────────────────────────────────

def _bm_to_mesh(bm, name, recalc_normals=True):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    if recalc_normals:
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.update()
    return mesh


def make_faceted_sphere(
    name,
    radius=1.0,
    segs=10,
    rings=7,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    flatten_bottom=0.0,
    taper_top=0.0,
):
    """Stylized low-poly UV sphere with optional cute bottom flattening & pear taper."""
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    if flatten_bottom > 0.0 or taper_top != 0.0:
        for v in bm.verts:
            z_norm = v.co.z / max(1e-5, radius)  # -1..1
            if flatten_bottom > 0.0 and v.co.z < -radius * (1.0 - flatten_bottom):
                v.co.z = -radius * (1.0 - flatten_bottom)
            if taper_top != 0.0:
                t = max(0.0, (z_norm + 1.0) * 0.5)
                f = 1.0 - taper_top * t
                v.co.x *= f
                v.co.y *= f
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_icosphere(
    name,
    radius=1.0,
    subdiv=2,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    jitter=0.0,
    seed=0,
):
    """Crisp triangular-faceted icosphere — ideal for foliage, clouds, fluffy ears & rocks."""
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=subdiv, radius=radius)
    if jitter > 0.0:
        for idx, v in enumerate(bm.verts):
            h = math.sin((idx + 1) * 12.9898 + seed * 78.233) * 43758.5453
            frac = h - math.floor(h)
            v.co *= 1.0 + (frac - 0.5) * 2.0 * jitter
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_chamfer_box(
    name,
    size=(1.0, 1.0, 1.0),
    bevel=0.08,
    bevel_segs=1,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
):
    """Clean chamfered low-poly wooden-toy box of exact dimensions (sx, sy, sz)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = size
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    if bevel > 0.0:
        max_b = min(sx, sy, sz) * 0.42
        b_amt = min(bevel, max_b)
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=b_amt,
            offset_type="OFFSET",
            segments=bevel_segs,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_cylinder(
    name,
    r_top=0.5,
    r_bot=0.5,
    depth=1.0,
    segs=10,
    bevel=0.0,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    cap_ends=True,
):
    """Tapered low-poly cylinder / cone with optional chamfered rims."""
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=cap_ends,
        cap_tris=False,
        segments=segs,
        radius1=r_bot,
        radius2=r_top,
        depth=depth,
    )
    if bevel > 0.0 and cap_ends:
        cap_edges = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-4]
        if cap_edges:
            bmesh.ops.bevel(
                bm,
                geom=cap_edges,
                offset=min(bevel, depth * 0.35, max(r_top, r_bot) * 0.35),
                offset_type="OFFSET",
                segments=1,
                profile=0.5,
                affect="EDGES",
                clamp_overlap=True,
            )
    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_lathe(
    name,
    profile_rz,
    segs=10,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    sx_ratio=1.0,
    sy_ratio=1.0,
):
    """
    Create a sculpted low-poly revolved body from [(radius, z), ...] ordered bottom -> top.
    Radii <= 1e-4 form clean polar cap vertices.
    """
    bm = bmesh.new()
    rings = []
    for r, z in profile_rz:
        if r <= 1e-4:
            v = bm.verts.new((0.0, 0.0, float(z)))
            rings.append([v])
        else:
            ring = []
            for i in range(segs):
                a = (i / segs) * math.tau
                ring.append(
                    bm.verts.new(
                        (math.cos(a) * r * sx_ratio, math.sin(a) * r * sy_ratio, float(z))
                    )
                )
            rings.append(ring)

    for k in range(len(rings) - 1):
        r0 = rings[k]
        r1 = rings[k + 1]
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
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_capsule(
    name,
    r_bot=0.14,
    r_top=0.14,
    length=0.5,
    segs=8,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    anchor="center",
):
    """Sculpted tapered low-poly capsule (ideal for cute arms, legs, ears, tails, mallets)."""
    half = length * 0.5
    profile = [
        (0.0, -half - r_bot),
        (r_bot * 0.72, -half - r_bot * 0.68),
        (r_bot, -half),
        (r_top, half),
        (r_top * 0.72, half + r_top * 0.68),
        (0.0, half + r_top),
    ]
    if anchor == "top":
        shift = -(half + r_top)
        profile = [(r, z + shift) for r, z in profile]
    elif anchor == "bottom":
        shift = half + r_bot
        profile = [(r, z + shift) for r, z in profile]
    return make_lathe(
        name, profile, segs=segs, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat
    )


def make_extruded_poly(
    name,
    pts_2d,
    depth=0.25,
    bevel=0.05,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    plane="XZ",
):
    """
    Extrude a closed 2D polygon [(u, v), ...] into a crisp chamfered 3D low-poly mesh.
    plane="XZ": u->+X, v->+Z (up), extrude centered along Y (facing -Y front!).
    plane="XY": u->+X, v->+Y, extrude centered along Z (up).
    """
    bm = bmesh.new()
    verts = []
    for u, v in pts_2d:
        if plane == "XZ":
            verts.append(bm.verts.new((float(u), 0.0, float(v))))
        else:
            verts.append(bm.verts.new((float(u), float(v), 0.0)))
    face = bm.faces.new(verts)
    bmesh.ops.recalc_face_normals(bm, faces=[face])

    res = bmesh.ops.extrude_face_region(bm, geom=[face])
    extruded_verts = [g for g in res["geom"] if isinstance(g, bmesh.types.BMVert)]
    axis = Vector((0.0, depth, 0.0)) if plane == "XZ" else Vector((0.0, 0.0, depth))
    bmesh.ops.translate(bm, verts=extruded_verts, vec=axis)
    # Center along extrusion axis
    bmesh.ops.translate(bm, verts=bm.verts, vec=-axis * 0.5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    if bevel > 0.0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=min(bevel, depth * 0.42),
            offset_type="OFFSET",
            segments=1,
            profile=0.5,
            affect="EDGES",
            clamp_overlap=True,
        )

    mesh = _bm_to_mesh(bm, name)
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


def make_tube_arc(
    name,
    radius=0.5,
    tube_r=0.10,
    arc_start=0.0,
    arc_end=math.tau,
    segs=12,
    tube_segs=7,
    taper_ends=0.0,
    cap_ends=True,
    mat=None,
    parent=None,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    scale=(1, 1, 1),
    flat=True,
    plane="XZ",
):
    """
    Sweep a low-poly ring along a circular arc (ideal for smiles, bananas, rainbows, handles, candy canes).
    plane="XZ": lies in X-Z plane (front-facing!). plane="XY": lies horizontally in X-Y plane.
    """
    bm = bmesh.new()
    closed = abs((arc_end - arc_start) - math.tau) < 1e-3
    n_rings = segs if closed else segs + 1
    rings = []
    for i in range(n_rings):
        t = i / segs
        ang = arc_start + (arc_end - arc_start) * t
        r_mult = 1.0
        if not closed and taper_ends > 0.0:
            edge_dist = min(t, 1.0 - t) * 2.0  # 0 at ends, 1 at middle
            r_mult = (1.0 - taper_ends) + taper_ends * math.sin(edge_dist * math.pi * 0.5)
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
            pt = center + radial * (math.cos(b) * tr) + binorm * (math.sin(b) * tr)
            ring.append(bm.verts.new(pt))
        rings.append(ring)

    ring_count = len(rings)
    limit = ring_count if closed else ring_count - 1
    for i in range(limit):
        r0 = rings[i]
        r1 = rings[(i + 1) % ring_count]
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
    return link_obj(name, mesh, mat=mat, parent=parent, loc=loc, rot=rot, scale=scale, flat=flat)


# ─────────────────────────────────────────────────────────────────────────────
# Stylized Pixar-Cute Low-Poly Eyes & Satin Bows (Exact Node Rig API!)
# ─────────────────────────────────────────────────────────────────────────────

def build_stylized_eye(
    parent,
    side_tag,
    x,
    z_up,
    y_front,
    r=0.088,
    lid_hex=0xD9A166,
    iris_hex=0x1B120E,
    sclera=False,
    surface="vinyl",
):
    """
    Build a glossy smooth stylized eye + rotating eyelid node!
    Produces named nodes:
      - Eye{side_tag}       (rotates for 3D pointer gaze tracking)
      - Lid{side_tag}       (scales/rotates for blinking & happy squint)
    Coordinates are in Blender space (x=right, y_front=-ThreeJS_Z, z_up=ThreeJS_Y).
    """
    eye_pivot = make_pivot(f"Eye{side_tag}", loc=(x, y_front, z_up), parent=parent)
    open_wrap = make_pivot(f"OpenEye{side_tag}", loc=(0.0, 0.0, 0.0), parent=eye_pivot)
    happy_wrap = make_pivot(f"HappyEye{side_tag}", loc=(0.0, 0.0, 0.0), parent=eye_pivot)

    mat_iris = make_mat(f"EyeIris_{iris_hex:06x}", iris_hex, surface="gloss", roughness=0.05, clearcoat=1.0, raw_color=True)
    mat_glint = make_mat("EyeGlintWhite", 0xFFFFFF, surface="emissive", glow=0.95, raw_color=True)
    mat_lid = make_mat(f"EyeLid_{lid_hex:06x}_{surface}", lid_hex, surface=surface)

    if sclera:
        mat_sclera = make_mat("EyeScleraWhite", 0xFFFDF8, surface="gloss", roughness=0.14, clearcoat=0.88, raw_color=True)
        make_faceted_sphere(f"Sclera{side_tag}", radius=r * 1.18, segs=8, rings=6, mat=mat_sclera, parent=open_wrap, scale=(1.0, 0.72, 1.04), flat=False)
        make_faceted_sphere(f"Pupil{side_tag}", radius=r * 0.78, segs=8, rings=5, mat=mat_iris, parent=open_wrap, loc=(0.0, -r * 0.44, 0.0), scale=(1.0, 0.78, 1.0), flat=False)
        make_faceted_sphere(f"GlintMain{side_tag}", radius=r * 0.30, segs=6, rings=3, mat=mat_glint, parent=open_wrap, loc=(r * 0.24, -r * 1.05, r * 0.28), flat=False)
        make_faceted_sphere(f"GlintSub{side_tag}", radius=r * 0.14, segs=5, rings=3, mat=mat_glint, parent=open_wrap, loc=(-r * 0.20, -r * 1.02, -r * 0.20), flat=False)
    else:
        make_faceted_sphere(f"Iris{side_tag}", radius=r, segs=8, rings=6, mat=mat_iris, parent=open_wrap, scale=(1.0, 0.84, 1.04), flat=False)
        make_faceted_sphere(f"GlintMain{side_tag}", radius=r * 0.33, segs=6, rings=3, mat=mat_glint, parent=open_wrap, loc=(r * 0.28, -r * 0.78, r * 0.30), flat=False)
        make_faceted_sphere(f"GlintSub{side_tag}", radius=r * 0.16, segs=5, rings=3, mat=mat_glint, parent=open_wrap, loc=(-r * 0.22, -r * 0.80, -r * 0.22), flat=False)

    # Rotating upper eyelid hemisphere sitting behind the iris when open (rotated back)
    lid_pivot = make_pivot(f"Lid{side_tag}", loc=(0.0, 0.0, 0.0), parent=open_wrap)
    lid_r = r * (1.30 if sclera else 1.14)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=4, radius=lid_r)
    to_del = [v for v in bm.verts if v.co.z < -0.02 * lid_r]
    if to_del:
        bmesh.ops.delete(bm, geom=to_del, context="VERTS")
    mesh = _bm_to_mesh(bm, f"LidCap{side_tag}")
    link_obj(f"LidMesh{side_tag}", mesh, mat=mat_lid, parent=lid_pivot, scale=(1.04, 0.96, 1.04), flat=True)
    lid_pivot.rotation_euler = Euler((-1.32, 0.0, 0.0), "XYZ")

    # Happy crescent (^ ^) arch shown when character is joyful/laughing!
    make_tube_arc(
        f"HappyArc{side_tag}",
        radius=r * 1.05,
        tube_r=r * 0.28,
        arc_start=math.pi * 0.14,
        arc_end=math.pi * 0.86,
        segs=5,
        tube_segs=5,
        taper_ends=0.45,
        mat=mat_iris,
        parent=happy_wrap,
        loc=(0.0, -r * 0.35, -r * 0.38),
        flat=True,
        plane="XZ",
    )

    return eye_pivot, lid_pivot


def build_stylized_bow(parent, name, color_hex, loc=(0, 0, 0), scale=1.0, rot=(0, 0, 0)):
    """Faceted satin bow tie / ribbon bow."""
    bow = make_pivot(name, loc=loc, parent=parent, rot=rot, scale=(scale, scale, scale))
    mat = make_mat(f"Bow_{color_hex:06x}", color_hex, surface="gloss", roughness=0.18, clearcoat=0.88)
    make_faceted_sphere(f"{name}_Knot", radius=0.08, segs=8, rings=6, mat=mat, parent=bow, scale=(1.0, 0.82, 0.92), flat=True)
    for tag, sx in [("L", -1), ("R", 1)]:
        make_cylinder(
            f"{name}_Loop{tag}",
            r_top=0.13,
            r_bot=0.04,
            depth=0.22,
            segs=6,
            bevel=0.02,
            mat=mat,
            parent=bow,
            loc=(sx * 0.13, 0.0, 0.01),
            rot=(0.0, sx * (-math.pi * 0.45), sx * 0.14),
            scale=(1.0, 0.55, 1.0),
            flat=True,
        )
    return bow


# ─────────────────────────────────────────────────────────────────────────────
# Stylized Low-Poly Vertex Color AO + Sunlit Gradient Baker
# ─────────────────────────────────────────────────────────────────────────────

def bake_stylized_vcols(obj, top_lift=1.06, bot_shade=0.80, crevice_shade=0.84, warm_tint=0.03):
    """
    Bake soft, painterly Stylized Low-Poly vertex modulation (COLOR_0) into an object:
      - Warm sunlit lift toward +Z (up) and -Y (front)
      - Gentle warm shading underneath (-Z) and on deep inward normals
      - Centered around (1.0, 1.0, 1.0) so it multiplies cleanly with material uColor (even dynamic tints!)
    """
    if not obj or obj.type != "MESH" or len(obj.data.vertices) == 0:
        return
    mesh = obj.data

    # Compute world-space bounding box of this mesh for smooth vertical gradient
    mat_w = obj.matrix_world
    zs = [(mat_w @ v.co).z for v in mesh.vertices]
    z_min = min(zs)
    z_max = max(zs)
    z_span = max(1e-4, z_max - z_min)

    # Remove old color attribute if present
    while len(mesh.color_attributes) > 0:
        mesh.color_attributes.remove(mesh.color_attributes[0])

    col_attr = mesh.color_attributes.new(name="Color", type="BYTE_COLOR", domain="CORNER")

    # Precompute vertex-level AO/gradient in world space
    light_dir = Vector((0.35, -0.58, 0.74)).normalized()
    v_colors = []
    rot_m = mat_w.to_3x3().normalized()
    for v in mesh.vertices:
        wpos = mat_w @ v.co
        wnorm = (rot_m @ v.normal).normalized() if v.normal.length > 1e-6 else Vector((0, 0, 1))
        h_t = max(0.0, min(1.0, (wpos.z - z_min) / z_span))
        # Vertical gradient: soft shade underneath -> bright clean top
        v_grad = bot_shade + (top_lift - bot_shade) * (h_t ** 0.78)
        # Subtle directional face nuance so facets read crisply
        nd = max(0.0, wnorm.dot(light_dir))
        ao = crevice_shade + (1.0 - crevice_shade) * (0.45 + 0.55 * nd)
        val = max(0.62, min(1.12, v_grad * (0.55 + 0.45 * ao)))
        # Slight warm sunlit top / cozy cool-violet shadow tint (never muddy!)
        r = min(1.0, val * (1.0 + warm_tint * (h_t - 0.35)))
        g = min(1.0, val)
        b = min(1.0, val * (1.0 - warm_tint * 0.7 * (h_t - 0.45)))
        v_colors.append((r, g, b, 1.0))

    for poly in mesh.polygons:
        for loop_idx in poly.loop_indices:
            v_idx = mesh.loops[loop_idx].vertex_index
            col_attr.data[loop_idx].color = v_colors[v_idx]


def bake_all_scene_vcols(skip_prefixes=("Eye", "Glint", "Pupil", "Sclera", "Iris")):
    """Bake stylized low-poly vertex colors across all meshes in the scene."""
    bpy.context.view_layer.update()
    for obj in bpy.data.objects:
        if obj.type != "MESH":
            continue
        if any(obj.name.startswith(p) for p in skip_prefixes):
            continue
        # Don't darken pure emissive glow materials
        if obj.data.materials and obj.data.materials[0].get("surface") == "emissive":
            continue
        bake_stylized_vcols(obj)


# ─────────────────────────────────────────────────────────────────────────────
# Automated Mesh Validation & GLB Export
# ─────────────────────────────────────────────────────────────────────────────

def compute_scene_stats():
    """Return total triangles, mesh count, pivot names, and world bounding box in Three.js space."""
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
        eval_obj = obj.evaluated_get(depsgraph)
        me = eval_obj.to_mesh()
        me.calc_loop_triangles()
        total_tris += len(me.loop_triangles)
        for v in me.vertices:
            wp = eval_obj.matrix_world @ v.co
            if math.isnan(wp.x) or math.isnan(wp.y) or math.isnan(wp.z):
                eval_obj.to_mesh_clear()
                raise ValueError(f"NaN vertex detected in {obj.name}")
            # Three.js coords: (x, z, -y)
            tx, ty, tz = wp.x, wp.z, -wp.y
            min_x, max_x = min(min_x, tx), max(max_x, tx)
            min_y, max_y = min(min_y, ty), max(max_y, ty)
            min_z, max_z = min(min_z, tz), max(max_z, tz)
        eval_obj.to_mesh_clear()

    return {
        "tris": total_tris,
        "meshes": mesh_count,
        "nodes": node_names,
        "bounds_three": {
            "min": (round(min_x, 3), round(min_y, 3), round(min_z, 3)),
            "max": (round(max_x, 3), round(max_y, 3), round(max_z, 3)),
            "size": (
                round(max_x - min_x, 3),
                round(max_y - min_y, 3),
                round(max_z - min_z, 3),
            ),
        },
    }


def _merge_static_siblings(required_pivots):
    """Merge non-pivot leaf mesh siblings sharing the exact same parent & vcol status."""
    req = set(required_pivots or ())
    groups = {}
    for obj in list(bpy.data.objects):
        if obj.type != "MESH":
            continue
        if obj.name in req:
            continue
        if len(obj.children) > 0:
            continue
        has_vc = len(obj.data.color_attributes) > 0
        key = (obj.parent.name if obj.parent else "__ROOT__", has_vc)
        groups.setdefault(key, []).append(obj)

    for (_pname, _has_vc), objs in groups.items():
        if len(objs) < 2:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
    bpy.ops.object.select_all(action="DESELECT")


def export_glb(filepath, required_pivots=(), max_tris=2500, bake_vcols=True, merge_siblings=True):
    """Validate pivots, face budget, bake vertex AO, merge static siblings, and export binary glTF 2.0 (.glb)."""
    if bake_vcols:
        bake_all_scene_vcols()
    if merge_siblings:
        _merge_static_siblings(required_pivots)

    stats = compute_scene_stats()
    missing = [p for p in required_pivots if p not in stats["nodes"]]
    if missing:
        raise ValueError(f"[{os.path.basename(filepath)}] Missing required pivots: {missing}")
    if stats["tris"] > max_tris:
        raise ValueError(
            f"[{os.path.basename(filepath)}] Triangle budget exceeded: {stats['tris']} > {max_tris}"
        )

    os.makedirs(os.path.dirname(os.path.abspath(filepath)), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format="GLB",
        export_yup=True,
        export_extras=True,
        export_colors=True,
        export_normals=True,
        export_texcoords=False,
        export_materials="EXPORT",
        export_apply=True,
        export_animations=False,
    )

    # Verify GLB header
    with open(filepath, "rb") as f:
        magic, version, length = struct.unpack("<4sII", f.read(12))
    if magic != b"glTF" or version != 2:
        raise RuntimeError(f"Invalid GLB header in {filepath}")

    stats["bytes"] = length
    print(
        f"[GLB OK] {os.path.basename(filepath):24s} | "
        f"{stats['tris']:4d} tris | {stats['meshes']:2d} meshes | "
        f"{length/1024:5.1f} KB | size={stats['bounds_three']['size']}"
    )
    return stats
