"""
KidsGames v13.0 — Blender 4.0 Flagship Anime Chibi Character Builder
Builds 4 sculpted, UV-textured, Sphere-DataTransfer normal-smoothed anime stars in `public/models/chars/`:
  1. char_hana.glb  — 小花 Hana (Sakura Gardener Girl: bangs, braids, straw hat w/ red ribbon, emerald overalls)
  2. char_mame.glb  — 豆柴 Mame (Anime Shiba Inu Puppy: mochi cheeks, authentic Shiba UV, removable onsen hats!)
  3. char_ume.glb   — 小梅 Ume  (Kawaii Bento Chef Girl: bangs, fluffy twin-buns, cream bow headband, coral apron)
  4. char_mikan.glb — 咪醬 Mikan (Calico Cat Postman: calico UV, red postal cap, yellow scarf, satchel, letter)
"""

import math
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
BLENDER_DIR = os.path.dirname(SCRIPT_DIR)
REPO_ROOT = os.path.dirname(BLENDER_DIR)
sys.path.insert(0, os.path.join(BLENDER_DIR, "lib"))

from anime_npr_kit import (
    reset_scene,
    tpos,
    tscale,
    make_anime_mat,
    make_pivot,
    make_anime_chibi_head,
    make_anime_animal_head,
    make_hair_lock,
    build_floating_anime_eyes,
    build_anime_smile_mouth,
    make_uv_sphere,
    make_uv_lathe,
    make_uv_box,
    make_uv_cylinder,
    make_uv_capsule,
    make_curved_petal,
    apply_sphere_normal_transfer,
    add_inverted_hull_outline,
    export_glb,
)

OUT_DIR = os.path.join(REPO_ROOT, "models", "chars")


def _build_layered_anime_bangs(head_pivot, hair_mat, ink_hex=0x3B231C, head_r=0.38):
    """
    Sculpted 7-strand curved anime forehead bangs + 2 sweeping cheek-framing side locks + fitted hair cap,
    ALL receiving Sphere DATA_TRANSFER normal smoothing for unified anime hair shading!
    """
    # Fitted sculpted back/top hair dome (covers crown & back cleanly without drowning the face!)
    cap_prof = [
        (0.0, -0.26), (0.31, -0.24), (0.39, -0.06), (0.415, 0.14),
        (0.38, 0.30), (0.26, 0.40), (0.0, 0.43),
    ]
    cap = make_uv_lathe(
        "HairCap", cap_prof, segs=24, mat=hair_mat, parent=head_pivot,
        loc=tpos(0, 0.04, -0.055), sx_ratio=1.04, sy_ratio=0.98, outline=0.0,
    )
    apply_sphere_normal_transfer(cap, sphere_center_local=(0.0, 0.06, 0.02), sphere_radius=0.52, blend_factor=0.88)
    add_inverted_hull_outline(cap, thickness=0.017, ink_hex=ink_hex)

    # 7 distinct curved forehead bangs sweeping smoothly over the brow line!
    bang_specs = [
        # (x_root, x_tip, z_tip, width_mid, lift)
        (0.00,  0.02, 0.125, 0.125, 0.025),
        (-0.08, -0.10, 0.115, 0.115, 0.022),
        (0.09,  0.12, 0.115, 0.115, 0.022),
        (-0.17, -0.21, 0.105, 0.105, 0.018),
        (0.18,  0.22, 0.105, 0.105, 0.018),
        (-0.25, -0.31, 0.060, 0.095, 0.014),
        (0.26,  0.32, 0.060, 0.095, 0.014),
    ]
    for idx, (xr, xt, zt, wm, lift) in enumerate(bang_specs):
        pts = []
        for s in range(6):
            t = s / 5.0
            # Curve from crown top down over forehead to crisp tapered tip
            x = xr * (1.0 - t) + xt * t + math.sin(t * math.pi) * (xt - xr) * 0.18
            z = 0.36 * (1.0 - t) + zt * t + math.sin(t * math.pi) * 0.06
            # Wrap gently around head curvature (-Y front)
            radial = math.sqrt(max(0.02, (head_r + 0.032 + lift * math.sin(t * math.pi)) ** 2 - x * x * 0.72 - (z - 0.04) ** 2 * 0.55))
            y = -radial
            pts.append((x, y, z))
        widths = [wm * 0.65, wm * 1.0, wm * 1.05, wm * 0.88, wm * 0.48, 0.010]
        thicks = [0.032, 0.038, 0.036, 0.030, 0.022, 0.008]
        make_hair_lock(
            f"Bang_{idx}", pts, widths, thicks, mat=hair_mat, parent=head_pivot,
            outline=0.011, ink_hex=ink_hex, normal_transfer_center=(0.0, 0.03, 0.04), normal_transfer_radius=0.50,
        )

    # 2 cheek-framing curved anime side locks!
    for tag, sx in (("L", -1), ("R", 1)):
        pts = []
        for s in range(7):
            t = s / 6.0
            x = sx * (0.31 + 0.08 * math.sin(t * math.pi * 0.85) - 0.04 * (t ** 2))
            z = 0.28 - 0.56 * t
            y = -0.18 - 0.10 * math.sin(t * math.pi * 0.9) + 0.05 * t
            pts.append((x, y, z))
        widths = [0.09, 0.115, 0.12, 0.105, 0.08, 0.045, 0.012]
        thicks = [0.035, 0.042, 0.040, 0.034, 0.026, 0.018, 0.008]
        make_hair_lock(
            f"SideLock_{tag}", pts, widths, thicks, mat=hair_mat, parent=head_pivot,
            outline=0.012, ink_hex=ink_hex, normal_transfer_center=(0.0, 0.04, 0.02), normal_transfer_radius=0.52,
        )


