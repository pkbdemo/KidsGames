"""
Generate high-resolution hand-painted Japanese anime UV textures (PNG) for Blender models.
Pairs with our Makoto Shinkai / Studio Ghibli seamless environment textures.
"""
import math
import os
import random
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "textures")
os.makedirs(OUT_DIR, exist_ok=True)


def make_anime_eye_texture(filename, iris_top, iris_mid, iris_bot, sclera_tint=(255, 253, 250)):
    """High-res 512x512 Japanese anime iris + highlight texture for floating curved eye meshes."""
    sz = 512
    img = Image.new("RGBA", (sz, sz), (*sclera_tint, 255))
    draw = ImageDraw.Draw(img)

    cx, cy = sz // 2, sz // 2
    rx, ry = int(sz * 0.44), int(sz * 0.46)

    # Soft upper sclera shadow (authentic anime upper-lid cast shadow on eye white)
    for y in range(0, int(sz * 0.36)):
        t = 1.0 - (y / (sz * 0.36))
        a = int(38 * t)
        draw.line([(0, y), (sz, y)], fill=(155, 165, 200, a))

    # Outer dark warm-ink iris ring
    pad = 12
    draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=(42, 24, 20, 255))

    # Vertical cel-gradient iris fill (deep top -> rich mid -> luminous warm bottom crescent!)
    iris_img = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    idraw = ImageDraw.Draw(iris_img)
    irx, iry = rx - pad, ry - pad
    for y in range(cy - iry, cy + iry + 1):
        t = (y - (cy - iry)) / max(1, 2 * iry)
        if t < 0.45:
            k = t / 0.45
            col = tuple(int(iris_top[i] * (1 - k) + iris_mid[i] * k) for i in range(3))
        else:
            k = (t - 0.45) / 0.55
            col = tuple(int(iris_mid[i] * (1 - k) + iris_bot[i] * k) for i in range(3))
        dy = (y - cy) / iry
        if abs(dy) <= 1.0:
            half_w = int(irx * math.sqrt(max(0.0, 1.0 - dy * dy)))
            idraw.line([(cx - half_w, y), (cx + half_w, y)], fill=(*col, 255))

    # Luminous lower crescent glow inside anime iris (classic Shinkai / KyoAni sparkle!)
    glow_layer = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow_layer)
    gdraw.ellipse(
        [cx - int(irx * 0.68), cy + int(iry * 0.08), cx + int(irx * 0.68), cy + int(iry * 0.86)],
        fill=(min(255, iris_bot[0] + 45), min(255, iris_bot[1] + 45), min(255, iris_bot[2] + 35), 175),
    )
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(10))
    iris_img = Image.alpha_composite(iris_img, glow_layer)

    # Crisp dark pupil centered slightly above middle
    prx, pry = int(irx * 0.44), int(iry * 0.48)
    pcy = cy - int(iry * 0.05)
    pdraw = ImageDraw.Draw(iris_img)
    pdraw.ellipse([cx - prx, pcy - pry, cx + prx, pcy + pry], fill=(32, 18, 16, 255))

    # Upper dark shadow band across top of iris for depth
    top_shd = Image.new("RGBA", (sz, sz), (0, 0, 0, 0))
    tsdraw = ImageDraw.Draw(top_shd)
    tsdraw.ellipse([cx - irx, cy - iry - 25, cx + irx, cy - int(iry * 0.05)], fill=(38, 22, 24, 115))
    top_shd = top_shd.filter(ImageFilter.GaussianBlur(6))
    iris_img = Image.alpha_composite(iris_img, top_shd)

    # Mask iris cleanly to inner oval
    mask = Image.new("L", (sz, sz), 0)
    ImageDraw.Draw(mask).ellipse([cx - irx, cy - iry, cx + irx, cy + iry], fill=255)
    img.paste(iris_img, (0, 0), mask)

    # Classic crisp Japanese anime specular catchlights!
    d2 = ImageDraw.Draw(img)
    # Big glossy pearl catchlight (upper-left)
    d2.ellipse([cx - int(rx * 0.56), cy - int(ry * 0.58), cx - int(rx * 0.08), cy - int(ry * 0.12)], fill=(255, 255, 255, 255))
    # Secondary small lower-right sparkle dot
    d2.ellipse([cx + int(rx * 0.18), cy + int(ry * 0.24), cx + int(rx * 0.44), cy + int(ry * 0.50)], fill=(255, 253, 240, 245))
    # Tiny upper-right starlet glint
    d2.ellipse([cx + int(rx * 0.22), cy - int(ry * 0.44), cx + int(rx * 0.36), cy - int(ry * 0.30)], fill=(255, 255, 255, 220))

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_anime_face_skin_texture(filename, base_rgb=(255, 224, 198), blush_rgb=(255, 148, 156)):
    """Soft luminous anime skin texture with pure rosy cheek blush (zero dark blur halo!) & diagonal anime blush strokes."""
    sz = 512
    img = Image.new("RGBA", (sz, sz), (*base_rgb, 255))
    # Initialize transparent canvas with blush_rgb at alpha=0 so GaussianBlur NEVER bleeds black!
    blush = Image.new("RGBA", (sz, sz), (*blush_rgb, 0))
    bdraw = ImageDraw.Draw(blush)
    for bx in (int(sz * 0.30), int(sz * 0.70)):
        by = int(sz * 0.56)
        bdraw.ellipse([bx - 42, by - 22, bx + 42, by + 22], fill=(*blush_rgb, 138))
    blush = blush.filter(ImageFilter.GaussianBlur(14))
    img = Image.alpha_composite(img, blush)

    # Crisp anime diagonal blush hatches `///` on cheeks
    draw = ImageDraw.Draw(img)
    for bx in (int(sz * 0.30), int(sz * 0.70)):
        by = int(sz * 0.56)
        for off in (-16, 0, 16):
            draw.line([(bx + off - 4, by + 8), (bx + off + 4, by - 8)], fill=(246, 114, 128, 170), width=3)

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_anime_hair_texture(filename, base_rgb=(112, 72, 48), dark_rgb=(74, 45, 32), hi_rgb=(168, 122, 86)):
    """Hand-painted anime hair texture with silky vertical strand strokes & angel-ring band."""
    sz = 512
    img = Image.new("RGB", (sz, sz), base_rgb)
    draw = ImageDraw.Draw(img)
    rng = random.Random(42)

    for y in range(sz):
        t = y / sz
        col = tuple(int(dark_rgb[i] * (1 - t) * 0.32 + base_rgb[i] * (0.68 + 0.32 * t)) for i in range(3))
        draw.line([(0, y), (sz, y)], fill=col)

    for _ in range(160):
        x = rng.randint(0, sz - 1)
        w = rng.randint(2, 5)
        c = dark_rgb if rng.random() < 0.45 else hi_rgb
        alpha_mix = rng.uniform(0.12, 0.28)
        col = tuple(int(base_rgb[i] * (1 - alpha_mix) + c[i] * alpha_mix) for i in range(3))
        draw.line([(x, 0), (x + rng.randint(-5, 5), sz)], fill=col, width=w)

    # Stylized jagged anime hair highlight halo band ("天使光環")
    halo = Image.new("RGBA", (sz, sz), (*hi_rgb, 0))
    hdraw = ImageDraw.Draw(halo)
    for x in range(0, sz, 10):
        wave = int(math.sin(x * 0.08) * 9 + math.cos(x * 0.19) * 5)
        y0 = int(sz * 0.36) + wave
        y1 = y0 + 24 + int(math.sin(x * 0.13) * 7)
        hdraw.rectangle([x, y0, x + 8, y1], fill=(*hi_rgb, 145))
    halo = halo.filter(ImageFilter.GaussianBlur(2.5))
    img = Image.alpha_composite(img.convert("RGBA"), halo).convert("RGB")
    img.save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_shiba_face_texture(filename):
    """Authentic Japanese anime Shiba Inu UV face texture (clean edges, zero dark blur halo!)."""
    sz = 512
    tan = (234, 158, 76)
    cream = (255, 246, 226)
    blush_rgb = (255, 146, 150)
    img = Image.new("RGBA", (sz, sz), (*tan, 255))

    # Cream cheeks & lower muzzle mask (alpha=0 uses cream RGB so zero dark border!)
    mask_layer = Image.new("RGBA", (sz, sz), (*cream, 0))
    mdraw = ImageDraw.Draw(mask_layer)
    mdraw.ellipse([int(sz * 0.12), int(sz * 0.44), int(sz * 0.88), int(sz * 0.96)], fill=(*cream, 255))
    mdraw.rectangle([0, int(sz * 0.70), sz, sz], fill=(*cream, 255))
    mask_layer = mask_layer.filter(ImageFilter.GaussianBlur(6))
    img = Image.alpha_composite(img, mask_layer)

    # Cute golden tan nose-bridge peak dipping softly between eyes
    peak = Image.new("RGBA", (sz, sz), (*tan, 0))
    pdraw = ImageDraw.Draw(peak)
    pdraw.polygon([
        (int(sz * 0.42), int(sz * 0.40)),
        (int(sz * 0.58), int(sz * 0.40)),
        (int(sz * 0.50), int(sz * 0.55)),
    ], fill=(*tan, 255))
    peak = peak.filter(ImageFilter.GaussianBlur(5))
    img = Image.alpha_composite(img, peak)

    # Iconic cute Shiba Inu cream oval eyebrows above eyes!
    brow = Image.new("RGBA", (sz, sz), (*cream, 0))
    brdraw = ImageDraw.Draw(brow)
    brdraw.ellipse([int(sz * 0.35), int(sz * 0.33), int(sz * 0.44), int(sz * 0.39)], fill=(*cream, 255))
    brdraw.ellipse([int(sz * 0.56), int(sz * 0.33), int(sz * 0.65), int(sz * 0.39)], fill=(*cream, 255))
    brow = brow.filter(ImageFilter.GaussianBlur(2.5))
    img = Image.alpha_composite(img, brow)

    # Pure rosy anime cheek blush + hash marks (zero dark halo!)
    blush = Image.new("RGBA", (sz, sz), (*blush_rgb, 0))
    bld = ImageDraw.Draw(blush)
    for bx in (int(sz * 0.29), int(sz * 0.71)):
        by = int(sz * 0.58)
        bld.ellipse([bx - 38, by - 22, bx + 38, by + 22], fill=(*blush_rgb, 145))
    blush = blush.filter(ImageFilter.GaussianBlur(12))
    img = Image.alpha_composite(img, blush)
    d2 = ImageDraw.Draw(img)
    for bx in (int(sz * 0.29), int(sz * 0.71)):
        by = int(sz * 0.58)
        for off in (-14, 0, 14):
            d2.line([(bx + off - 4, by + 8), (bx + off + 4, by - 8)], fill=(242, 112, 122, 175), width=3)

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_calico_face_texture(filename):
    """Authentic Japanese anime Calico Cat UV face texture (crisp calico spots, pure rosy blush!)."""
    sz = 512
    cream = (255, 249, 236)
    orange = (242, 154, 72)
    charcoal = (74, 66, 70)
    blush_rgb = (255, 146, 152)
    img = Image.new("RGBA", (sz, sz), (*cream, 255))

    p_dark = Image.new("RGBA", (sz, sz), (*charcoal, 0))
    ImageDraw.Draw(p_dark).ellipse([int(sz * 0.06), int(sz * 0.04), int(sz * 0.48), int(sz * 0.45)], fill=(*charcoal, 255))
    ImageDraw.Draw(p_dark).ellipse([int(sz * 0.78), int(sz * 0.12), sz + 40, int(sz * 0.56)], fill=(*charcoal, 255))
    p_dark = p_dark.filter(ImageFilter.GaussianBlur(3.0))
    img = Image.alpha_composite(img, p_dark)

    p_org = Image.new("RGBA", (sz, sz), (*orange, 0))
    ImageDraw.Draw(p_org).ellipse([int(sz * 0.52), int(sz * 0.05), int(sz * 0.94), int(sz * 0.46)], fill=(*orange, 255))
    ImageDraw.Draw(p_org).ellipse([-40, int(sz * 0.08), int(sz * 0.22), int(sz * 0.58)], fill=(*orange, 255))
    p_org = p_org.filter(ImageFilter.GaussianBlur(3.0))
    img = Image.alpha_composite(img, p_org)

    # Central white cream blaze between eyes
    center_w = Image.new("RGBA", (sz, sz), (*cream, 0))
    ImageDraw.Draw(center_w).polygon([
        (int(sz * 0.50), int(sz * 0.30)),
        (int(sz * 0.35), int(sz * 0.50)),
        (int(sz * 0.65), int(sz * 0.50)),
    ], fill=(*cream, 255))
    center_w = center_w.filter(ImageFilter.GaussianBlur(3.0))
    img = Image.alpha_composite(img, center_w)

    # Pure rosy anime cheek blush
    blush = Image.new("RGBA", (sz, sz), (*blush_rgb, 0))
    bd = ImageDraw.Draw(blush)
    for bx in (int(sz * 0.30), int(sz * 0.70)):
        by = int(sz * 0.57)
        bd.ellipse([bx - 34, by - 18, bx + 34, by + 18], fill=(*blush_rgb, 145))
    blush = blush.filter(ImageFilter.GaussianBlur(10))
    img = Image.alpha_composite(img, blush)
    d2 = ImageDraw.Draw(img)
    for bx in (int(sz * 0.30), int(sz * 0.70)):
        by = int(sz * 0.57)
        for off in (-12, 0, 12):
            d2.line([(bx + off - 3, by + 7), (bx + off + 3, by - 7)], fill=(242, 112, 122, 165), width=3)

    img.convert("RGB").save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_soil_texture(filename):
    """Stylized hand-painted anime garden flowerbed soil texture."""
    sz = 512
    img = Image.new("RGB", (sz, sz), (138, 92, 62))
    draw = ImageDraw.Draw(img)
    rng = random.Random(101)
    # Soft gouache earth dabs
    for _ in range(900):
        x = rng.randint(0, sz)
        y = rng.randint(0, sz)
        rx = rng.randint(10, 32)
        ry = rng.randint(6, 18)
        pal = [(118, 76, 50), (154, 106, 72), (128, 84, 56), (168, 120, 84), (104, 66, 44)]
        c = rng.choice(pal)
        for ox in (-sz, 0, sz):
            for oy in (-sz, 0, sz):
                if -rx <= x + ox <= sz + rx and -ry <= y + oy <= sz + ry:
                    draw.ellipse([x + ox - rx, y + oy - ry, x + ox + rx, y + oy + ry], fill=c)
    img = img.filter(ImageFilter.GaussianBlur(1.4))
    d2 = ImageDraw.Draw(img)
    # Subtle cel pebbles
    for _ in range(70):
        x, y = rng.randint(10, sz - 10), rng.randint(10, sz - 10)
        r = rng.randint(3, 7)
        d2.ellipse([x - r, y - r, x + r, y + r], fill=(184, 146, 114), outline=(92, 58, 38), width=1)
    img.save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_straw_hat_texture(filename):
    """Hand-painted Studio Ghibli woven straw hat radial weave texture."""
    sz = 512
    img = Image.new("RGB", (sz, sz), (242, 206, 118))
    draw = ImageDraw.Draw(img)
    for y in range(0, sz, 10):
        c = (224, 182, 92) if (y // 10) % 2 == 0 else (248, 218, 136)
        draw.rectangle([0, y, sz, y + 6], fill=c)
    for x in range(0, sz, 18):
        for y in range(0, sz, 20):
            off = 9 if (y // 20) % 2 else 0
            draw.line([(x + off, y), (x + off + 8, y + 8)], fill=(198, 152, 72), width=2)
    img.save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_cloth_texture(filename, base_rgb, stripe_rgb, pattern="gingham"):
    """Hand-painted anime fabric texture for overalls/aprons."""
    sz = 512
    img = Image.new("RGB", (sz, sz), base_rgb)
    draw = ImageDraw.Draw(img)
    if pattern == "denim":
        rng = random.Random(77)
        for y in range(0, sz, 4):
            draw.line([(0, y), (sz, y)], fill=stripe_rgb, width=1)
        for _ in range(300):
            x, y = rng.randint(0, sz), rng.randint(0, sz)
            draw.line([(x, y), (x + 28, y + rng.randint(-2, 2))], fill=stripe_rgb, width=2)
    elif pattern == "apron":
        # Subtle cozy pastel gingham / polka accents
        for x in range(0, sz, 64):
            draw.rectangle([x, 0, x + 20, sz], fill=stripe_rgb)
        for y in range(0, sz, 64):
            draw.rectangle([0, y, sz, y + 20], fill=stripe_rgb)
    img = img.filter(ImageFilter.GaussianBlur(0.8))
    img.save(os.path.join(OUT_DIR, filename), "PNG", optimize=True)


def make_food_textures():
    """Crisp Studio Ghibli bento food UV textures."""
    # 1. Tamagoyaki spiral omelette
    sz = 512
    im = Image.new("RGB", (sz, sz), (255, 218, 86))
    d = ImageDraw.Draw(im)
    cx, cy = sz // 2, sz // 2
    pts = []
    for i in range(280):
        t = i * 0.14
        r = t * 5.6
        x = cx + math.cos(t) * r * 1.15
        y = cy + math.sin(t) * r * 0.85
        pts.append((x, y))
    d.line(pts, fill=(212, 134, 42), width=11)
    # Warm golden crust border
    d.rectangle([0, 0, sz - 1, sz - 1], outline=(204, 126, 38), width=26)
    im.save(os.path.join(OUT_DIR, "tex_tamagoyaki.png"), "PNG", optimize=True)

    # 2. Glossy anime strawberry with seeds
    im2 = Image.new("RGB", (sz, sz), (236, 56, 66))
    d2 = ImageDraw.Draw(im2)
    for row in range(10):
        for col in range(10):
            x = int((col + (0.5 if row % 2 else 0.0)) * (sz / 10))
            y = int((row + 0.5) * (sz / 10))
            d2.ellipse([x - 5, y - 8, x + 5, y + 8], fill=(255, 224, 126), outline=(176, 34, 46), width=2)
    im2.save(os.path.join(OUT_DIR, "tex_strawberry.png"), "PNG", optimize=True)

    # 3. Rice grain soft anime texture for Onigiri
    im3 = Image.new("RGB", (sz, sz), (254, 251, 244))
    d3 = ImageDraw.Draw(im3)
    rng = random.Random(303)
    for _ in range(520):
        x, y = rng.randint(0, sz), rng.randint(0, sz)
        d3.ellipse([x - 8, y - 5, x + 8, y + 5], fill=(244, 238, 226), outline=(232, 222, 206), width=1)
    im3.save(os.path.join(OUT_DIR, "tex_rice.png"), "PNG", optimize=True)


if __name__ == "__main__":
    make_anime_eye_texture("tex_eye_warm.png", (62, 34, 24), (128, 74, 42), (232, 166, 86))
    make_anime_eye_texture("tex_eye_ume.png", (66, 32, 36), (144, 72, 58), (242, 178, 108))
    make_anime_eye_texture("tex_eye_shiba.png", (52, 28, 18), (110, 62, 32), (218, 148, 72))
    make_anime_eye_texture("tex_eye_cat.png", (54, 34, 22), (126, 84, 36), (242, 196, 84))
    make_anime_face_skin_texture("tex_face_hana.png", (255, 224, 198), (252, 144, 146))
    make_anime_face_skin_texture("tex_face_ume.png", (255, 228, 206), (252, 140, 152))
    make_anime_hair_texture("tex_hair_hana.png", (128, 82, 52), (82, 48, 32), (186, 134, 92))
    make_anime_hair_texture("tex_hair_ume.png", (102, 66, 48), (64, 38, 28), (162, 114, 82))
    make_shiba_face_texture("tex_shiba_face.png")
    make_calico_face_texture("tex_calico_face.png")
    make_soil_texture("tex_anime_soil.png")
    make_straw_hat_texture("tex_straw_hat.png")
    make_cloth_texture("tex_cloth_overalls.png", (76, 156, 122), (62, 136, 106), "denim")
    make_cloth_texture("tex_cloth_apron.png", (248, 154, 154), (242, 136, 140), "apron")
    make_food_textures()
    print("All anime UV textures generated in", OUT_DIR)
