/**
 * KidsGames v12.0 — Remaining 4 Studio Ghibli 3D Toddler Worlds (Completely Redesigned)
 *   6. peekaboo  — 《森林樹洞捉迷藏》 3D Woodland Courtyard Exploration (game_peekaboo/*.glb)
 *   7. fireworks — 《星夜飛船煙火祭》 Starry Night Harbor Festival (game_fireworks/*.glb)
 *   8. xylophone — 《風之谷流水竹琴》 Valley Bamboo Water-Chime Orchestra (game_xylophone/*.glb)
 *   9. feedbear  — 《森林烘焙坊》 Woodland Bakery Tea-Party (game_feedbear/*.glb)
 *
 * STRICT ZERO-SHARING: Each scene loads ONLY from its own isolated `assets/models/game_<key>/` folder!
 */

import {
  getGhibliThree,
  createGhibliSky,
  createGhibliCelMaterial,
  createGhibliBadge,
  createGhibliBurstPool,
  getSharedGhibliGeo,
} from "../ghibli-npr.js";
import { instantiateSceneGLB } from "../glb-loader.js";
import {
  createTimerPool,
  fitGhibliCamera,
  createRayHelper,
  bindWindowPointer,
  createCharRigState,
  triggerCharJoy,
  tickCharRig,
  createGhibliHUD,
} from "./common.js";

// ═════════════════════════════════════════════════════════════════════════════
// 6. PEEKABOO — 《森林樹洞捉迷藏》 Full 3D Woodland Courtyard Exploration
// ═════════════════════════════════════════════════════════════════════════════

const HIDEOUTS = [
  { id: "hide_hollow",    name: "橡樹樹洞",   x: -2.85, z: -1.15, openType: "door" },
  { id: "hide_mailbox",   name: "紅色信箱",   x:  0.00, z: -1.65, openType: "flap" },
  { id: "hide_hydrangea", name: "繡球花叢",   x:  2.85, z: -1.15, openType: "bush" },
  { id: "hide_basket",    name: "野餐藤籃",   x: -2.15, z:  1.05, openType: "lid" },
  { id: "hide_toadstool", name: "大紅蘑菇",   x:  0.00, z:  0.85, openType: "cap" },
  { id: "hide_mill",      name: "溪畔水車屋", x:  2.25, z:  1.05, openType: "door" },
];

const CRITTERS = [
  { id: "critter_squirrel", name: "橡果小松鼠" },
  { id: "critter_fox",      name: "綠領巾小狐狸" },
  { id: "critter_owl",      name: "森林貓頭鷹" },
  { id: "critter_hedgehog", name: "莓果小刺蝟" },
  { id: "critter_deer",     name: "梅花小鹿" },
  { id: "critter_frogking", name: "青蛙國王" },
];