def _build_chibi_ears(head_pivot, skin_mat, head_r=0.38):
    for tag, sx in (("L", -1), ("R", 1)):
        make_uv_sphere(
            f"Ear_{tag}", radius=0.068, segs=12, rings=8, mat=skin_mat, parent=head_pivot,
            loc=tpos(sx * (head_r * 0.98), -0.02, -0.02), scale=(0.55, 0.85, 1.05), outline=0.011, ink_hex=0x5A3628,
        )


# ─────────────────────────────────────────────────────────────────────────────
# 1. 小花 Hana — Sakura Gardener Girl
# ─────────────────────────────────────────────────────────────────────────────
def build_char_hana():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_face = make_anime_mat("HanaFace", 0xFFFFFF, tier="skin", tex_file="tex_face_hana.png", rim=0.22)
    m_skin = make_anime_mat("HanaSkin", 0xFFE0C6, tier="skin", rim=0.20)
    m_hair = make_anime_mat("HanaHair", 0xFFFFFF, tier="hair", tex_file="tex_hair_hana.png", rim=0.34)
    m_shirt = make_anime_mat("HanaShirt", 0xFFF9EA, tier="cloth", rim=0.24)
    m_over = make_anime_mat("HanaOveralls", 0xFFFFFF, tier="cloth", tex_file="tex_cloth_overalls.png", uv_scale=(2, 2), rim=0.26)
    m_cuff = make_anime_mat("HanaCuff", 0x62B38E, tier="cloth", rim=0.24)
    m_hat = make_anime_mat("HanaHat", 0xFFFFFF, tier="cloth", tex_file="tex_straw_hat.png", uv_scale=(2, 2), rim=0.24)
    m_ribbon = make_anime_mat("HanaRibbon", 0xE65652, tier="cloth", rim=0.30)
    m_boot = make_anime_mat("HanaBoot", 0x7A4F38, tier="wood", rim=0.20)
    m_brass = make_anime_mat("HanaButton", 0xF5C856, tier="shiny", rim=0.35)

    # Boots & cuffed overalls legs
    for tag, sx in (("L", -1), ("R", 1)):
        leg_p = make_pivot(f"Leg{tag}Pivot", loc=tpos(sx * 0.145, 0.34, 0), parent=body)
        make_uv_capsule(f"Leg{tag}", r_bot=0.095, r_top=0.108, length=0.22, segs=14, mat=m_over, parent=leg_p, loc=tpos(0, -0.10, 0), outline=0.015)
        make_uv_cylinder(f"Cuff{tag}", r_top=0.112, r_bot=0.114, depth=0.065, segs=14, bevel=0.012, mat=m_cuff, parent=leg_p, loc=tpos(0, -0.22, 0), outline=0.012)
        make_uv_sphere(f"Boot{tag}", radius=0.118, segs=14, rings=10, mat=m_boot, parent=leg_p, loc=tpos(0, -0.28, 0.045), scale=(0.94, 1.32, 0.72), outline=0.015)

    # Plump chibi torso in emerald overalls + clean cream blouse top (zero z-clip!)
    torso_p = [(0.0, 0.30), (0.28, 0.32), (0.31, 0.48), (0.27, 0.72), (0.23, 0.80), (0.0, 0.82)]
    make_uv_lathe("Torso", torso_p, segs=22, mat=m_over, parent=body, sx_ratio=1.06, sy_ratio=0.90, outline=0.017)
    # Cream blouse upper chest & rounded Peter-Pan collar sitting cleanly above overalls
    make_uv_sphere("BlouseTop", radius=0.245, segs=18, rings=12, mat=m_shirt, parent=body, loc=tpos(0, 0.86, 0.0), scale=(1.08, 0.86, 0.72), outline=0.015)
    # Front overall bib + cute patch pocket + smooth straps + brass buttons
    make_uv_box("OverallBib", size=(0.28, 0.09, 0.24), bevel=0.03, mat=m_over, parent=body, loc=tpos(0, 0.78, 0.19), outline=0.011)
    make_uv_box("BibPocket", size=(0.15, 0.04, 0.10), bevel=0.015, mat=m_cuff, parent=body, loc=tpos(0, 0.73, 0.24), outline=0.007)
    for tag, sx in (("L", -1), ("R", 1)):
        make_uv_box(f"Strap{tag}", size=(0.052, 0.24, 0.14), bevel=0.014, mat=m_over, parent=body, loc=tpos(sx * 0.11, 0.94, 0.02), outline=0.008)
        make_uv_sphere(f"Button{tag}", radius=0.027, segs=10, rings=7, mat=m_brass, parent=body, loc=tpos(sx * 0.105, 0.85, 0.242), scale=(1.0, 0.55, 1.0), outline=0.005)

    # Neck
    make_uv_cylinder("Neck", r_top=0.078, r_bot=0.088, depth=0.14, segs=12, bevel=0.01, mat=m_skin, parent=body, loc=tpos(0, 0.99, 0), outline=0.011)

    # Relaxed, adorable anime chibi arms (soft outward A-pose!)
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.255, 0.89, 0.01), parent=body)
        make_uv_sphere(f"Sleeve{tag}", radius=0.115, segs=14, rings=9, mat=m_shirt, parent=arm, loc=tpos(sx * 0.03, -0.02, 0), scale=(1.05, 0.95, 0.95), outline=0.014)
        make_uv_capsule(f"Forearm{tag}", r_bot=0.056, r_top=0.066, length=0.25, segs=12, mat=m_skin, parent=arm, loc=tpos(sx * 0.085, -0.17, 0.03), rot=(0.14, -sx * 0.30, 0), outline=0.012)
        make_uv_sphere(f"Hand{tag}", radius=0.068, segs=12, rings=8, mat=m_skin, parent=arm, loc=tpos(sx * 0.13, -0.31, 0.055), scale=(0.98, 1.02, 0.94), outline=0.011)

    # Sculpted Anime Chibi Head (APPLIED Sphere DataTransfer Normals!)
    head = make_pivot("HeadPivot", loc=tpos(0, 1.32, 0.01), parent=body)
    make_anime_chibi_head("HeadFace", radius=0.38, mat=m_face, parent=head, loc=(0, 0, 0), outline=0.017, ink_hex=0x4A2E26)
    _build_chibi_ears(head, m_skin, head_r=0.38)
    _build_layered_anime_bangs(head, m_hair, ink_hex=0x3B231C, head_r=0.38)

    # Twin braided pigtails hanging softly behind cheeks + cute red hair ties!
    for tag, sx in (("L", -1), ("R", 1)):
        braid_p = make_pivot(f"Braid{tag}Pivot", loc=tpos(sx * 0.36, -0.02, -0.10), parent=head)
        for seg in range(4):
            r_b = 0.092 - seg * 0.014
            make_uv_sphere(
                f"BraidSeg{tag}_{seg}", radius=r_b, segs=12, rings=8, mat=m_hair, parent=braid_p,
                loc=tpos(sx * (0.04 + seg * 0.028), -seg * 0.105, -seg * 0.015), scale=(0.95, 0.90, 1.15), outline=0.012,
            )
        make_uv_sphere(f"HairTie{tag}", radius=0.045, segs=10, rings=7, mat=m_ribbon, parent=braid_p, loc=tpos(sx * 0.13, -0.35, -0.04), outline=0.008)
        make_uv_capsule(f"BraidTail{tag}", r_bot=0.012, r_top=0.058, length=0.12, segs=10, mat=m_hair, parent=braid_p, loc=tpos(sx * 0.16, -0.43, -0.05), rot=(0, -sx * 0.25, 0), outline=0.010)

    # Floating Gaze-Tracking Anime Eyes, Lashes, Brows, Blinking Lids & Smile!
    build_floating_anime_eyes(
        head, eye_tex="tex_eye_warm.png",
        eye_x=0.145, eye_y_up=0.01, eye_z_front=0.352,
        eye_rx=0.084, eye_rz=0.094, bend_r=0.39,
        lid_hex=0xFFE0C6, brow_hex=0x6A422E,
    )
    build_anime_smile_mouth(head, y_up=-0.145, z_front=0.358, width=0.072)

    # Iconic Studio Ghibli Woven Straw Sunhat with Red Ribbon Bow!
    hat = make_pivot("HatPivot", loc=tpos(0, 0.28, -0.04), rot=(-0.16, 0, 0), parent=head)
    hat_prof = [
        (0.0, 0.02), (0.36, 0.02), (0.64, -0.04), (0.66, 0.01),
        (0.41, 0.06), (0.38, 0.22), (0.28, 0.32), (0.12, 0.36), (0.0, 0.37),
    ]
    make_uv_lathe("StrawHat", hat_prof, segs=26, mat=m_hat, parent=hat, outline=0.016, uv_repeat_u=3.0, uv_repeat_v=1.5)
    make_uv_cylinder("HatRibbonBand", r_top=0.402, r_bot=0.412, depth=0.078, segs=24, bevel=0.012, mat=m_ribbon, parent=hat, loc=tpos(0, 0.095, 0), outline=0.010)
    # Cute red bow perched on left side of hat (matching card_garden!)
    bow_p = make_pivot("HatBow", loc=tpos(-0.34, 0.12, 0.24), rot=(0, 0.2, 0.85), parent=hat)
    make_uv_sphere("BowLoopL", radius=0.09, segs=12, rings=8, mat=m_ribbon, parent=bow_p, loc=(-0.09, 0, 0.02), scale=(1.25, 0.55, 0.82), outline=0.010)
    make_uv_sphere("BowLoopR", radius=0.09, segs=12, rings=8, mat=m_ribbon, parent=bow_p, loc=(0.09, 0, 0.02), scale=(1.25, 0.55, 0.82), outline=0.010)
    make_uv_sphere("BowKnot", radius=0.046, segs=10, rings=7, mat=m_ribbon, parent=bow_p, outline=0.008)

    export_glb(
        os.path.join(OUT_DIR, "char_hana.glb"),
        required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "EyeIrisL", "EyeIrisR", "LidL", "LidR", "MouthOpen", "HatPivot"),
    )


