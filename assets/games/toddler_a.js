/**
 * KidsGames v12.0 — First 5 Studio Ghibli 3D Toddler Worlds (Completely Redesigned)
 *   1. shapes  — 《石碑古蹟拼圖》 Ancient Forest Shrine Puzzle (game_shapes/*.glb)
 *   2. sizes   — 《森林木靈疊疊樂》 Kodama Bamboo Stream Stacking (game_sizes/*.glb)
 *   3. colors  — 《海原海上列車》 Spirited Sea-Railway Station (game_colors/*.glb)
 *   4. shadows — 《月光皮影森林》 Moonlit Lantern Shadow Theater (game_shadows/*.glb)
 *   5. bubbles — 《空中花園泡泡》 Sky Garden Bubble Pop (game_bubbles/*.glb)
 *
 * STRICT ZERO-SHARING: Each scene loads ONLY from its own isolated `assets/models/game_<key>/` folder!
 */

import {
  getGhibliThree,
  createGhibliSky,
  createGhibliCelMaterial,
  createGhibliBubbleMaterial,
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
  createCharRigState,
  triggerCharJoy,
  tickCharRig,
  createGhibliHUD,
} from "./common.js";

// ═════════════════════════════════════════════════════════════════════════════
// 1. SHAPES — 《石碑古蹟拼圖》 Ancient Forest Shrine Puzzle
// ═════════════════════════════════════════════════════════════════════════════

const RUNE_DEFS = [
  { id: "rune_circle",   name: "太陽圓石", color: 0xF2845C, accent: 0xFFE884 },
  { id: "rune_square",   name: "大地石碑", color: 0x56B87A, accent: 0xFFF3A6 },
  { id: "rune_triangle", name: "風之三角", color: 0x58B4E8, accent: 0xE2FAFF },
  { id: "rune_star",     name: "星辰結晶", color: 0xF5C84A, accent: 0xFFFDE0 },
  { id: "rune_heart",    name: "森之心石", color: 0xEE7288, accent: 0xFFE4EC },
  { id: "rune_moon",     name: "弦月魔石", color: 0x9C7CE8, accent: 0xF2EAFF },
];