export function createPeekabooScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 130);
  scene.add(createGhibliSky("summer", 76, 54, -18));

  const world = new T.Group();
  scene.add(world);

  const yard = instantiateSceneGLB("peekaboo", "woodland_yard");
  if (yard) world.add(yard.root);

  const spots = [];
  for (const def of HIDEOUTS) {
    const inst = instantiateSceneGLB("peekaboo", def.id);
    const grp = new T.Group();
    grp.position.set(def.x, 0.0, def.z);
    if (inst) {
      inst.root.scale.setScalar(0.95);
      grp.add(inst.root);
    }
    const spot = {
      def,
      grp,
      parts: inst?.parts || {},
      openAmt: 0,
      targetOpen: 0,
      wiggle: 0,
    };
    grp.userData.hideSpot = spot;
    world.add(grp);
    spots.push(spot);
  }

  const critterHolder = new T.Group();
  world.add(critterHolder);

  const burstPool = createGhibliBurstPool(scene, 48);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🌳 森林樹洞捉迷藏", subtitle: "點點看，小動物躲在哪裡？", topRight: "★ 0" });

  let foundCount = 0;
  let secretIdx = 0;
  let activeCritter = null;
  let activeRig = null;
  let roundLocked = false;
  let zoomSpot = null;

  // Base camera pose saved for smooth zoom-in/out
  const baseCamPos = new T.Vector3();
  const baseLookAt = new T.Vector3(0, 0.65, 0);
  const curLookAt = new T.Vector3(0, 0.65, 0);

  function startRound() {
    while (critterHolder.children.length) critterHolder.remove(critterHolder.children[0]);
    for (const s of spots) {
      s.targetOpen = 0;
      s.wiggle = 0;
    }
    roundLocked = false;
    zoomSpot = null;

    secretIdx = Math.floor(Math.random() * spots.length);
    const crDef = CRITTERS[foundCount % CRITTERS.length];
    const crInst = instantiateSceneGLB("peekaboo", crDef.id);
    const sp = spots[secretIdx];

    if (crInst) {
      crInst.root.position.set(sp.def.x, 0.02, sp.def.z + 0.08);
      crInst.root.scale.setScalar(0.01);
      crInst.root.visible = false;
      critterHolder.add(crInst.root);
      activeCritter = { def: crDef, inst: crInst, spot: sp, reveal: 0 };
      activeRig = createCharRigState(crInst, { baseY: 0.02 });
    }
    hud.setSubtitle(`找找看「${crDef.name}」躲在哪裡？`);
  }

  startRound();

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      if (roundLocked) return;
      const hits = ray.pick(e.clientX, e.clientY, spots.map((s) => s.grp));
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.hideSpot) o = o.parent;
      if (!o) return;
      const spot = o.userData.hideSpot;
      const idx = spots.indexOf(spot);

      if (idx === secretIdx && activeCritter) {
        roundLocked = true;
        spot.targetOpen = 1;
        zoomSpot = spot;
        foundCount++;
        hud.setBadge(`★ ${foundCount}`);
        activeCritter.inst.root.visible = true;
        activeCritter.reveal = 1;
        triggerCharJoy(activeRig, 2.2, 4.6);
        audio?.playPeekaboo?.();
        audio?.playGiggle?.();
        burstPool.burst(spot.def.x, 1.25, spot.def.z + 0.4, 24, 0xFFE680);
        hud.showToast(`🎉 哇！找到${activeCritter.def.name}囉！`, 1800);
        timers.after(() => startRound(), 2300);
      } else {
        spot.targetOpen = 1;
        spot.wiggle = 0.55;
        audio?.playSoftTap?.();
        hud.showToast(`${spot.def.name}裡沒有喔，再找找！`, 950);
        timers.after(() => {
          if (!roundLocked) spot.targetOpen = 0;
        }, 900);
      }
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 9.4 : 9.8,
      worldH: h > w ? 7.8 : 5.8,
      targetX: 0,
      targetY: 0.65,
      targetZ: 0.0,
      elevDeg: h > w ? 25 : 21,
      minDist: 8.0,
      maxDist: 22.0,
    });
    baseCamPos.copy(camera.position);
    baseLookAt.set(0, 0.65, 0);
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  let hintClock = 0;
  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      hintClock += dt;
      // Playful periodic wiggle cue on the secret hiding spot!
      if (!roundLocked && hintClock > 2.4) {
        hintClock = 0;
        const sp = spots[secretIdx];
        if (sp) {
          sp.wiggle = 0.72;
          burstPool.burst(sp.def.x, 1.35, sp.def.z + 0.3, 5, 0xFFF5B8);
        }
      }

      for (const s of spots) {
        s.openAmt += (s.targetOpen - s.openAmt) * Math.min(1, dt * 8.5);
        if (s.wiggle > 0) {
          s.wiggle = Math.max(0, s.wiggle - dt);
          s.grp.rotation.z = Math.sin(s.wiggle * 28) * 0.10;
        } else {
          s.grp.rotation.z = 0;
        }
        // Waterwheel always turns gently on the creek mill!
        if (s.parts.WheelPivot) s.parts.WheelPivot.rotation.x -= dt * 1.6;
        // Articulated hideout opening animations
        const a = s.openAmt;
        if (s.def.openType === "door" && s.parts.DoorPivot) s.parts.DoorPivot.rotation.y = -a * 1.85;
        else if (s.def.openType === "flap" && s.parts.LidPivot) s.parts.LidPivot.rotation.x = a * 1.45;
        else if (s.def.openType === "lid" && s.parts.LidPivot) s.parts.LidPivot.rotation.x = -a * 1.55;
        else if (s.def.openType === "cap" && s.parts.CapPivot) {
          s.parts.CapPivot.position.y = 0.88 + a * 0.68;
          s.parts.CapPivot.rotation.z = a * 0.35;
        } else if (s.def.openType === "bush") {
          if (s.parts.PartLPivot) s.parts.PartLPivot.position.x = -0.34 - a * 0.55;
          if (s.parts.PartRPivot) s.parts.PartRPivot.position.x = 0.34 + a * 0.55;
        }
      }

      if (activeCritter && activeCritter.reveal > 0) {
        const r = activeCritter.inst.root;
        const sp = activeCritter.spot;
        const targetS = 1.05;
        const ns = r.scale.x + (targetS - r.scale.x) * Math.min(1, dt * 9);
        r.scale.setScalar(ns);
        r.position.z += (sp.def.z + 0.88 - r.position.z) * Math.min(1, dt * 7);
        tickCharRig(activeRig, dt, t);
      }

      // Smooth cinematic zoom-in to revealed critter!
      const goalCam = zoomSpot
        ? new T.Vector3(zoomSpot.def.x * 0.72, 2.25, zoomSpot.def.z + 4.35)
        : baseCamPos;
      const goalLook = zoomSpot
        ? new T.Vector3(zoomSpot.def.x, 0.72, zoomSpot.def.z + 0.55)
        : baseLookAt;
      camera.position.lerp(goalCam, Math.min(1, dt * 4.5));
      curLookAt.lerp(goalLook, Math.min(1, dt * 5.0));
      camera.lookAt(curLookAt);

      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      hud.cleanup();
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// 7. FIREWORKS — 《星夜飛船煙火祭》 Starry Night Harbor Festival
// ═════════════════════════════════════════════════════════════════════════════