# ─────────────────────────────────────────────────────────────────────────────
# 2. 豆柴 Mame — Anime Shiba Inu Puppy (with removable Onsen Head Accessories!)
# ─────────────────────────────────────────────────────────────────────────────
def build_char_mame():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_face = make_anime_mat("ShibaFace", 0xFFFFFF, tier="skin", tex_file="tex_shiba_face.png", rim=0.26)
    m_tan = make_anime_mat("ShibaTan", 0xE89C4A, tier="cloth", rim=0.26)
    m_cream = make_anime_mat("ShibaCream", 0xFFF5E0, tier="skin", rim=0.22)
    m_pink = make_anime_mat("ShibaPink", 0xF49A9A, tier="skin", rim=0.14)
    m_nose = make_anime_mat("ShibaNose", 0x35221C, tier="shiny", rim=0.25)
    m_towel = make_anime_mat("OnsenTowel", 0xFFFDF8, tier="cloth", rim=0.22)
    m_yuzu = make_anime_mat("OnsenYuzu", 0xFFC828, tier="shiny", rim=0.35)
    m_leaf = make_anime_mat("OnsenLeaf", 0x52B858, tier="foliage", rim=0.24)
    m_sakura = make_anime_mat("OnsenSakura", 0xFFAEC4, tier="cloth", rim=0.26)
    m_gold = make_anime_mat("OnsenGold", 0xFFE066, tier="shiny", rim=0.35)
    m_duck = make_anime_mat("MiniDuckY", 0xFFDC3C, tier="shiny", rim=0.35)
    m_beak = make_anime_mat("MiniDuckB", 0xF57C32, tier="cloth", rim=0.22)

    # Plump sitting puppy body + clean fluffy cream chest collar (zero z-fighting!)
    b_prof = [(0.0, 0.02), (0.34, 0.04), (0.44, 0.24), (0.42, 0.52), (0.32, 0.78), (0.20, 0.90), (0.0, 0.94)]
    make_uv_lathe("BodyMesh", b_prof, segs=26, mat=m_tan, parent=body, sx_ratio=1.06, sy_ratio=1.08, outline=0.018)
    make_uv_sphere("ChestFluff", radius=0.27, segs=18, rings=12, mat=m_cream, parent=body, loc=tpos(0, 0.56, 0.30), scale=(1.08, 0.62, 1.15), outline=0.010)

    # Chubby front paws (Articulated for waving & splashing!) + seated back paws
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.28, 0.56, 0.22), parent=body)
        make_uv_capsule(f"FrontPaw{tag}", r_bot=0.095, r_top=0.105, length=0.24, segs=14, mat=m_tan, parent=arm, loc=tpos(sx * 0.04, -0.14, 0.08), rot=(0.55, sx * 0.16, 0), outline=0.014)
        make_uv_sphere(f"PawTip{tag}", radius=0.102, segs=12, rings=8, mat=m_cream, parent=arm, loc=tpos(sx * 0.06, -0.25, 0.16), scale=(1.02, 1.12, 0.78), outline=0.012)
        make_uv_sphere(f"BackPaw{tag}", radius=0.135, segs=12, rings=8, mat=m_cream, parent=body, loc=tpos(sx * 0.34, 0.11, 0.16), scale=(0.95, 1.25, 0.65), outline=0.014)

    # Fluffy Curled Shiba Donut Tail!
    tail = make_pivot("TailPivot", loc=tpos(0, 0.28, -0.40), parent=body)
    for i in range(6):
        ang = i * 0.52
        r_t = 0.13 - i * 0.008
        ty = 0.10 + math.sin(ang) * 0.22
        tz = -0.14 - math.cos(ang) * 0.16
        mt = m_cream if i >= 4 else m_tan
        make_uv_sphere(f"TailPuff{i}", radius=r_t, segs=12, rings=8, mat=mt, parent=tail, loc=tpos(0, ty, tz), outline=0.013)

    # Sculpted Anime Shiba Inu Head (APPLIED Sphere DataTransfer Normals!)
    head = make_pivot("HeadPivot", loc=tpos(0, 1.14, 0.06), parent=body)
    make_anime_animal_head("HeadMesh", radius=0.41, mat=m_face, parent=head, loc=(0, 0, 0), species="shiba", outline=0.018)

    # Cute Glossy Puppy Nose + Happy Shiba Smile + Toggleable Open Tongue Mouth!
    make_uv_sphere("Nose", radius=0.062, segs=14, rings=9, mat=m_nose, parent=head, loc=tpos(0, -0.055, 0.465), scale=(1.28, 0.85, 0.86), outline=0.008)
    build_anime_smile_mouth(head, y_up=-0.155, z_front=0.425, width=0.088, ink_hex=0x3E241C, open_pink=0xF57C8A)

    # Floating Gaze-Tracking Sparkling Shiba Anime Eyes (sitting cleanly in front of cheeks!)
    build_floating_anime_eyes(
        head, eye_tex="tex_eye_shiba.png",
        eye_x=0.175, eye_y_up=0.065, eye_z_front=0.402,
        eye_rx=0.084, eye_rz=0.088, bend_r=0.46,
        lid_hex=0xE89C4A, brow_hex=0xFFF5E0, show_brows=False,
    )

    # Perky Articulated Triangular Shiba Ears!
    for tag, sx in (("L", -1), ("R", 1)):
        ear = make_pivot(f"Ear{tag}Pivot", loc=tpos(sx * 0.28, 0.30, -0.02), rot=(0.08, sx * 0.36, 0), parent=head)
        ear_p = [(0.0, 0.0), (0.145, 0.02), (0.135, 0.14), (0.095, 0.28), (0.035, 0.36), (0.0, 0.38)]
        make_uv_lathe(f"EarOuter{tag}", ear_p, segs=12, mat=m_tan, parent=ear, sy_ratio=0.68, outline=0.015)
        make_uv_sphere(f"EarInner{tag}", radius=0.078, segs=10, rings=7, mat=m_pink, parent=ear, loc=tpos(0, 0.16, 0.065), scale=(0.82, 0.42, 1.35), outline=0.0)

    # 4 Toggleable Cute Japanese Onsen Head Accessories (visible when chosen in Shiba Onsen!)
    # A. Folded White Onsen Towel + Golden Yuzu (iconic Japanese capybara/shiba onsen look!)
    acc_towel = make_pivot("AccTowel", loc=tpos(0, 0.38, 0.02), parent=head)
    make_uv_box("TowelPad", size=(0.36, 0.26, 0.095), bevel=0.035, mat=m_towel, parent=acc_towel, loc=tpos(0, 0.04, 0), outline=0.013)
    make_uv_sphere("YuzuFruit", radius=0.105, segs=14, rings=10, mat=m_yuzu, parent=acc_towel, loc=tpos(0, 0.17, 0), scale=(1.06, 1.06, 0.92), outline=0.012)
    make_curved_petal("YuzuLeaf", length=0.12, width=0.065, cup=0.015, mat=m_leaf, parent=acc_towel, loc=tpos(0.02, 0.265, 0), rot=(0.35, 0.2, -0.6), outline=0.006)

    # B. Sakura Blossom Flower Crown
    acc_sakura = make_pivot("AccSakura", loc=tpos(0, 0.39, 0.05), parent=head)
    for k in range(3):
        ang_c = (k - 1) * 0.48
        fx = math.sin(ang_c) * 0.20
        fz = math.cos(ang_c) * 0.06
        fl = make_pivot(f"CrownFl_{k}", loc=tpos(fx, 0.04, fz), rot=(0.45, 0, -ang_c), parent=acc_sakura)
        for p in range(5):
            pa = p * math.tau / 5.0
            make_curved_petal(f"CPet_{k}_{p}", length=0.11, width=0.08, cup=0.02, notch=0.18, mat=m_sakura, parent=fl, rot=(0, 0, pa), outline=0.007)
        make_uv_sphere(f"CStamen_{k}", radius=0.036, segs=8, rings=6, mat=m_gold, parent=fl, loc=(0, 0, 0.02), outline=0.005)

    # C. Mini Rubber Ducky perched on head!
    acc_duck = make_pivot("AccDuck", loc=tpos(0, 0.40, 0.02), parent=head)
    make_uv_sphere("MiniDuckBody", radius=0.125, segs=12, rings=8, mat=m_duck, parent=acc_duck, loc=tpos(0, 0.09, -0.02), scale=(0.95, 1.22, 0.84), outline=0.012)
    make_uv_sphere("MiniDuckHead", radius=0.095, segs=12, rings=8, mat=m_duck, parent=acc_duck, loc=tpos(0, 0.21, 0.06), outline=0.011)
    make_uv_sphere("MiniDuckBeak", radius=0.044, segs=10, rings=7, mat=m_beak, parent=acc_duck, loc=tpos(0, 0.20, 0.15), scale=(1.25, 1.0, 0.62), outline=0.007)

    export_glb(
        os.path.join(OUT_DIR, "char_mame.glb"),
        required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "EarLPivot", "EarRPivot", "TailPivot", "EyeIrisL", "EyeIrisR", "LidL", "LidR", "MouthOpen", "AccTowel", "AccSakura", "AccDuck"),
    )


