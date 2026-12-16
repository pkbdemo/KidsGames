/**
 * KidsGames v9.0 — PixiJS v8 Living Storybook Hub Animation & Facial Overlay Engine
 *
 * Strictly mobile-safe per AGENTS.md:
 *   - 100% blendMode = 'normal' (NEVER 'add' on mobile Chrome!)
 *   - Zero backdrop-filter, zero extra textures
 *   - Pixel-locked child facial overlays on Bear, Peeking Cat, and Smiling Sun
 *   - Organic area-conserving breathing, per-game archetype motion, and ambient floating petals/sparkles
 */

const INK_HEX = 0x583c2a;

const HUB_FACE_SPECS = {
  bear: {
    eyeL: { x: -32.0, y: -105.5, rx: 12.2, ry: 13.0, fur: 0xf5d6a6 },
    eyeR: { x: 47.7, y: -104.9, rx: 12.2, ry: 13.0, fur: 0xf5d29e },
    cheekL: { x: -55.0, y: -79.7, rx: 23, ry: 16 },
    cheekR: { x: 70.1, y: -79.7, rx: 23, ry: 16 },
    tilt: 0.0,
  },
  cat: {
    eyeL: { x: 25.8, y: -87.5, rx: 19.5, ry: 16.5, fur: 0xf8dcb9 },
    eyeR: { x: 88.5, y: -97.7, rx: 16.5, ry: 17.5, fur: 0xfbebda },
    cheekL: { x: 8.0, y: -63.3, rx: 20, ry: 14 },
    cheekR: { x: 110.0, y: -76.2, rx: 20, ry: 14 },
    tilt: -0.11,
  },
};

function drawPixiEyeBlink(gfx, eye, blinkAmt, happyAmt, tilt) {
  const { x, y, rx, ry, fur } = eye;
  if (happyAmt > 0.08) {
    // Fur-colored soft cover + joyful upward crescent ^ ^
    gfx.ellipse(x, y, rx * 1.15, ry * 1.12).fill({ color: fur, alpha: Math.min(1, happyAmt * 1.05) });
    const w = rx * 0.85;
    const h = ry * 0.62;
    const cs = Math.cos(tilt);
    const sn = Math.sin(tilt);
    const pt = (lx, ly) => [x + lx * cs - ly * sn, y + lx * sn + ly * cs];
    const [x0, y0] = pt(-w, h * 0.32);
    const [cx, cy] = pt(0, -h * 0.95);
    const [x1, y1] = pt(w, h * 0.32);
    gfx.moveTo(x0, y0).quadraticCurveTo(cx, cy, x1, y1).stroke({
      color: INK_HEX,
      width: Math.max(3.4, rx * 0.25),
      cap: "round",
      alpha: Math.min(1, happyAmt),
    });
    return;
  }

  if (blinkAmt > 0.06) {
    // Smooth descending eyelid curtain + sepia curved lash
    const coverH = ry * (0.28 + 0.88 * blinkAmt);
    const topY = y - ry * 1.08;
    gfx.ellipse(x, topY + coverH * 0.72, rx * 1.16, coverH * 0.86).fill({
      color: fur,
      alpha: Math.min(1, blinkAmt * 1.15),
    });
    const w = rx * 0.84;
    const lashY = y + (-0.95 + 1.15 * blinkAmt) * ry;
    const cs = Math.cos(tilt);
    const sn = Math.sin(tilt);
    const pt = (lx, ly) => [x + lx * cs - ly * sn, lashY + lx * sn + ly * cs];
    const [x0, y0] = pt(-w, -ry * 0.14);
    const [cx, cy] = pt(0, ry * 0.28);
    const [x1, y1] = pt(w, -ry * 0.14);
    gfx.moveTo(x0, y0).quadraticCurveTo(cx, cy, x1, y1).stroke({
      color: INK_HEX,
      width: Math.max(3.0, rx * 0.22),
      cap: "round",
      alpha: Math.min(1, blinkAmt),
    });
  }
}