export function createShapesScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 120);
  scene.add(createGhibliSky("forest", 68, 50, -16));

  const world = new T.Group();
  scene.add(world);

  const altar = instantiateSceneGLB("shapes", "shrine_altar");
  if (altar) {
    altar.root.position.set(0, 0, 0);
    world.add(altar.root);
  }

  // Friendly Laputa mossy Stone Guardian watching & cheering on right edge!
  const guardianInst = instantiateSceneGLB("shapes", "stone_guardian");
  let guardianRig = null;
  if (guardianInst) {
    guardianInst.root.position.set(3.25, 0.0, 0.35);
    guardianInst.root.rotation.y = -0.45;
    guardianInst.root.scale.setScalar(1.02);
    world.add(guardianInst.root);
    guardianRig = createCharRigState(guardianInst, { baseY: 0.0 });
  }

  const burstPool = createGhibliBurstPool(scene, 42);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🪨 石碑古蹟拼圖", subtitle: "拖曳或點擊符文石進凹槽", topRight: "第 1 關" });

  const roundGroup = new T.Group();
  world.add(roundGroup);

  let roundNum = 1;
  let sockets = [];
  let pieces = [];
  let dragging = null;
  let dragStartTime = 0;
  let dragStartXY = { x: 0, y: 0 };
  let solvedCount = 0;

  function clearGroup(g) {
    while (g.children.length) g.remove(g.children[0]);
  }

  function startRound() {
    clearGroup(roundGroup);
    sockets = [];
    pieces = [];
    dragging = null;
    solvedCount = 0;
    hud.setBadge(`第 ${roundNum} 關`);

    const offset = ((roundNum - 1) * 3) % RUNE_DEFS.length;
    const trio = [0, 1, 2].map((i) => RUNE_DEFS[(offset + i) % RUNE_DEFS.length]);
    const slotXs = [-1.85, 0.0, 1.85];
    // Shuffled bottom order
    const shuffled = [...trio].sort(() => Math.random() - 0.5);
    if (shuffled[0].id === trio[0].id && shuffled[1].id === trio[1].id) {
      [shuffled[0], shuffled[2]] = [shuffled[2], shuffled[0]];
    }

    const ringGeo = getSharedGhibliGeo("sh_ring", () => new T.TorusGeometry(0.76, 0.055, 8, 24));

    trio.forEach((def, idx) => {
      const sx = slotXs[idx];
      const sy = 1.48;
      const sz = -1.62;
      const sil = instantiateSceneGLB("shapes", def.id, { silhouetteColor: 0x3D4C52 });
      const grp = new T.Group();
      grp.position.set(sx, sy, sz);
      if (sil) {
        sil.root.scale.setScalar(1.06);
        grp.add(sil.root);
      }
      const haloMat = createGhibliCelMaterial(0xFFE680, { surface: "cel_emissive", glow: 0.75, opacity: 0.85 });
      const halo = new T.Mesh(ringGeo, haloMat);
      halo.position.z = -0.05;
      grp.add(halo);
      roundGroup.add(grp);
      sockets.push({ def, x: sx, y: sy, z: sz, grp, halo, filled: false });
    });

    shuffled.forEach((def, idx) => {
      const px = slotXs[idx];
      const py = 0.52;
      const pz = 1.05;
      const inst = instantiateSceneGLB("shapes", def.id, { tintColor: def.color, tintSecondary: def.accent, cloneMaterials: true });
      const grp = new T.Group();
      grp.position.set(px, py, pz);
      if (inst) grp.add(inst.root);
      const item = { def, grp, homeX: px, homeY: py, homeZ: pz, placed: false, autoTarget: null, phase: idx * 1.9 };
      grp.userData.runeItem = item;
      roundGroup.add(grp);
      pieces.push(item);
    });
  }

  function snapPiece(item, sock) {
    if (item.placed || sock.filled) return;
    item.placed = true;
    item.autoTarget = null;
    sock.filled = true;
    sock.halo.visible = false;
    item.grp.position.set(sock.x, sock.y, sock.z + 0.16);
    item.grp.scale.setScalar(1.12);
    solvedCount++;
    audio?.playSnapOk?.(solvedCount - 1);
    burstPool.burst(sock.x, sock.y, sock.z + 0.4, 16, item.def.color);
    triggerCharJoy(guardianRig, 1.2, 4.2);
    hud.showToast(`✨ ${item.def.name}歸位！`, 1100);

    if (solvedCount >= 3) {
      timers.after(() => {
        audio?.playCelebrate?.();
        triggerCharJoy(guardianRig, 2.0, 5.4);
        burstPool.burst(0, 1.8, -0.8, 26, 0xFFE680);
        hud.showToast("🌿 古蹟石碑甦醒了！", 1500);
        roundNum++;
        timers.after(() => startRound(), 1650);
      }, 420);
    }
  }

  startRound();

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const activeMeshes = pieces.filter((p) => !p.placed).map((p) => p.grp);
      const hits = ray.pick(e.clientX, e.clientY, activeMeshes);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.runeItem) o = o.parent;
      if (!o || o.userData.runeItem.placed) return;
      dragging = o.userData.runeItem;
      dragging.autoTarget = null;
      dragStartTime = performance.now();
      dragStartXY = { x: e.clientX, y: e.clientY };
      dragging.grp.scale.setScalar(1.18);
      audio?.playSoftTap?.();
    },
    onMove(e) {
      if (!dragging) return;
      const pt = ray.intersectZ(e.clientX, e.clientY, 0.15);
      if (pt) {
        dragging.grp.position.set(
          Math.max(-3.6, Math.min(3.6, pt.x)),
          Math.max(0.25, Math.min(3.1, pt.y)),
          0.45
        );
      }
    },
    onUp(e) {
      if (!dragging) return;
      const item = dragging;
      dragging = null;
      const dtMs = performance.now() - dragStartTime;
      const moved = Math.hypot(e.clientX - dragStartXY.x, e.clientY - dragStartXY.y);
      const matchSock = sockets.find((s) => s.def.id === item.def.id && !s.filled);

      // Toddler-friendly: quick tap glides straight into matching rune slot!
      if (dtMs < 320 && moved < 22 && matchSock) {
        item.autoTarget = matchSock;
        audio?.playSparkleNote?.(0.6);
        return;
      }

      if (matchSock) {
        const d = Math.hypot(item.grp.position.x - matchSock.x, item.grp.position.y - matchSock.y);
        if (d < 1.38) {
          snapPiece(item, matchSock);
          return;
        }
      }
      audio?.playBoing?.(0.9);
      item.grp.scale.setScalar(1.0);
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 9.4 : 9.4,
      worldH: h > w ? 7.4 : 5.4,
      targetX: 0.35,
      targetY: 1.05,
      targetZ: -0.2,
      elevDeg: 18,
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
      tickCharRig(guardianRig, dt, t);
      for (const s of sockets) {
        if (!s.filled) {
          const p = 1 + Math.sin(t * 3.4) * 0.06;
          s.halo.scale.setScalar(p);
        }
      }
      for (const item of pieces) {
        if (item === dragging) continue;
        if (item.autoTarget) {
          const s = item.autoTarget;
          item.grp.position.x += (s.x - item.grp.position.x) * Math.min(1, dt * 11);
          item.grp.position.y += (s.y - item.grp.position.y) * Math.min(1, dt * 11);
          item.grp.position.z += (s.z + 0.16 - item.grp.position.z) * Math.min(1, dt * 11);
          if (Math.hypot(item.grp.position.x - s.x, item.grp.position.y - s.y) < 0.18) {
            snapPiece(item, s);
          }
        } else if (!item.placed) {
          item.grp.position.x += (item.homeX - item.grp.position.x) * Math.min(1, dt * 9);
          item.grp.position.y += (item.homeY + Math.sin(t * 2.4 + item.phase) * 0.07 - item.grp.position.y) * Math.min(1, dt * 9);
          item.grp.position.z += (item.homeZ - item.grp.position.z) * Math.min(1, dt * 9);
          item.grp.rotation.y = Math.sin(t * 1.4 + item.phase) * 0.16;
        } else {
          item.grp.scale.lerp(new T.Vector3(1.0, 1.0, 1.0), Math.min(1, dt * 7));
          item.grp.rotation.y = Math.sin(t * 2.0 + item.phase) * 0.08;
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
// 2. SIZES — 《森林木靈疊疊樂》 Kodama Bamboo Stream Stacking
// ═════════════════════════════════════════════════════════════════════════════

const TRIBE_ROUNDS = [
  { id: "kodama_spirit", name: "森林木靈", tints: [0xF6FAEE, 0xD8F2E2, 0xFFF4D4], stackH: 1.02 },
  { id: "acorn_gnome",   name: "橡果精靈", tints: [0xF2CA86, 0xE8B478, 0xF8DF9C], stackH: 1.06 },
  { id: "river_lantern", name: "溪畔石燈", tints: [0x9EA8A0, 0xB6C2B8, 0xD6DFD4], stackH: 1.12 },
];

export function createSizesScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 120);
  scene.add(createGhibliSky("forest", 68, 50, -16));

  const world = new T.Group();
  scene.add(world);

  const clearing = instantiateSceneGLB("sizes", "bamboo_clearing");
  if (clearing) world.add(clearing.root);

  const pedestal = instantiateSceneGLB("sizes", "moss_pedestal");
  if (pedestal) {
    pedestal.root.position.set(0, 0.0, -0.35);
    pedestal.root.scale.setScalar(1.22);
    world.add(pedestal.root);
  }

  const burstPool = createGhibliBurstPool(scene, 42);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🌿 森林木靈疊疊樂", subtitle: "從大到小疊上青苔石台！", topRight: "0 / 3" });

  const roundGroup = new T.Group();
  world.add(roundGroup);

  let roundIdx = 0;
  let items = [];
  let stacked = [];
  let nextRank = 0; // 0 = 大 (1.30), 1 = 中 (0.96), 2 = 小 (0.68)
  let dragging = null;
  let dragStart = 0;
  let dragXY = { x: 0, y: 0 };

  const RANKS = [
    { scale: 1.28, label: "大", color: 0x62C462 },
    { scale: 0.96, label: "中", color: 0xFFE266 },
    { scale: 0.68, label: "小", color: 0x7ED8FF },
  ];

  function startRound() {
    while (roundGroup.children.length) roundGroup.remove(roundGroup.children[0]);
    items = [];
    stacked = [];
    nextRank = 0;
    dragging = null;
    const tribe = TRIBE_ROUNDS[roundIdx % TRIBE_ROUNDS.length];
    hud.setSubtitle(`把${tribe.name}從大到小疊起來！`);
    hud.setBadge("0 / 3");

    const slots = [-2.55, 2.55, -1.75];
    const zs = [1.15, 1.10, 1.85];
    const order = [0, 1, 2].sort(() => Math.random() - 0.5);

    order.forEach((rank, idx) => {
      const rInfo = RANKS[rank];
      const inst = instantiateSceneGLB("sizes", tribe.id, { tintColor: tribe.tints[rank], cloneMaterials: true });
      const grp = new T.Group();
      grp.position.set(slots[idx], 0.05, zs[idx]);
      grp.scale.setScalar(rInfo.scale);
      if (inst) grp.add(inst.root);
      const rig = inst ? createCharRigState(inst, { baseY: 0 }) : null;
      const it = {
        rank,
        scale: rInfo.scale,
        label: rInfo.label,
        stackH: tribe.stackH * rInfo.scale,
        grp,
        inst,
        rig,
        homeX: slots[idx],
        homeY: 0.05,
        homeZ: zs[idx],
        placed: false,
        targetY: 0.50,
        gliding: false,
      };
      grp.userData.sizeItem = it;
      roundGroup.add(grp);
      items.push(it);
    });
  }

  function currentStackY() {
    let y = 0.50;
    for (const s of stacked) y += s.stackH * 0.84;
    return y;
  }

  function placeItem(it) {
    if (it.placed) return;
    if (it.rank !== nextRank) {
      audio?.playBoing?.(0.85);
      hud.showToast(`先找「${RANKS[nextRank].label}」的${TRIBE_ROUNDS[roundIdx % TRIBE_ROUNDS.length].name}喔！`, 1100);
      return;
    }
    it.placed = true;
    it.gliding = false;
    it.targetY = currentStackY();
    it.grp.position.set(0, it.targetY, -0.35);
    stacked.push(it);
    nextRank++;
    hud.setBadge(`${nextRank} / 3`);
    audio?.playSnapOk?.(nextRank - 1);
    if (it.rig) triggerCharJoy(it.rig, 1.3, 1.6);
    burstPool.burst(0, it.targetY + 0.5, 0.1, 16, RANKS[it.rank].color);
    hud.showToast(`✨ ${it.label}號疊好了！`, 950);

    if (nextRank >= 3) {
      timers.after(() => {
        audio?.playCelebrate?.();
        for (const s of stacked) if (s.rig) triggerCharJoy(s.rig, 1.8, 1.2);
        burstPool.burst(0, 2.8, 0.2, 26, 0xFFE680);
        hud.showToast("🎍 木靈疊疊樂完成！", 1500);
        roundIdx++;
        timers.after(() => startRound(), 1700);
      }, 450);
    }
  }

  startRound();

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const avail = items.filter((i) => !i.placed).map((i) => i.grp);
      const hits = ray.pick(e.clientX, e.clientY, avail);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.sizeItem) o = o.parent;
      if (!o || o.userData.sizeItem.placed) return;
      dragging = o.userData.sizeItem;
      dragStart = performance.now();
      dragXY = { x: e.clientX, y: e.clientY };
      audio?.playSoftTap?.();
    },
    onMove(e) {
      if (!dragging) return;
      const pt = ray.intersectZ(e.clientX, e.clientY, 0.1);
      if (pt) {
        dragging.grp.position.set(
          Math.max(-3.6, Math.min(3.6, pt.x)),
          Math.max(0.2, Math.min(3.8, pt.y)),
          0.1
        );
      }
    },
    onUp(e) {
      if (!dragging) return;
      const it = dragging;
      dragging = null;
      const dtMs = performance.now() - dragStart;
      const moved = Math.hypot(e.clientX - dragXY.x, e.clientY - dragXY.y);
      if (dtMs < 320 && moved < 22) {
        if (it.rank === nextRank) {
          it.gliding = true;
          it.targetY = currentStackY();
          audio?.playSparkleNote?.(0.65);
        } else {
          placeItem(it); // gives gentle hint toast
        }
        return;
      }
      const distToCenter = Math.hypot(it.grp.position.x, it.grp.position.y - currentStackY());
      if (distToCenter < 1.85) {
        placeItem(it);
      } else {
        audio?.playBoing?.(0.95);
      }
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 8.8 : 9.2,
      worldH: h > w ? 7.0 : 5.4,
      targetX: 0,
      targetY: 1.45,
      targetZ: 0.1,
      elevDeg: 16,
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
      for (const it of items) {
        if (it.rig) tickCharRig(it.rig, dt, t, { gaze: false });
        if (it === dragging) continue;
        if (it.gliding) {
          it.grp.position.x += (0 - it.grp.position.x) * Math.min(1, dt * 10);
          it.grp.position.y += (it.targetY - it.grp.position.y) * Math.min(1, dt * 10);
          it.grp.position.z += (-0.35 - it.grp.position.z) * Math.min(1, dt * 10);
          if (Math.hypot(it.grp.position.x, it.grp.position.y - it.targetY) < 0.18) {
            placeItem(it);
          }
        } else if (!it.placed) {
          const isNext = it.rank === nextRank;
          const hop = isNext ? Math.abs(Math.sin(t * 3.8)) * 0.14 : 0;
          it.grp.position.x += (it.homeX - it.grp.position.x) * Math.min(1, dt * 8);
          it.grp.position.y += (it.homeY + hop - it.grp.position.y) * Math.min(1, dt * 8);
          it.grp.position.z += (it.homeZ - it.grp.position.z) * Math.min(1, dt * 8);
        } else {
          // Subtle iconic Kodama head rattle on stacked spirits!
          if (it.inst?.parts?.HeadPivot) {
            it.inst.parts.HeadPivot.rotation.z = Math.sin(t * 7.5 + it.rank * 2) * 0.14;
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
// 3. COLORS — 《海原海上列車》 Spirited Sea-Railway Station
// ═════════════════════════════════════════════════════════════════════════════

const SEA_COLORS = [
  { name: "紅寶石", hex: 0xE25448 },
  { name: "太陽黃", hex: 0xF5C846 },
  { name: "海原藍", hex: 0x4AA8E8 },
  { name: "嫩葉綠", hex: 0x52BC64 },
  { name: "櫻花粉", hex: 0xF27CA4 },
  { name: "紫丁香", hex: 0x9C7CE8 },
];

export function createColorsScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 140);
  scene.add(createGhibliSky("sea", 76, 52, -18));

  const world = new T.Group();
  scene.add(world);

  const station = instantiateSceneGLB("colors", "sea_station");
  if (station) world.add(station.root);

  // Two bobbing maritime signal buoys out on the turquoise sea
  const buoys = [];
  for (const [bx, bz] of [[-4.8, 1.5], [4.9, 1.4]]) {
    const b = instantiateSceneGLB("colors", "sea_buoy");
    if (b) {
      b.root.position.set(bx, -0.05, bz);
      world.add(b.root);
      buoys.push({ root: b.root, ph: bx });
    }
  }

  const burstPool = createGhibliBurstPool(scene, 42);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🚂 海原海上列車", subtitle: "幫旅人搭上同顏色的車廂！", topRight: "第 1 班" });

  const trainGroup = new T.Group();
  const travGroup = new T.Group();
  world.add(trainGroup);
  world.add(travGroup);

  let trainRound = 1;
  let trainState = "arrive"; // arrive | wait | depart
  let trainX = -13;
  let wheelPivots = [];
  let coaches = [];
  let travelers = [];
  let boarded = 0;
  let dragging = null;
  let dragStart = 0;
  let dragXY = { x: 0, y: 0 };

  function startTrain() {
    while (trainGroup.children.length) trainGroup.remove(trainGroup.children[0]);
    while (travGroup.children.length) travGroup.remove(travGroup.children[0]);
    wheelPivots = [];
    coaches = [];
    travelers = [];
    boarded = 0;
    dragging = null;
    trainState = "arrive";
    trainX = -13.5;
    trainGroup.position.set(trainX, 0.08, -0.55);
    hud.setBadge(`第 ${trainRound} 班`);

    // Pick 3 distinct vibrant Ghibli colors
    const pool = [...SEA_COLORS].sort(() => Math.random() - 0.5).slice(0, 3);

    // Locomotive at front (+X)
    const loco = instantiateSceneGLB("colors", "sea_loco");
    if (loco) {
      loco.root.position.set(3.45, 0, 0);
      trainGroup.add(loco.root);
      if (loco.parts.WheelF) wheelPivots.push(loco.parts.WheelF);
      if (loco.parts.WheelR) wheelPivots.push(loco.parts.WheelR);
    }

    // 3 Color-tinted Passenger Coaches behind the locomotive!
    const coachXs = [1.05, -1.25, -3.55];
    pool.forEach((col, i) => {
      const cInst = instantiateSceneGLB("colors", "sea_coach", { tintColor: col.hex, cloneMaterials: true });
      const grp = new T.Group();
      grp.position.set(coachXs[i], 0, 0);
      if (cInst) {
        grp.add(cInst.root);
        if (cInst.parts.WheelF) wheelPivots.push(cInst.parts.WheelF);
        if (cInst.parts.WheelR) wheelPivots.push(cInst.parts.WheelR);
      }
      trainGroup.add(grp);
      coaches.push({ col, localX: coachXs[i], grp, filled: false });
    });

    // 3 Matching Cloaked Traveler Sprites waiting in front!
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const txSlots = [-2.2, 0.0, 2.2];
    shuffled.forEach((col, i) => {
      const tInst = instantiateSceneGLB("colors", "traveler_sprite", { tintColor: col.hex, cloneMaterials: true });
      const grp = new T.Group();
      grp.position.set(txSlots[i], 0.08, 1.55);
      grp.scale.setScalar(1.06);
      if (tInst) grp.add(tInst.root);
      const rig = tInst ? createCharRigState(tInst, { baseY: 0 }) : null;
      const tr = { col, grp, rig, homeX: txSlots[i], homeY: 0.08, homeZ: 1.55, boarded: false, autoCoach: null };
      grp.userData.travItem = tr;
      travGroup.add(grp);
      travelers.push(tr);
    });

    audio?.playTrainWhistle?.();
  }

  function boardTraveler(tr, coach) {
    if (tr.boarded || coach.filled) return;
    tr.boarded = true;
    tr.autoCoach = null;
    coach.filled = true;
    // Reparent traveler right onto the coach roof/balcony so they ride away on the train!
    travGroup.remove(tr.grp);
    tr.grp.position.set(0, 1.48, 0);
    tr.grp.scale.setScalar(0.76);
    coach.grp.add(tr.grp);
    if (tr.rig) triggerCharJoy(tr.rig, 1.5, 2.2);

    boarded++;
    audio?.playMatchSuccess?.();
    burstPool.burst(trainX + coach.localX, 1.5, -0.3, 18, tr.col.hex);
    hud.showToast(`🎫 ${tr.col.name}旅人上車囉！`, 1000);

    if (boarded >= 3) {
      timers.after(() => {
        trainState = "depart";
        audio?.playTrainWhistle?.();
        audio?.playCelebrate?.();
        hud.showToast("🌊 海上列車出發囉！", 1500);
        timers.after(() => {
          trainRound++;
          startTrain();
        }, 2100);
      }, 450);
    }
  }

  startTrain();

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      if (trainState !== "wait") return;
      const avail = travelers.filter((tr) => !tr.boarded).map((tr) => tr.grp);
      const hits = ray.pick(e.clientX, e.clientY, avail);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.travItem) o = o.parent;
      if (!o || o.userData.travItem.boarded) return;
      dragging = o.userData.travItem;
      dragging.autoCoach = null;
      dragStart = performance.now();
      dragXY = { x: e.clientX, y: e.clientY };
      audio?.playSoftTap?.();
    },
    onMove(e) {
      if (!dragging) return;
      const pt = ray.intersectZ(e.clientX, e.clientY, 0.5);
      if (pt) {
        dragging.grp.position.set(Math.max(-4.5, Math.min(4.5, pt.x)), Math.max(0.15, Math.min(3.0, pt.y)), 0.5);
      }
    },
    onUp(e) {
      if (!dragging) return;
      const tr = dragging;
      dragging = null;
      const dtMs = performance.now() - dragStart;
      const moved = Math.hypot(e.clientX - dragXY.x, e.clientY - dragXY.y);
      const match = coaches.find((c) => c.col.hex === tr.col.hex && !c.filled);
      if (dtMs < 320 && moved < 22 && match) {
        tr.autoCoach = match;
        audio?.playSparkleNote?.(0.7);
        return;
      }
      if (match) {
        const cx = trainX + match.localX;
        if (Math.hypot(tr.grp.position.x - cx, tr.grp.position.y - 1.0) < 1.75) {
          boardTraveler(tr, match);
          return;
        }
      }
      audio?.playBoing?.(0.9);
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 10.6 : 11.2,
      worldH: h > w ? 7.6 : 5.6,
      targetX: -0.1,
      targetY: 0.95,
      targetZ: 0.15,
      elevDeg: 18,
      minDist: 8.6,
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
      if (trainState === "arrive") {
        trainX += (0.0 - trainX) * Math.min(1, dt * 3.4);
        trainGroup.position.x = trainX;
        for (const w of wheelPivots) w.rotation.z -= dt * 5.0;
        if (Math.abs(trainX) < 0.08) {
          trainX = 0;
          trainGroup.position.x = 0;
          trainState = "wait";
        }
      } else if (trainState === "depart") {
        trainX += dt * 7.8;
        trainGroup.position.x = trainX;
        for (const w of wheelPivots) w.rotation.z -= dt * 8.5;
      }
      for (const b of buoys) {
        b.root.position.y = -0.05 + Math.sin(t * 2.4 + b.ph) * 0.07;
        b.root.rotation.z = Math.cos(t * 2.0 + b.ph) * 0.08;
      }
      for (const tr of travelers) {
        if (tr.rig) tickCharRig(tr.rig, dt, t);
        if (tr === dragging || tr.boarded) continue;
        if (tr.autoCoach) {
          const cx = trainX + tr.autoCoach.localX;
          tr.grp.position.x += (cx - tr.grp.position.x) * Math.min(1, dt * 10);
          tr.grp.position.y += (1.25 - tr.grp.position.y) * Math.min(1, dt * 10);
          tr.grp.position.z += (-0.55 - tr.grp.position.z) * Math.min(1, dt * 10);
          if (Math.hypot(tr.grp.position.x - cx, tr.grp.position.y - 1.25) < 0.22) {
            boardTraveler(tr, tr.autoCoach);
          }
        } else {
          tr.grp.position.x += (tr.homeX - tr.grp.position.x) * Math.min(1, dt * 8);
          tr.grp.position.y += (tr.homeY - tr.grp.position.y) * Math.min(1, dt * 8);
          tr.grp.position.z += (tr.homeZ - tr.grp.position.z) * Math.min(1, dt * 8);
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
// 4. SHADOWS — 《月光皮影森林》 Moonlit Lantern Shadow Theater
// ═════════════════════════════════════════════════════════════════════════════

const SHADOW_CAST = [
  { id: "forest_totoro", name: "撐傘森林精靈", scale: 0.92 },
  { id: "witch_cat",     name: "黑貓吉吉",     scale: 1.05 },
  { id: "aviator_pig",   name: "飛行員紅豬",   scale: 0.98 },
  { id: "soot_sprite",   name: "星星煤炭精靈", scale: 1.05 },
  { id: "sky_dragon",    name: "白龍河神",     scale: 0.98 },
];

export function createShadowsScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 120);
  scene.add(createGhibliSky("night", 70, 52, -16));

  const world = new T.Group();
  scene.add(world);

  const theater = instantiateSceneGLB("shadows", "shadow_theater");
  if (theater) world.add(theater.root);

  const burstPool = createGhibliBurstPool(scene, 42);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🏮 月光皮影森林", subtitle: "猜猜布幕後是哪位好朋友？", topRight: "★ 0" });

  const stageGroup = new T.Group();
  world.add(stageGroup);

  let score = 0;
  let lastTargetId = null;
  let targetCast = null;
  let silhouetteObj = null;
  let revealedObj = null;
  let revealedRig = null;
  let choices = [];
  let locked = false;

  function startRound() {
    while (stageGroup.children.length) stageGroup.remove(stageGroup.children[0]);
    choices = [];
    revealedObj = null;
    revealedRig = null;
    locked = false;

    const pool = SHADOW_CAST.filter((c) => c.id !== lastTargetId);
    targetCast = pool[Math.floor(Math.random() * pool.length)];
    lastTargetId = targetCast.id;

    // Dramatic dark-indigo Ghibli shadow puppet projected right against the glowing warm shoji screen!
    const sil = instantiateSceneGLB("shadows", targetCast.id, { silhouetteColor: 0x22203A });
    if (sil) {
      sil.root.position.set(0, 0.98, -1.25);
      sil.root.scale.setScalar(targetCast.scale * 1.12);
      stageGroup.add(sil.root);
      silhouetteObj = sil.root;
    }

    // 3 full-color interactive candidate characters standing along the wooden stage apron!
    const distractors = SHADOW_CAST.filter((c) => c.id !== targetCast.id).sort(() => Math.random() - 0.5).slice(0, 2);
    const trio = [targetCast, ...distractors].sort(() => Math.random() - 0.5);
    const xs = [-2.1, 0.0, 2.1];
    const shdGeo = getSharedGhibliGeo("shw_disc", () => new T.PlaneGeometry(1.3, 1.3));

    trio.forEach((cast, idx) => {
      const inst = instantiateSceneGLB("shadows", cast.id);
      const grp = new T.Group();
      grp.position.set(xs[idx], 0.38, 1.05);
      if (inst) {
        inst.root.scale.setScalar(cast.scale * 0.78);
        grp.add(inst.root);
      }
      const sd = new T.Mesh(shdGeo, createGhibliContactShadow(0.28));
      sd.rotation.x = -Math.PI * 0.5;
      sd.position.y = 0.02;
      grp.add(sd);
      const rig = inst ? createCharRigState(inst, { baseY: 0 }) : null;
      const ch = { cast, grp, rig, shake: 0 };
      grp.userData.shadowChoice = ch;
      stageGroup.add(grp);
      choices.push(ch);
    });
  }

  startRound();

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      if (locked) return;
      const hits = ray.pick(e.clientX, e.clientY, choices.map((c) => c.grp));
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.shadowChoice) o = o.parent;
      if (!o) return;
      const ch = o.userData.shadowChoice;
      if (ch.cast.id === targetCast.id) {
        locked = true;
        score++;
        hud.setBadge(`★ ${score}`);
        audio?.playPeekaboo?.();
        audio?.playMatchSuccess?.();
        if (ch.rig) triggerCharJoy(ch.rig, 1.6, 3.8);
        if (silhouetteObj) silhouetteObj.visible = false;

        const rev = instantiateSceneGLB("shadows", targetCast.id);
        if (rev) {
          rev.root.position.set(0, 0.98, -1.05);
          rev.root.scale.setScalar(targetCast.scale * 1.15);
          stageGroup.add(rev.root);
          revealedObj = rev.root;
          revealedRig = createCharRigState(rev, { baseY: 0.98 });
          triggerCharJoy(revealedRig, 1.8, 3.2);
        }
        burstPool.burst(0, 1.9, -0.5, 24, 0xFFE680);
        hud.showToast(`✨ 答對了！是${targetCast.name}！`, 1400);
        timers.after(() => startRound(), 1750);
      } else {
        ch.shake = 0.45;
        audio?.playBoing?.(0.82);
        hud.showToast("再看一次剪影輪廓喔！", 850);
      }
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 8.0 : 8.6,
      worldH: h > w ? 6.8 : 5.2,
      targetX: 0,
      targetY: 1.65,
      targetZ: -0.2,
      elevDeg: 11,
      minDist: 7.6,
      maxDist: 20.0,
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
      if (silhouetteObj && silhouetteObj.visible) {
        silhouetteObj.rotation.y = Math.sin(t * 1.6) * 0.22;
      }
      if (revealedRig) tickCharRig(revealedRig, dt, t);
      for (const ch of choices) {
        if (ch.rig) tickCharRig(ch.rig, dt, t);
        if (ch.shake > 0) {
          ch.shake = Math.max(0, ch.shake - dt);
          ch.grp.rotation.z = Math.sin(ch.shake * 36) * 0.22;
        } else {
          ch.grp.rotation.z = 0;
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
// 5. BUBBLES — 《空中花園泡泡》 Sky Garden Bubble Pop
// ═════════════════════════════════════════════════════════════════════════════

export function createBubblesScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const timers = createTimerPool();
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 140);
  scene.add(createGhibliSky("summer", 76, 54, -18));

  const world = new T.Group();
  scene.add(world);

  const fountain = instantiateSceneGLB("bubbles", "sky_fountain");
  if (fountain) {
    fountain.root.position.set(0, -1.65, -0.8);
    world.add(fountain.root);
  }

  // Artisan Bubble Wand waving beside the fountain
  const wandInst = instantiateSceneGLB("bubbles", "bubble_wand");
  let wandPivot = null;
  if (wandInst) {
    wandInst.root.position.set(-2.55, -0.55, 0.35);
    wandInst.root.rotation.z = -0.35;
    wandPivot = wandInst.parts.WandPivot || wandInst.root;
    world.add(wandInst.root);
  }

  // Whimsical passing Laputa Mini-Airship & Origami Paper Plane!
  const airship = instantiateSceneGLB("bubbles", "mini_airship");
  let airshipProp = null;
  let airshipSpin = 0;
  if (airship) {
    airship.root.position.set(-4.2, 2.35, -2.0);
    airship.root.scale.setScalar(0.95);
    airship.root.userData.skyVehicle = "airship";
    airshipProp = airship.parts.PropPivot || null;
    world.add(airship.root);
  }

  const plane = instantiateSceneGLB("bubbles", "paper_plane");
  let planeSpin = 0;
  if (plane) {
    plane.root.position.set(4.4, 1.45, -1.4);
    plane.root.scale.setScalar(1.05);
    plane.root.userData.skyVehicle = "plane";
    world.add(plane.root);
  }

  const burstPool = createGhibliBurstPool(scene, 56);
  const hud = createGhibliHUD(ctx.hudEl, { title: "🫧 空中花園泡泡", subtitle: "戳破漂浮泡泡與天空飛船！", topRight: "🫧 0" });

  const bubbleGeo = getSharedGhibliGeo("gh_bubble_sph", () => new T.SphereGeometry(1, 18, 12));
  const BUBBLE_PALETTE = [0x92E4FF, 0xFFB0C8, 0xFFE686, 0x9EF2B8, 0xC8B4FF];
  const bubbles = [];
  let poppedCount = 0;
  let wandWave = 0;

  function spawnBubble(opts = {}) {
    const r = opts.radius ?? (0.42 + Math.random() * 0.34);
    const col = BUBBLE_PALETTE[Math.floor(Math.random() * BUBBLE_PALETTE.length)];
    const mesh = new T.Mesh(bubbleGeo, createGhibliBubbleMaterial(col));
    const grp = new T.Group();
    mesh.scale.setScalar(r);
    grp.add(mesh);

    // 40% of bubbles carry a floating Ghibli dandelion seed inside!
    if (Math.random() < 0.42) {
      const seed = instantiateSceneGLB("bubbles", "dandelion_seed");
      if (seed) {
        seed.root.scale.setScalar(r * 0.85);
        grp.add(seed.root);
      }
    }

    const bx = opts.x ?? ((Math.random() - 0.5) * 5.6);
    const by = opts.y ?? (-0.65 - Math.random() * 0.5);
    const bz = opts.z ?? ((Math.random() - 0.5) * 1.4 + 0.3);
    grp.position.set(bx, by, bz);

    const b = {
      grp,
      mesh,
      r,
      col,
      vy: opts.vy ?? (0.62 + Math.random() * 0.52),
      swayAmp: 0.35 + Math.random() * 0.35,
      swayFreq: 1.1 + Math.random() * 0.9,
      baseX: bx,
      ph: Math.random() * 6.28,
    };
    grp.userData.bubbleItem = b;
    world.add(grp);
    bubbles.push(b);
  }

  for (let i = 0; i < 8; i++) {
    spawnBubble({ y: -0.4 + Math.random() * 3.0 });
  }

  hud.addButton("💨 吹大泡泡！", () => {
    wandWave = 1.0;
    audio?.playSparkleNote?.(0.8);
    spawnBubble({ x: -1.8, y: 0.35, z: 0.7, radius: 0.88, vy: 0.52 });
    spawnBubble({ x: -1.3, y: 0.15, z: 0.4, radius: 0.58, vy: 0.74 });
    spawnBubble({ x: -2.1, y: 0.10, z: 0.5, radius: 0.52, vy: 0.82 });
  }, { bg: "#FFE684" });

  function popBubble(b) {
    const idx = bubbles.indexOf(b);
    if (idx >= 0) bubbles.splice(idx, 1);
    world.remove(b.grp);
    poppedCount++;
    hud.setBadge(`🫧 ${poppedCount}`);
    audio?.playPop?.(poppedCount);
    burstPool.burst(b.grp.position.x, b.grp.position.y, b.grp.position.z, 14, b.col);
    spawnBubble();
  }

  const ray = createRayHelper(camera, ctx.domElement);
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const targets = bubbles.map((b) => b.grp);
      if (airship) targets.push(airship.root);
      if (plane) targets.push(plane.root);
      const hits = ray.pick(e.clientX, e.clientY, targets);
      if (!hits.length) {
        // Tapping empty sky gently spawns a fresh bubble where touched!
        const pt = ray.intersectZ(e.clientX, e.clientY, 0.4);
        if (pt && bubbles.length < 14) {
          spawnBubble({ x: Math.max(-3.6, Math.min(3.6, pt.x)), y: Math.max(-0.5, Math.min(2.6, pt.y)), z: 0.4 });
          audio?.playSoftTap?.();
        }
        return;
      }
      let o = hits[0].object;
      while (o && !o.userData.bubbleItem && !o.userData.skyVehicle) o = o.parent;
      if (!o) return;
      if (o.userData.bubbleItem) {
        popBubble(o.userData.bubbleItem);
      } else if (o.userData.skyVehicle === "airship") {
        airshipSpin = Math.PI * 2;
        audio?.playGiggle?.();
        hud.showToast("🎈 天空飛船撒下彩虹泡泡！", 1200);
        burstPool.burst(airship.root.position.x, airship.root.position.y, airship.root.position.z + 0.5, 20, 0xFFE680);
        for (let k = 0; k < 4; k++) {
          if (bubbles.length < 16) spawnBubble({ x: airship.root.position.x + (k - 1.5) * 0.7, y: airship.root.position.y - 0.5, z: 0.5 });
        }
      } else if (o.userData.skyVehicle === "plane") {
        planeSpin = Math.PI * 2;
        audio?.playSparkleNote?.(0.9);
        burstPool.burst(plane.root.position.x, plane.root.position.y, plane.root.position.z + 0.5, 16, 0x92E4FF);
      }
    },
  });

  function applyCamera(w, h) {
    fitGhibliCamera(camera, w, h, {
      worldW: h > w ? 8.4 : 9.6,
      worldH: h > w ? 7.6 : 5.8,
      targetX: 0,
      targetY: 0.95,
      targetZ: 0,
      elevDeg: 8,
      minDist: 8.0,
      maxDist: 22.0,
    });
  }
  applyCamera(ctx.width, ctx.height);

  let t = 0;
  let spawnAcc = 0;
  return {
    scene,
    camera,
    resize(w, h) { applyCamera(w, h); },
    update(dt) {
      t += dt;
      spawnAcc += dt;
      if (spawnAcc > 1.35 && bubbles.length < 11) {
        spawnAcc = 0;
        spawnBubble();
      }
      if (wandPivot) {
        if (wandWave > 0) wandWave = Math.max(0, wandWave - dt * 2.5);
        wandPivot.rotation.z = Math.sin(t * 2.2) * 0.14 + Math.sin(wandWave * Math.PI * 3) * 0.45;
      }
      if (airship) {
        airship.root.position.x += dt * 0.95;
        if (airship.root.position.x > 6.5) airship.root.position.x = -6.5;
        airship.root.position.y = 2.35 + Math.sin(t * 1.4) * 0.25;
        if (airshipProp) airshipProp.rotation.x += dt * 11;
        if (airshipSpin > 0) {
          const d = Math.min(airshipSpin, dt * 8.5);
          airshipSpin -= d;
          airship.root.rotation.x += d;
        }
      }
      if (plane) {
        plane.root.position.x -= dt * 1.85;
        if (plane.root.position.x < -6.8) plane.root.position.x = 6.8;
        plane.root.position.y = 1.45 + Math.cos(t * 2.1) * 0.35;
        plane.root.rotation.y = -Math.PI * 0.5;
        if (planeSpin > 0) {
          const d = Math.min(planeSpin, dt * 9.5);
          planeSpin -= d;
          plane.root.rotation.z += d;
        } else {
          plane.root.rotation.z = Math.sin(t * 2.1) * 0.15;
        }
      }
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.grp.position.y += b.vy * dt;
        b.grp.position.x = b.baseX + Math.sin(t * b.swayFreq + b.ph) * b.swayAmp;
        b.grp.rotation.y += dt * 0.5;
        if (b.grp.position.y > 4.6) {
          world.remove(b.grp);
          bubbles.splice(i, 1);
          spawnBubble();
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
