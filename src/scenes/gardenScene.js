/**
 * KidsGames v13.0 — Game 1 (2–3歲 旗艦): 🌸 櫻花小園丁 (Sakura Garden Grower)
 *
 * Interactive 3D Anime Gardening Loop (Zero-failure, ultra-tactile):
 *   Stage 0 (Empty Soil Mound) -> Tap mound to plant glowing golden seed (Sprout!)
 *   Stage 1 (Tiny Sprout)      -> Tap mound or Water Button -> 3D Golden Watering Can swoops in & pours!
 *   Stage 2 (Growing Bud)      -> One more splash -> FULL BLOOMING ANIME FLOWER (Sakura / Sunflower /
 *                                 Tulip / Hydrangea / Bellflower) + Animated 3D Butterfly flies in!
 *   Stage 3 (Bloomed!)         -> Tap anytime to make flower dance, shed petals & cheer with Hana!
 */

import * as THREE from "three";
import {
  loadAnimeGLB,
  setupAnimeLighting,
  attachAnimeBackdrop,
  createContactShadow,
  fitAnimeCamera,
  createAnimeOrbitControls,
  createAnimeCharacterRig,
  triggerAnimeJoy,
  updateAnimeCharacterRig,
  createSakuraPetalSystem,
  createAnimeBurstPool,
  createPointerHelpers,
  bindWindowPointer,
} from "../engine/animeToon.js";

const FLOWER_FILES = [
  { key: "sakura",     file: "./models/garden/flower_sakura.glb",     color: 0xFFB0C8, label: "粉紅櫻花" },
  { key: "sunflower",  file: "./models/garden/flower_sunflower.glb",  color: 0xFFE052, label: "向日葵" },
  { key: "tulip",      file: "./models/garden/flower_tulip.glb",      color: 0xFF7082, label: "鬱金香" },
  { key: "hydrangea",  file: "./models/garden/flower_hydrangea.glb",  color: 0x86C2FF, label: "紫陽花" },
  { key: "bellflower", file: "./models/garden/flower_bellflower.glb", color: 0xC698FF, label: "風鈴草" },
];

