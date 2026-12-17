/**
 * KidsGames v13.0 — Game 2 (2–3歲 旗艦): 🛁 溫泉小柴犬 (Shiba Onsen Spa)
 *
 * Tactile, giggle-filled Japanese Onsen Ritual for 2–3yo:
 *   1. 🫧 抹泡泡 (Sponge)  — Tap or rub on Mame to cover him in bouncy glossy cel-shaded soap bubbles!
 *   2. 💧 沖溫水 (Ladle)   — Pour warm spring water arcs with wooden hinoki ladle to rinse bubbles away!
 *   3. 🌬️ 吹蓬蓬 (Dryer)   — Warm cozy pastel hairdryer fluffs Mame's fur with starry sparkles!
 *   4. 🍊 換頭飾 (Dress)   — Swap cute Japanese onsen head accessories (Towel+Yuzu / Sakura Crown / Mini Duck!)
 *   + Tap the bobbing yellow rubber ducky anytime for squeaks & splashes!
 */

import * as THREE from "three";
import {
  loadAnimeGLB,
  setupAnimeLighting,
  attachAnimeBackdrop,
  fitAnimeCamera,
  createAnimeOrbitControls,
  createAnimeCharacterRig,
  triggerAnimeJoy,
  updateAnimeCharacterRig,
  createAnimeBurstPool,
  createPointerHelpers,
  bindWindowPointer,
} from "../engine/animeToon.js";

const HAT_NAMES = [
  { key: "AccTowel",  label: "溫泉毛巾＋柚子" },
  { key: "AccSakura", label: "粉紅櫻花花環" },
  { key: "AccDuck",   label: "小黃鴨王冠" },
];