# ─────────────────────────────────────────────────────────────────────────────
# 3. 小梅 Ume — Kawaii Bento Chef Girl
# ─────────────────────────────────────────────────────────────────────────────
def build_char_ume():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_face = make_anime_mat("UmeFace", 0xFFFFFF, tier="skin", tex_file="tex_face_ume.png", rim=0.22)
    m_skin = make_anime_mat("UmeSkin", 0xFFE4CE, tier="skin", rim=0.20)
    m_hair = make_anime_mat("UmeHair", 0xFFFFFF, tier="hair", tex_file="tex_hair_ume.png", rim=0.36)
    m_jacket = make_anime_mat("UmeJacket", 0xFFFDF8, tier="cloth", rim=0.24)
    m_apron = make_anime_mat("UmeApron", 0xFFFFFF, tier="cloth", tex_file="tex_cloth_apron.png", uv_scale=(2, 2), rim=0.26)
    m_bow = make_anime_mat("UmeHeadband", 0xFFF3D4, tier="cloth", rim=0.24)
    m_shoe = make_anime_mat("UmeShoe", 0xD86666, tier="cloth", rim=0.24)
    m_btn = make_anime_mat("UmeBtn", 0xE8C094, tier="shiny", rim=0.28)

    # Legs & cute red Mary-Jane shoes
    for tag, sx in (("L", -1), ("R", 1)):
        leg_p = make_pivot(f"Leg{tag}Pivot", loc=tpos(sx * 0.14, 0.34, 0), parent=body)
        make_uv_capsule(f"Leg{tag}", r_bot=0.072, r_top=0.082, length=0.22, segs=12, mat=m_skin, parent=leg_p, loc=tpos(0, -0.10, 0), outline=0.013)
        make_uv_sphere(f"Shoe{tag}", radius=0.108, segs=12, rings=8, mat=m_shoe, parent=leg_p, loc=tpos(0, -0.27, 0.04), scale=(0.92, 1.28, 0.70), outline=0.014)

    # Flared coral-pink chef apron over crisp double-breasted white chef jacket!
    skirt_p = [(0.0, 0.28), (0.39, 0.30), (0.35, 0.50), (0.28, 0.72), (0.23, 0.92), (0.14, 0.98), (0.0, 1.00)]
    make_uv_lathe("ChefBody", skirt_p, segs=22, mat=m_apron, parent=body, sx_ratio=1.05, sy_ratio=0.92, outline=0.018)
    make_uv_sphere("ChefJacketTop", radius=0.245, segs=16, rings=10, mat=m_jacket, parent=body, loc=tpos(0, 0.85, -0.01), scale=(1.08, 0.90, 0.82), outline=0.014)
    make_uv_box("ApronBib", size=(0.24, 0.08, 0.24), bevel=0.025, mat=m_apron, parent=body, loc=tpos(0, 0.75, 0.195), outline=0.011)
    # Back apron waist bow!
    make_uv_sphere("BackBowL", radius=0.11, segs=12, rings=8, mat=m_apron, parent=body, loc=tpos(-0.11, 0.56, -0.32), scale=(1.25, 0.65, 0.85), outline=0.012)
    make_uv_sphere("BackBowR", radius=0.11, segs=12, rings=8, mat=m_apron, parent=body, loc=tpos(0.11, 0.56, -0.32), scale=(1.25, 0.65, 0.85), outline=0.012)
    for sx in (-1, 1):
        make_uv_sphere(f"ChefBtn{sx}", radius=0.024, segs=8, rings=6, mat=m_btn, parent=body, loc=tpos(sx * 0.08, 0.88, 0.215), outline=0.005)

    make_uv_cylinder("Neck", r_top=0.075, r_bot=0.085, depth=0.13, segs=12, bevel=0.01, mat=m_skin, parent=body, loc=tpos(0, 0.98, 0), outline=0.011)

    # Articulated Rolled-Sleeve Chef Arms (relaxed cute A-pose!)
    for tag, sx in (("L", -1), ("R", 1)):
        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.255, 0.89, 0.01), parent=body)
        make_uv_sphere(f"Sleeve{tag}", radius=0.118, segs=14, rings=9, mat=m_jacket, parent=arm, loc=tpos(sx * 0.03, -0.02, 0), outline=0.014)
        make_uv_capsule(f"Forearm{tag}", r_bot=0.055, r_top=0.065, length=0.25, segs=12, mat=m_skin, parent=arm, loc=tpos(sx * 0.085, -0.17, 0.03), rot=(0.14, -sx * 0.30, 0), outline=0.012)
        make_uv_sphere(f"Hand{tag}", radius=0.068, segs=12, rings=8, mat=m_skin, parent=arm, loc=tpos(sx * 0.13, -0.31, 0.055), outline=0.011)

    # Sculpted Anime Chibi Head (APPLIED Sphere DataTransfer Normals!)
    head = make_pivot("HeadPivot", loc=tpos(0, 1.32, 0.01), parent=body)
    make_anime_chibi_head("HeadFace", radius=0.38, mat=m_face, parent=head, loc=(0, 0, 0), outline=0.017, ink_hex=0x4A2E26)
    _build_chibi_ears(head, m_skin, head_r=0.38)
    _build_layered_anime_bangs(head, m_hair, ink_hex=0x38221C, head_r=0.38)

    # Fluffy Twin-Buns Hair (matching card_bento!)
    for tag, sx in (("L", -1), ("R", 1)):
        bun_p = make_pivot(f"Bun{tag}Pivot", loc=tpos(sx * 0.39, 0.28, -0.06), parent=head)
        bun = make_uv_sphere(f"BunMain{tag}", radius=0.20, segs=16, rings=12, mat=m_hair, parent=bun_p, scale=(1.04, 0.92, 1.02), outline=0.0)
        apply_sphere_normal_transfer(bun, sphere_center_local=(0, 0, 0), sphere_radius=0.26, blend_factor=0.85)
        add_inverted_hull_outline(bun, thickness=0.015, ink_hex=0x38221C)
        # Cute wispy tuft puff on top of bun
        make_uv_sphere(f"BunPuff{tag}", radius=0.115, segs=12, rings=8, mat=m_hair, parent=bun_p, loc=tpos(sx * 0.08, 0.12, -0.04), outline=0.011)

    # Cream Baker Ribbon Headband perched cleanly OVER the crown behind the bangs (never crossing face!)
    make_uv_cylinder("Headband", r_top=0.405, r_bot=0.405, depth=0.075, segs=24, bevel=0.015, mat=m_bow, parent=head, loc=tpos(0, 0.06, -0.02), rot=(1.32, 0, 0), outline=0.012)
    hbow = make_pivot("HeadBow", loc=tpos(-0.06, 0.44, 0.12), rot=(-0.22, 0.15, 0.12), parent=head)
    make_uv_sphere("HBowL", radius=0.105, segs=12, rings=8, mat=m_bow, parent=hbow, loc=(-0.11, 0, 0.02), scale=(1.40, 0.55, 0.72), rot=(0, 0.25, 0), outline=0.012)
    make_uv_sphere("HBowR", radius=0.105, segs=12, rings=8, mat=m_bow, parent=hbow, loc=(0.11, 0, 0.02), scale=(1.40, 0.55, 0.72), rot=(0, -0.25, 0), outline=0.012)
    make_uv_sphere("HBowK", radius=0.052, segs=10, rings=7, mat=m_bow, parent=hbow, outline=0.009)

    build_floating_anime_eyes(
        head, eye_tex="tex_eye_ume.png",
        eye_x=0.145, eye_y_up=0.01, eye_z_front=0.352,
        eye_rx=0.086, eye_rz=0.096, bend_r=0.39,
        lid_hex=0xFFE4CE, brow_hex=0x563526,
    )
    build_anime_smile_mouth(head, y_up=-0.145, z_front=0.358, width=0.078)

    export_glb(
        os.path.join(OUT_DIR, "char_ume.glb"),
        required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "EyeIrisL", "EyeIrisR", "LidL", "LidR", "MouthOpen"),
    )


