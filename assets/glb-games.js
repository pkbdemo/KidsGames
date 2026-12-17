/**
 * KidsGames v11.0 — Game-Specific Blender Stylized Low-Poly GLB Builders (All 13 Games!)
 *
 * Bridges all 1-2yo and 5yo ThreeHost game classes to our preloaded Stylized Low-Poly .glb models
 * while preserving 100% of existing gameplay mechanics, hitboxes, dragging, C-major notes,
 * memory-card flip formula, and mobile WebGL2 safety (AGENTS.md).
 */

import { getAAAThree, createAAAMaterial } from "./aaa-pbr.js";
import { instantiateGLB, hasGLB } from "./glb-loader.js";

function findFirstMesh(root) {
  let found = null;
  root.traverse((o) => {
    if (!found && o.isMesh) found = o;
  });
  return found;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Shared Nature Props (Clouds & Trees across 10+ Games)
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBCloud(scale = 1) {
  const inst = instantiateGLB("env_cloud", { scale });
  return inst ? inst.root : null;
}

export function createGLBTree(scale = 1, leafTint = null) {
  const usePine = leafTint !== null && leafTint !== 7788146;
  const key = usePine && hasGLB("tree_pine") ? "tree_pine" : "tree_round";
  const inst = instantiateGLB(key, {
    scale,
    tintColor: usePine ? leafTint : null,
  });
  return inst ? inst.root : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Shapes Game (I_) — Chamfered Stylized Low-Poly Shape Blocks
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBShapeBlock(kind, bodyHex, lipHex, size, happy, makeFace, makeHalo) {
  const key = `shape_${kind}`;
  if (!hasGLB(key)) return null;
  const T = getAAAThree();
  const inst = instantiateGLB(key, {
    scale: size * 1.12,
    tintColor: bodyHex,
    tintSecondary: lipHex,
  });
  if (!inst) return null;

  const group = new T.Group();
  group.add(inst.root);
  const mesh = findFirstMesh(inst.root);
  const fx = kind === "moon" ? -size * 0.22 : 0;
  const fy = kind === "triangle" ? -size * 0.16 : kind === "heart" ? size * 0.04 : 0;
  const fsc = kind === "moon" ? size * 0.50 : size * 0.72;
  const faceRig = makeFace(group, { z: size * 0.26, x: fx, y: fy, scale: fsc, happy });
  const halo = makeHalo(size);
  halo.position.z = -size * 0.22;
  halo.visible = false;
  group.add(halo);
  return { group, mesh, faceRig, halo };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Color Train Game (U_) — Retro Japanese Low-Poly Tram, Wagons & Viaduct
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBTramLoco() {
  if (!hasGLB("tram_loco")) return null;
  const T = getAAAThree();
  const inst = instantiateGLB("tram_loco", { scale: 1.0 });
  if (!inst) return null;

  const { root, parts } = inst;
  const wheels = [];
  for (let i = 0; i < 8; i++) {
    if (parts[`Wheel${i}`]) wheels.push(parts[`Wheel${i}`]);
  }
  return {
    group: root,
    wheels,
    pantograph: parts.PantographPivot || null,
    headlight: parts.HeadlightMesh || null,
    puffOrigin: new T.Vector3(0.84, 2.68, 0),
    width: 3.0,
  };
}

export function createGLBTramWagon(bodyHex, accentHex, label, makeBadge, makeHighlightRing) {
  if (!hasGLB("tram_wagon")) return null;
  const T = getAAAThree();
  const inst = instantiateGLB("tram_wagon", {
    scale: 1.0,
    tintColor: bodyHex,
    tintSecondary: accentHex,
  });
  if (!inst) return null;

  const { root, parts } = inst;
  const wheels = [];
  for (let i = 0; i < 4; i++) {
    if (parts[`Wheel${i}`]) wheels.push(parts[`Wheel${i}`]);
  }

  let badgeMesh = null;
  if (label && makeBadge) {
    badgeMesh = makeBadge(label, bodyHex);
    badgeMesh.position.set(0, 0.90, 0.65);
    root.add(badgeMesh);
  }
  const highlightRing = makeHighlightRing();
  highlightRing.position.set(0, 1.56, 0.10);
  highlightRing.visible = false;
  root.add(highlightRing);

  const riderAnchor = new T.Group();
  riderAnchor.position.set(0, 1.38, 0.04);
  root.add(riderAnchor);

  return {
    group: root,
    wheels,
    riderAnchor,
    badgeMesh,
    highlightRing,
    width: 2.40,
  };
}

export function createGLBViaduct(length = 28, yPos = 0) {
  if (!hasGLB("viaduct_arch")) return null;
  const T = getAAAThree();
  const group = new T.Group();
  group.position.y = yPos;
  const span = 3.2;
  const count = Math.ceil(length / span) + 1;
  const startX = -((count - 1) * span) * 0.5;
  for (let i = 0; i < count; i++) {
    const seg = instantiateGLB("viaduct_arch", { scale: 1.0 });
    if (!seg) break;
    seg.root.position.x = startX + i * span;
    group.add(seg.root);
  }
  return group;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Xylophone (V_), Fireworks (H_) & FeedBear Kitchen (X_)
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBMusicNote(colorHex = 0xffcf56, scale = 1) {
  const inst = instantiateGLB("music_note", { scale, tintColor: colorHex });
  return inst ? inst.root : null;
}

export function createGLBXyloMallet() {
  const inst = instantiateGLB("xylo_mallet", { scale: 1.0 });
  return inst ? inst.root : null;
}

export function createGLBXyloBar(w, h, colorHex) {
  if (!hasGLB("xylo_bar")) return null;
  const inst = instantiateGLB("xylo_bar", {
    scale: [w, h, 1.0],
    tintColor: colorHex,
    cloneMaterials: true,
  });
  if (!inst) return null;
  const slabMesh = findFirstMesh(inst.root);
  return { root: inst.root, slab: slabMesh };
}

export function createGLBHoneyJar(scale = 0.95) {
  const inst = instantiateGLB("honey_jar", { scale });
  return inst ? inst.root : null;
}

export function createGLBFireworkPoolItem(kind) {
  const map = {
    star: "charm_star",
    flower: "charm_flower",
    bloom: "gem_crystal",
    splash: "charm_star",
  };
  const key = map[kind];
  if (!key || !hasGLB(key)) return null;
  const inst = instantiateGLB(key, {
    scale: kind === "splash" ? 1.15 : kind === "bloom" ? 0.55 : 0.72,
    cloneMaterials: true,
  });
  if (!inst) return null;
  const m = findFirstMesh(inst.root);
  const mat = m ? m.material : createAAAMaterial(0xffffff, { surface: "emissive", glow: 0.65 });
  if (mat) {
    mat.transparent = true;
    mat.depthWrite = false;
  }
  inst.root.visible = false;
  return { mesh: inst.root, mat };
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. 5yo Game: 3D Blocks Town (f_)
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBBlock(type, colorHex) {
  const keyMap = {
    cube: "block_cube",
    roof: "block_roof",
    cylinder: "block_tower",
    arch: "block_arch",
    tree: "tree_pine",
    star: "block_star",
  };
  const key = keyMap[type];
  if (!key || !hasGLB(key)) return null;
  const inst = instantiateGLB(key, {
    scale: type === "tree" ? 0.78 : 1.0,
    tintColor: type === "star" ? null : colorHex,
  });
  if (!inst) return null;
  if (type === "star" && inst.parts.SpinStar) {
    inst.parts.SpinStar.userData.spinStar = true;
  }
  return inst.root;
}

export function createGLBBlocksIsland(span = 8.4) {
  if (!hasGLB("blocks_island")) return null;
  const inst = instantiateGLB("blocks_island", { scale: span / 8.4 });
  return inst ? inst.root : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. 5yo Game: 3D Flipping Memory Island (m_)
//    Strictly preserves AGENTS.md card back-face plane formula!
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBMemoryCardShell(w, h, colorHex) {
  if (!hasGLB("memory_card")) return null;
  const inst = instantiateGLB("memory_card", {
    scale: [w / 2.0, 1.0, h / 2.0],
    tintColor: colorHex,
  });
  return inst ? inst.root : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. 5yo Game: 3D Rainbow Car (g_)
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBRainbowCar() {
  if (!hasGLB("rainbow_car")) return null;
  const inst = instantiateGLB("rainbow_car", { scale: 1.0 });
  if (!inst) return null;
  const { root, parts } = inst;
  const wheels = [];
  for (const name of ["WheelFL", "WheelFR", "WheelRL", "WheelRR"]) {
    if (parts[name]) wheels.push(parts[name]);
  }
  return {
    carGroup: root,
    carBodyGroup: parts.BodyPivot || root,
    wheels,
  };
}

export function createGLBDriverBarn() {
  const inst = instantiateGLB("driver_barn", { scale: 1.0 });
  return inst ? inst.root : null;
}

export function createGLBBoostRamp() {
  const inst = instantiateGLB("boost_ramp", { scale: 1.0 });
  return inst ? inst.root : null;
}

export function createGLBCollectStar(scale = 1.0) {
  const inst = instantiateGLB("charm_star", { scale: scale * 1.15, tintColor: 0xffd54a });
  return inst ? inst.root : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. 5yo Game: Gingerbread Cookie Runner (L_) — Full 3D Articulated Upgrade!
// ─────────────────────────────────────────────────────────────────────────────

export function createGLBGingerbreadRig(scale = 1) {
  if (!hasGLB("gingerbread")) return null;
  const T = getAAAThree();
  const inst = instantiateGLB("gingerbread", { scale: scale * 0.96 });
  if (!inst) return null;

  const { root, parts } = inst;
  const wrap = new T.Group();
  // Slight 3/4 turn toward +X running direction & camera (+Z) so kids see the expressive 3D face!
  // Shift down -0.82 because playerGroup sits at groundY + 0.82!
  root.rotation.y = Math.PI * 0.36;
  root.position.y = -0.82;
  wrap.add(root);

  const body = parts.BodyPivot || root;
  const head = parts.HeadPivot || null;
  const armL = parts.ArmL || null;
  const armR = parts.ArmR || null;
  const legL = parts.LegL || null;
  const legR = parts.LegR || null;
  const scarf1 = parts.Scarf1 || null;
  const scarf2 = parts.Scarf2 || null;

  const eyes = [];
  for (const tag of ["L", "R"]) {
    const openWrap = parts[`OpenEye${tag}`];
    const happyWrap = parts[`HappyEye${tag}`];
    const lidPivot = parts[`Lid${tag}`];
    if (openWrap && happyWrap && lidPivot) {
      happyWrap.visible = false;
      eyes.push({ openWrap, happyWrap, lidPivot });
    }
  }

  let runPhase = 0;
  let stepAccum = 0;
  let blinkTimer = 1.8;
  let blinkProg = -1;

  const lerp = (a, b, f) => a + (b - a) * f;

  return {
    group: wrap,
    updatePose(dt, opts = {}) {
      const cdt = Math.min(0.05, Math.max(0.001, dt));
      const {
        time = 0,
        speed = 5.5,
        grounded = true,
        velY = 0,
        sliding = false,
        hurt = false,
        excited = false,
        bonus = false,
        flipAngle = 0,
        finished = false,
      } = opts;

      const isSlide = !!sliding;
      const isJump = !grounded && !finished;
      const isHappy = !!(finished || excited || bonus);
      const k = Math.min(1, cdt * 16);

      // Blink & Happy Eye Switching
      let blinkAmt = 0;
      if (!isHappy && !hurt) {
        if (blinkProg >= 0) {
          blinkProg += cdt / 0.15;
          if (blinkProg >= 1) {
            blinkProg = -1;
            blinkTimer = 2.0 + Math.random() * 2.6;
          } else {
            blinkAmt = Math.sin(blinkProg * Math.PI);
          }
        } else {
          blinkTimer -= cdt;
          if (blinkTimer <= 0) blinkProg = 0;
        }
      }
      for (const e of eyes) {
        e.openWrap.visible = !isHappy;
        e.happyWrap.visible = isHappy;
        e.lidPivot.rotation.x = hurt ? -0.45 : -1.28 + blinkAmt * 1.55;
      }

      let footstep = false;
      let targetY = 0;
      let targetTilt = 0;
      let headTilt = 0;
      let aL = 0, aR = 0, lL = 0, lR = 0, s1 = 0, s2 = 0;

      if (finished) {
        // Victory Celebration Dance!
        targetY = Math.abs(Math.sin(time * 6)) * 0.14;
        targetTilt = Math.sin(time * 5) * 0.08;
        aL = -2.2 + Math.sin(time * 10) * 0.28;
        aR = -2.2 - Math.sin(time * 10) * 0.28;
        lL = Math.sin(time * 6) * 0.25;
        lR = -Math.sin(time * 6) * 0.25;
        s1 = 0.2 + Math.sin(time * 7) * 0.2;
        s2 = Math.sin(time * 7 - 1.0) * 0.25;
      } else if (hurt) {
        targetTilt = -0.32;
        headTilt = -0.18;
        aL = -1.35 + Math.sin(time * 26) * 0.55;
        aR = -1.25 - Math.sin(time * 26) * 0.55;
        lL = 0.52; lR = -0.42;
      } else if (isSlide) {
        // Sleek Low-Profile Baseball Slide Pose!
        targetY = -0.40;
        targetTilt = -1.05;
        headTilt = 0.55;
        aL = -0.9; aR = 0.85;
        lL = -0.5; lR = 0.35;
        s1 = 0.45 + Math.sin(runPhase * 2) * 0.12;
        s2 = 0.35 + Math.cos(runPhase * 2) * 0.18;
        runPhase += cdt * 10;
      } else if (isJump) {
        // Athletic Jump / Double-Jump Midair Tuck!
        targetY = 0.06;
        targetTilt = velY > 0 ? 0.16 : -0.08;
        headTilt = -0.10;
        aL = -1.25; aR = -1.05;
        lL = 0.72; lR = -0.52;
        s1 = 0.55 + Math.sin(runPhase * 2.2) * 0.18;
        s2 = 0.42 + Math.sin(runPhase * 2.2 - 1.0) * 0.22;
        runPhase += cdt * 12;
      } else {
        // Joyful 60fps 3D Pumping Run Cycle!
        const freq = Math.max(7.2, speed * 1.5);
        runPhase += cdt * freq;
        stepAccum += cdt * freq;
        if (stepAccum >= Math.PI) {
          stepAccum -= Math.PI;
          footstep = true;
        }
        const sw = Math.sin(runPhase);
        const bounce = Math.abs(Math.cos(runPhase));
        lL = sw * 0.95;
        lR = -sw * 0.95;
        aL = -sw * 0.85;
        aR = sw * 0.85;
        targetY = bounce * 0.14;
        targetTilt = excited ? 0.28 : 0.15 + bounce * 0.04;
        headTilt = -0.06 + Math.sin(runPhase * 2) * 0.05;
        s1 = 0.25 + Math.sin(runPhase * 1.5) * 0.18;
        s2 = 0.20 + Math.sin(runPhase * 1.5 - 1.1) * 0.26;
      }

      body.position.y = lerp(body.position.y, targetY, k);
      wrap.rotation.z = Math.abs(flipAngle) > 0.01 ? flipAngle : lerp(wrap.rotation.z, -targetTilt, k);
      if (head) head.rotation.x = lerp(head.rotation.x, headTilt, k);
      if (legL) legL.rotation.x = lerp(legL.rotation.x, lL, k * 1.2);
      if (legR) legR.rotation.x = lerp(legR.rotation.x, lR, k * 1.2);
      if (armL) armL.rotation.x = lerp(armL.rotation.x, aL, k * 1.2);
      if (armR) armR.rotation.x = lerp(armR.rotation.x, aR, k * 1.2);
      if (scarf1) scarf1.rotation.x = lerp(scarf1.rotation.x, s1, k);
      if (scarf2) scarf2.rotation.x = lerp(scarf2.rotation.x, s2, k);

      return { footstep };
    },
    dispose() {},
  };
}

export function createGLBRunnerObstacle(type) {
  const keyMap = {
    low_cane: "obs_cane",
    tall_cake: "obs_cake",
    high_arch: "obs_arch",
    platform: "obs_platform",
  };
  const key = keyMap[type];
  if (!key || !hasGLB(key)) return null;
  const inst = instantiateGLB(key, { scale: 1.0 });
  return inst ? inst.root : null;
}

export function createGLBRunnerCollectible(type, colorHex) {
  if (type === "jelly" || type === "bear_jelly" || type === "big_jelly") {
    const inst = instantiateGLB("gummy_bear", {
      scale: type === "big_jelly" ? 1.12 : 0.78,
      tintColor: colorHex || 0xff7fa8,
    });
    return inst ? inst.root : null;
  }
  if (type === "potion") {
    const inst = instantiateGLB("potion", { scale: 0.95 });
    return inst ? inst.root : null;
  }
  if (type === "giant" || type === "dash" || type === "magnet") {
    const col = type === "giant" ? 0xffc83d : type === "dash" ? 0x62d4ff : 0xff6b9d;
    const inst = instantiateGLB("charm_star", { scale: 0.92, tintColor: col });
    return inst ? inst.root : null;
  }
  return null;
}

export function createGLBCandyHouse(scale = 1.0) {
  const inst = instantiateGLB("candy_house", { scale });
  return inst ? inst.root : null;
}