export function createFireworksScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(44, ctx.width / Math.max(1, ctx.height), 0.1, 140);
  scene.add(createGhibliSky("night", 78, 56, -18));

  const world = new T.Group();
  scene.add(world);

  const harbor = instantiateSceneGLB("fireworks", "harbor_town");
  if (harbor) world.add(harbor.root);

  const moon = instantiateSceneGLB("fireworks", "crescent_moon");
  if (moon) {
    moon.root.position.set(-2.95, 2.75, -3.2);
    moon.root.scale.setScalar(0.95);
    moon.root.userData.fwSpecial = "moon";
    world.add(moon.root);
  }

  const airship = instantiateSceneGLB("fireworks", "night_airship");
  let shipProp = null;
  if (airship) {
    airship.root.position.set(2.4, 2.1, -2.5);
    airship.root.scale.setScalar(0.92);
    airship.root.userData.fwSpecial = "airship";
    shipProp = airship.parts.PropPivot || null;
    world.add(airship.root);
  }

  const burstPool = createGhibliBurstPool(scene, 72);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🎆 星夜飛船煙火祭", subtitle: "點擊夜空施放煙火與祈福天燈！", topRight: "✨ 0" });

  let mode = "firework"; // firework | lantern
  let count = 0;
  let moonSpin = 0;
  const lanterns = [];
  const blooms = [];
  const FW_COLORS = [0xFF7B94, 0xFFE266, 0x7CE6FF, 0x8CE884, 0xC69CFF, 0xFFAE54];

  function launchFirework(x, y) {
    const col = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
    const inst = instantiateSceneGLB("fireworks", "fw_burst", { tintColor: col, cloneMaterials: true });
    if (inst) {
      inst.root.position.set(x, y, -0.8);
      inst.root.scale.setScalar(0.08);
      world.add(inst.root);
      blooms.push({ root: inst.root, life: 0, maxLife: 1.15, targetScale: 1.45 + Math.random() * 0.65, spin: (Math.random() - 0.5) * 2.4 });
    }
    burstPool.burst(x, y, -0.4, 20, col);
    count++;
    hud.setBadge(`✨ ${count}`);
    audio?.playFirework?.();
  }

  function launchLantern(x, y) {
    const col = Math.random() < 0.5 ? 0xFFB04C : 0xFF8872;
    const inst = instantiateSceneGLB("fireworks", "sky_lantern", { tintColor: col, cloneMaterials: true });
    if (!inst) return;
    inst.root.position.set(x, Math.min(y, 1.0), -1.0 + (Math.random() - 0.5) * 1.2);
    inst.root.scale.setScalar(0.82);
    world.add(inst.root);
    lanterns.push({ root: inst.root, baseX: x, vy: 0.48 + Math.random() * 0.30, ph: Math.random() * 6.28 });
    count++;
    hud.setBadge(`✨ ${count}`);
    audio?.playSparkleNote?.(0.3 + Math.random() * 0.6);
    if (lanterns.length > 14) {
      const old = lanterns.shift();
      world.remove(old.root);
    }
  }

  function triggerFinale() {
    hud.showToast("🎆 港灣盛大煙火大秀！", 1600);
    for (let i = 0; i < 6; i++) {
      timers.after(() => {
        launchFirework((Math.random() - 0.5) * 6.6, 0.8 + Math.random() * 2.4);
        if (i % 2 === 0) launchLantern((Math.random() - 0.5) * 5.2, -1.2);
      }, i * 240);
    }
  }

  const btnFw = hud.addButton("🎆 絢麗煙火", () => {
    mode = "firework";
    btnFw.style.background = "#FFE078";
    btnLt.style.background = "#FFFDF5";
    audio?.playSoftTap?.();
  }, { active: true });
  const btnLt = hud.addButton("🏮 祈福天燈", () => {
    mode = "lantern";
    btnLt.style.background = "#FFE078";
    btnFw.style.background = "#FFFDF5";
    audio?.playSoftTap?.();
  });
  hud.addButton("✨ 煙火大秀！", () => triggerFinale(), { bg: "#FFD6E2" });

  // Seed 3 floating sky lanterns right on entry for instant Ghibli wonder!
  for (let i = 0; i < 3; i++) launchLantern(-2.2 + i * 2.2, -0.6 + i * 0.5);

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const specials = [];
      if (moon) specials.push(moon.root);
      if (airship) specials.push(airship.root);
      const hits = ray.pick(e.clientX, e.clientY, specials);
      if (hits.length) {
        let o = hits[0].object;
        while (o && !o.userData.fwSpecial) o = o.parent;
        if (o?.userData.fwSpecial === "moon") {
          moonSpin = Math.PI * 2;
          audio?.playCelebrate?.();
          burstPool.burst(-2.95, 2.75, -2.5, 18, 0xFFE684);
          hud.showToast("🌙 月亮婆婆晚安！", 1100);
          return;
        }
        if (o?.userData.fwSpecial === "airship") {
          triggerFinale();
          return;
        }
      }
      const pt = ray.intersectZ(e.clientX, e.clientY, -0.8);
      if (!pt) return;
      const fx = Math.max(-4.8, Math.min(4.8, pt.x));
      const fy = Math.max(-0.5, Math.min(3.8, pt.y));
      if (mode === "lantern") launchLantern(fx, fy);
      else launchFirework(fx, fy);
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 9.2 : 11.0,
      worldH: h > w ? 7.8 : 6.0,
      targetX: 0,
      targetY: 0.75,
      targetZ: -1.2,
      elevDeg: 4,
      minDist: 8.6,
      maxDist: 22.0,
    });
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      if (airship) {
        airship.root.position.x -= dt * 0.62;
        if (airship.root.position.x < -6.8) airship.root.position.x = 6.8;
        airship.root.position.y = 2.15 + Math.sin(t * 1.2) * 0.22;
        if (shipProp) shipProp.rotation.x += dt * 10;
      }
      if (moon) {
        if (moonSpin > 0) {
          const d = Math.min(moonSpin, dt * 7);
          moonSpin -= d;
          moon.root.rotation.z += d;
        } else {
          moon.root.rotation.z = Math.sin(t * 1.1) * 0.10;
        }
      }
      for (let i = lanterns.length - 1; i >= 0; i--) {
        const l = lanterns[i];
        l.root.position.y += l.vy * dt;
        l.root.position.x = l.baseX + Math.sin(t * 1.3 + l.ph) * 0.28;
        l.root.rotation.y += dt * 0.5;
        if (l.root.position.y > 5.4) {
          l.root.position.y = -1.6;
        }
      }
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.life += dt;
        const p = b.life / b.maxLife;
        if (p >= 1) {
          world.remove(b.root);
          blooms.splice(i, 1);
          continue;
        }
        const s = p < 0.35 ? (p / 0.35) * b.targetScale : b.targetScale * (1 - (p - 0.35) / 0.65);
        b.root.scale.setScalar(Math.max(0.01, s));
        b.root.rotation.z += b.spin * dt;
      }
      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      hud.cleanup();
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// 8. XYLOPHONE — 《風之谷流水竹琴》 Valley Bamboo Water-Chime Orchestra
//    STRICT AGENTS.md §4: Full C-Major 8 Notes (Do Re Mi Fa Sol La Si Do)!
// ═════════════════════════════════════════════════════════════════════════════

