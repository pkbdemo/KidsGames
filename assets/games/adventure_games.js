/**
 * KidsGames v12.0 — All 4 5yo Studio Ghibli 3D Adventure Worlds (Completely Redesigned)
 *  10. blocks — 《天空之島建築師》 3D Sky Island Architectural Sandbox (game_blocks/*.glb)
 *  11. memory — 《魔法圖書館翻牌》 Arcane Ghibli Library Card Sanctum (game_memory/*.glb)
 *  12. driver — 《海濱公路雙翼車》 Mediterranean Seaside Coastal Touring (game_driver/*.glb)
 *  13. runner — 《魔女掃帚大冒險》 Witch's Broomstick Sky-Flight Runner (game_runner/*.glb)
 *
 * STRICT AGENTS.md COMPLIANCE:
 *  - Zero GPU ShadowMap, zero backdrop-filter, zero cross-game GLB sharing
 *  - Blocks 6x6 floor tiles strictly use BoxGeometry
 *  - Memory card back-face strictly preserves rotation.x = Math.PI/2, scale(-1,-1,1), DoubleSide, 192x192 CanvasTexture
 *  - Driver follow-camera snaps instantaneously via _snapCamera() in constructor (frame 0 lock-on)
 *  - Window-bound pointer release handlers + timer pools with destroyed guard
 */

import {
  getGhibliThree,
  createGhibliSky,
  createGhibliCelMaterial,
  createGhibliContactShadow,
  createGhibliBurstPool,
  getSharedGhibliGeo,
} from "../ghibli-npr.js";
import { instantiateSceneGLB } from "../glb-loader.js";
import {
  createTimerPool,
  fitGhibliCamera,
  createRayHelper,
  bindWindowPointer,
  createGhibliHUD,
} from "./common.js";

// ═════════════════════════════════════════════════════════════════════════════
// 10. BLOCKS — 《天空之島建築師》 3D Sky Island Architectural Sandbox
// ═════════════════════════════════════════════════════════════════════════════

const BLDG_TYPES = [
  { id: "bldg_cottage",   label: "🏠 小屋",   h: 0.92 },
  { id: "bldg_windmill",  label: "🌬️ 風車",  h: 1.35 },
  { id: "bldg_belltower", label: "🔔 鐘樓",   h: 1.55 },
  { id: "bldg_bridge",    label: "🌉 石橋",   h: 0.85 },
  { id: "bldg_camphor",   label: "🌳 樟樹",   h: 1.15 },
  { id: "bldg_crystal",   label: "💎 飛行石", h: 1.20 },
];

const ROOF_COLORS = [
  { name: "紅瓦", hex: 0xDE5C4C },
  { name: "海藍", hex: 0x4E8ED8 },
  { name: "金黃", hex: 0xF2C24A },
  { name: "新綠", hex: 0x54BC64 },
  { name: "櫻粉", hex: 0xEF7BA2 },
  { name: "紫羅", hex: 0x9C7BE4 },
];