export function attachHubFaceRig(pixi, parentContainer, sprite, kind) {
  const spec = HUB_FACE_SPECS[kind];
  if (!spec || !sprite || !parentContainer) return null;
  const gfx = new pixi.Graphics();
  gfx.eventMode = "none";
  parentContainer.addChild(gfx);
  return {
    gfx,
    sprite,
    spec,
    blinkTimer: 1.0 + Math.random() * 3.0,
    blinkProg: -1,
    doubleBlink: false,
    happyTimer: 0,
    phase: Math.random() * Math.PI * 2,
    triggerHappy(dur = 0.9) {
      this.happyTimer = Math.max(this.happyTimer, dur);
    },
    update(dt, time) {
      if (this.happyTimer > 0) this.happyTimer = Math.max(0, this.happyTimer - dt);
      const happyAmt = this.happyTimer > 0 ? Math.min(1, this.happyTimer * 3.5) : 0;

      // Sync transform cleanly with sibling sprite (PixiJS v8 leaf-Sprite safe!)
      gfx.position.copyFrom(sprite.position);
      gfx.scale.copyFrom(sprite.scale);
      gfx.rotation = sprite.rotation;

      let blinkAmt = 0;
      if (happyAmt < 0.2) {
        if (this.blinkProg >= 0) {
          this.blinkProg += dt / 0.165;
          if (this.blinkProg >= 1) {
            this.blinkProg = -1;
            if (this.doubleBlink) {
              this.doubleBlink = false;
              this.blinkTimer = 0.11;
            } else {
              this.blinkTimer = 2.4 + Math.random() * 3.2;
            }
          } else {
            const p = this.blinkProg;
            blinkAmt = p < 0.42 ? Math.sin((p / 0.42) * Math.PI * 0.5) : Math.cos(((p - 0.42) / 0.58) * Math.PI * 0.5);
          }
        } else {
          this.blinkTimer -= dt;
          if (this.blinkTimer <= 0) {
            this.blinkProg = 0;
            this.doubleBlink = Math.random() < 0.25;
          }
        }
      }

      gfx.clear();

      // Breathing rosy cheek blush
      const blushA = 0.10 + 0.08 * Math.sin(time * 2.4 + this.phase) + happyAmt * 0.24;
      gfx.ellipse(spec.cheekL.x, spec.cheekL.y, spec.cheekL.rx, spec.cheekL.ry).fill({
        color: 0xf48c92,
        alpha: blushA,
      });
      gfx.ellipse(spec.cheekR.x, spec.cheekR.y, spec.cheekR.rx, spec.cheekR.ry).fill({
        color: 0xf48c92,
        alpha: blushA,
      });

      // Twinkling eye catchlight glints when open
      if (blinkAmt < 0.2 && happyAmt < 0.2) {
        const tw = 0.52 + 0.34 * Math.sin(time * 4.5 + this.phase);
        const gx = Math.sin(time * 1.1 + this.phase) * 2.2;
        const gy = Math.cos(time * 0.9 + this.phase) * 1.4;
        gfx.circle(spec.eyeL.x + 2.8 + gx, spec.eyeL.y - 3.2 + gy, 3.0).fill({ color: 0xfffef8, alpha: tw });
        gfx.circle(spec.eyeR.x + 2.8 + gx, spec.eyeR.y - 3.2 + gy, 3.0).fill({ color: 0xfffef8, alpha: tw });
      }

      drawPixiEyeBlink(gfx, spec.eyeL, blinkAmt, happyAmt, spec.tilt);
      drawPixiEyeBlink(gfx, spec.eyeR, blinkAmt, happyAmt, spec.tilt);
    },
  };
}

