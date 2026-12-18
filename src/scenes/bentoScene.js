/**
 * KidsGames v14.0 — Game 3 (4–5 歲): 可愛便當職人 (Sanrio × Animal Crossing Bento Kitchen)
 *
 * Cast & Props:
 *   - 小梅 (Vivi, VRM — wearing her real green/cream embroidered apron dress!)
 *   - Customer animal peeking at the counter (柴犬豆豆 / 和服小貓 / 喵喵橘貓) requesting 3 dishes!
 *   - Rounded Sakura-Lacquer & Hinoki Bento Box with 4 cozy compartments
 *   - 6 S-Tier Bento Dishes: 微笑壽司碗, 動漫鮭魚壽司 (knife stripped!), 微笑飯糰, 三色糰子, 海苔壽司捲, 草莓蛋糕
 *   - Supports both 「點餐任務」 (Order Mode) and 「自由創作」 (Free Mode)!
 */

import * as THREE from "three";
import { loadVrmActor } from "../engine/vrmStudio.js";
import {
  createSanrioLighting,
  createAnimeSkyDome,
  getSanrioToonGradient,
  loadProp,
  fitResponsiveCamera,
  TweenRunner,
} from "../engine/sanrioWorld.js";
import { AnimeParticleSystem } from "../engine/animeParticles.js";
import { AC_ICONS, createSpeechBubble } from "../ui/acHud.js";

const DISHES = [
  { key: "sushi_bowl", label: "微笑壽司", icon: AC_ICONS.sushiBowl, scale: 0.72, yOff: 0.01, bg: "#fff0db", border: "#f5a44d" },
  { key: "salmon_sushi", label: "鮭魚壽司", icon: AC_ICONS.salmon, scale: 0.85, yOff: 0.02, bg: "#ffe8e2", border: "#ff7e66" },
  { key: "sanrio_onigiri", label: "微笑飯糰", icon: AC_ICONS.onigiri, scale: 0.86, yOff: 0.01, bg: "#f4f9ef", border: "#76c87a" },
  { key: "sanrio_dango", label: "三色糰子", icon: AC_ICONS.dango, scale: 0.78, yOff: 0.02, bg: "#ffeaf3", border: "#ff8fb5" },
  { key: "maki_rolls", label: "海苔壽司", icon: AC_ICONS.maki, scale: 0.72, yOff: 0.01, bg: "#e8f6ff", border: "#5cb8ff" },
  { key: "strawberry_cake", label: "草莓蛋糕", icon: AC_ICONS.cake, scale: 0.76, yOff: 0.01, bg: "#ffe4ec", border: "#ff6f96" },
];

const CUSTOMERS = [
  { key: "shiba", name: "柴犬豆豆" },
  { key: "kimono_cat", name: "和服小貓" },
  { key: "tabby_cat", name: "喵喵橘貓" },
];

const SLOT_OFFSETS = [
  [-0.38, 0.17, -0.24],
  [0.38, 0.17, -0.24],
  [-0.38, 0.17, 0.24],
  [0.38, 0.17, 0.24],
];

function buildCozyKitchenBackdrop(scene) {
  const grad = getSanrioToonGradient();
  const group = new THREE.Group();

  // Warm cream kitchen counter tabletop at y = 0.78
  const tableTop = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.12, 1.85),
    new THREE.MeshToonMaterial({ color: 0xf7d9ae, gradientMap: grad })
  );
  tableTop.position.set(0, 0.72, 0.28);
  group.add(tableTop);

  // Cute pastel sakura gingham runner mat under the bento box
  const mat = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.015, 1.38),
    new THREE.MeshToonMaterial({ color: 0xffd7e5, gradientMap: grad })
  );
  mat.position.set(0.18, 0.785, 0.26);
  group.add(mat);

  // Lower cream counter cabinet base (tall enough for portrait phones with zero bottom seam!)
  const cab = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 2.2, 1.7),
    new THREE.MeshToonMaterial({ color: 0xfff3df, gradientMap: grad })
  );
  cab.position.set(0, -0.42, 0.26);
  group.add(cab);

  // Cozy sunlit pastel wall with a REAL open window cutout (4 wall panels around the window!)
  const wallMat = new THREE.MeshToonMaterial({ color: 0xfff5e4, gradientMap: grad });
  const wallPanels = [
    [-4.35, 2.5, -2.5, 5.3, 7.0],  // left wall
    [4.35, 2.5, -2.5, 5.3, 7.0],   // right wall
    [0, 4.5, -2.5, 3.6, 3.0],      // top wall above window
    [0, -0.05, -2.5, 3.6, 1.9],    // bottom wall below window
  ];
  for (const [wx, wy, wz, ww, wh] of wallPanels) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), wallMat);
    p.position.set(wx, wy, wz);
    group.add(p);
  }

  // Soft pastel blue sky backdrop cleanly behind the sakura tree outside!
  const winSky = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 6.0),
    new THREE.MeshBasicMaterial({ color: 0xc2e9ff })
  );
  winSky.position.set(0, 2.2, -5.6);
  group.add(winSky);

  const frameMat = new THREE.MeshToonMaterial({ color: 0xe4b078, gradientMap: grad });
  const bars = [
    [0, 3.0, -2.44, 3.6, 0.12, 0.10],
    [0, 0.9, -2.44, 3.6, 0.12, 0.10],
    [-1.74, 1.95, -2.44, 0.12, 2.2, 0.10],
    [1.74, 1.95, -2.44, 0.12, 2.2, 0.10],
    [0, 1.95, -2.44, 0.07, 2.1, 0.08],
  ];
  for (const [x, y, z, sx, sy, sz] of bars) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), frameMat);
    b.position.set(x, y, z);
    group.add(b);
  }

  scene.add(group);
  return group;
}