export function createBlocksScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 140);
  const sky = createGhibliSky("summer", 160, 110, -40);
  scene.add(sky);

  const world = new T.Group();
  scene.add(world);

  // Tapered Laputa stone pedestal hanging beneath the 6x6 build grid
  const baseInst = instantiateSceneGLB("blocks", "sky_citadel_base");
  if (baseInst) {
    baseInst.root.position.set(0, -0.08, 0);
    world.add(baseInst.root);
  }

  // STRICT AGENTS.md §3: 6x6 flat build grid tiles MUST use BoxGeometry!
  const GRID_N = 6;
  const TILE_STEP = 1.04;
  const tileGeo = getSharedGhibliGeo("blk_tile_box", () => new T.BoxGeometry(0.96, 0.16, 0.96));
  const tileMatA = createGhibliCelMaterial(0x64C664, { surface: "cel_foliage", shadowHex: 0x3A8A54, hiHex: 0x9EE87E });
  const tileMatB = createGhibliCelMaterial(0x58BA5C, { surface: "cel_foliage", shadowHex: 0x337E4C, hiHex: 0x8EE074 });

  const tiles = [];
  const stacks = Array.from({ length: GRID_N }, () => Array.from({ length: GRID_N }, () => []));
  const bldgGroup = new T.Group();
  world.add(bldgGroup);

  const animatedSails = [];
  const animatedCrystals = [];

  for (let gx = 0; gx < GRID_N; gx++) {
    for (let gz = 0; gz < GRID_N; gz++) {
      const m = new T.Mesh(tileGeo, (gx + gz) % 2 === 0 ? tileMatA : tileMatB);
      const wx = (gx - (GRID_N - 1) * 0.5) * TILE_STEP;
      const wz = (gz - (GRID_N - 1) * 0.5) * TILE_STEP;
      m.position.set(wx, 0, wz);
      m.userData.gridCell = { gx, gz, wx, wz };
      world.add(m);
      tiles.push(m);
    }
  }

  const burstPool = createGhibliBurstPool(scene, 56);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🏰 天空之島建築師", subtitle: "點擊綠地蓋浮空城鎮，拖曳背景轉 360°！", topRight: "🏠 0" });

  let selectedBldgIdx = 0;
  let selectedColorIdx = 0;
  let eraseMode = false;
  let totalPlaced = 0;

  let orbitYaw = 0.65;
  let orbitPitch = 0.56;
  let orbitDist = 11.2;

  function updateOrbitCamera() {
    const aspect = Math.max(0.45, ctx.width / Math.max(1, ctx.height));
    camera.aspect = aspect;
    const baseDist = aspect < 0.8 ? 15.8 : 11.2;
    orbitDist = baseDist;
    const cy = Math.sin(orbitPitch) * orbitDist;
    const ch = Math.cos(orbitPitch) * orbitDist;
    camera.position.set(Math.sin(orbitYaw) * ch, cy + 0.65, Math.cos(orbitYaw) * ch);
    camera.lookAt(0, 0.75, 0);
    camera.updateProjectionMatrix();
    const dir = new T.Vector3(0, 0.75, 0).sub(camera.position).normalize();
    sky.position.copy(camera.position).addScaledVector(dir, 52);
    sky.lookAt(camera.position);
  }
  updateOrbitCamera();

  function placeBuilding(gx, gz, wx, wz, bIdx = selectedBldgIdx, cIdx = selectedColorIdx, silent = false) {
    const colStack = stacks[gx][gz];
    if (eraseMode && !silent) {
      if (colStack.length > 0) {
        const rem = colStack.pop();
        bldgGroup.remove(rem.root);
        totalPlaced = Math.max(0, totalPlaced - 1);
        hud.setBadge(`🏠 ${totalPlaced}`);
        audio?.playPop?.(2);
        burstPool.burst(wx, rem.y + 0.5, wz, 10, 0xFFF2C4);
      }
      return;
    }
    if (colStack.length >= 4) {
      audio?.playBoing?.(0.9);
      hud.showToast("這格已經蓋到最高層囉！", 950);
      return;
    }
    const def = BLDG_TYPES[bIdx];
    const col = ROOF_COLORS[cIdx];
    const y = 0.08 + colStack.reduce((sum, it) => sum + it.h, 0);
    const inst = instantiateSceneGLB("blocks", def.id, { tintColor: col.hex, cloneMaterials: true });
    if (!inst) return;
    inst.root.position.set(wx, y, wz);
    inst.root.scale.setScalar(0.01);
    inst.root.userData.gridCell = { gx, gz, wx, wz };
    bldgGroup.add(inst.root);

    if (inst.parts.SailsPivot) animatedSails.push(inst.parts.SailsPivot);
    if (inst.parts.CrystalPivot) animatedCrystals.push(inst.parts.CrystalPivot);

    const item = { root: inst.root, h: def.h, y, pop: 0 };
    colStack.push(item);
    totalPlaced++;
    hud.setBadge(`🏠 ${totalPlaced}`);
    if (!silent) {
      audio?.playBlockPlace?.(totalPlaced);
      burstPool.burst(wx, y + 0.6, wz, 12, col.hex);
      if (totalPlaced === 8 || totalPlaced === 15) {
        audio?.playCelebrate?.();
        hud.showToast("✨ 美麗的天空之城誕生了！", 1450);
      }
    }
  }

  // Starter sample sky village (1 windmill, 1 cottage, 1 camphor tree, 1 levitation crystal)
  placeBuilding(1, 1, (1 - 2.5) * TILE_STEP, (1 - 2.5) * TILE_STEP, 1, 1, true);
  placeBuilding(4, 1, (4 - 2.5) * TILE_STEP, (1 - 2.5) * TILE_STEP, 5, 1, true);
  placeBuilding(2, 3, (2 - 2.5) * TILE_STEP, (3 - 2.5) * TILE_STEP, 0, 0, true);
  placeBuilding(4, 4, (4 - 2.5) * TILE_STEP, (4 - 2.5) * TILE_STEP, 4, 3, true);

  // Build clean parchment HUD controls (Building types + Color cycler + Erase + Rotate + Clear)
  const bldgButtons = [];
  BLDG_TYPES.forEach((b, i) => {
    const btn = hud.addButton(b.label, () => {
      selectedBldgIdx = i;
      eraseMode = false;
      refreshButtons();
      audio?.playSoftTap?.();
    }, { active: i === 0, compact: true });
    bldgButtons.push(btn);
  });

  const colorBtn = hud.addButton("🎨 紅瓦", () => {
    selectedColorIdx = (selectedColorIdx + 1) % ROOF_COLORS.length;
    eraseMode = false;
    refreshButtons();
    audio?.playSoftTap?.();
  }, { compact: true });

  const eraseBtn = hud.addButton("🔨 拆", () => {
    eraseMode = !eraseMode;
    refreshButtons();
    audio?.playSoftTap?.();
  }, { compact: true });

  hud.addButton("🔄 轉", () => {
    orbitYaw += Math.PI * 0.25;
    updateOrbitCamera();
    audio?.playSoftTap?.();
  }, { compact: true });

  function refreshButtons() {
    bldgButtons.forEach((b, i) => {
      b.style.background = !eraseMode && selectedBldgIdx === i ? "#FFE078" : "#FFFDF5";
    });
    const c = ROOF_COLORS[selectedColorIdx];
    colorBtn.textContent = `🎨 ${c.name}`;
    colorBtn.style.background = "#" + c.hex.toString(16).padStart(6, "0");
    colorBtn.style.color = selectedColorIdx === 2 ? "#3E2A1E" : "#FFFFFF";
    eraseBtn.style.background = eraseMode ? "#FFB4AC" : "#FFFDF5";
  }
  refreshButtons();

  let ptrDown = false;
  let isOrbitDrag = false;
  let lastXY = { x: 0, y: 0 };
  let startXY = { x: 0, y: 0 };

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      ptrDown = true;
      isOrbitDrag = false;
      lastXY = { x: e.clientX, y: e.clientY };
      startXY = { x: e.clientX, y: e.clientY };
    },
    onMove(e) {
      if (!ptrDown) return;
      const dx = e.clientX - lastXY.x;
      const dy = e.clientY - lastXY.y;
      lastXY = { x: e.clientX, y: e.clientY };
      if (Math.hypot(e.clientX - startXY.x, e.clientY - startXY.y) > 10) {
        isOrbitDrag = true;
        orbitYaw -= dx * 0.009;
        orbitPitch = Math.max(0.28, Math.min(1.18, orbitPitch + dy * 0.007));
        updateOrbitCamera();
      }
    },
    onUp(e) {
      if (!ptrDown) return;
      ptrDown = false;
      if (isOrbitDrag) return;
      const targets = [...tiles, ...bldgGroup.children];
      const hits = ray.pick(e.clientX, e.clientY, targets);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.gridCell) o = o.parent;
      if (!o) return;
      const { gx, gz, wx, wz } = o.userData.gridCell;
      placeBuilding(gx, gz, wx, wz);
    },
  });

  let t = 0;
  return {
    scene,
    camera,
    resize(w, h) {
      ctx.width = w;
      ctx.height = h;
      updateOrbitCamera();
    },
    update(dt) {
      t += dt;
      world.position.y = Math.sin(t * 1.1) * 0.14;
      for (const s of animatedSails) s.rotation.z -= dt * 1.65;
      for (const c of animatedCrystals) {
        c.rotation.y += dt * 1.8;
        c.position.y = 0.90 + Math.sin(t * 3.0) * 0.10;
      }
      for (let gx = 0; gx < GRID_N; gx++) {
        for (let gz = 0; gz < GRID_N; gz++) {
          for (const it of stacks[gx][gz]) {
            if (it.pop < 1) {
              it.pop = Math.min(1, it.pop + dt * 6.0);
              const s = it.pop < 0.7 ? it.pop / 0.7 * 1.08 : 1.08 - ((it.pop - 0.7) / 0.3) * 0.08;
              it.root.scale.setScalar(Math.max(0.01, s));
            }
          }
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

// ═════════════════════════════════════════════════════════════════════════════
// 11. MEMORY — 《魔法圖書館翻牌》 Arcane Ghibli Library Card Sanctum
//     STRICT AGENTS.md §3:
//       - Back plane ONLY rotation.x = Math.PI / 2, scale.set(-1, -1, 1)
//       - MeshBasicMaterial({ map, side: THREE.DoubleSide })
//       - 192x192 CanvasTexture (generateMipmaps = false, LinearFilter)
//       - Portrait mobile auto-transpose (3x2 -> 2x3, 4x3 -> 3x4)
// ═════════════════════════════════════════════════════════════════════════════

const GRIMOIRE_EMBLEMS = [
  { id: "leaf",     label: "森林精靈", emoji: "🌿", bg: "#E6F6DF", ring: "#48A658" },
  { id: "train",    label: "海上列車", emoji: "🚂", bg: "#DFF1FC", ring: "#4296D8" },
  { id: "witch",    label: "魔女掃帚", emoji: "🧹", bg: "#EEE4FA", ring: "#8662C8" },
  { id: "airship",  label: "天空飛船", emoji: "🎈", bg: "#FCE8DC", ring: "#DF6248" },
  { id: "pudding",  label: "焦糖布丁", emoji: "🍮", bg: "#FDF3D6", ring: "#D49636" },
  { id: "lantern",  label: "星夜天燈", emoji: "🏮", bg: "#FCE2E8", ring: "#DE5874" },
  { id: "windmill", label: "山丘風車", emoji: "🏡", bg: "#E0F4EC", ring: "#3E9C86" },
  { id: "star",     label: "金平糖星", emoji: "⭐", bg: "#FFF6D4", ring: "#E2A832" },
];

export function createMemoryScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 120);
  scene.add(createGhibliSky("library", 74, 52, -16));

  const world = new T.Group();
  scene.add(world);

  const desk = instantiateSceneGLB("memory", "library_desk");
  if (desk) {
    desk.root.position.set(0, -0.08, 0);
    world.add(desk.root);
  }

  // Synchronously generate crisp 192x192 CanvasTextures for Ghibli emblems (AGENTS.md §3!)
  const emblemTexCache = new Map();
  function getEmblemTexture(em) {
    if (emblemTexCache.has(em.id)) return emblemTexCache.get(em.id);
    const c = document.createElement("canvas");
    c.width = 192;
    c.height = 192;
    const g = c.getContext("2d");

    // Warm cream parchment background + hand-drawn storybook ring
    g.fillStyle = em.bg;
    g.fillRect(0, 0, 192, 192);
    g.strokeStyle = em.ring;
    g.lineWidth = 10;
    g.beginPath();
    g.roundRect(12, 12, 168, 168, 26);
    g.stroke();

    // Inner decorative circle
    g.fillStyle = "#FFFDF8";
    g.beginPath();
    g.arc(96, 82, 54, 0, Math.PI * 2);
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = em.ring;
    g.stroke();

    // Crisp centered icon & Chinese label
    g.font = "68px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(em.emoji, 96, 86);

    g.fillStyle = "#3E2A1E";
    g.font = "900 22px 'Hiragino Maru Gothic ProN','PingFang TC','Noto Sans TC',sans-serif";
    g.fillText(em.label, 96, 156);

    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = T.LinearFilter;
    tex.magFilter = T.LinearFilter;
    emblemTexCache.set(em.id, tex);
    return tex;
  }

  const cardGroup = new T.Group();
  world.add(cardGroup);

  const burstPool = createGhibliBurstPool(scene, 48);
  const hud = createGhibliHUD(ctx.hudEl, { title: "📖 魔法圖書館翻牌", subtitle: "翻開魔導書配對相同圖案！", topRight: "0 / 3 對" });

  let pairCount = 3; // 3 (6 cards), 6 (12 cards), 8 (16 cards)
  let cards = [];
  let flipped = [];
  let matchedPairs = 0;
  let busy = false;

  const backGeo = getSharedGhibliGeo("mem_back_face", () => new T.PlaneGeometry(0.88, 0.88));

  function getGridDims() {
    const portrait = ctx.height > ctx.width;
    let cols = pairCount === 3 ? 3 : 4;
    let rows = (pairCount * 2) / cols;
    // AGENTS.md §3: Auto-transpose non-square grids on portrait mobile!
    if (portrait && cols > rows) [cols, rows] = [rows, cols];
    return { cols, rows };
  }

  function layoutCards() {
    const { cols, rows } = getGridDims();
    const cardScale = pairCount === 3 ? 1.55 : pairCount === 6 ? 1.24 : 1.06;
    const stepX = cardScale * 1.18;
    const stepZ = cardScale * 1.18;

    cards.forEach((c, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      c.homeX = (col - (cols - 1) * 0.5) * stepX;
      c.homeZ = (row - (rows - 1) * 0.5) * stepZ;
      c.baseScale = cardScale;
      c.grp.position.x = c.homeX;
      c.grp.position.z = c.homeZ;
      c.grp.scale.setScalar(cardScale);
    });

    const boardW = cols * stepX + 1.4;
    const boardH = rows * stepZ + 1.6;
    fitGhibliCamera(camera, ctx.width, ctx.height, {
      worldW: boardW,
      worldH: boardH,
      targetX: 0,
      targetY: 0,
      targetZ: 0.1,
      elevDeg: 64,
      minDist: 6.2,
      maxDist: 16.5,
      margin: 1.15,
    });
  }

  function startGame(pairs = pairCount) {
    pairCount = pairs;
    while (cardGroup.children.length) cardGroup.remove(cardGroup.children[0]);
    cards = [];
    flipped = [];
    matchedPairs = 0;
    busy = false;
    hud.setBadge(`0 / ${pairCount} 對`);

    const chosen = [...GRIMOIRE_EMBLEMS].sort(() => Math.random() - 0.5).slice(0, pairCount);
    const deck = [...chosen, ...chosen].sort(() => Math.random() - 0.5);

    deck.forEach((em, idx) => {
      const grp = new T.Group();
      const cardInst = instantiateSceneGLB("memory", "grimoire_card");
      if (cardInst) grp.add(cardInst.root);

      // STRICT AGENTS.md §3 BACK-FACE CARD FORMULA — UNTOUCHED!
      const faceMat = new T.MeshBasicMaterial({
        map: getEmblemTexture(em),
        side: T.DoubleSide,
      });
      const backFace = new T.Mesh(backGeo, faceMat);
      backFace.position.y = -0.068;
      backFace.rotation.x = Math.PI / 2;
      backFace.scale.set(-1, -1, 1);
      grp.add(backFace);

      const card = {
        idx,
        em,
        grp,
        homeX: 0,
        homeZ: 0,
        baseScale: 1,
        angle: 0,
        targetAngle: 0,
        matched: false,
        lift: 0,
      };
      grp.userData.memCard = card;
      cardGroup.add(grp);
      cards.push(card);
    });

    layoutCards();
  }

  const diffBtns = {};
  for (const [p, lbl] of [[3, "6張入門"], [6, "12張進階"], [8, "16張大師"]]) {
    diffBtns[p] = hud.addButton(lbl, () => {
      for (const [k, b] of Object.entries(diffBtns)) b.style.background = Number(k) === p ? "#FFE078" : "#FFFDF5";
      audio?.playSoftTap?.();
      startGame(p);
    }, { active: p === 3, compact: true });
  }

  startGame(3);

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      if (busy) return;
      const hits = ray.pick(e.clientX, e.clientY, cards.map((c) => c.grp));
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.memCard) o = o.parent;
      if (!o) return;
      const card = o.userData.memCard;
      if (card.matched || flipped.includes(card) || flipped.length >= 2) return;

      card.targetAngle = Math.PI;
      flipped.push(card);
      audio?.playCardFlip?.();

      if (flipped.length === 2) {
        const [a, b] = flipped;
        if (a.em.id === b.em.id) {
          a.matched = true;
          b.matched = true;
          flipped = [];
          matchedPairs++;
          hud.setBadge(`${matchedPairs} / ${pairCount} 對`);
          timers.after(() => {
            audio?.playMatchSuccess?.();
            burstPool.burst(a.homeX, 0.5, a.homeZ, 14, 0xFFE680);
            burstPool.burst(b.homeX, 0.5, b.homeZ, 14, 0xFFE680);
            hud.showToast(`✨ 配對成功：${a.em.label}！`, 1000);
          }, 220);

          if (matchedPairs >= pairCount) {
            timers.after(() => {
              audio?.playCelebrate?.();
              burstPool.burst(0, 1.2, 0, 32, 0xFFE680);
              hud.showToast("📖 魔法圖書館全部配對完成！", 1800);
              timers.after(() => startGame(pairCount), 2100);
            }, 600);
          }
        } else {
          busy = true;
          timers.after(() => {
            a.targetAngle = 0;
            b.targetAngle = 0;
            flipped = [];
            busy = false;
            audio?.playSoftTap?.();
          }, 820);
        }
      }
    },
  });

  return {
    scene,
    camera,
    resize(w, h) {
      ctx.width = w;
      ctx.height = h;
      layoutCards();
    },
    update(dt) {
      for (const c of cards) {
        c.angle += (c.targetAngle - c.angle) * Math.min(1, dt * 11);
        c.grp.rotation.z = c.angle;
        const flipLift = Math.sin(c.angle) * 0.55;
        const matchLift = c.matched ? 0.10 : 0;
        c.grp.position.y = 0.08 + flipLift + matchLift;
      }
      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      for (const tx of emblemTexCache.values()) {
        try { tx.dispose(); } catch {}
      }
      emblemTexCache.clear();
      hud.cleanup();
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// 12. DRIVER — 《海濱公路雙翼車》 Mediterranean Seaside Coastal Touring
//     STRICT AGENTS.md §3: Follow-camera calls _snapCamera() in constructor!
// ═════════════════════════════════════════════════════════════════════════════

export function createDriverScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(48, ctx.width / Math.max(1, ctx.height), 0.1, 180);

  // Hand-painted Mediterranean sky dome following camera smoothly in background
  const sky = createGhibliSky("sea", 180, 96, -55);
  scene.add(sky);

  const world = new T.Group();
  scene.add(world);

  const island = instantiateSceneGLB("driver", "coastal_island");
  if (island) world.add(island.root);

  // Striped Mediterranean Lighthouse perched overlooking the sea!
  const lh = instantiateSceneGLB("driver", "coastal_lighthouse");
  let beaconPivot = null;
  if (lh) {
    lh.root.position.set(0, 0.25, -18.2);
    lh.root.scale.setScalar(1.35);
    beaconPivot = lh.parts.BeaconPivot || null;
    world.add(lh.root);
  }

  // 12 Mediterranean Umbrella Pines dotting the scenic coastal ring
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.18;
    const rad = i % 2 === 0 ? 18.2 : 8.4;
    const pine = instantiateSceneGLB("driver", "sea_pine");
    if (pine) {
      pine.root.position.set(Math.cos(a) * rad, 0.0, Math.sin(a) * rad);
      pine.root.scale.setScalar(0.85 + (i % 3) * 0.18);
      pine.root.rotation.y = a;
      world.add(pine.root);
    }
  }

  // 4 Scenic Stone Jump Ramps positioned right along the R=13.5 coastal road!
  const ROAD_R = 13.5;
  const ramps = [];
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI * 0.5 + 0.45;
    const rx = Math.cos(a) * ROAD_R;
    const rz = Math.sin(a) * ROAD_R;
    const rInst = instantiateSceneGLB("driver", "stone_ramp");
    if (rInst) {
      rInst.root.position.set(rx, 0.02, rz);
      rInst.root.rotation.y = -a;
      world.add(rInst.root);
    }
    ramps.push({ x: rx, z: rz, cd: 0 });
  }

  // Player Crimson Vintage Roadster + Aviator Bear Driver
  const carInst = instantiateSceneGLB("driver", "vintage_roadster");
  const carRoot = carInst ? carInst.root : new T.Group();
  const wheels = carInst
    ? [carInst.parts.WheelFL, carInst.parts.WheelFR, carInst.parts.WheelRL, carInst.parts.WheelRR].filter(Boolean)
    : [];
  const shdPlane = new T.Mesh(
    getSharedGhibliGeo("drv_shd", () => new T.PlaneGeometry(2.4, 3.2)),
    createGhibliContactShadow(0.30)
  );
  shdPlane.rotation.x = -Math.PI * 0.5;
  shdPlane.position.y = 0.04;
  world.add(shdPlane);
  world.add(carRoot);

  // Car state starting smoothly on the scenic coastal loop
  const car = {
    x: ROAD_R,
    y: 0.02,
    z: 0,
    vy: 0,
    heading: Math.PI, // facing -Z along tangent of coastal ring
    speed: 6.2,
    boost: 0,
  };
  carRoot.position.set(car.x, car.y, car.z);
  carRoot.rotation.y = car.heading;

  // 10 Glowing Golden Sea-Star Shells to collect along the road!
  const stars = [];
  const starHolder = new T.Group();
  world.add(starHolder);
  let collected = 0;

  function spawnStars() {
    while (starHolder.children.length) starHolder.remove(starHolder.children[0]);
    stars.length = 0;
    collected = 0;
    hud.setBadge("⭐ 0 / 10");
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.22;
      const rr = ROAD_R + ((i % 3) - 1) * 1.1;
      const sx = Math.cos(a) * rr;
      const sz = Math.sin(a) * rr;
      const st = instantiateSceneGLB("driver", "star_shell");
      if (st) {
        st.root.position.set(sx, 0.95, sz);
        st.root.scale.setScalar(1.05);
        starHolder.add(st.root);
        stars.push({ root: st.root, x: sx, z: sz, taken: false, ph: i * 0.8 });
      }
    }
  }

  const burstPool = createGhibliBurstPool(scene, 48);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🚗 海濱公路雙翼車", subtitle: "收集 10 顆海濱金星！", topRight: "⭐ 0 / 10" });
  spawnStars();

  // Controls: Steer Left/Right + Honk + Turbo Jump + Pointer Drag + Keyboard
  let steerInput = 0;
  const keys = { left: false, right: false };

  const makeHoldBtn = (label, onStart, onEnd, bg = "#FFFDF5") => {
    const b = hud.addButton(label, () => {}, { bg });
    b.addEventListener("pointerdown", (e) => { e.stopPropagation(); onStart(); });
    const stop = () => onEnd();
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return { b, stop };
  };
  const hLeft = makeHoldBtn("◀ 左轉", () => { keys.left = true; }, () => { keys.left = false; });
  const hRight = makeHoldBtn("右轉 ▶", () => { keys.right = true; }, () => { keys.right = false; });
  hud.addButton("📯 叭叭", () => {
    audio?.playCarHonk?.();
    burstPool.burst(car.x, car.y + 1.2, car.z, 8, 0xFFE680);
  }, { bg: "#FFE684", compact: true });
  hud.addButton("🚀 加速跳", () => {
    car.boost = 1.6;
    if (car.y <= 0.06) car.vy = 6.8;
    audio?.playJump?.(false);
    burstPool.burst(car.x, car.y + 0.4, car.z, 12, 0x7CE6FF);
  }, { bg: "#C8F0FF", compact: true });

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
    if (e.key === " " && car.y <= 0.06) { car.vy = 6.8; car.boost = 1.2; audio?.playJump?.(false); }
  };
  const onKeyUp = (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
  };
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  let touchSteer = false;
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      touchSteer = true;
      const r = ctx.domElement.getBoundingClientRect();
      steerInput = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
    },
    onMove(e) {
      if (!touchSteer) return;
      const r = ctx.domElement.getBoundingClientRect();
      steerInput = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2.4));
    },
    onUp() {
      touchSteer = false;
      steerInput = 0;
    },
  });

  // Follow-camera instant snap on frame 0 (STRICT AGENTS.md §3!)
  const camTarget = new T.Vector3();
  const camGoal = new T.Vector3();
  function computeCamPose() {
    const portrait = ctx.height > ctx.width;
    const backDist = portrait ? 9.2 : 7.6;
    const camH = portrait ? 4.8 : 3.9;
    const fx = Math.sin(car.heading);
    const fz = Math.cos(car.heading);
    camGoal.set(car.x - fx * backDist, car.y + camH, car.z - fz * backDist);
    camTarget.set(car.x + fx * 3.2, car.y + 1.0, car.z + fz * 3.2);
  }
  function _snapCamera() {
    camera.aspect = Math.max(0.42, ctx.width / Math.max(1, ctx.height));
    camera.updateProjectionMatrix();
    computeCamPose();
    camera.position.copy(camGoal);
    camera.lookAt(camTarget);
    // Keep hand-painted sky backdrop centered cleanly behind the look-at horizon
    const dir = new T.Vector3().subVectors(camTarget, camera.position).normalize();
    sky.position.copy(camera.position).addScaledVector(dir, 72);
    sky.lookAt(camera.position);
  }
  _snapCamera();

  let t = 0;
  return {
    scene,
    camera,
    resize(w, h) {
      ctx.width = w;
      ctx.height = h;
      camera.aspect = Math.max(0.42, w / Math.max(1, h));
      camera.updateProjectionMatrix();
    },
    update(dt) {
      t += dt;
      if (beaconPivot) beaconPivot.rotation.y += dt * 1.4;

      const steer = (keys.left ? 1 : 0) - (keys.right ? 1 : 0) - steerInput;
      car.heading += steer * 1.95 * dt;
      if (car.boost > 0) car.boost = Math.max(0, car.boost - dt);
      const spd = car.speed + (car.boost > 0 ? 4.8 : 0);

      car.x += Math.sin(car.heading) * spd * dt;
      car.z += Math.cos(car.heading) * spd * dt;

      // Soft coastal island boundary guardrail (keeps car safely on the scenic emerald island!)
      const distFromCenter = Math.hypot(car.x, car.z);
      if (distFromCenter > 18.6) {
        const sc = 18.6 / distFromCenter;
        car.x *= sc;
        car.z *= sc;
        // Gently turn car inward along coast
        const inward = Math.atan2(-car.x, -car.z);
        car.heading += Math.sin(inward - car.heading) * dt * 3.5;
      } else if (distFromCenter < 6.4) {
        const sc = 6.4 / Math.max(0.01, distFromCenter);
        car.x *= sc;
        car.z *= sc;
      }

      // Gravity & ramp launch!
      car.y += car.vy * dt;
      car.vy -= 18.0 * dt;
      if (car.y <= 0.02) {
        car.y = 0.02;
        car.vy = 0;
      }
      for (const rm of ramps) {
        if (rm.cd > 0) rm.cd -= dt;
        if (rm.cd <= 0 && car.y < 0.25 && Math.hypot(car.x - rm.x, car.z - rm.z) < 2.2) {
          rm.cd = 1.4;
          car.vy = 7.8;
          car.boost = 1.4;
          audio?.playJump?.(true);
          burstPool.burst(car.x, car.y + 0.5, car.z, 14, 0xFFE680);
          hud.showToast("🌊 海濱飛躍！", 900);
        }
      }

      carRoot.position.set(car.x, car.y, car.z);
      carRoot.rotation.y = car.heading;
      carRoot.rotation.x = -car.vy * 0.032;
      carRoot.rotation.z = steer * 0.09;
      shdPlane.position.set(car.x, 0.04, car.z);
      shdPlane.rotation.z = -car.heading;
      for (const w of wheels) w.rotation.x += spd * dt * 2.2;

      // Collectible Golden Sea-Stars
      for (const st of stars) {
        if (st.taken) continue;
        st.root.rotation.y += dt * 2.4;
        st.root.position.y = 0.95 + Math.sin(t * 3.2 + st.ph) * 0.16;
        if (Math.hypot(car.x - st.x, car.z - st.z) < 2.15) {
          st.taken = true;
          st.root.visible = false;
          collected++;
          hud.setBadge(`⭐ ${collected} / 10`);
          audio?.playStarCollect?.(collected);
          burstPool.burst(st.x, 1.0, st.z, 16, 0xFFE254);
          if (collected >= 10) {
            audio?.playCelebrate?.();
            hud.showToast("🏆 收集滿 10 顆海濱金星！開啟新一輪探險！", 1800);
            timers.after(() => spawnStars(), 1900);
          }
        }
      }

      // Smooth third-person follow camera + sky billboard sync
      computeCamPose();
      camera.position.lerp(camGoal, Math.min(1, dt * 6.5));
      camera.lookAt(camTarget);
      const dir = new T.Vector3().subVectors(camTarget, camera.position).normalize();
      sky.position.copy(camera.position).addScaledVector(dir, 72);
      sky.lookAt(camera.position);

      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointerup", hLeft.stop);
      window.removeEventListener("pointercancel", hLeft.stop);
      window.removeEventListener("pointerup", hRight.stop);
      window.removeEventListener("pointercancel", hRight.stop);
      hud.cleanup();
    },
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// 13. RUNNER — 《魔女掃帚大冒險》 Witch's Broomstick Sky-Flight Runner
// ═════════════════════════════════════════════════════════════════════════════

export function createRunnerScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(44, ctx.width / Math.max(1, ctx.height), 0.1, 140);

  // Three Ghibli sky biomes switched smoothly by distance!
  const skyDay = createGhibliSky("summer", 82, 58, -18);
  const skySunset = createGhibliSky("sunset", 82, 58, -18);
  const skyNight = createGhibliSky("night", 82, 58, -18);
  skySunset.visible = false;
  skyNight.visible = false;
  scene.add(skyDay, skySunset, skyNight);

  const world = new T.Group();
  scene.add(world);

  // Rolling turquoise sea & rooftop flight corridor floor
  const seaMat = createGhibliCelMaterial(0x4CBCE8, { surface: "cel_water", shadowHex: 0x2B88C0, hiHex: 0x9AEFFF });
  const seaFloor = new T.Mesh(getSharedGhibliGeo("run_sea", () => new T.BoxGeometry(40, 0.4, 10)), seaMat);
  seaFloor.position.set(0, -1.65, -2.5);
  world.add(seaFloor);

  // Parallax Koriko red-roof seaside town houses cruising below!
  const bgHouses = [];
  const HOUSE_TINTS = [0xD85A4A, 0xE27C48, 0x4E8A98, 0xC65458];
  for (let i = 0; i < 6; i++) {
    const hInst = instantiateSceneGLB("runner", "town_house_bg", { tintColor: HOUSE_TINTS[i % HOUSE_TINTS.length], cloneMaterials: true });
    if (hInst) {
      hInst.root.position.set(-10 + i * 4.4, -1.55, -4.4 - (i % 2) * 1.4);
      hInst.root.scale.setScalar(0.85 + (i % 3) * 0.16);
      world.add(hInst.root);
      bgHouses.push(hInst.root);
    }
  }

  // Hero: Little Witch + Red Hair Bow + Black Cat on Flying Broomstick!
  const witchInst = instantiateSceneGLB("runner", "witch_broom");
  const witchRoot = witchInst ? witchInst.root : new T.Group();
  const bowPivot = witchInst?.parts?.BowPivot || null;
  const catPivot = witchInst?.parts?.CatPivot || null;
  world.add(witchRoot);

  // Luminous Golden Shield Bubble (visible during Giant Shield / Rainbow Dash!)
  const shieldMesh = new T.Mesh(
    getSharedGhibliGeo("run_shield", () => new T.SphereGeometry(1.18, 16, 10)),
    createGhibliCelMaterial(0xFFE680, { surface: "cel_emissive", glow: 0.75, opacity: 0.34 })
  );
  shieldMesh.position.set(0, 0.55, 0);
  shieldMesh.visible = false;
  witchRoot.add(shieldMesh);

  const burstPool = createGhibliBurstPool(scene, 56);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🧹 魔女掃帚大冒險", subtitle: "點擊飛行跳躍、按低飛躲開熱氣球！", topRight: "❤️❤️❤️  ⭐ 0" });

  const BASE_Y = 0.0;
  const WITCH_X = -2.6;
  const state = {
    y: BASE_Y,
    vy: 0,
    jumpsLeft: 2,
    spin: 0,
    ducking: false,
    hp: 3,
    score: 0,
    dist: 0,
    invuln: 0,
    shieldTime: 0,
    magnetTime: 0,
    bonusTime: 0,
    bonusLetters: 0,
    gameOver: false,
  };
  witchRoot.position.set(WITCH_X, BASE_Y, 0);

  const obstacles = [];
  const pickups = [];
  const activeGroup = new T.Group();
  world.add(activeGroup);

  function updateHUD() {
    const hearts = "❤️".repeat(Math.max(0, state.hp)) + "🤍".repeat(Math.max(0, 3 - state.hp));
    const bonusStr = "BONUS".slice(0, state.bonusLetters);
    hud.setBadge(`${hearts}  ⭐ ${state.score}${bonusStr ? "  ✨" + bonusStr : ""}`);
  }

  function clearObjects() {
    while (activeGroup.children.length) activeGroup.remove(activeGroup.children[0]);
    obstacles.length = 0;
    pickups.length = 0;
  }

  function resetGame() {
    clearObjects();
    state.y = BASE_Y;
    state.vy = 0;
    state.jumpsLeft = 2;
    state.spin = 0;
    state.ducking = false;
    state.hp = 3;
    state.score = 0;
    state.dist = 0;
    state.invuln = 0;
    state.shieldTime = 0;
    state.magnetTime = 0;
    state.bonusTime = 0;
    state.bonusLetters = 0;
    state.gameOver = false;
    restartBtn.style.display = "none";
    skyDay.visible = true;
    skySunset.visible = false;
    skyNight.visible = false;
    updateHUD();
    hud.showToast("🧹 魔女出發！向海濱天空啟航！", 1300);
  }

  function doJump() {
    if (state.gameOver) { resetGame(); return; }
    if (state.jumpsLeft > 0) {
      const isDouble = state.jumpsLeft === 1;
      state.vy = isDouble ? 10.6 : 11.4;
      state.jumpsLeft--;
      if (isDouble) state.spin = Math.PI * 2;
      audio?.playJump?.(isDouble);
      burstPool.burst(WITCH_X, state.y + 0.2, 0.2, 8, isDouble ? 0xFFE680 : 0x92E4FF);
    }
  }

  hud.addButton("⬆️ 爬升 / 二段跳", () => doJump(), { bg: "#FFE684" });
  const duckBtn = hud.addButton("⬇️ 低空俯衝", () => {}, { bg: "#D4F2FF" });
  duckBtn.addEventListener("pointerdown", (e) => { e.stopPropagation(); state.ducking = true; audio?.playSlide?.(); });
  const endDuck = () => { state.ducking = false; };
  window.addEventListener("pointerup", endDuck);
  window.addEventListener("pointercancel", endDuck);

  const restartBtn = hud.addButton("🔄 再飛一次", () => resetGame(), { bg: "#FFD4DE" });
  restartBtn.style.display = "none";

  const onKeyDown = (e) => {
    if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") doJump();
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { state.ducking = true; audio?.playSlide?.(); }
  };
  const onKeyUp = (e) => {
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.ducking = false;
  };
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown() { doJump(); },
  });

  function spawnWave() {
    const x = 9.5;
    if (state.bonusTime > 0) {
      // Aurora Bonus Time: rain ribbons of Konpeito stars with NO hazards!
      for (let i = 0; i < 4; i++) {
        const s = instantiateSceneGLB("runner", "konpeito_star", { tintColor: 0xFFE254, cloneMaterials: true });
        if (s) {
          s.root.position.set(x + i * 1.15, 0.8 + Math.sin(i) * 1.2, 0);
          activeGroup.add(s.root);
          pickups.push({ kind: "star", root: s.root, x: x + i * 1.15, y: s.root.position.y, r: 0.72 });
        }
      }
      return;
    }

    const r = Math.random();
    if (r < 0.30) {
      // Low Storm Cloud -> Jump over!
      const ob = instantiateSceneGLB("runner", "sky_cloud_obs");
      if (ob) {
        ob.root.position.set(x, -0.35, 0);
        activeGroup.add(ob.root);
        obstacles.push({ kind: "hazard", root: ob.root, x, y: 0.15, hw: 0.75, hh: 0.62 });
      }
      for (let i = 0; i < 3; i++) {
        const s = instantiateSceneGLB("runner", "konpeito_star", { tintColor: 0xFFE254, cloneMaterials: true });
        if (s) {
          const sy = 1.9 + (i === 1 ? 0.55 : 0);
          s.root.position.set(x - 1.1 + i * 1.1, sy, 0);
          activeGroup.add(s.root);
          pickups.push({ kind: "star", root: s.root, x: x - 1.1 + i * 1.1, y: sy, r: 0.72 });
        }
      }
    } else if (r < 0.55) {
      // Tall Koriko Clock Tower -> Double-jump!
      const ob = instantiateSceneGLB("runner", "clock_tower_obs");
      if (ob) {
        ob.root.position.set(x, -0.45, 0);
        activeGroup.add(ob.root);
        obstacles.push({ kind: "hazard", root: ob.root, x, y: 0.78, hw: 0.58, hh: 1.18 });
      }
    } else if (r < 0.80) {
      // High Floating Hot-Air Balloon -> Low glide underneath!
      const ob = instantiateSceneGLB("runner", "balloon_arch_obs");
      if (ob) {
        ob.root.position.set(x, 1.85, 0);
        activeGroup.add(ob.root);
        obstacles.push({ kind: "hazard", root: ob.root, x, y: 1.85, hw: 0.65, hh: 0.82 });
      }
      for (let i = 0; i < 2; i++) {
        const s = instantiateSceneGLB("runner", "konpeito_star", { tintColor: 0xFF88B4, cloneMaterials: true });
        if (s) {
          s.root.position.set(x + i * 0.9, 0.25, 0);
          activeGroup.add(s.root);
          pickups.push({ kind: "star", root: s.root, x: x + i * 0.9, y: 0.25, r: 0.72 });
        }
      }
    } else {
      // Sunlit Cloud Deck Platform + Magic Potion Flask on top!
      const deck = instantiateSceneGLB("runner", "cloud_deck_obs");
      if (deck) {
        deck.root.position.set(x, 1.55, 0);
        activeGroup.add(deck.root);
        obstacles.push({ kind: "platform", root: deck.root, x, y: 1.82, hw: 1.45, hh: 0.28 });
      }
      const potColors = [0x62E698, 0x7CE6FF, 0xFFAE52];
      const potType = Math.floor(Math.random() * 3); // 0=shield, 1=magnet, 2=bonus letter
      const fl = instantiateSceneGLB("runner", "magic_flask", { tintColor: potColors[potType], cloneMaterials: true });
      if (fl) {
        fl.root.position.set(x, 2.55, 0);
        activeGroup.add(fl.root);
        pickups.push({ kind: potType === 0 ? "shield" : potType === 1 ? "magnet" : "bonus", root: fl.root, x, y: 2.55, r: 0.82 });
      }
    }
  }

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 9.6 : 11.8,
      worldH: h > w ? 7.6 : 5.8,
      targetX: h > w ? -0.35 : 0.2,
      targetY: 1.25,
      targetZ: 0,
      elevDeg: 6,
      minDist: 8.8,
      maxDist: 22.0,
    });
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  let spawnTimer = 0.65;
  let lastBiome = 0;

  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      if (state.gameOver) {
        burstPool.update(dt);
        return;
      }

      const speed = 6.2 + Math.min(3.5, state.dist * 0.0025) + (state.bonusTime > 0 ? 2.6 : 0);
      state.dist += speed * dt * 3.0;

      // Cycle across 3 Studio Ghibli Sky Biomes!
      const biome = state.bonusTime > 0 ? 2 : Math.floor(state.dist / 420) % 3;
      if (biome !== lastBiome) {
        lastBiome = biome;
        skyDay.visible = biome === 0;
        skySunset.visible = biome === 1;
        skyNight.visible = biome === 2;
        if (biome === 1) hud.showToast("🌇 進入夕陽風車山谷！", 1400);
        else if (biome === 2) hud.showToast("🌌 飛越極光星雲海！", 1400);
        else hud.showToast("🌅 回到海濱紅瓦小鎮！", 1400);
      }

      // Parallax houses below
      for (const h of bgHouses) {
        h.position.x -= speed * 0.42 * dt;
        if (h.position.x < -14) h.position.x += 26.4;
      }

      // Timers
      if (state.invuln > 0) state.invuln = Math.max(0, state.invuln - dt);
      if (state.shieldTime > 0) state.shieldTime = Math.max(0, state.shieldTime - dt);
      if (state.magnetTime > 0) state.magnetTime = Math.max(0, state.magnetTime - dt);
      if (state.bonusTime > 0) state.bonusTime = Math.max(0, state.bonusTime - dt);
      shieldMesh.visible = state.shieldTime > 0 || state.bonusTime > 0;
      if (shieldMesh.visible) shieldMesh.rotation.y += dt * 2.5;

      // Witch vertical flight physics + cloud platform landing
      const prevY = state.y;
      state.y += state.vy * dt;
      state.vy -= (state.ducking ? 34.0 : 24.5) * dt;

      let grounded = false;
      if (state.y <= BASE_Y) {
        state.y = BASE_Y;
        state.vy = 0;
        grounded = true;
      }
      for (const ob of obstacles) {
        if (ob.kind === "platform" && state.vy <= 0) {
          if (Math.abs(WITCH_X - ob.x) < ob.hw && prevY >= ob.y - 0.15 && state.y <= ob.y + 0.12) {
            state.y = ob.y;
            state.vy = 0;
            grounded = true;
          }
        }
      }
      if (grounded) state.jumpsLeft = 2;

      // Expressive Witch Broom animations
      const hover = grounded ? Math.sin(t * 7.5) * 0.08 : 0;
      witchRoot.position.set(WITCH_X, state.y + hover + (state.ducking ? -0.18 : 0), 0);
      witchRoot.scale.set(1.0, state.ducking ? 0.68 : 1.0, 1.0);
      if (state.spin > 0) {
        const d = Math.min(state.spin, dt * 11.5);
        state.spin -= d;
        witchRoot.rotation.z -= d;
      } else {
        witchRoot.rotation.z = Math.max(-0.28, Math.min(0.32, state.vy * 0.032));
      }
      if (bowPivot) bowPivot.rotation.x = Math.sin(t * 14) * 0.14;
      if (catPivot) catPivot.rotation.z = Math.sin(t * 9) * 0.08;
      witchRoot.visible = state.invuln <= 0 || Math.floor(t * 16) % 2 === 0;

      // Spawn waves
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnWave();
        spawnTimer = state.bonusTime > 0 ? 0.95 : Math.max(1.25, 1.85 - state.dist * 0.0004);
      }

      // Move & collide obstacles
      const witchH = state.ducking ? 0.45 : 0.88;
      const witchCY = state.y + witchH * 0.55;
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.x -= speed * dt;
        ob.root.position.x = ob.x;
        if (ob.x < -12) {
          activeGroup.remove(ob.root);
          obstacles.splice(i, 1);
          continue;
        }
        if (ob.kind === "hazard" && Math.abs(WITCH_X - ob.x) < ob.hw + 0.42 && Math.abs(witchCY - ob.y) < ob.hh + witchH * 0.42) {
          if (state.shieldTime > 0 || state.bonusTime > 0) {
            // Smash right through obstacle with golden magic sparkles!
            activeGroup.remove(ob.root);
            obstacles.splice(i, 1);
            state.score += 5;
            updateHUD();
            audio?.playPop?.(4);
            burstPool.burst(ob.x, ob.y, 0.3, 18, 0xFFE680);
          } else if (state.invuln <= 0) {
            state.hp--;
            state.invuln = 1.65;
            audio?.playStumble?.();
            burstPool.burst(WITCH_X, witchCY, 0.3, 14, 0xFF8894);
            updateHUD();
            if (state.hp <= 0) {
              state.gameOver = true;
              witchRoot.visible = true;
              restartBtn.style.display = "inline-flex";
              hud.showToast(`🌟 本次飛行收集了 ${state.score} 顆星星！再飛一次吧！`, 2600);
            }
          }
        }
      }

      // Move & collect pickups
      for (let i = pickups.length - 1; i >= 0; i--) {
        const pk = pickups[i];
        pk.x -= speed * dt;
        if (state.magnetTime > 0 && pk.kind === "star" && Math.hypot(pk.x - WITCH_X, pk.y - witchCY) < 4.5) {
          pk.x += (WITCH_X - pk.x) * Math.min(1, dt * 10);
          pk.y += (witchCY - pk.y) * Math.min(1, dt * 10);
        }
        pk.root.position.set(pk.x, pk.y + Math.sin(t * 4.5 + i) * 0.10, 0);
        pk.root.rotation.y += dt * 2.8;
        if (pk.x < -12) {
          activeGroup.remove(pk.root);
          pickups.splice(i, 1);
          continue;
        }
        if (Math.hypot(pk.x - WITCH_X, pk.y - witchCY) < pk.r + 0.55) {
          activeGroup.remove(pk.root);
          pickups.splice(i, 1);
          if (pk.kind === "star") {
            state.score++;
            audio?.playStarCollect?.((state.score % 8) + 1);
            burstPool.burst(pk.x, pk.y, 0.2, 10, 0xFFE254);
          } else if (pk.kind === "shield") {
            state.shieldTime = 6.5;
            audio?.playPowerup?.("giant");
            hud.showToast("🛡️ 獲得黃金魔法護盾！", 1300);
            burstPool.burst(pk.x, pk.y, 0.2, 18, 0x62E698);
          } else if (pk.kind === "magnet") {
            state.magnetTime = 7.5;
            audio?.playPowerup?.("magnet");
            hud.showToast("🧲 星星磁鐵啟動！", 1300);
            burstPool.burst(pk.x, pk.y, 0.2, 18, 0x7CE6FF);
          } else if (pk.kind === "bonus") {
            state.bonusLetters++;
            audio?.playPowerup?.("potion");
            burstPool.burst(pk.x, pk.y, 0.2, 18, 0xFFAE52);
            if (state.bonusLetters >= 5) {
              state.bonusLetters = 0;
              state.bonusTime = 7.5;
              audio?.playPowerup?.("bonus");
              hud.showToast("🌌 極光 BONUS TIME！滿滿金平糖！", 1800);
            } else {
              hud.showToast(`✨ 收集魔法字：${"BONUS".slice(0, state.bonusLetters)}！`, 1050);
            }
          }
          updateHUD();
        }
      }

      burstPool.update(dt);
    },
    destroy() {
      timers.clearAll();
      unbindPtr();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointerup", endDuck);
      window.removeEventListener("pointercancel", endDuck);
      hud.cleanup();
    },
  };
}
