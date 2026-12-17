/**
 * KidsGames v13.0 — 晴空櫻丘小鎮 (Sakura Hilltop Village Hub)
 *
 * Features:
 *   - Hand-painted Makoto Shinkai blue summer sky backdrop + drifting 3D sakura petals
 *   - Blender 4.0 UV-textured hilltop terrace, red-tiled bakery cottage & billowing sakura tree
 *   - All 4 sculpted, Sphere-DataTransfer normal-smoothed anime hero characters standing live
 *     with real-time Cursor/Touch Gaze Tracking, blinking, and interactive tap cheers!
 *   - Toddler-safe bounded OrbitControls + 4 illustrated anime game cards (ZERO emoji clutter!)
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

export const FLAGSHIP_GAMES = [
  {
    key: "garden",
    title: "櫻花小園丁",
    desc: "種下魔法種子澆水賞蝶",
    age: "2–3歲",
    ageClass: "age-23",
    art: "./art/card_garden.webp",
  },
  {
    key: "onsen",
    title: "溫泉小柴犬",
    desc: "泡泡浴沖水與換可愛頭飾",
    age: "2–3歲",
    ageClass: "age-23",
    art: "./art/card_onsen.webp",
  },
  {
    key: "bento",
    title: "可愛便當職人",
    desc: "手作熊貓飯糰與日式便當",
    age: "4–5歲",
    ageClass: "age-45",
    art: "./art/card_bento.webp",
  },
  {
    key: "postman",
    title: "貓咪郵差送信去",
    desc: "旋轉和風小橋幫咪醬送信",
    age: "4–5歲",
    ageClass: "age-45",
    art: "./art/card_postman.webp",
  },
];

export async function createHubScene(ctx) {
  const { audio, onOpenGame } = ctx.options;
  const scene = new THREE.Scene();
  // Telephoto 34° anime lens for cinematic theatrical film compression!
  const camera = new THREE.PerspectiveCamera(34, ctx.width / Math.max(1, ctx.height), 0.1, 120);

  attachAnimeBackdrop(scene, "./art/bg_hub_sky.webp");
  setupAnimeLighting(scene, {
    sunPos: [6.0, 9.5, 7.2],
    sunIntensity: 1.7,
    hemiIntensity: 0.78,
  });

  const world = new THREE.Group();
  scene.add(world);

  // Load Hub village + all 4 flagship anime characters in parallel!
  const [terrace, cottage, sakuraTree, hana, mame, ume, mikan] = await Promise.all([
    loadAnimeGLB("./models/hub/hub_terrace.glb"),
    loadAnimeGLB("./models/hub/hub_cottage.glb"),
    loadAnimeGLB("./models/hub/hub_sakura_tree.glb"),
    loadAnimeGLB("./models/chars/char_hana.glb"),
    loadAnimeGLB("./models/chars/char_mame.glb"),
    loadAnimeGLB("./models/chars/char_ume.glb"),
    loadAnimeGLB("./models/chars/char_mikan.glb"),
  ]);

  terrace.root.position.set(0, -0.22, 0);
  world.add(terrace.root);

  cottage.root.position.set(-2.65, 0.04, -1.42);
  cottage.root.rotation.y = 0.36;
  cottage.root.scale.setScalar(0.92);
  world.add(cottage.root);

  sakuraTree.root.position.set(2.75, 0.04, -1.35);
  sakuraTree.root.rotation.y = -0.32;
  sakuraTree.root.scale.setScalar(0.94);
  world.add(sakuraTree.root);
  const canopyPivot = sakuraTree.parts.CanopyPivot || null;

  // Hide mutually exclusive onsen hats on Mame in Hub (keep cute folded towel + yuzu!)
  if (mame.parts.AccSakura) mame.parts.AccSakura.visible = false;
  if (mame.parts.AccDuck) mame.parts.AccDuck.visible = false;

  // Arrange all 4 sculpted anime heroes across the sunlit terrace!
  const heroDefs = [
    { id: "hana",  inst: hana,  x: -2.05, y: 0.08, z: 0.72, ry: 0.24,  scale: 0.96, voice: "char_hana",  game: "garden" },
    { id: "mame",  inst: mame,  x: -0.72, y: 0.08, z: 1.05, ry: 0.08,  scale: 0.90, voice: "char_mame",  game: "onsen" },
    { id: "ume",   inst: ume,   x:  0.72, y: 0.08, z: 1.05, ry: -0.08, scale: 0.96, voice: "char_ume",   game: "bento" },
    { id: "mikan", inst: mikan, x:  2.05, y: 0.08, z: 0.72, ry: -0.24, scale: 0.94, voice: "char_mikan", game: "postman" },
  ];

  const heroes = [];
  const clickables = [];

  for (let i = 0; i < heroDefs.length; i++) {
    const d = heroDefs[i];
    d.inst.root.position.set(d.x, d.y, d.z);
    d.inst.root.rotation.y = d.ry;
    d.inst.root.scale.setScalar(d.scale);
    d.inst.root.userData.heroId = d.id;
    world.add(d.inst.root);

    const shd = createContactShadow(0.55, 0.22);
    shd.position.set(d.x, d.y + 0.015, d.z);
    world.add(shd);

    const rig = createAnimeCharacterRig(d.inst, { baseY: d.y, baseRotY: d.ry, phase: i * 1.4 });
    heroes.push({ def: d, rig });
    clickables.push(d.inst.root);
  }

  const petals = createSakuraPetalSystem(scene, 26, { x: 6.2, yMin: 0.2, yMax: 4.8, z: 3.4 });
  const bursts = createAnimeBurstPool(scene, 48);

  const controls = createAnimeOrbitControls(camera, ctx.domElement, {
    target: [0, 0.72, 0.2],
    minPolar: 1.02,
    maxPolar: 1.44,
    minAzimuth: -0.52,
    maxAzimuth: 0.52,
  });

  // Snap camera immediately on frame 0 (AGENTS.md §3!)
  function applyFraming(w, h) {
    const portrait = h > w;
    fitAnimeCamera(camera, w, h, {
      worldW: portrait ? 8.2 : 9.0,
      worldH: portrait ? 8.0 : 5.4,
      targetX: 0,
      targetY: portrait ? -0.15 : 0.58,
      targetZ: 0.35,
      elevDeg: portrait ? 13 : 11,
      minDist: 7.4,
      maxDist: 20.0,
    });
    controls.target.set(0, portrait ? -0.15 : 0.58, 0.35);
    controls.update();
  }
  applyFraming(ctx.width, ctx.height);

  // Interactive tap on any 3D anime character -> Joy Jump + Sparkles + Character Voice!
  const ptr = createPointerHelpers(camera, ctx.domElement);
  let downPos = null;
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      downPos = { x: e.clientX, y: e.clientY };
    },
    onUp(e) {
      if (!downPos) return;
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (dist > 14) return; // Was an OrbitControls camera drag!
      const hits = ptr.pick(e.clientX, e.clientY, clickables);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.heroId) o = o.parent;
      if (!o) return;
      const found = heroes.find((h) => h.def.id === o.userData.heroId);
      if (found) {
        triggerAnimeJoy(found.rig, 1.5, 1.15);
        bursts.burst(found.def.x, found.def.y + 1.25, found.def.z + 0.25, 14);
        audio?.playBloom?.();
        audio?.playVoice?.(found.def.voice);
      }
    },
  });

  // ── Illustrated Japanese Anime Hub HUD (ZERO backdrop-filter!) ──
  const ui = document.createElement("div");
  ui.className = "hub-ui";
  ctx.hudEl.appendChild(ui);

  const header = document.createElement("div");
  header.className = "hub-header";
  header.innerHTML = `
    <div class="anime-banner">🌸 晴空櫻丘小鎮 · 日系動漫 3D 樂園</div>
    <div class="hub-sub">點點小夥伴打招呼 · 滑動畫面看小鎮 · 選一個遊戲出發！</div>
  `;
  ui.appendChild(header);

  const deck = document.createElement("div");
  deck.className = "hub-deck";
  deck.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(deck);

  for (const g of FLAGSHIP_GAMES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "anime-game-card";
    btn.dataset.gameKey = g.key;
    btn.innerHTML = `
      <div class="card-art-wrap">
        <img src="${g.art}" alt="${g.title}" decoding="async" />
        <span class="card-age-tag ${g.ageClass}">${g.age}</span>
      </div>
      <div class="card-meta">
        <div class="card-title">${g.title}</div>
        <div class="card-desc">${g.desc}</div>
      </div>
    `;
    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      audio?.playTap?.();
      onOpenGame?.(g.key);
    });
    deck.appendChild(btn);
  }

  let destroyed = false;

  return {
    scene,
    camera,
    resize: applyFraming,
    update(dt, elapsed) {
      if (destroyed) return;
      controls.update();
      if (canopyPivot) {
        canopyPivot.rotation.z = Math.sin(elapsed * 1.1) * 0.035;
        canopyPivot.rotation.x = Math.cos(elapsed * 0.85) * 0.025;
      }
      for (const h of heroes) {
        updateAnimeCharacterRig(h.rig, dt, elapsed, ctx.pointerNdc);
      }
      petals.update(dt, elapsed);
      bursts.update(dt);
    },
    dispose() {
      destroyed = true;
      unbindPtr();
      controls.dispose();
    },
  };
}