const CHIME_NOTES = [
  { name: "Do",  freq: 523.25, color: 0xE85A52, len: 1.16 },
  { name: "Re",  freq: 587.33, color: 0xF29444, len: 1.10 },
  { name: "Mi",  freq: 659.25, color: 0xF5D048, len: 1.04 },
  { name: "Fa",  freq: 698.46, color: 0x64C466, len: 0.98 },
  { name: "Sol", freq: 783.99, color: 0x48B8C8, len: 0.92 },
  { name: "La",  freq: 880.00, color: 0x568AE6, len: 0.86 },
  { name: "Si",  freq: 987.77, color: 0x9B72E2, len: 0.80 },
  { name: "Do'", freq: 1046.5, color: 0xF278A8, len: 0.74 },
];

const SONGS = {
  free: { name: "🎵 自由彈奏", notes: [] },
  star: { name: "⭐ 小星星", notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
  bee:  { name: "🐝 小蜜蜂", notes: [4, 2, 2, 3, 1, 1, 0, 1, 2, 3, 4, 4, 4] },
  fly:  { name: "🦋 蝴蝶飛", notes: [4, 2, 2, 3, 1, 1, 0, 2, 4, 4, 2] },
};

export function createXylophoneScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 130);
  scene.add(createGhibliSky("forest", 76, 54, -18));

  const world = new T.Group();
  scene.add(world);

  const stage = instantiateSceneGLB("xylophone", "stream_stage");
  if (stage) world.add(stage.root);

  const bars = [];
  const spacing = 0.98;
  const startX = -((CHIME_NOTES.length - 1) * spacing) * 0.5;
  const ringGeo = getSharedGhibliGeo("xyl_guide", () => new T.TorusGeometry(0.46, 0.055, 8, 20));
  const guideMat = createGhibliCelMaterial(0xFFE666, { surface: "cel_emissive", glow: 0.92 });
  const guideRing = new T.Mesh(ringGeo, guideMat);
  guideRing.rotation.x = Math.PI * 0.5;
  guideRing.visible = false;
  world.add(guideRing);

  CHIME_NOTES.forEach((n, idx) => {
    const x = startX + idx * spacing;
    const inst = instantiateSceneGLB("xylophone", "bamboo_key", { tintColor: n.color, cloneMaterials: true });
    const grp = new T.Group();
    grp.position.set(x, 0.25, 0);
    if (inst) {
      inst.root.scale.set(1.0, 1.0, n.len);
      grp.add(inst.root);
    }
    const badge = createGhibliBadge(n.name, { w: 120, h: 64, worldW: 0.72, worldH: 0.36, fontSize: 34 });
    badge.position.set(0, 0.52, n.len * 0.72);
    badge.rotation.x = -0.45;
    grp.add(badge);

    const bar = { idx, note: n, x, grp, bounce: 0, glowMats: [] };
    grp.traverse((ch) => {
      if (ch.isMesh && ch.material && ch.material.uniforms?.uGlow) bar.glowMats.push(ch.material);
    });
    grp.userData.bambooBar = bar;
    world.add(grp);
    bars.push(bar);
  });

  // Singing Cobalt Songbird perched behind the bamboo keys!
  const birdInst = instantiateSceneGLB("xylophone", "songbird");
  let birdRig = null;
  let birdTargetX = 0;
  if (birdInst) {
    birdInst.root.position.set(0, 0.72, -1.35);
    birdInst.root.scale.setScalar(1.08);
    world.add(birdInst.root);
    birdRig = createCharRigState(birdInst, { baseY: 0.72 });
  }

  // Articulated Wooden Mallet swinging to hit tapped keys!
  const malletInst = instantiateSceneGLB("xylophone", "wood_hammer");
  let malletPivot = null;
  let malletTargetX = 0;
  let malletStrike = 0;
  if (malletInst) {
    malletInst.root.position.set(0, 1.25, 1.35);
    malletPivot = malletInst.parts.MalletPivot || malletInst.root;
    world.add(malletInst.root);
  }

  const floatingNotes = [];
  const burstPool = createGhibliBurstPool(scene, 48);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🎋 風之谷流水竹琴", subtitle: "輕點八音竹管，和小藍鳥一起演奏！" });

  let songKey = "free";
  let songStep = 0;
  const songButtons = {};

  function selectSong(k) {
    songKey = k;
    songStep = 0;
    for (const [id, b] of Object.entries(songButtons)) {
      b.style.background = id === k ? "#FFE078" : "#FFFDF5";
    }
    const s = SONGS[k];
    if (s.notes.length > 0) {
      const targetBar = bars[s.notes[0]];
      guideRing.position.set(targetBar.x, 0.68, 0);
      guideRing.visible = true;
      hud.setSubtitle(`跟著金色光圈彈「${s.name}」！`);
    } else {
      guideRing.visible = false;
      hud.setSubtitle("自由敲擊 C 大調 8 個竹管音階！");
    }
    audio?.playSoftTap?.();
  }

  for (const [k, s] of Object.entries(SONGS)) {
    songButtons[k] = hud.addButton(s.name, () => selectSong(k), { active: k === "free", compact: true });
  }

  function strikeBar(bar) {
    bar.bounce = 1.0;
    malletTargetX = bar.x;
    malletStrike = 1.0;
    birdTargetX = bar.x;
    if (birdRig) triggerCharJoy(birdRig, 0.9, 3.6);
    audio?.playMarimba?.(bar.note.freq, 0.36, 0.65);
    audio?.playCelesta?.(bar.note.freq * 2, 0.14, 0.55);
    burstPool.burst(bar.x, 0.65, 0, 10, bar.note.color);

    const nInst = instantiateSceneGLB("xylophone", "chime_note", { tintColor: bar.note.color, cloneMaterials: true });
    if (nInst) {
      nInst.root.position.set(bar.x, 0.85, 0);
      nInst.root.scale.setScalar(0.68);
      world.add(nInst.root);
      floatingNotes.push({ root: nInst.root, life: 0, maxLife: 1.1 });
    }

    const s = SONGS[songKey];
    if (s.notes.length > 0 && bar.idx === s.notes[songStep]) {
      songStep++;
      if (songStep >= s.notes.length) {
        guideRing.visible = false;
        timers.after(() => {
          audio?.playCelebrate?.();
          if (birdRig) triggerCharJoy(birdRig, 1.8, 5.2);
          burstPool.burst(0, 1.6, 0, 26, 0xFFE680);
          hud.showToast(`🎶 「${s.name}」演奏大成功！`, 1600);
          songStep = 0;
          timers.after(() => {
            if (SONGS[songKey].notes.length > 0) {
              guideRing.position.set(bars[SONGS[songKey].notes[0]].x, 0.68, 0);
              guideRing.visible = true;
            }
          }, 1500);
        }, 280);
      } else {
        const nextBar = bars[s.notes[songStep]];
        guideRing.position.set(nextBar.x, 0.68, 0);
      }
    }
  }

  let isSwiping = false;
  let lastSwipedBar = null;
  const ray = createRayHelper(camera, ctx.domElement);
  const pickBar = (clientX, clientY) => {
    const hits = ray.pick(clientX, clientY, bars.map((b) => b.grp));
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.bambooBar) o = o.parent;
    return o?.userData.bambooBar || null;
  };

  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      isSwiping = true;
      const bar = pickBar(e.clientX, e.clientY);
      lastSwipedBar = bar;
      if (bar) strikeBar(bar);
    },
    onMove(e) {
      if (!isSwiping) return;
      const bar = pickBar(e.clientX, e.clientY);
      if (bar && bar !== lastSwipedBar) {
        lastSwipedBar = bar;
        strikeBar(bar);
      }
    },
    onUp() {
      isSwiping = false;
      lastSwipedBar = null;
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 9.6 : 9.8,
      worldH: h > w ? 6.6 : 5.2,
      targetX: 0,
      targetY: 0.35,
      targetZ: 0.15,
      elevDeg: h > w ? 38 : 30,
      minDist: 7.6,
      maxDist: 24.0,
    });
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      if (guideRing.visible) {
        guideRing.position.y = 0.72 + Math.sin(t * 5.2) * 0.12;
        guideRing.scale.setScalar(1 + Math.sin(t * 5.2) * 0.10);
      }
      for (const b of bars) {
        if (b.bounce > 0) {
          b.bounce = Math.max(0, b.bounce - dt * 3.8);
          b.grp.position.y = 0.25 - Math.sin(b.bounce * Math.PI) * 0.18;
          for (const m of b.glowMats) m.uniforms.uGlow.value = b.bounce * 0.85;
        } else {
          b.grp.position.y = 0.25;
        }
      }
      if (birdInst && birdRig) {
        birdInst.root.position.x += (birdTargetX - birdInst.root.position.x) * Math.min(1, dt * 8);
        tickCharRig(birdRig, dt, t);
      }
      if (malletInst && malletPivot) {
        malletInst.root.position.x += (malletTargetX - malletInst.root.position.x) * Math.min(1, dt * 15);
        if (malletStrike > 0) malletStrike = Math.max(0, malletStrike - dt * 5.5);
        malletPivot.rotation.x = -0.35 - Math.sin(malletStrike * Math.PI) * 0.72;
      }
      for (let i = floatingNotes.length - 1; i >= 0; i--) {
        const fn = floatingNotes[i];
        fn.life += dt;
        const p = fn.life / fn.maxLife;
        if (p >= 1) {
          world.remove(fn.root);
          floatingNotes.splice(i, 1);
          continue;
        }
        fn.root.position.y += dt * 1.9;
        fn.root.rotation.y += dt * 2.5;
        fn.root.scale.setScalar(Math.max(0.01, 0.68 * (1 - p * 0.7)));
      }
      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      hud.cleanup();
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// 9. FEEDBEAR — 《森林烘焙坊》 Woodland Bakery Tea-Party
// ═════════════════════════════════════════════════════════════════════════════