export async function createOnsenScene(ctx) {
  const { audio } = ctx.options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, ctx.width / Math.max(1, ctx.height), 0.1, 120);

  attachAnimeBackdrop(scene, "./art/bg_onsen_view.webp");
  setupAnimeLighting(scene, {
    sunPos: [5.0, 8.8, 6.8],
    sunColor: 0xFFF5DF,
    sunIntensity: 1.7,
    skyColor: 0xFFEBC8,
    groundColor: 0xC8B08A,
    hemiIntensity: 0.78,
  });

  const world = new THREE.Group();
  scene.add(world);

  const [tub, mame, duck, sponge, ladle, dryer] = await Promise.all([
    loadAnimeGLB("./models/onsen/onsen_tub.glb"),
    loadAnimeGLB("./models/chars/char_mame.glb"),
    loadAnimeGLB("./models/onsen/onsen_duck.glb"),
    loadAnimeGLB("./models/onsen/tool_sponge.glb"),
    loadAnimeGLB("./models/onsen/tool_ladle.glb"),
    loadAnimeGLB("./models/onsen/tool_dryer.glb"),
  ]);

  world.add(tub.root);

  // Mame Shiba sits snugly inside the warm hinoki wooden tub!
  mame.root.position.set(0, 0.34, 0.06);
  mame.root.scale.setScalar(1.16);
  world.add(mame.root);
  const mameRig = createAnimeCharacterRig(mame, { baseY: 0.34, baseRotY: 0 });

  // Accessory visibility control
  let hatIdx = 0;
  function applyHat(idx) {
    hatIdx = idx;
    HAT_NAMES.forEach((h, i) => {
      if (mame.parts[h.key]) mame.parts[h.key].visible = i === hatIdx;
    });
  }
  applyHat(0);

  // Bobbing yellow rubber ducky floating in the tub water!
  duck.root.position.set(-0.88, 0.84, 0.56);
  duck.root.rotation.y = 0.65;
  duck.root.scale.setScalar(0.95);
  world.add(duck.root);
  let duckBounce = 0;

  // Floating 3D active tool models (swoop around Mame when used!)
  const toolModels = { sponge: sponge.root, ladle: ladle.root, dryer: dryer.root };
  Object.values(toolModels).forEach((m) => {
    m.visible = false;
    world.add(m);
  });

  // Bouncy 3D Cel-Shaded Soap Foam Bubbles clinging to Mame!
  const foamGroup = new THREE.Group();
  mame.root.add(foamGroup);
  const foamGeo = new THREE.SphereGeometry(0.11, 12, 10);
  const foamMat = new THREE.MeshToonMaterial({ color: 0xFFFDFC });
  const foamBubbles = [];
  const foamSpots = [
    [-0.28, 1.38, 0.25], [0.28, 1.38, 0.25], [0.0, 1.54, 0.22],
    [-0.35, 1.12, 0.32], [0.35, 1.12, 0.32], [-0.16, 1.48, 0.26],
    [0.16, 1.48, 0.26], [-0.30, 0.84, 0.36], [0.30, 0.84, 0.36],
    [0.0, 0.78, 0.42], [-0.22, 1.24, 0.34], [0.22, 1.24, 0.34],
  ];
  for (const [fx, fy, fz] of foamSpots) {
    const b = new THREE.Mesh(foamGeo, foamMat);
    b.position.set(fx, fy, fz);
    b.scale.setScalar(0.001);
    b.visible = false;
    b.userData = { active: false, scale: 0.001, target: 0.001, ph: Math.random() * 6.28 };
    foamGroup.add(b);
    foamBubbles.push(b);
  }

  // Rising Cozy Onsen Steam Puffs!
  const steamGeo = new THREE.SphereGeometry(0.22, 8, 6);
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xFFFBF2, transparent: true, opacity: 0.28, depthWrite: false });
  const steams = [];
  for (let i = 0; i < 10; i++) {
    const s = new THREE.Mesh(steamGeo, steamMat);
    const a = (i / 10) * Math.PI * 2;
    s.position.set(Math.cos(a) * 0.95, 1.0 + (i % 4) * 0.45, Math.sin(a) * 0.75 - 0.15);
    s.userData = { bx: s.position.x, bz: s.position.z, speed: 0.35 + (i % 3) * 0.12, ph: i * 0.7 };
    world.add(s);
    steams.push(s);
  }

  const bursts = createAnimeBurstPool(scene, 56);
  const controls = createAnimeOrbitControls(camera, ctx.domElement, {
    target: [0, 1.15, 0.05],
    minPolar: 0.90,
    maxPolar: 1.42,
    minAzimuth: -0.45,
    maxAzimuth: 0.45,
  });

  function applyFraming(w, h) {
    const portrait = h > w;
    fitAnimeCamera(camera, w, h, {
      worldW: portrait ? 4.4 : 6.4,
      worldH: portrait ? 5.6 : 4.2,
      targetX: 0,
      targetY: portrait ? 1.05 : 1.15,
      targetZ: 0.05,
      elevDeg: portrait ? 17 : 15,
      minDist: 5.4,
      maxDist: 13.0,
    });
    controls.target.set(0, portrait ? 1.05 : 1.15, 0.05);
    controls.update();
  }
  applyFraming(ctx.width, ctx.height);

  // ── HUD & 4 Tactile Onsen Ritual Buttons ──
  const ui = document.createElement("div");
  ui.className = "game-ui";
  ctx.hudEl.appendChild(ui);

  const topBar = document.createElement("div");
  topBar.className = "game-top";
  const banner = document.createElement("div");
  banner.className = "anime-banner";
  banner.textContent = "🛁 溫泉小柴犬 · 幫豆柴抹泡泡洗香香！";
  topBar.appendChild(banner);
  ui.appendChild(topBar);

  const dock = document.createElement("div");
  dock.className = "game-dock";
  dock.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(dock);

  let activeTool = "sponge"; // sponge | ladle | dryer | dress
  let toolActionT = 0;
  let lastVoiceTool = "";
  const toolButtons = {};

  const TOOLS = [
    { id: "sponge", label: "🫧 抹泡泡" },
    { id: "ladle",  label: "💧 沖溫水" },
    { id: "dryer",  label: "🌬️ 吹蓬蓬" },
    { id: "dress",  label: "🍊 換頭飾" },
  ];

  function selectTool(id) {
    activeTool = id;
    Object.entries(toolButtons).forEach(([k, b]) => b.classList.toggle("active", k === id));
    if (id === "dress") {
      applyHat((hatIdx + 1) % HAT_NAMES.length);
      banner.textContent = `✨ 豆柴戴上了「${HAT_NAMES[hatIdx].label}」好可愛！`;
      triggerAnimeJoy(mameRig, 1.6, 1.2);
      bursts.burst(0, 2.35, 0.15, 20, [0xFFE670, 0xFF9EC0, 0xFFFFFF]);
      audio?.playBloom?.();
      audio?.playVoice?.("onsen_dress");
    } else {
      audio?.playTap?.();
      triggerToolAction();
    }
  }

  for (const t of TOOLS) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dock-item" + (t.id === activeTool ? " active" : "");
    b.textContent = t.label;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      selectTool(t.id);
    });
    dock.appendChild(b);
    toolButtons[t.id] = b;
  }

  function triggerToolAction() {
    toolActionT = 1.15;
    if (activeTool === "sponge") {
      // Add bouncy soap bubbles all over Mame!
      let added = 0;
      for (const b of foamBubbles) {
        if (!b.userData.active && added < 4) {
          b.userData.active = true;
          b.userData.target = 0.85 + Math.random() * 0.5;
          b.visible = true;
          added += 1;
        }
      }
      if (added === 0) {
        foamBubbles.forEach((b) => { b.userData.target = 1.15 + Math.random() * 0.35; });
      }
      banner.textContent = "🫧 哇哈哈，好多軟綿綿的泡泡！";
      bursts.burst(0, 1.55, 0.35, 14, [0xFFFFFF, 0xCCF2FF, 0xFFD8EC], { speed: 2.0, grav: -0.6 });
      triggerAnimeJoy(mameRig, 1.2, 1.0);
      audio?.playBubbles?.();
      if (lastVoiceTool !== "sponge") {
        lastVoiceTool = "sponge";
        audio?.playVoice?.("onsen_soap");
      }
    } else if (activeTool === "ladle") {
      // Rinse soap bubbles cleanly away in sparkling arcs!
      for (const b of foamBubbles) {
        b.userData.active = false;
        b.userData.target = 0.001;
      }
      banner.textContent = "💧 嘩啦啦，把泡泡沖得乾乾淨淨囉！";
      bursts.burst(0, 1.95, 0.25, 22, [0x6CD4FA, 0xB8F0FF, 0xFFFFFF], { speed: 2.3, grav: 5.5 });
      triggerAnimeJoy(mameRig, 1.3, 1.05);
      audio?.playWater?.();
      if (lastVoiceTool !== "ladle") {
        lastVoiceTool = "ladle";
        audio?.playVoice?.("onsen_rinse");
      }
    } else if (activeTool === "dryer") {
      for (const b of foamBubbles) {
        b.userData.active = false;
        b.userData.target = 0.001;
      }
      banner.textContent = "🌬️ 呼呼呼，豆柴變得毛茸茸閃亮亮囉！";
      bursts.burst(0, 1.65, 0.3, 20, [0xFFE670, 0xFFF4B8, 0xFFFFFF], { speed: 2.6, grav: -0.4 });
      triggerAnimeJoy(mameRig, 1.5, 1.15);
      audio?.playBreeze?.();
      if (lastVoiceTool !== "dryer") {
        lastVoiceTool = "dryer";
        audio?.playVoice?.("onsen_dry");
      }
    } else if (activeTool === "dress") {
      applyHat((hatIdx + 1) % HAT_NAMES.length);
      banner.textContent = `✨ 豆柴戴上了「${HAT_NAMES[hatIdx].label}」好可愛！`;
      triggerAnimeJoy(mameRig, 1.5, 1.15);
      bursts.burst(0, 2.35, 0.15, 18, [0xFFE670, 0xFF9EC0, 0xFFFFFF]);
      audio?.playBloom?.();
      audio?.playVoice?.("onsen_dress");
    }
  }

  // Tap or rub directly on Mame or the yellow rubber ducky!
  const ptr = createPointerHelpers(camera, ctx.domElement);
  const hitTargets = [mame.root, duck.root];
  let downPos = null;
  let scrubbing = false;
  let lastScrubTs = 0;

  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      downPos = { x: e.clientX, y: e.clientY };
      const hits = ptr.pick(e.clientX, e.clientY, hitTargets);
      if (hits.length) {
        let o = hits[0].object;
        while (o && o !== mame.root && o !== duck.root) o = o.parent;
        if (o === mame.root) {
          scrubbing = true;
          controls.enabled = false;
          triggerToolAction();
          lastScrubTs = performance.now();
        } else if (o === duck.root) {
          duckBounce = 1.0;
          bursts.burst(duck.root.position.x, duck.root.position.y + 0.35, duck.root.position.z, 10, [0x6CD4FA, 0xFFE670]);
          audio?.playPop?.(1.45);
        }
      }
    },
    onMove(e) {
      if (!scrubbing) return;
      const now = performance.now();
      if (now - lastScrubTs > 260) {
        const hits = ptr.pick(e.clientX, e.clientY, [mame.root]);
        if (hits.length) {
          triggerToolAction();
          lastScrubTs = now;
        }
      }
    },
    onUp() {
      downPos = null;
      scrubbing = false;
      controls.enabled = true;
    },
  });

  const timers = [];
  let destroyed = false;
  timers.push(window.setTimeout(() => { if (!destroyed) audio?.playVoice?.("intro_onsen"); }, 350));

  return {
    scene,
    camera,
    resize: applyFraming,
    update(dt, elapsed) {
      if (destroyed) return;
      controls.update();
      updateAnimeCharacterRig(mameRig, dt, elapsed, ctx.pointerNdc);

      // Animate floating rubber ducky!
      if (duckBounce > 0) duckBounce = Math.max(0, duckBounce - dt * 2.5);
      duck.root.position.y = 0.84 + Math.sin(elapsed * 2.8) * 0.035 + Math.sin(duckBounce * Math.PI) * 0.22;
      duck.root.rotation.z = Math.sin(elapsed * 2.4) * 0.08;

      // Animate active 3D bath tool orbiting/pouring smoothly over Mame!
      Object.entries(toolModels).forEach(([k, m]) => {
        m.visible = toolActionT > 0 && k === activeTool;
      });
      if (toolActionT > 0) {
        toolActionT = Math.max(0, toolActionT - dt);
        const m = toolModels[activeTool];
        if (m) {
          if (activeTool === "sponge") {
            m.position.set(Math.sin(elapsed * 12) * 0.52, 1.55 + Math.cos(elapsed * 12) * 0.24, 0.72);
            m.rotation.z = Math.sin(elapsed * 12) * 0.35;
          } else if (activeTool === "ladle") {
            m.position.set(0.68, 2.28, 0.42);
            m.rotation.set(0, 0, 0.62 + Math.sin(elapsed * 9) * 0.12);
          } else if (activeTool === "dryer") {
            m.position.set(0.95, 1.72 + Math.sin(elapsed * 8) * 0.14, 0.55);
            m.rotation.set(0, -0.35, Math.sin(elapsed * 8) * 0.12);
          }
        }
      }

      // Animate clinging soap foam bubbles!
      for (const b of foamBubbles) {
        b.userData.scale += (b.userData.target - b.userData.scale) * Math.min(1, dt * 8.5);
        if (b.userData.scale < 0.02 && !b.userData.active) {
          b.visible = false;
        } else {
          const pulse = 1 + Math.sin(elapsed * 4.5 + b.userData.ph) * 0.08;
          b.scale.setScalar(b.userData.scale * pulse);
        }
      }

      // Rising warm bathhouse steam wisps
      for (const s of steams) {
        s.position.y += s.userData.speed * dt;
        s.position.x = s.userData.bx + Math.sin(elapsed * 1.4 + s.userData.ph) * 0.16;
        if (s.position.y > 2.9) s.position.y = 0.95;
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