export async function createBentoScene({ width, height, domElement, hudEl, pointerNdc, options }) {
  const { audio } = options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / Math.max(1, height), 0.1, 100);

  createSanrioLighting(scene, "kitchen");
  createAnimeSkyDome(scene, "kitchen");
  buildCozyKitchenBackdrop(scene);

  const particles = new AnimeParticleSystem(scene);
  const tweens = new TweenRunner();

  // Load Ume (Vivi), Bento Box, 6 Dish Templates, 3 Animal Customers, and Outside Sakura Tree!
  const [
    ume,
    bentoBox,
    sakuraOut,
    shibaCust,
    kimonoCust,
    tabbyCust,
    ...dishTemplates
  ] = await Promise.all([
    loadVrmActor("ume", { animNames: ["Clapping", "Jump", "Surprised", "Goodbye"], smile: 0.52 }),
    loadProp("sanrio_bento_box", { scale: 0.96, position: [0.18, 0.79, 0.28] }),
    loadProp("sakura_lush", { scale: 0.92, position: [1.15, -0.25, -4.15], rotation: [0, 0.4, 0] }),
    loadProp("shiba", { scale: 0.72 }),
    loadProp("kimono_cat", { scale: 0.76 }),
    loadProp("tabby_cat", { scale: 0.74 }),
    ...DISHES.map((d) => loadProp(d.key, { scale: d.scale })),
  ]);

  // Ume stands cheerfully on a chef step-stool behind the kitchen counter so her face & green apron shine clearly!
  ume.root.position.set(0.18, 0.32, -0.78);
  scene.add(ume.root, bentoBox, sakuraOut);

  const dishMap = new Map();
  DISHES.forEach((d, idx) => dishMap.set(d.key, { def: d, tpl: dishTemplates[idx] }));

  // Customer group perched adorably on the left side of the kitchen counter!
  const customerSlot = new THREE.Group();
  customerSlot.position.set(-1.18, 0.78, 0.15);
  customerSlot.rotation.y = 0.45;
  scene.add(customerSlot);
  const customerMeshes = { shiba: shibaCust, kimono_cat: kimonoCust, tabby_cat: tabbyCust };
  Object.values(customerMeshes).forEach((m) => {
    m.visible = false;
    customerSlot.add(m);
  });

  // Placed dishes inside bento box
  const placedGroup = new THREE.Group();
  placedGroup.position.set(0.18, 0.79, 0.28);
  scene.add(placedGroup);

  let mode = "order"; // "order" | "free"
  let stars = 0;
  let customerIdx = 0;
  let currentOrder = []; // array of 3 dish keys
  let placedKeys = [];
  let resetTimer = 0;

  // Build Animal Crossing Kitchen HUD
  hudEl.innerHTML = `
    <div class="game-top-bar">
      <div class="game-title-pill" style="--pill-accent:#ffb444">
        <span>可愛便當職人</span>
      </div>
      <div class="mode-pills" id="bento-modes">
        <button class="mode-chip active" data-mode="order">點餐任務</button>
        <button class="mode-chip" data-mode="free">自由創作</button>
      </div>
      <div class="star-counter">${AC_ICONS.star}<span id="bento-stars">0</span></div>
    </div>

    <div class="bento-order-card" id="bento-order-card">
      <div class="order-who" id="order-who">柴犬豆豆想吃：</div>
      <div class="order-items" id="order-items"></div>
    </div>

    <div class="game-dock-wrap">
      <div class="tool-dock bento-dock" id="bento-dock">
        ${DISHES.map(
          (d) => `
          <button class="tool-btn bento-btn" data-dish="${d.key}" style="--tool-bg:${d.bg};--tool-border:${d.border}">
            ${d.icon}<span>${d.label}</span>
          </button>
        `
        ).join("")}
        <button class="tool-btn bento-btn" data-action="clear" style="--tool-bg:#f4f4f6;--tool-border:#b4bac8">
          ${AC_ICONS.reset}<span>重擺</span>
        </button>
      </div>
    </div>
  `;

  const speech = createSpeechBubble(hudEl, "小梅", "#ff9e44", "看看小客人想吃什麼，點一點放進便當盒喔！");
  speech.el.classList.add("bento-speech");
  const starEl = hudEl.querySelector("#bento-stars");
  const orderCardEl = hudEl.querySelector("#bento-order-card");
  const orderWhoEl = hudEl.querySelector("#order-who");
  const orderItemsEl = hudEl.querySelector("#order-items");
  const modesEl = hudEl.querySelector("#bento-modes");
  const dockEl = hudEl.querySelector("#bento-dock");

  function clearBento() {
    while (placedGroup.children.length > 0) {
      placedGroup.remove(placedGroup.children[0]);
    }
    placedKeys = [];
  }

  function renderOrderCard() {
    if (mode !== "order") {
      orderCardEl.classList.add("hidden");
      return;
    }
    orderCardEl.classList.remove("hidden");
    const cust = CUSTOMERS[customerIdx];
    orderWhoEl.textContent = `${cust.name}想吃：`;

    // Track remaining counts so duplicate checks are accurate
    const remaining = [...placedKeys];
    orderItemsEl.innerHTML = currentOrder
      .map((k) => {
        const d = dishMap.get(k).def;
        const foundIdx = remaining.indexOf(k);
        const done = foundIdx !== -1;
        if (done) remaining.splice(foundIdx, 1);
        return `<div class="order-slot ${done ? "done" : ""}">${d.icon}</div>`;
      })
      .join("");
  }

  function nextOrderRound() {
    clearTimeout(resetTimer);
    clearBento();
    Object.values(customerMeshes).forEach((m) => (m.visible = false));

    const cust = CUSTOMERS[customerIdx];
    const activeMesh = customerMeshes[cust.key];
    activeMesh.visible = true;
    const baseScale = cust.key === "kimono_cat" ? 0.76 : cust.key === "shiba" ? 0.72 : 0.70;
    tweens.popIn(activeMesh, baseScale, 0.55);

    // Pick 3 distinct cute dishes for this customer!
    const shuffled = [...DISHES].sort(() => Math.random() - 0.5);
    currentOrder = shuffled.slice(0, 3).map((d) => d.key);
    renderOrderCard();
    speech.say(`${cust.name}來點餐囉！幫他裝進這三樣美味料理吧！`);
  }

  function celebrateBento() {
    stars += 1;
    starEl.textContent = String(stars);
    audio.playFanfare();
    audio.playVoice("bento_complete");
    const burstPos = new THREE.Vector3(0.18, 1.15, 0.28);
    particles.spawnBurst(burstPos, { kind: "star", count: 14, spread: 1.25, upSpeed: 1.75, size: 0.14 });
    particles.spawnBurst(burstPos, { kind: "heart", count: 10, spread: 1.15, upSpeed: 1.6, size: 0.13 });
    ume.playEmote("Jump", { mood: "happy", moodWeight: 0.88, duration: 2.8 });

    const activeCust = customerMeshes[CUSTOMERS[customerIdx].key];
    if (activeCust.visible) {
      const bs = CUSTOMERS[customerIdx].key === "kimono_cat" ? 0.76 : CUSTOMERS[customerIdx].key === "shiba" ? 0.72 : 0.70;
      tweens.jellyBounce(activeCust, bs, 0.28, 0.65);
    }
    speech.say("哇～色香味俱全的愛心便當完成了！太厲害囉！");

    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      if (mode === "order") {
        customerIdx = (customerIdx + 1) % CUSTOMERS.length;
        nextOrderRound();
      } else {
        clearBento();
        speech.say("我們再來創作一個新的豪華便當吧！");
      }
    }, 3600);
  }

  function addDish(key) {
    const entry = dishMap.get(key);
    if (!entry) return;
    if (placedKeys.length >= 4) {
      clearBento();
    }

    const slotIdx = placedKeys.length;
    const [sx, sy, sz] = SLOT_OFFSETS[slotIdx];
    const clone = entry.tpl.clone();
    clone.position.set(sx, sy + entry.def.yOff + 0.45, sz);
    placedGroup.add(clone);

    const targetPos = new THREE.Vector3(sx, sy + entry.def.yOff, sz);
    tweens.flyArc(clone, clone.position, targetPos, 0.35, 0.32, () => {
      tweens.jellyBounce(clone, entry.def.scale, 0.22, 0.42);
      const worldP = targetPos.clone().add(placedGroup.position);
      worldP.y += 0.15;
      particles.spawnBurst(worldP, { kind: "star", count: 10, spread: 0.9, upSpeed: 1.5, size: 0.2 });
    });

    placedKeys.push(key);
    audio.playPop(1.0 + slotIdx * 0.1);
    audio.playVoice("bento_add");
    ume.playEmote("Clapping", { mood: "happy", moodWeight: 0.75, duration: 1.8 });

    if (mode === "order") {
      renderOrderCard();
      // Check if all 3 requested dishes are inside!
      const pool = [...placedKeys];
      const allMatched = currentOrder.every((req) => {
        const idx = pool.indexOf(req);
        if (idx === -1) return false;
        pool.splice(idx, 1);
        return true;
      });
      if (allMatched) {
        celebrateBento();
      } else if (placedKeys.length >= 4) {
        // Gentle hint & clear extras
        speech.say("便當盒滿囉～我們重新裝進客人點的三樣美食吧！");
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          clearBento();
          renderOrderCard();
        }, 1600);
      } else if (currentOrder.includes(key)) {
        speech.say(`太棒了！放進了${entry.def.label}！`);
      } else {
        speech.say(`${entry.def.label}看起來好好吃！別忘了還有點餐卡上的料理喔～`);
      }
    } else {
      speech.say(`擺上了可愛的${entry.def.label}！`);
      if (placedKeys.length >= 4) {
        celebrateBento();
      }
    }
  }

  modesEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  modesEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-chip");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    audio.playTap();
    mode = btn.dataset.mode;
    modesEl.querySelectorAll(".mode-chip").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    clearTimeout(resetTimer);
    if (mode === "order") {
      nextOrderRound();
    } else {
      clearBento();
      renderOrderCard();
      Object.values(customerMeshes).forEach((m) => (m.visible = false));
      customerMeshes.shiba.visible = true;
      audio.playVoice("bento_free");
      speech.say("自由創作時間！放 4 樣你最喜歡的料理進便當盒吧！");
    }
  });

  dockEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  dockEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".tool-btn");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    if (btn.dataset.action === "clear") {
      audio.playWoodClack();
      clearBento();
      renderOrderCard();
      speech.say("便當盒清空囉，重新來擺盤吧！");
      return;
    }
    if (btn.dataset.dish) addDish(btn.dataset.dish);
  });

  // Start first order immediately
  nextOrderRound();
  const introTimer = window.setTimeout(() => {
    audio.playVoice("intro_bento");
    ume.playEmote("Goodbye", { mood: "happy", moodWeight: 0.76, duration: 2.2 });
  }, 450);

  function resize(w, h) {
    const isPortrait = w / Math.max(1, h) < 0.85;
    fitResponsiveCamera(camera, w, h, {
      target: new THREE.Vector3(-0.08, isPortrait ? 1.15 : 1.18, 0.05),
      halfW: isPortrait ? 1.55 : 1.95,
      halfH: isPortrait ? 1.38 : 1.12,
      fov: 32,
      elevation: 0.34,
      minDist: isPortrait ? 4.05 : 3.55,
      portraitOffsetY: -0.06,
    });
  }
  resize(width, height);

  return {
    scene,
    camera,
    resize,
    update(dt, elapsed) {
      ume.update(dt, elapsed, { audio, pointerNdc });
      particles.update(dt, elapsed);
      tweens.update(dt);

      // Customer gentle happy breathing peek
      customerSlot.position.y = 0.78 + Math.abs(Math.sin(elapsed * 2.5)) * 0.025;
      customerSlot.rotation.z = Math.sin(elapsed * 2.0) * 0.04;
    },
    dispose() {
      clearTimeout(introTimer);
      clearTimeout(resetTimer);
      speech.dispose();
      ume.dispose();
      particles.dispose();
      tweens.clear();
    },
  };
}