const BAKERY_DISHES = [
  { id: "dish_toast",     name: "拉普達荷包蛋吐司", emoji: "🍳" },
  { id: "dish_pudding",   name: "焦糖鮮奶布丁",     emoji: "🍮" },
  { id: "dish_shortcake", name: "草莓鮮奶油蛋糕",   emoji: "🍰" },
  { id: "dish_dorayaki",  name: "紅豆銅鑼燒",       emoji: "🥞" },
  { id: "dish_croissant", name: "奶油可頌麵包",     emoji: "🥐" },
  { id: "dish_onigiri",   name: "白龍海苔飯糰",     emoji: "🍙" },
];

export function createFeedbearScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 130);
  scene.add(createGhibliSky("bakery", 74, 52, -16));

  const world = new T.Group();
  scene.add(world);

  const counter = instantiateSceneGLB("feedbear", "bakery_counter");
  if (counter) world.add(counter.root);

  const bearInst = instantiateSceneGLB("feedbear", "baker_bear");
  let bearRig = null;
  let jawPivot = null;
  if (bearInst) {
    bearInst.root.position.set(0, 0.0, -0.45);
    bearInst.root.scale.setScalar(1.25);
    world.add(bearInst.root);
    bearRig = createCharRigState(bearInst, { baseY: 0.0 });
    jawPivot = bearInst.parts.JawPivot || null;
  }

  const burstPool = createGhibliBurstPool(scene, 48);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🥐 森林烘焙坊", subtitle: "拖曳或點擊美味點心餵給麵包熊！", topRight: "🍽️ 0" });

  const dishGroup = new T.Group();
  world.add(dishGroup);

  const slotXs = [-2.55, -1.53, -0.51, 0.51, 1.53, 2.55];
  const dishes = [];
  let fedCount = 0;
  let cravingIdx = Math.floor(Math.random() * BAKERY_DISHES.length);
  let chewTimer = 0;
  let dragging = null;
  let dragStart = 0;
  let dragXY = { x: 0, y: 0 };

  function updateCravingHint() {
    const cr = BAKERY_DISHES[cravingIdx];
    hud.setSubtitle(`麵包熊想吃：${cr.emoji} ${cr.name}！`);
  }

  function spawnDishAt(slotIdx, def) {
    const inst = instantiateSceneGLB("feedbear", def.id);
    const grp = new T.Group();
    const x = slotXs[slotIdx];
    const y = 0.12;
    const z = 1.48;
    grp.position.set(x, y, z);
    grp.scale.setScalar(0.88);
    if (inst) grp.add(inst.root);
    const d = { slotIdx, def, grp, homeX: x, homeY: y, homeZ: z, feeding: false, popIn: 0 };
    grp.userData.dishItem = d;
    dishGroup.add(grp);
    dishes[slotIdx] = d;
  }

  BAKERY_DISHES.forEach((def, idx) => spawnDishAt(idx, def));
  updateCravingHint();

  function eatDish(d) {
    if (!d || d.eaten) return;
    d.eaten = true;
    d.feeding = false;
    dishGroup.remove(d.grp);

    fedCount++;
    hud.setBadge(`🍽️ ${fedCount}`);
    chewTimer = 1.15;
    audio?.playChomp?.();
    if (bearRig) triggerCharJoy(bearRig, 1.45, 2.2);

    const isCraving = d.def.id === BAKERY_DISHES[cravingIdx].id;
    burstPool.burst(0, 1.75, 0.45, isCraving ? 26 : 16, isCraving ? 0xFF88A4 : 0xFFE680);
    if (isCraving) {
      audio?.playCelebrate?.();
      hud.showToast(`💖 太棒了！最愛吃的${d.def.name}！`, 1450);
      cravingIdx = (cravingIdx + 1 + Math.floor(Math.random() * 4)) % BAKERY_DISHES.length;
      updateCravingHint();
    } else {
      hud.showToast(`😋 好好吃的${d.def.name}！`, 1150);
    }

    // Fresh dish bakes back onto the counter cleanly!
    timers.after(() => spawnDishAt(d.slotIdx, d.def), 850);
  }

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const active = dishes.filter((d) => d && !d.eaten && !d.feeding).map((d) => d.grp);
      const hits = ray.pick(e.clientX, e.clientY, active);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.dishItem) o = o.parent;
      if (!o || o.userData.dishItem.eaten) return;
      dragging = o.userData.dishItem;
      dragStart = performance.now();
      dragXY = { x: e.clientX, y: e.clientY };
      dragging.grp.scale.setScalar(1.06);
      audio?.playSoftTap?.();
    },
    onMove(e) {
      if (!dragging) return;
      const pt = ray.intersectZ(e.clientX, e.clientY, 0.72);
      if (pt) {
        dragging.grp.position.set(
          Math.max(-3.6, Math.min(3.6, pt.x)),
          Math.max(0.15, Math.min(2.85, pt.y)),
          0.72
        );
      }
    },
    onUp(e) {
      if (!dragging) return;
      const d = dragging;
      dragging = null;
      const dtMs = performance.now() - dragStart;
      const moved = Math.hypot(e.clientX - dragXY.x, e.clientY - dragXY.y);
      // Toddler-friendly quick tap flies dish straight to Baker Bear's mouth!
      if (dtMs < 320 && moved < 22) {
        d.feeding = true;
        audio?.playSparkleNote?.(0.75);
        return;
      }
      if (Math.hypot(d.grp.position.x, d.grp.position.y - 1.75) < 1.35) {
        eatDish(d);
      } else {
        d.grp.scale.setScalar(0.88);
        audio?.playBoing?.(0.9);
      }
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 8.6 : 9.2,
      worldH: h > w ? 6.6 : 5.2,
      targetX: 0,
      targetY: 1.15,
      targetZ: 0.35,
      elevDeg: 14,
      minDist: 7.6,
      maxDist: 22.0,
    });
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      tickCharRig(bearRig, dt, t);

      // Expressive Baker Bear Jaw animation (wide open anticipation + rhythmic munching!)
      let mouthOpen = 0;
      if (chewTimer > 0) {
        chewTimer = Math.max(0, chewTimer - dt);
        mouthOpen = Math.abs(Math.sin(chewTimer * 18)) * 0.45;
      } else if (dragging) {
        const dist = Math.hypot(dragging.grp.position.x, dragging.grp.position.y - 1.75);
        mouthOpen = Math.max(0, Math.min(0.62, (2.4 - dist) * 0.35));
      } else if (dishes.some((d) => d && d.feeding)) {
        mouthOpen = 0.56;
      }
      if (jawPivot) {
        jawPivot.rotation.x += (mouthOpen - jawPivot.rotation.x) * Math.min(1, dt * 14);
      }

      for (const d of dishes) {
        if (!d || d.eaten || d === dragging) continue;
        if (d.popIn < 1) {
          d.popIn = Math.min(1, d.popIn + dt * 4.5);
          d.grp.scale.setScalar(0.88 * d.popIn);
        }
        if (d.feeding) {
          d.grp.position.x += (0 - d.grp.position.x) * Math.min(1, dt * 10);
          d.grp.position.y += (1.72 - d.grp.position.y) * Math.min(1, dt * 10);
          d.grp.position.z += (0.35 - d.grp.position.z) * Math.min(1, dt * 10);
          d.grp.scale.setScalar(Math.max(0.35, d.grp.scale.x - dt * 0.8));
          if (Math.hypot(d.grp.position.x, d.grp.position.y - 1.72) < 0.25) {
            eatDish(d);
          }
        } else {
          const isCrav = d.def.id === BAKERY_DISHES[cravingIdx].id;
          const bob = isCrav ? Math.abs(Math.sin(t * 4.2)) * 0.12 : 0;
          d.grp.position.x += (d.homeX - d.grp.position.x) * Math.min(1, dt * 9);
          d.grp.position.y += (d.homeY + bob - d.grp.position.y) * Math.min(1, dt * 9);
          d.grp.position.z += (d.homeZ - d.grp.position.z) * Math.min(1, dt * 9);
        }
      }
      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      hud.cleanup();
    },
  };
}