export async function createGardenScene(ctx) {
  const { audio } = ctx.options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, ctx.width / Math.max(1, ctx.height), 0.1, 120);

  attachAnimeBackdrop(scene, "./art/bg_hub_sky.webp");
  setupAnimeLighting(scene, { sunPos: [5.5, 9.5, 7.0], sunIntensity: 1.7, hemiIntensity: 0.78 });

  const world = new THREE.Group();
  scene.add(world);

  // Load garden diorama, Hana gardener, golden watering can, sprout, all 5 flowers & butterfly!
  const [plot, hana, waterCan, sproutTemplate, bfTemplate, ...flowerInsts] = await Promise.all([
    loadAnimeGLB("./models/garden/garden_plot.glb"),
    loadAnimeGLB("./models/chars/char_hana.glb"),
    loadAnimeGLB("./models/garden/watering_can.glb"),
    loadAnimeGLB("./models/garden/seed_sprout.glb"),
    loadAnimeGLB("./models/garden/butterfly.glb"),
    ...FLOWER_FILES.map((f) => loadAnimeGLB(f.file)),
  ]);

  world.add(plot.root);

  // Hana stands warmly right behind the flowerbed, watching & cheering every seed!
  hana.root.position.set(-2.55, 0.04, -0.78);
  hana.root.rotation.y = 0.42;
  hana.root.scale.setScalar(1.06);
  world.add(hana.root);
  const hanaShadow = createContactShadow(0.62, 0.22);
  hanaShadow.position.set(-2.55, 0.055, -0.78);
  world.add(hanaShadow);
  const hanaRig = createAnimeCharacterRig(hana, { baseY: 0.04, baseRotY: 0.42 });

  // Floating Golden Brass Watering Can (parks gently at right, swoops over any watered mound!)
  const canHome = new THREE.Vector3(2.45, 0.72, -0.55);
  waterCan.root.position.copy(canHome);
  waterCan.root.rotation.y = -0.55;
  waterCan.root.scale.setScalar(1.05);
  world.add(waterCan.root);
  const canAnim = { active: false, t: 0, targetIdx: 0, targetPos: new THREE.Vector3() };

  // Build 5 interactive soil mounds (`x = -1.92, -0.96, 0, 0.96, 1.92`, `z = 0.38`)
  const slots = [];
  const hitTargets = [hana.root, waterCan.root];
  const slotHitGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.7, 12);
  const slotHitMat = new THREE.MeshBasicMaterial({ visible: false });

  // Glowing golden guide ring hovering over next suggested mound for 2-year-olds!
  const guideRing = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.43, 24),
    new THREE.MeshBasicMaterial({ color: 0xFFE670, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  guideRing.rotation.x = -Math.PI * 0.5;
  guideRing.position.set(-1.92, 0.44, 0.38);
  world.add(guideRing);

  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.96;
    const z = 0.38;
    const basePos = new THREE.Vector3(x, 0.36, z);

    // Invisible generous toddler tap hitbox over each mound
    const hit = new THREE.Mesh(slotHitGeo, slotHitMat);
    hit.position.set(x, 0.62, z);
    hit.userData.slotIdx = i;
    world.add(hit);
    hitTargets.push(hit);

    // Clone sprout mesh for each slot
    const sprout = sproutTemplate.root.clone(true);
    sprout.position.copy(basePos);
    sprout.scale.setScalar(0.001);
    sprout.visible = false;
    world.add(sprout);

    // Dedicated sculpted anime flower for each slot
    const flower = flowerInsts[i].root;
    flower.position.copy(basePos);
    flower.scale.setScalar(0.001);
    flower.visible = false;
    world.add(flower);

    // Dedicated animated 3D butterfly arriving once bloomed!
    const bf = bfTemplate.root.clone(true);
    bf.visible = false;
    bf.scale.setScalar(0.95);
    world.add(bf);
    let wingL = null;
    let wingR = null;
    bf.traverse((o) => {
      if (o.name === "WingLPivot") wingL = o;
      if (o.name === "WingRPivot") wingR = o;
    });

    slots.push({
      idx: i,
      pos: basePos,
      stage: 0, // 0=empty, 1=sprout, 2=big sprout, 3=bloomed!
      targetScale: 0.001,
      curScale: 0.001,
      bounceT: 0,
      sprout,
      flower,
      bf,
      wingL,
      wingR,
      meta: FLOWER_FILES[i],
    });
  }

  const petals = createSakuraPetalSystem(scene, 22, { x: 5.5, yMin: 0.2, yMax: 4.5, z: 3.0 });
  const bursts = createAnimeBurstPool(scene, 60);

  const controls = createAnimeOrbitControls(camera, ctx.domElement, {
    target: [0, 0.65, 0.2],
    minPolar: 0.86,
    maxPolar: 1.40,
    minAzimuth: -0.45,
    maxAzimuth: 0.45,
  });

  function applyFraming(w, h) {
    const portrait = h > w;
    fitAnimeCamera(camera, w, h, {
      worldW: portrait ? 7.2 : 7.8,
      worldH: portrait ? 6.8 : 4.8,
      targetX: 0,
      targetY: portrait ? 0.50 : 0.68,
      targetZ: 0.25,
      elevDeg: portrait ? 24 : 20,
      minDist: 6.4,
      maxDist: 18.5,
    });
    controls.target.set(0, portrait ? 0.50 : 0.68, 0.25);
    controls.update();
  }
  applyFraming(ctx.width, ctx.height);

  // ── HUD & Toddler Progress Bar ──
  const ui = document.createElement("div");
  ui.className = "game-ui";
  ctx.hudEl.appendChild(ui);

  const topBar = document.createElement("div");
  topBar.className = "game-top";
  const banner = document.createElement("div");
  banner.className = "anime-banner";
  banner.textContent = "🌸 櫻花小園丁 · 點點土堆種花澆水！";
  topBar.appendChild(banner);
  ui.appendChild(topBar);

  const dock = document.createElement("div");
  dock.className = "game-dock";
  dock.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(dock);

  const btnWaterAll = document.createElement("button");
  btnWaterAll.type = "button";
  btnWaterAll.className = "dock-item active";
  btnWaterAll.textContent = "🚿 幫花朵澆水";
  dock.appendChild(btnWaterAll);

  const progressPill = document.createElement("div");
  progressPill.className = "dock-item";
  progressPill.style.cursor = "default";
  progressPill.textContent = "開花進度 0 / 5";
  dock.appendChild(progressPill);

  const btnReset = document.createElement("button");
  btnReset.type = "button";
  btnReset.className = "dock-item";
  btnReset.textContent = "🌱 重新種花";
  dock.appendChild(btnReset);

  const timers = [];
  let destroyed = false;
  let celebratedAll = false;

  function schedule(fn, ms) {
    const id = window.setTimeout(() => {
      if (!destroyed) fn();
    }, ms);
    timers.push(id);
  }

  function updateHUD() {
    const bloomed = slots.filter((s) => s.stage === 3).length;
    progressPill.textContent = `開花進度 ${bloomed} / 5`;
    const next = slots.find((s) => s.stage < 3);
    if (next) {
      guideRing.visible = true;
      guideRing.position.set(next.pos.x, 0.44, next.pos.z);
    } else {
      guideRing.visible = false;
    }
    if (bloomed === 5 && !celebratedAll) {
      celebratedAll = true;
      banner.textContent = "✨ 哇！五朵魔法花全部盛開囉！";
      triggerAnimeJoy(hanaRig, 2.5, 1.3);
      audio?.playFanfare?.();
      audio?.playVoice?.("garden_all");
      for (const s of slots) {
        bursts.burst(s.pos.x, s.pos.y + 0.9, s.pos.z, 12, [s.meta.color, 0xFFE670, 0xFFFFFF]);
      }
    }
  }

  function startWateringAnimation(slot) {
    canAnim.active = true;
    canAnim.t = 0;
    canAnim.targetIdx = slot.idx;
    canAnim.targetPos.set(slot.pos.x - 0.55, slot.pos.y + 1.05, slot.pos.z + 0.15);
  }

  function interactSlot(slot) {
    if (slot.stage === 0) {
      // Plant magic seed!
      slot.stage = 1;
      slot.sprout.visible = true;
      slot.curScale = 0.05;
      slot.targetScale = 0.92;
      slot.bounceT = 1.0;
      banner.textContent = "🌱 種下小種子囉！再點一下幫它澆水！";
      bursts.burst(slot.pos.x, slot.pos.y + 0.25, slot.pos.z, 12, [0xFFE670, 0x7CE66A]);
      triggerAnimeJoy(hanaRig, 1.0, 0.9);
      audio?.playBoing?.(1.1);
      audio?.playVoice?.("garden_plant");
      updateHUD();
    } else if (slot.stage === 1) {
      // Water #1 -> Grow tall lush sprout!
      slot.stage = 2;
      slot.targetScale = 1.42;
      slot.bounceT = 1.0;
      startWateringAnimation(slot);
      banner.textContent = "💧 嘩啦啦澆水！小芽長高了，再澆一次就開花！";
      bursts.burst(slot.pos.x, slot.pos.y + 0.6, slot.pos.z, 16, [0x6CD4FA, 0xA8EAFF, 0xFFFFFF], { speed: 2.0, grav: 5.5 });
      triggerAnimeJoy(hanaRig, 1.1, 1.0);
      audio?.playWater?.();
      audio?.playVoice?.("garden_water");
      updateHUD();
    } else if (slot.stage === 2) {
      // Water #2 -> FULL ANIME BLOSSOM + BUTTERFLY!
      slot.stage = 3;
      slot.sprout.visible = false;
      slot.flower.visible = true;
      slot.curScale = 0.08;
      slot.targetScale = 1.12;
      slot.bounceT = 1.25;
      slot.bf.visible = true;
      startWateringAnimation(slot);
      banner.textContent = `🌸 哇！美麗的「${slot.meta.label}」盛開囉！`;
      bursts.burst(slot.pos.x, slot.pos.y + 0.85, slot.pos.z, 22, [slot.meta.color, 0xFFE670, 0xFFFFFF], { speed: 3.0 });
      triggerAnimeJoy(hanaRig, 1.7, 1.2);
      audio?.playBloom?.();
      if (slots.filter((s) => s.stage === 3).length < 5) {
        audio?.playVoice?.("garden_bloom");
      }
      updateHUD();
    } else {
      // Already bloomed -> Happy petal dance!
      slot.bounceT = 1.2;
      bursts.burst(slot.pos.x, slot.pos.y + 0.85, slot.pos.z, 14, [slot.meta.color, 0xFFE670]);
      triggerAnimeJoy(hanaRig, 1.1, 1.0);
      audio?.playBloom?.();
    }
  }

  btnWaterAll.addEventListener("click", (e) => {
    e.stopPropagation();
    const target = slots.find((s) => s.stage < 3) || slots[Math.floor(Math.random() * slots.length)];
    interactSlot(target);
  });

  btnReset.addEventListener("click", (e) => {
    e.stopPropagation();
    audio?.playTap?.();
    celebratedAll = false;
    for (const s of slots) {
      s.stage = 0;
      s.sprout.visible = false;
      s.flower.visible = false;
      s.bf.visible = false;
      s.curScale = 0.001;
      s.targetScale = 0.001;
    }
    banner.textContent = "🌸 櫻花小園丁 · 點點土堆種下新種子吧！";
    updateHUD();
  });

  // Tap on mounds, watering can, or Hana!
  const ptr = createPointerHelpers(camera, ctx.domElement);
  let downPos = null;
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      downPos = { x: e.clientX, y: e.clientY };
    },
    onUp(e) {
      if (!downPos) return;
      const d = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (d > 16) return;
      const hits = ptr.pick(e.clientX, e.clientY, hitTargets);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o) {
        if (typeof o.userData.slotIdx === "number") {
          interactSlot(slots[o.userData.slotIdx]);
          return;
        }
        if (o === hana.root) {
          triggerAnimeJoy(hanaRig, 1.4, 1.15);
          bursts.burst(-2.55, 1.4, -0.5, 12);
          audio?.playBoing?.(1.2);
          audio?.playVoice?.("char_hana");
          return;
        }
        if (o === waterCan.root) {
          const next = slots.find((s) => s.stage < 3) || slots[0];
          interactSlot(next);
          return;
        }
        o = o.parent;
      }
    },
  });

  updateHUD();
  schedule(() => audio?.playVoice?.("intro_garden"), 350);

  return {
    scene,
    camera,
    resize: applyFraming,
    update(dt, elapsed) {
      if (destroyed) return;
      controls.update();
      updateAnimeCharacterRig(hanaRig, dt, elapsed, ctx.pointerNdc);

      // Pulse golden toddler guide ring
      if (guideRing.visible) {
        const s = 0.92 + Math.sin(elapsed * 4.5) * 0.12;
        guideRing.scale.setScalar(s);
      }

      // Animate golden brass watering can swooping & pouring!
      if (canAnim.active) {
        canAnim.t += dt;
        const p = canAnim.t;
        if (p < 0.35) {
          const k = p / 0.35;
          waterCan.root.position.lerpVectors(canHome, canAnim.targetPos, k);
          waterCan.root.rotation.y = THREE.MathUtils.lerp(-0.55, 0.0, k);
          waterCan.root.rotation.z = THREE.MathUtils.lerp(0, -0.52, k);
        } else if (p < 0.95) {
          waterCan.root.position.copy(canAnim.targetPos);
          waterCan.root.rotation.z = -0.55 + Math.sin(p * 18) * 0.08;
          if (Math.random() < 0.45) {
            const slot = slots[canAnim.targetIdx];
            bursts.burst(slot.pos.x, slot.pos.y + 0.95, slot.pos.z, 2, [0x6CD4FA, 0xB8F0FF], { speed: 1.1, grav: 6.5, size: 0.75 });
          }
        } else if (p < 1.35) {
          const k = (p - 0.95) / 0.40;
          waterCan.root.position.lerpVectors(canAnim.targetPos, canHome, k);
          waterCan.root.rotation.y = THREE.MathUtils.lerp(0.0, -0.55, k);
          waterCan.root.rotation.z = THREE.MathUtils.lerp(-0.52, 0, k);
        } else {
          canAnim.active = false;
          waterCan.root.position.copy(canHome);
          waterCan.root.rotation.set(0, -0.55, 0);
        }
      } else {
        waterCan.root.position.y = canHome.y + Math.sin(elapsed * 2.2) * 0.08;
      }

      // Animate growing sprouts, blooming flowers & orbiting butterflies!
      for (const s of slots) {
        if (s.bounceT > 0) s.bounceT = Math.max(0, s.bounceT - dt * 2.4);
        s.curScale += (s.targetScale - s.curScale) * Math.min(1, dt * 8.0);
        const wobble = s.bounceT > 0 ? Math.sin(s.bounceT * Math.PI * 3) * 0.16 * s.bounceT : 0;
        const sc = Math.max(0.001, s.curScale * (1 + wobble));
        if (s.sprout.visible) {
          s.sprout.scale.set(sc, sc * (1 - wobble * 0.4), sc);
          s.sprout.rotation.z = Math.sin(elapsed * 2.2 + s.idx) * 0.06;
        }
        if (s.flower.visible) {
          s.flower.scale.set(sc, sc * (1 + wobble * 0.35), sc);
          s.flower.rotation.z = Math.sin(elapsed * 2.0 + s.idx * 1.2) * 0.07;
        }
        if (s.bf.visible) {
          const a = elapsed * 1.8 + s.idx * 1.3;
          s.bf.position.set(
            s.pos.x + Math.cos(a) * 0.42,
            s.pos.y + 1.05 + Math.sin(a * 2.1) * 0.16,
            s.pos.z + Math.sin(a) * 0.36
          );
          s.bf.rotation.y = -a;
          const flap = Math.sin(elapsed * 24 + s.idx) * 0.72;
          if (s.wingL) s.wingL.rotation.z = flap;
          if (s.wingR) s.wingR.rotation.z = -flap;
        }
      }

      petals.update(dt, elapsed);
      bursts.update(dt);
    },
    dispose() {
      destroyed = true;
      timers.forEach((id) => clearTimeout(id));
      unbindPtr();
      controls.dispose();
    },
  };
}