# ─────────────────────────────────────────────────────────────────────────────
# 4. 咪醬 Mikan — Calico Cat Postman
# ─────────────────────────────────────────────────────────────────────────────
def build_char_mikan():
    reset_scene()
    root = make_pivot("Root")
    body = make_pivot("BodyPivot", loc=tpos(0, 0, 0), parent=root)

    m_face = make_anime_mat("CatFace", 0xFFFFFF, tier="skin", tex_file="tex_calico_face.png", rim=0.25)
    m_cream = make_anime_mat("CatCream", 0xFFF9EC, tier="skin", rim=0.22)
    m_orange = make_anime_mat("CatOrange", 0xEE984A, tier="cloth", rim=0.26)
    m_dark = make_anime_mat("CatCharcoal", 0x4A4246, tier="hair", rim=0.28)
    m_pink = make_anime_mat("CatPink", 0xF5A4A6, tier="skin", rim=0.15)
    m_cap = make_anime_mat("PostCapRed", 0xDC4A3E, tier="cloth", rim=0.30)
    m_visor = make_anime_mat("PostVisor", 0x3D2E2A, tier="shiny", rim=0.28)
    m_gold = make_anime_mat("PostGold", 0xF8D052, tier="shiny", rim=0.38)
    m_scarf = make_anime_mat("PostScarf", 0xFAD04C, tier="cloth", rim=0.28)
    m_bag = make_anime_mat("PostBag", 0x9C623E, tier="wood", rim=0.24)
    m_env = make_anime_mat("LetterWhite", 0xFFFDF8, tier="cloth", rim=0.20)
    m_heart = make_anime_mat("LetterHeart", 0xF47088, tier="shiny", rim=0.30)

    # Plump walking calico cat body + calico spots!
    b_prof = [(0.0, 0.16), (0.28, 0.18), (0.37, 0.36), (0.35, 0.62), (0.26, 0.84), (0.16, 0.94), (0.0, 0.96)]
    make_uv_lathe("CatBody", b_prof, segs=22, mat=m_cream, parent=body, sx_ratio=1.04, sy_ratio=1.02, outline=0.017)
    # Cute calico patches on hip & shoulder
    make_uv_sphere("SpotOrange", radius=0.16, segs=12, rings=8, mat=m_orange, parent=body, loc=tpos(0.24, 0.42, -0.10), scale=(0.8, 1.0, 1.1), outline=0.0)
    make_uv_sphere("SpotDark", radius=0.13, segs=12, rings=8, mat=m_dark, parent=body, loc=tpos(-0.22, 0.36, -0.14), scale=(0.8, 1.0, 1.0), outline=0.0)

    # Articulated Legs & Arms (ready to trot across bridges!)
    for tag, sx in (("L", -1), ("R", 1)):
        leg = make_pivot(f"Leg{tag}Pivot", loc=tpos(sx * 0.15, 0.24, 0.02), parent=body)
        make_uv_capsule(f"Leg{tag}", r_bot=0.075, r_top=0.088, length=0.18, segs=12, mat=m_cream, parent=leg, loc=tpos(0, -0.10, 0), outline=0.013)
        make_uv_sphere(f"Foot{tag}", radius=0.088, segs=10, rings=7, mat=m_cream, parent=leg, loc=tpos(0, -0.19, 0.04), scale=(0.95, 1.25, 0.72), outline=0.012)

        arm = make_pivot(f"Arm{tag}Pivot", loc=tpos(sx * 0.28, 0.76, 0.04), parent=body)
        make_uv_capsule(f"Arm{tag}", r_bot=0.072, r_top=0.082, length=0.22, segs=12, mat=m_cream, parent=arm, loc=tpos(sx * 0.06, -0.12, 0.05), rot=(0.35, sx * 0.45, 0), outline=0.013)

    # Yellow Fluttering Neck Scarf + Knot!
    make_uv_cylinder("ScarfCollar", r_top=0.23, r_bot=0.25, depth=0.10, segs=20, bevel=0.025, mat=m_scarf, parent=body, loc=tpos(0, 0.90, 0.02), outline=0.013)
    make_uv_capsule("ScarfTailA", r_bot=0.025, r_top=0.068, length=0.24, segs=10, mat=m_scarf, parent=body, loc=tpos(0.24, 0.84, -0.14), rot=(0.4, 0.95, -0.3), outline=0.011)
    make_uv_capsule("ScarfTailB", r_bot=0.020, r_top=0.055, length=0.20, segs=10, mat=m_scarf, parent=body, loc=tpos(0.22, 0.76, -0.18), rot=(0.2, 0.80, -0.5), outline=0.010)

    # Postman Leather Satchel + Crossbody Strap!
    bag = make_pivot("SatchelPivot", loc=tpos(0.32, 0.48, -0.02), rot=(0, 0.15, -0.22), parent=body)
    make_uv_box("BagBody", size=(0.14, 0.28, 0.24), bevel=0.03, mat=m_bag, parent=bag, outline=0.013)
    make_uv_box("BagFlap", size=(0.16, 0.29, 0.10), bevel=0.02, mat=m_bag, parent=bag, loc=(0.01, 0, 0.08), outline=0.010)
    make_uv_box("BagBuckle", size=(0.04, 0.06, 0.06), bevel=0.008, mat=m_gold, parent=bag, loc=(0.08, 0, 0.03), outline=0.006)
    # Crossbody leather strap cleanly hugging torso (no chest clipping!)
    make_uv_cylinder("BagStrap", r_top=0.39, r_bot=0.39, depth=0.052, segs=24, bevel=0.008, mat=m_bag, parent=body, loc=tpos(0.03, 0.65, 0.0), rot=(0.0, 0.72, 0.0), outline=0.009)

    # Swinging Calico Striped Tail!
    tail = make_pivot("TailPivot", loc=tpos(0, 0.34, -0.34), parent=body)
    make_uv_capsule("TailSeg1", r_bot=0.068, r_top=0.065, length=0.26, segs=10, mat=m_orange, parent=tail, loc=tpos(0, 0.10, -0.14), rot=(0.75, 0, 0), outline=0.012)
    make_uv_capsule("TailSeg2", r_bot=0.062, r_top=0.056, length=0.24, segs=10, mat=m_dark, parent=tail, loc=tpos(0, 0.30, -0.26), rot=(0.25, 0, 0), outline=0.012)
    make_uv_sphere("TailTip", radius=0.062, segs=10, rings=7, mat=m_cream, parent=tail, loc=tpos(0, 0.44, -0.29), outline=0.011)

    # Sculpted Calico Cat Head (APPLIED Sphere DataTransfer Normals!)
    head = make_pivot("HeadPivot", loc=tpos(0, 1.24, 0.03), parent=body)
    make_anime_animal_head("HeadMesh", radius=0.38, mat=m_face, parent=head, loc=(0, 0, 0), species="cat", outline=0.017)

    # Cute Pink Cat Triangle Nose + Whiskers + Smile!
    make_uv_sphere("Nose", radius=0.042, segs=10, rings=7, mat=m_pink, parent=head, loc=tpos(0, -0.04, 0.395), scale=(1.25, 0.75, 0.85), outline=0.007)
    build_anime_smile_mouth(head, y_up=-0.115, z_front=0.382, width=0.070, ink_hex=0x4A2A24, open_pink=0xF57C8A)
    for tag, sx in (("L", -1), ("R", 1)):
        for wi, dz in enumerate((-0.02, 0.025)):
            make_uv_capsule(
                f"Whisker{tag}_{wi}", r_bot=0.006, r_top=0.008, length=0.18, segs=6, mat=m_dark, parent=head,
                loc=tpos(sx * 0.36, -0.05 + dz, 0.26), rot=(0, math.pi * 0.5 + sx * (wi - 0.5) * 0.16, 0), outline=0.0,
            )

    # Floating Gaze-Tracking Cat Anime Eyes
    build_floating_anime_eyes(
        head, eye_tex="tex_eye_cat.png",
        eye_x=0.158, eye_y_up=0.045, eye_z_front=0.365,
        eye_rx=0.078, eye_rz=0.084, bend_r=0.40,
        lid_hex=0xFFF9EC, brow_hex=0x4A4246, show_brows=False,
    )

    # Perky Cat Ears (Left charcoal, Right warm orange — true calico!)
    for tag, sx, emat in (("L", -1, m_dark), ("R", 1, m_orange)):
        ear = make_pivot(f"Ear{tag}Pivot", loc=tpos(sx * 0.26, 0.28, -0.02), rot=(0.05, sx * 0.32, 0), parent=head)
        ear_p = [(0.0, 0.0), (0.135, 0.02), (0.12, 0.14), (0.075, 0.26), (0.025, 0.33), (0.0, 0.35)]
        make_uv_lathe(f"EarOuter{tag}", ear_p, segs=12, mat=emat, parent=ear, sy_ratio=0.62, outline=0.014)
        make_uv_sphere(f"EarInner{tag}", radius=0.068, segs=10, rings=7, mat=m_pink, parent=ear, loc=tpos(0, 0.15, 0.055), scale=(0.82, 0.42, 1.32), outline=0.0)

    # Iconic Red Japanese Postman Cap perched stylishly between ears!
    cap = make_pivot("HatPivot", loc=tpos(0, 0.33, 0.04), rot=(-0.14, 0.06, 0), parent=head)
    cap_p = [(0.0, 0.0), (0.23, 0.0), (0.25, 0.06), (0.27, 0.14), (0.20, 0.20), (0.0, 0.215)]
    make_uv_lathe("CapCrown", cap_p, segs=20, mat=m_cap, parent=cap, outline=0.014)
    make_uv_cylinder("CapBand", r_top=0.238, r_bot=0.235, depth=0.045, segs=20, bevel=0.008, mat=m_visor, parent=cap, loc=tpos(0, 0.03, 0), outline=0.009)
    make_uv_cylinder("CapVisor", r_top=0.22, r_bot=0.22, depth=0.028, segs=16, bevel=0.008, mat=m_visor, parent=cap, loc=tpos(0, 0.01, 0.15), rot=(0.22, 0, 0), scale=(1.0, 0.65, 1.0), outline=0.010)
    make_uv_sphere("CapBadge", radius=0.045, segs=10, rings=7, mat=m_gold, parent=cap, loc=tpos(0, 0.09, 0.25), scale=(1.1, 0.45, 1.1), outline=0.006)

    # Held Glowing Heart-Seal Letter (`MouthLetter`, tucked cleanly below nose!)
    letter = make_pivot("MouthLetter", loc=tpos(0, -0.17, 0.43), rot=(0.16, 0, -0.08), parent=head)
    make_uv_box("LetterEnv", size=(0.24, 0.026, 0.155), bevel=0.008, mat=m_env, parent=letter, outline=0.010)
    make_uv_sphere("LetterSeal", radius=0.032, segs=10, rings=7, mat=m_heart, parent=letter, loc=tpos(0, 0, 0.018), scale=(1.0, 0.45, 1.0), outline=0.005)

    export_glb(
        os.path.join(OUT_DIR, "char_mikan.glb"),
        required_pivots=("Root", "BodyPivot", "HeadPivot", "ArmLPivot", "ArmRPivot", "LegLPivot", "LegRPivot", "EarLPivot", "EarRPivot", "TailPivot", "EyeIrisL", "EyeIrisR", "LidL", "LidR", "MouthOpen", "MouthLetter"),
    )


def build_all():
    build_char_hana()
    build_char_mame()
    build_char_ume()
    build_char_mikan()


if __name__ == "__main__":
    build_all()
