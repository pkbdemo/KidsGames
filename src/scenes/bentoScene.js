/**
 * KidsGames v13.0 — Game 3 (4–5歲 旗艦): 🍱 可愛便當職人 (Kawaii Japanese Bento Maker)
 *
 * Interactive 3D Anime Bento Crafting Studio:
 *   - Sunlit Japanese kitchen window backdrop + Hinoki wood counter + Oval Magewappa wooden bento box
 *   - Sculpted, Sphere-DataTransfer normal-smoothed Chef Girl 小梅 Ume watching & cheering every dish!
 *   - 8 sculpted Blender 3D Japanese bento delicacies (Panda Onigiri, Cat Onigiri, Tamagoyaki,
 *     Octopus Wiener, Broccoli, Strawberries, Ebi Fry Tempura, Star Carrots)
 *   - Two modes:
 *       1. 「客製訂單」 Visual Order Challenge (zero reading required! Match 4 picture dishes)
 *       2. 「自由創作」 Creative Bento Sandbox (place any 4 dishes, tap bento slots to swap/bounce!)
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
  createAnimeBurstPool,
  createPointerHelpers,
  bindWindowPointer,
} from "../engine/animeToon.js";

const BENTO_FOODS = [
  { id: "panda",      label: "熊貓飯糰", icon: "🐼", file: "./models/bento/food_panda_onigiri.glb", scale: 1.05, yOff: 0.14 },
  { id: "cat",        label: "貓咪飯糰", icon: "🐱", file: "./models/bento/food_cat_onigiri.glb",   scale: 1.05, yOff: 0.14 },
  { id: "tamago",     label: "玉子燒",   icon: "🍳", file: "./models/bento/food_tamagoyaki.glb",    scale: 1.06, yOff: 0.12 },
  { id: "octopus",    label: "章魚香腸", icon: "🐙", file: "./models/bento/food_octopus.glb",       scale: 1.15, yOff: 0.10 },
  { id: "broccoli",   label: "花椰菜",   icon: "🥦", file: "./models/bento/food_broccoli.glb",      scale: 1.12, yOff: 0.12 },
  { id: "strawberry", label: "鮮草莓",   icon: "🍓", file: "./models/bento/food_strawberry.glb",    scale: 1.12, yOff: 0.13 },
  { id: "ebifry",     label: "金黃炸蝦", icon: "🍤", file: "./models/bento/food_ebifry.glb",        scale: 1.12, yOff: 0.16 },
  { id: "carrot",     label: "星星蘿蔔", icon: "⭐", file: "./models/bento/food_star_carrot.glb",   scale: 1.15, yOff: 0.15 },
];

// 4 cozy compartments inside oval wooden bento box!
const SLOT_COORDS = [
  new THREE.Vector3(-0.62, 0.12,  0.16),
  new THREE.Vector3( 0.62, 0.12,  0.16),
  new THREE.Vector3(-0.60, 0.12,  0.88),
  new THREE.Vector3( 0.60, 0.12,  0.88),
];

const ORDERS = [
  ["panda", "tamago", "octopus", "strawberry"],
  ["cat", "ebifry", "broccoli", "carrot"],
  ["panda", "ebifry", "broccoli", "strawberry"],
  ["cat", "tamago", "octopus", "carrot"],
];

export async function createBentoScene(ctx) {
  const { audio } = ctx.options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, ctx.width / Math.max(1, ctx.height), 0.1, 120);

  attachAnimeBackdrop(scene, "./art/bg_kitchen_view.webp");
  setupAnimeLighting(scene, {
    sunPos: [4.8, 9.2, 6.8],
    sunColor: 0xFFFBF0,
    sunIntensity: 1.72,
    skyColor: 0xE2F4FF,
    groundColor: 0xD4BEA0,
    hemiIntensity: 0.78,
  });

  const world = new THREE.Group();
  scene.add(world);

  // Load kitchen counter, wooden bento box, Chef Ume & all 8 sculpted anime food templates!
  const [counter, bentoBox, ume, ...foodTemplates] = await Promise.all([
    loadAnimeGLB("./models/bento/bento_counter.glb"),
    loadAnimeGLB("./models/bento/bento_box.glb"),
    loadAnimeGLB("./models/chars/char_ume.glb"),
    ...BENTO_FOODS.map((f) => loadAnimeGLB(f.file)),
  ]);

  const foodTemplateMap = {};
  BENTO_FOODS.forEach((f, i) => {
    foodTemplateMap[f.id] = foodTemplates[i];
  });

  world.add(counter.root);

  bentoBox.root.position.set(0, 0.04, 0.52);
  bentoBox.root.scale.setScalar(1.06);
  world.add(bentoBox.root);

  // Chef Ume stands cheerily behind the counter with full headroom for her twin-buns & bow!
  ume.root.position.set(0, -0.22, -1.02);
  ume.root.scale.setScalar(0.98);
  world.add(ume.root);
  const umeShadow = createContactShadow(0.55, 0.20);
  umeShadow.position.set(0, 0.03, -1.02);
  world.add(umeShadow);
  const umeRig = createAnimeCharacterRig(ume, { baseY: -0.22, baseRotY: 0 });

  // Active 3D placed foods inside the 4 bento compartments
  const placedFoods = [null, null, null, null];
  const slotHighlights = [];
  const slotHitTargets = [ume.root];
  const slotHitGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.45, 12);
  const slotHitMat = new THREE.MeshBasicMaterial({ visible: false });

  for (let i = 0; i < 4; i++) {
    const pos = SLOT_COORDS[i];
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.32, 20),
      new THREE.MeshBasicMaterial({ color: 0xFFE678, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
    );
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.set(pos.x, 0.18, pos.z);
    world.add(ring);
    slotHighlights.push(ring);

    const hit = new THREE.Mesh(slotHitGeo, slotHitMat);
    hit.position.set(pos.x, 0.35, pos.z);
    hit.userData.bentoSlot = i;
    world.add(hit);
    slotHitTargets.push(hit);
  }

  const bursts = createAnimeBurstPool(scene, 56);
  const controls = createAnimeOrbitControls(camera, ctx.domElement, {
    target: [0, 0.65, 0.15],
    minPolar: 0.68,
    maxPolar: 1.32,
    minAzimuth: -0.42,
    maxAzimuth: 0.42,
  });

  function applyFraming(w, h) {
    const portrait = h > w;
    fitAnimeCamera(camera, w, h, {
      worldW: portrait ? 4.2 : 6.4,
      worldH: portrait ? 5.6 : 4.2,
      targetX: 0,
      targetY: portrait ? 0.56 : 0.68,
      targetZ: 0.18,
      elevDeg: portrait ? 27 : 24,
      minDist: 5.2,
      maxDist: 12.8,
    });
    controls.target.set(0, portrait ? 0.56 : 0.68, 0.18);
    controls.update();
  }
  applyFraming(ctx.width, ctx.height);

  // ── HUD: Order Mode / Free Mode + Visual Picture Order Strip + 8 Food Buttons ──
  const ui = document.createElement("div");
  ui.className = "game-ui";
  ctx.hudEl.appendChild(ui);

  const topBar = document.createElement("div");
  topBar.className = "game-top";
  ui.appendChild(topBar);

  const modeRow = document.createElement("div");
  modeRow.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;pointer-events:auto;";
  topBar.appendChild(modeRow);

  const btnModeOrder = document.createElement("button");
  btnModeOrder.type = "button";
  btnModeOrder.className = "dock-item active";
  btnModeOrder.textContent = "📋 客製訂單";

  const btnModeFree = document.createElement("button");
  btnModeFree.type = "button";
  btnModeFree.className = "dock-item";
  btnModeFree.textContent = "✨ 自由創作";

  const btnClear = document.createElement("button");
  btnClear.type = "button";
  btnClear.className = "dock-item";
  btnClear.textContent = "🔄 清空重做";

  modeRow.append(btnModeOrder, btnModeFree, btnClear);

  const orderStrip = document.createElement("div");
  orderStrip.className = "anime-banner";
  orderStrip.style.cssText = "padding:6px 14px;gap:8px;font-size:clamp(13px,3.2vw,16px);";
  topBar.appendChild(orderStrip);

  const dock = document.createElement("div");
  dock.className = "game-dock";
  dock.style.cssText = "display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:660px;width:100%;";
  dock.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(dock);

  let mode = "order"; // "order" | "free"
  let orderIdx = 0;
  let completedCount = 0;
  let celebrating = false;
  const timers = [];
  let destroyed = false;

  function schedule(fn, ms) {
    const id = window.setTimeout(() => {
      if (!destroyed) fn();
    }, ms);
    timers.push(id);
  }

  function clearBento() {
    for (let i = 0; i < 4; i++) {
      if (placedFoods[i]) {
        world.remove(placedFoods[i].mesh);
        placedFoods[i] = null;
      }
    }
    celebrating = false;
    renderOrderStrip();
  }

  function renderOrderStrip() {
    btnModeOrder.classList.toggle("active", mode === "order");
    btnModeFree.classList.toggle("active", mode === "free");

    if (mode === "free") {
      const filled = placedFoods.filter(Boolean).length;
      orderStrip.innerHTML = filled === 4
        ? `🎉 你的專屬可愛便當完成囉！點格子可重擺！`
        : `🍱 自由創作模式 · 選出 4 樣美味菜色放進便當 (${filled}/4)`;
      return;
    }

    const req = ORDERS[orderIdx % ORDERS.length];
    const placedIds = placedFoods.filter(Boolean).map((p) => p.id);
    const remaining = [...placedIds];
    const chips = req.map((fid) => {
      const f = BENTO_FOODS.find((x) => x.id === fid);
      const matchPos = remaining.indexOf(fid);
      const ok = matchPos !== -1;
      if (ok) remaining.splice(matchPos, 1);
      return `<span style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:999px;border:2px solid #452C24;background:${ok ? "#B8F6CC" : "#FFF5DF"};font-size:13px;">${f.icon}${f.label}${ok ? "✓" : ""}</span>`;
    });
    orderStrip.innerHTML = `<span style="font-weight:900;">小客人的點餐：</span>${chips.join("")}`;
  }

  function placeFood(foodId, forcedSlot = -1) {
    if (celebrating) return;
    const def = BENTO_FOODS.find((f) => f.id === foodId);
    if (!def) return;

    // Pick first empty slot (or overwrite slot 0 in free mode if full!)
    let slotIdx = forcedSlot >= 0 ? forcedSlot : placedFoods.findIndex((p) => p === null);
    if (slotIdx === -1) {
      slotIdx = 0;
    }

    // In order mode, give gentle playful feedback if item isn't needed in current order
    if (mode === "order") {
      const req = ORDERS[orderIdx % ORDERS.length];
      const needCount = req.filter((x) => x === foodId).length;
      const curCount = placedFoods.filter((p) => p && p.id === foodId).length;
      if (curCount >= needCount) {
        // Gentle wobble & hint instead of harsh error!
        audio?.playBoing?.(0.75);
        triggerAnimeJoy(umeRig, 0.5, 0.5);
        return;
      }
    }

    if (placedFoods[slotIdx]) {
      world.remove(placedFoods[slotIdx].mesh);
    }

    const mesh = foodTemplateMap[foodId].root.clone(true);
    const targetPos = SLOT_COORDS[slotIdx].clone();
    targetPos.y += def.yOff;
    mesh.position.set(targetPos.x, targetPos.y + 1.35, targetPos.z);
    mesh.scale.setScalar(def.scale);
    mesh.rotation.y = (Math.random() - 0.5) * 0.4;
    world.add(mesh);

    placedFoods[slotIdx] = {
      id: foodId,
      mesh,
      targetY: targetPos.y,
      baseScale: def.scale,
      dropT: 0,
    };

    bursts.burst(targetPos.x, targetPos.y + 0.32, targetPos.z, 14, [0xFFE670, 0xFF9EC0, 0xFFFFFF]);
    triggerAnimeJoy(umeRig, 1.0, 0.9);
    audio?.playPop?.(1.15);
    renderOrderStrip();

    // Check completion!
    const filledCount = placedFoods.filter(Boolean).length;
    if (filledCount === 4) {
      if (mode === "order") {
        celebrating = true;
        completedCount += 1;
        orderStrip.innerHTML = `✨ 太厲害了！超可愛便當完成囉！開動吧！(完成 ${completedCount} 份)`;
        triggerAnimeJoy(umeRig, 2.4, 1.3);
        audio?.playFanfare?.();
        audio?.playVoice?.("bento_complete");
        SLOT_COORDS.forEach((p) => bursts.burst(p.x, 0.65, p.z, 12, [0xFFE670, 0xFF9EC0, 0x7AE4FF]));
        schedule(() => {
          orderIdx = (orderIdx + 1) % ORDERS.length;
          clearBento();
        }, 3200);
      } else {
        triggerAnimeJoy(umeRig, 1.8, 1.2);
        audio?.playFanfare?.();
        audio?.playVoice?.("bento_complete");
        SLOT_COORDS.forEach((p) => bursts.burst(p.x, 0.65, p.z, 10, [0xFFE670, 0xFF9EC0, 0x7AE4FF]));
      }
    } else {
      audio?.playVoice?.("bento_add");
    }
  }

  // Create 8 delicious food dock buttons!
  for (const f of BENTO_FOODS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dock-item";
    b.innerHTML = `<span>${f.icon}</span><span>${f.label}</span>`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      placeFood(f.id);
    });
    dock.appendChild(b);
  }

  btnModeOrder.addEventListener("click", (e) => {
    e.stopPropagation();
    mode = "order";
    audio?.playTap?.();
    clearBento();
  });

  btnModeFree.addEventListener("click", (e) => {
    e.stopPropagation();
    mode = "free";
    audio?.playTap?.();
    audio?.playVoice?.("bento_free");
    clearBento();
  });

  btnClear.addEventListener("click", (e) => {
    e.stopPropagation();
    audio?.playTap?.();
    clearBento();
  });

  // Tap Ume to cheer, or tap any filled bento compartment to bounce/remove it!
  const ptr = createPointerHelpers(camera, ctx.domElement);
  let downPos = null;
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) { downPos = { x: e.clientX, y: e.clientY }; },
    onUp(e) {
      if (!downPos) return;
      const d = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (d > 14) return;
      const hits = ptr.pick(e.clientX, e.clientY, slotHitTargets);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o) {
        if (o === ume.root) {
          triggerAnimeJoy(umeRig, 1.4, 1.15);
          bursts.burst(0, 1.45, -0.75, 12);
          audio?.playBoing?.(1.2);
          audio?.playVoice?.("char_ume");
          return;
        }
        if (typeof o.userData.bentoSlot === "number") {
          const idx = o.userData.bentoSlot;
          if (placedFoods[idx] && !celebrating) {
            if (mode === "free") {
              world.remove(placedFoods[idx].mesh);
              placedFoods[idx] = null;
              audio?.playPop?.(0.85);
              renderOrderStrip();
            } else {
              placedFoods[idx].dropT = 0.5;
              audio?.playPop?.(1.25);
            }
          }
          return;
        }
        o = o.parent;
      }
    },
  });

  renderOrderStrip();
  schedule(() => audio?.playVoice?.("intro_bento"), 350);

  return {
    scene,
    camera,
    resize: applyFraming,
    update(dt, elapsed) {
      if (destroyed) return;
      controls.update();
      updateAnimeCharacterRig(umeRig, dt, elapsed, ctx.pointerNdc);

      for (let i = 0; i < 4; i++) {
        const pf = placedFoods[i];
        slotHighlights[i].visible = !pf;
        if (!pf) {
          slotHighlights[i].scale.setScalar(0.92 + Math.sin(elapsed * 4.0 + i) * 0.1);
          continue;
        }
        if (pf.dropT < 1.0) {
          pf.dropT = Math.min(1.0, pf.dropT + dt * 3.4);
          const t = pf.dropT;
          // Smooth anime drop + squash-and-stretch landing!
          if (t < 0.55) {
            const k = t / 0.55;
            pf.mesh.position.y = pf.targetY + (1 - k * k) * 1.25;
            pf.mesh.scale.set(pf.baseScale * 0.92, pf.baseScale * 1.12, pf.baseScale * 0.92);
          } else {
            const k = (t - 0.55) / 0.45;
            const b = Math.sin(k * Math.PI * 2.0) * (1 - k) * 0.22;
            pf.mesh.position.y = pf.targetY;
            pf.mesh.scale.set(pf.baseScale * (1 + b), pf.baseScale * (1 - b * 0.8), pf.baseScale * (1 + b));
          }
        } else {
          pf.mesh.position.y = pf.targetY;
          pf.mesh.scale.setScalar(pf.baseScale);
        }
      }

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
