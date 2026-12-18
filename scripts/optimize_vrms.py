#!/usr/bin/env python3
"""
Safely optimizes VRoid .vrm (glTF 2.0 binary) files for mobile WebGL:
- Keeps ALL VRM 0.x / 1.0 extensions, blendshapes, humanoid bones, SpringBones, and license metadata intact.
- Resizes oversized 2048px embedded textures to crisp mobile-friendly sizes (1024px for face/eye/hair, 512px for body/cloth, 256px for thumbnail).
- Converts opaque PNG textures to JPEG (quality=88) and optimizes RGBA PNG textures with zlib level 9.
- Rebuilds clean 4-byte-aligned GLB binary chunks.
"""

import io
import json
import os
import struct
from PIL import Image

SCRATCH_VRM = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/b2189886-6a64-484b-8486-c25806133b60/scratch/vrm_candidates/vrm"
OUT_VRM = "/home/antigravity/pkbdemo/KidsGames/models/vrm"

TARGETS = [
    ("AvatarSample_A.vrm", "hana.vrm"),
    ("Vivi.vrm", "ume.vrm"),
    ("Sendagaya_Shino.vrm", "shino.vrm"),
    ("Sakurada_Fumiriya.vrm", "sora.vrm"),
]


def pad4(b: bytes, fill: bytes = b"\x00") -> bytes:
    rem = len(b) % 4
    return b if rem == 0 else b + fill * (4 - rem)


def is_opaque(img: Image.Image) -> bool:
    if img.mode in ("RGB", "L"):
        return True
    rgba = img.convert("RGBA")
    extrema = rgba.getextrema()
    return extrema[3][0] >= 254


def optimize_vrm(src_path: str, dst_path: str):
    with open(src_path, "rb") as f:
        magic, version, total_len = struct.unpack("<4sII", f.read(12))
        assert magic == b"glTF", f"Not glTF: {src_path}"
        jlen, jtype = struct.unpack("<I4s", f.read(8))
        assert jtype == b"JSON"
        gltf = json.loads(f.read(jlen).decode("utf-8"))
        blen, btype = struct.unpack("<I4s", f.read(8))
        assert btype == b"BIN\x00"
        old_bin = f.read(blen)

    # Identify which bufferViews belong to images (never touch mesh/skin/morph buffers!)
    img_bvs = {}
    for idx, img_def in enumerate(gltf.get("images", [])):
        bv_idx = img_def.get("bufferView")
        if bv_idx is not None:
            img_bvs[bv_idx] = (idx, img_def)

    # Identify VRM thumbnail texture index to keep small (256px)
    thumb_img_idx = -1
    vrm_meta = gltf.get("extensions", {}).get("VRM", {}).get("meta", {})
    if isinstance(vrm_meta.get("texture"), int) and vrm_meta["texture"] >= 0:
        tex_idx = vrm_meta["texture"]
        if tex_idx < len(gltf.get("textures", [])):
            thumb_img_idx = gltf["textures"][tex_idx].get("source", -1)

    new_bin_parts = []
    cur_offset = 0

    for bv_idx, bv in enumerate(gltf.get("bufferViews", [])):
        off = bv.get("byteOffset", 0)
        ln = bv["byteLength"]
        raw = old_bin[off : off + ln]

        if bv_idx in img_bvs:
            img_idx, img_def = img_bvs[bv_idx]
            name = (img_def.get("name") or "").lower()
            try:
                im = Image.open(io.BytesIO(raw))
                orig_w, orig_h = im.size
                # Determine crisp target max dimension
                if img_idx == thumb_img_idx:
                    max_dim = 256
                elif any(k in name for k in ("face", "eye", "iris", "brow", "mouth", "hair", "lash")):
                    max_dim = 1024
                else:
                    max_dim = 512

                if max(orig_w, orig_h) > max_dim:
                    scale = max_dim / float(max(orig_w, orig_h))
                    nw = max(16, int(round(orig_w * scale)))
                    nh = max(16, int(round(orig_h * scale)))
                    im = im.resize((nw, nh), Image.LANCZOS)

                buf = io.BytesIO()
                if is_opaque(im) and "normal" not in name:
                    im.convert("RGB").save(buf, format="JPEG", quality=88, optimize=True)
                    new_raw = buf.getvalue()
                    new_mime = "image/jpeg"
                else:
                    # Keep crisp alpha PNG (quantize only if > 256KB and not normal map)
                    im.convert("RGBA").save(buf, format="PNG", optimize=True, compress_level=9)
                    new_raw = buf.getvalue()
                    new_mime = "image/png"

                # Only replace if smaller (or resized)
                if len(new_raw) < len(raw) or max(orig_w, orig_h) > max_dim:
                    raw = new_raw
                    img_def["mimeType"] = new_mime
            except Exception as e:
                print(f"  [warn] image {img_idx} ({name}) kept original: {e}")

        padded = pad4(raw, b"\x00")
        bv["byteOffset"] = cur_offset
        bv["byteLength"] = len(raw)
        new_bin_parts.append(padded)
        cur_offset += len(padded)

    new_bin = b"".join(new_bin_parts)
    gltf["buffers"][0]["byteLength"] = len(new_bin)

    json_bytes = pad4(json.dumps(gltf, separators=(",", ":"), ensure_ascii=False).encode("utf-8"), b" ")
    total_size = 12 + 8 + len(json_bytes) + 8 + len(new_bin)

    os.makedirs(os.path.dirname(dst_path), exist_ok=True)
    with open(dst_path, "wb") as out:
        out.write(struct.pack("<4sII", b"glTF", 2, total_size))
        out.write(struct.pack("<I4s", len(json_bytes), b"JSON"))
        out.write(json_bytes)
        out.write(struct.pack("<I4s", len(new_bin), b"BIN\x00"))
        out.write(new_bin)

    old_mb = os.path.getsize(src_path) / (1024 * 1024)
    new_mb = os.path.getsize(dst_path) / (1024 * 1024)
    print(f"Optimized {os.path.basename(src_path):22s} -> {os.path.basename(dst_path):10s} | {old_mb:5.2f} MB -> {new_mb:5.2f} MB ({100*new_mb/old_mb:.1f}%)")


if __name__ == "__main__":
    for src_name, dst_name in TARGETS:
        optimize_vrm(os.path.join(SCRATCH_VRM, src_name), os.path.join(OUT_VRM, dst_name))