export function createHubLivingController(pixi, hub) {
  // 1. Ambient floating watercolor petals, sparkles & stars behind cards (blendMode = 'normal' ALWAYS!)
  const ambLayer = new pixi.Container();
  ambLayer.eventMode = "none";
  // Insert right after bg (index 1) so motes float peacefully behind UI & cards
  hub.container.addChildAt(ambLayer, 1);

  const motes = [];
  const moteKinds = ["star", "flower", "dot", "heart"];
  const moteColors = [0xf7d678, 0xf2a5b4, 0x9bcce6, 0xfff8dc, 0xa8d4a2, 0xc9b0e0];
  for (let i = 0; i < 18; i++) {
    const kind = moteKinds[i % moteKinds.length];
    const tex = hub.textures[kind] || hub.textures.star;
    const sp = new pixi.Sprite(tex);
    sp.anchor.set(0.5);
    sp.blendMode = "normal";
    sp.tint = moteColors[i % moteColors.length];
    const baseScale = kind === "dot" ? 0.14 + Math.random() * 0.14 : 0.16 + Math.random() * 0.18;
    sp.scale.set(baseScale);
    sp.alpha = 0.24 + Math.random() * 0.34;
    ambLayer.addChild(sp);
    motes.push({
      sp,
      rx: Math.random(),
      ry: Math.random(),
      vx: 0.008 + Math.random() * 0.015,
      vy: -(0.006 + Math.random() * 0.014),
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.85,
      baseScale,
      baseAlpha: sp.alpha,
    });
  }

  // 2. Soft warm pulsing watercolor aura behind the Smiling Sun + cheeks pulse
  const sunAura = new pixi.Sprite(hub.textures.glow);
  sunAura.anchor.set(0.5);
  sunAura.blendMode = "normal";
  sunAura.tint = 0xffe494;
  sunAura.alpha = 0.42;
  hub.sunBtn.addChildAt(sunAura, 0);

  const sunFaceGfx = new pixi.Graphics();
  sunFaceGfx.eventMode = "none";
  hub.sunBtn.addChild(sunFaceGfx);

  // 3. Interactive open-sky tap -> playful star/flower ripple burst!
  hub.bg.eventMode = "static";
  hub.bg.on("pointerdown", (ev) => {
    const p = ev.global;
    hub.fx.burst(p.x, p.y, {
      count: 10,
      shapes: ["star", "flower", "heart"],
      speed: 220,
      gravity: 340,
      scale: 0.34,
      blendMode: "normal",
    });
  });

  // 4. Card face rigs registry (rebuilt whenever activeZone switches between 2yo/5yo)
  let cardFaceRigs = [];

  function bindCards() {
    cardFaceRigs = [];
    for (const item of hub.cardItems) {
      const k = item.def.key;
      if (k === "feedbear" && item.artWrap.children[0]) {
        const rig = attachHubFaceRig(pixi, item.artWrap, item.artWrap.children[0], "bear");
        if (rig) {
          item._faceRig = rig;
          cardFaceRigs.push(rig);
        }
      } else if (k === "peekaboo" && item.peekingCat) {
        const rig = attachHubFaceRig(pixi, item.artWrap, item.peekingCat, "cat");
        if (rig) {
          item._faceRig = rig;
          cardFaceRigs.push(rig);
        }
      }
      // Subtle hover/tap delight reaction
      item.card.on("pointerover", () => {
        item.spring.impulse(2.6);
        item._faceRig?.triggerHappy(0.8);
      });
      item.card.on("pointerdown", () => {
        item._faceRig?.triggerHappy(1.0);
      });
    }
  }

  bindCards();

  return {
    onRebuildCards: bindCards,
    onResize(w, h) {
      const sunScale = hub.sunSprite.scale.x || 0.3;
      const sunDiam = (hub.sunSprite.texture?.width || 360) * sunScale;
      sunAura.scale.set((sunDiam * 1.48) / (hub.textures.glow?.width || 128));
      for (const m of motes) {
        m.sp.position.set(m.rx * w, m.ry * h);
      }
      for (const item of hub.cardItems) {
        if (item.floatingBerry) item.floatingBerry._baseS = item.floatingBerry.scale.x;
      }
    },
    update(dt, time) {
      const w = hub.w || 1180;
      const h = hub.h || 820;

      // Ambient drifting petals & sparkles
      for (const m of motes) {
        m.rx = (m.rx + m.vx * dt + 1) % 1;
        m.ry = (m.ry + m.vy * dt + 1) % 1;
        m.sp.x = m.rx * w + Math.sin(time * 1.4 + m.phase) * 14;
        m.sp.y = m.ry * h + Math.cos(time * 1.1 + m.phase) * 10;
        m.sp.rotation += m.spin * dt;
        const pulse = 0.86 + 0.16 * Math.sin(time * 2.5 + m.phase);
        m.sp.scale.set(m.baseScale * pulse);
        m.sp.alpha = m.baseAlpha * (0.72 + 0.28 * Math.sin(time * 2.1 + m.phase));
      }

      // Smiling Sun aura + warm cheek blush pulse
      const sunBreath = 1 + Math.sin(time * 2.4) * 0.045;
      sunAura.alpha = 0.34 + 0.14 * Math.sin(time * 2.2);
      sunAura.rotation = -time * 0.18;
      sunFaceGfx.position.copyFrom(hub.sunSprite.position);
      sunFaceGfx.scale.copyFrom(hub.sunSprite.scale);
      sunFaceGfx.rotation = hub.sunSprite.rotation;
      sunFaceGfx.clear();
      const sBlush = 0.12 + 0.10 * Math.sin(time * 2.8) + (hub.sunSpin > 0.1 ? 0.28 : 0);
      sunFaceGfx.ellipse(-56.2, 13.2, 22, 17).fill({ color: 0xf4847a, alpha: sBlush });
      sunFaceGfx.ellipse(56.2, 13.2, 22, 17).fill({ color: 0xf4847a, alpha: sBlush });
      if (hub.sunSpin <= 0.01) {
        hub.sunBtn.scale.x *= sunBreath;
        hub.sunBtn.scale.y *= 2 - sunBreath;
      }

      // Gentle breathing on Hub title
      const tScale = 1 + Math.sin(time * 1.8) * 0.014;
      hub.titleText.scale.set(tScale, 2 - tScale);

      // Living organic per-game archetype animation on EVERY card emblem!
      for (let i = 0; i < hub.cardItems.length; i++) {
        const item = hub.cardItems[i];
        const k = item.def.key;
        const ph = i * 0.85;
        const wrap = item.artWrap;

        // Area-conserving squash & stretch breathing
        const b = Math.sin(time * 2.6 + ph) * 0.036;
        if (k === "bubbles") {
          // Liquid soap-bubble elastic wobble
          const w1 = Math.sin(time * 3.4 + ph) * 0.055;
          wrap.scale.set(1 + w1, 1 - w1 * 0.85);
          wrap.rotation = Math.sin(time * 2.1 + ph) * 0.05;
        } else if (k === "runner") {
          // Energetic joyful forward run-hop rhythm!
          const hop = Math.abs(Math.sin(time * 5.6 + ph));
          wrap.y = -item.cardH * 0.08 - hop * 7;
          wrap.scale.set(1 - hop * 0.045, 1 + hop * 0.055);
          wrap.rotation = 0.03 + Math.sin(time * 5.6 + ph) * 0.055;
        } else if (k === "colors" || k === "driver") {
          // Cute bouncy chug-chug ride motion
          const chug = Math.abs(Math.sin(time * 4.2 + ph));
          wrap.y = -item.cardH * 0.08 - chug * 4.5;
          wrap.scale.set(1 + chug * 0.03, 1 - chug * 0.025);
          wrap.rotation = Math.sin(time * 2.1 + ph) * 0.045;
        } else if (k === "peekaboo") {
          // Bush sways gently in the breeze while peeking cat pops up & tilts curiously!
          wrap.scale.set(1 + b * 0.65, 1 - b * 0.5);
          const bush = wrap.children[1];
          if (bush) bush.rotation = Math.sin(time * 2.0 + ph) * 0.04;
          if (item.peekingCat) {
            item.peekingCat.rotation = Math.sin(time * 2.8 + ph) * 0.085;
          }
        } else if (k === "feedbear") {
          // Bear breathes warmly while strawberry bobs playfully toward bear!
          wrap.scale.set(1 + b * 0.85, 1 - b * 0.65);
          if (item.floatingBerry) {
            item.floatingBerry.rotation = Math.sin(time * 3.2) * 0.18;
            const bPop = 1 + Math.sin(time * 3.8) * 0.06;
            const baseS = item.floatingBerry._baseS || item.floatingBerry.scale.x;
            item.floatingBerry._baseS = baseS;
            item.floatingBerry.scale.set(baseS * bPop);
          }
        } else {
          // Classic storybook cozy breathe + inviting tilt
          wrap.scale.set(1 + b, 1 - b * 0.82);
          wrap.rotation = Math.sin(time * 1.9 + ph) * 0.042;
        }
      }

      // Update PixiJS blinking/blushing facial rigs
      for (const rig of cardFaceRigs) {
        rig.update(dt, time);
      }
    },
  };
}
