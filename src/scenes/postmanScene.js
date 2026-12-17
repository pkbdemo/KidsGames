/**
 * KidsGames v13.0 — Game 4 (4–5歲 旗艦): 🐾 貓咪郵差送信去 (Cat Postman Canal Bridge Puzzle)
 *
 * Tactile 3D Spatial Path Puzzle on a Sunlit Japanese Anime Canal Village:
 *   - 5 progressively crafted stages (3x2 friendly intro -> 3x3 bends -> 3x3 T-junctions -> 3x3 cross -> 4x3 village!)
 *   - Tap any wooden Japanese canal bridge tile to smoothly rotate 90° clockwise with hinoki wood clack!
 *   - Connected tiles from the Red Post Office glow warm sunlit gold so 4–5yo kids immediately see progress!
 *   - The moment a continuous bridge path reaches the Goal Villager Cottage:
 *       Cat Postman 咪醬 Mikan cheers, trots tile-by-tile across the bridges with bouncing ears & wagging tail,
 *       collects floating glowing Heart Star Letters, and delivers mail to waving Shiba Mame!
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

// Directions: 0=N (-Z), 1=E (+X), 2=S (+Z), 3=W (-X)
const BASE_PORTS = {
  straight: [0, 2],       // N, S
  corner:   [0, 1],       // N, E
  tee:      [0, 1, 3],    // N, E, W
  cross:    [0, 1, 2, 3], // N, E, S, W
};

const DIR_DELTA = [
  { dr: -1, dc: 0, opp: 2 }, // N
  { dr:  0, dc: 1, opp: 3 }, // E
  { dr:  1, dc: 0, opp: 0 }, // S
  { dr:  0, dc: -1, opp: 1 }, // W
];

// 5 Hand-Crafted, 100% Solvable Canal Village Stages!
// Each cell: { type: 'straight'|'corner'|'tee'|'cross', rot: initial 0..3, star?: true }
const STAGES = [
  {
    name: "第 1 關 · 陽光直橋",
    rows: 2, cols: 3, startRow: 0, goalRow: 0,
    grid: [
      [{ type: "straight", rot: 0 }, { type: "straight", rot: 0, star: true }, { type: "straight", rot: 0 }],
      [{ type: "corner",   rot: 1 }, { type: "tee",      rot: 2 },             { type: "corner",   rot: 3 }],
    ],
  },
  {
    name: "第 2 關 · 轉角小河",
    rows: 2, cols: 3, startRow: 0, goalRow: 1,
    grid: [
      [{ type: "straight", rot: 0 }, { type: "corner",   rot: 0, star: true }, { type: "corner",   rot: 2 }],
      [{ type: "corner",   rot: 1 }, { type: "corner",   rot: 2 },             { type: "straight", rot: 0, star: true }],
    ],
  },
  {
    name: "第 3 關 · 櫻花彎道",
    rows: 3, cols: 3, startRow: 0, goalRow: 2,
    grid: [
      [{ type: "corner",   rot: 0 },             { type: "corner",   rot: 2 },             { type: "straight", rot: 0 }],
      [{ type: "corner",   rot: 1, star: true }, { type: "tee",      rot: 1 },             { type: "corner",   rot: 0 }],
      [{ type: "straight", rot: 1 },             { type: "corner",   rot: 2, star: true }, { type: "straight", rot: 0 }],
    ],
  },
  {
    name: "第 4 關 · 十字水街",
    rows: 3, cols: 3, startRow: 1, goalRow: 1,
    grid: [
      [{ type: "corner",   rot: 2 }, { type: "straight", rot: 0, star: true }, { type: "corner",   rot: 3 }],
      [{ type: "corner",   rot: 0 }, { type: "cross",    rot: 0 },             { type: "tee",      rot: 2 }],
      [{ type: "corner",   rot: 1 }, { type: "straight", rot: 0 },             { type: "corner",   rot: 0, star: true }],
    ],
  },
  {
    name: "第 5 關 · 海風大運河",
    rows: 3, cols: 4, startRow: 0, goalRow: 2,
    grid: [
      [{ type: "straight", rot: 0 }, { type: "corner",   rot: 0, star: true }, { type: "corner",   rot: 2 },             { type: "straight", rot: 0 }],
      [{ type: "corner",   rot: 1 }, { type: "corner",   rot: 3 },             { type: "corner",   rot: 1, star: true }, { type: "corner",   rot: 0 }],
      [{ type: "straight", rot: 1 }, { type: "straight", rot: 0 },             { type: "corner",   rot: 2 },             { type: "straight", rot: 0 }],
    ],
  },
];

function getOpenPorts(type, rotSteps) {
  const base = BASE_PORTS[type] || [];
  return base.map((d) => (d + (rotSteps % 4)) % 4);
}

export async function createPostmanScene(ctx) {
  const { audio } = ctx.options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, ctx.width / Math.max(1, ctx.height), 0.1, 140);

  attachAnimeBackdrop(scene, "./art/bg_town_sky.webp");
  setupAnimeLighting(scene, {
    sunPos: [6.0, 10.5, 6.5],
    sunIntensity: 1.72,
    skyColor: 0xD8F2FF,
    groundColor: 0x9AD2D8,
    hemiIntensity: 0.78,
  });

  const world = new THREE.Group();
  scene.add(world);

  const [canalBase, mikan, villagerMame, tStraight, tCorner, tTee, tCross, starTemplate] = await Promise.all([
    loadAnimeGLB("./models/postman/canal_base.glb"),
    loadAnimeGLB("./models/chars/char_mikan.glb"),
    loadAnimeGLB("./models/chars/char_mame.glb"),
    loadAnimeGLB("./models/postman/tile_straight.glb"),
    loadAnimeGLB("./models/postman/tile_corner.glb"),
    loadAnimeGLB("./models/postman/tile_tee.glb"),
    loadAnimeGLB("./models/postman/tile_cross.glb"),
    loadAnimeGLB("./models/postman/star_letter.glb"),
  ]);

  const tileTemplates = {
    straight: tStraight.root,
    corner:   tCorner.root,
    tee:      tTee.root,
    cross:    tCross.root,
  };

  world.add(canalBase.root);
  // Position PostOffice & TargetCottage neatly behind the characters along the north bank!
  if (canalBase.parts.PostOffice) {
    canalBase.parts.PostOffice.position.set(-4.05, 0.42, -2.25);
    canalBase.parts.PostOffice.rotation.y = 0.25;
  }
  if (canalBase.parts.TargetCottage) {
    canalBase.parts.TargetCottage.position.set(4.05, 0.42, -2.25);
    canalBase.parts.TargetCottage.rotation.y = -0.25;
  }

  // Hide onsen accessories on villager Shiba so he looks like a cheerful town resident!
  ["AccTowel", "AccSakura", "AccDuck"].forEach((k) => {
    if (villagerMame.parts[k]) villagerMame.parts[k].visible = false;
  });

  // Postman Mikan starts at left bank Post Office, Villager Mame waves at right bank Cottage!
  mikan.root.scale.setScalar(0.84);
  world.add(mikan.root);
  const mikanRig = createAnimeCharacterRig(mikan, { baseY: 0.44, baseRotY: Math.PI * 0.5 });

  villagerMame.root.scale.setScalar(0.82);
  world.add(villagerMame.root);
  const villagerRig = createAnimeCharacterRig(villagerMame, { baseY: 0.44, baseRotY: -Math.PI * 0.5 });

  // Visual glowing golden start/goal bridge markers on banks!
  const markerGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.08, 16);
  const startMarker = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ color: 0xFF7268 }));
  const goalMarker = new THREE.Mesh(markerGeo, new THREE.MeshBasicMaterial({ color: 0x62E288 }));
  world.add(startMarker, goalMarker);

  const puzzleGroup = new THREE.Group();
  world.add(puzzleGroup);

  const petals = createSakuraPetalSystem(scene, 18, { x: 6.0, yMin: 0.2, yMax: 4.8, z: 3.5 });
  const bursts = createAnimeBurstPool(scene, 64);

  const controls = createAnimeOrbitControls(camera, ctx.domElement, {
    target: [0, 0.35, 0],
    minPolar: 0.56,
    maxPolar: 1.18,
    minAzimuth: -0.42,
    maxAzimuth: 0.42,
  });

  function applyFraming(w, h) {
    const portrait = h > w;
    fitAnimeCamera(camera, w, h, {
      worldW: portrait ? 9.6 : 10.2,
      worldH: portrait ? 8.6 : 5.8,
      targetX: 0,
      targetY: 0.25,
      targetZ: 0.05,
      elevDeg: portrait ? 45 : 38,
      minDist: 7.8,
      maxDist: 24.0,
    });
    controls.target.set(0, 0.25, 0.05);
    controls.update();
  }
  applyFraming(ctx.width, ctx.height);

  // ── HUD: Stage Title + Stage Switcher Pills ──
  const ui = document.createElement("div");
  ui.className = "game-ui";
  ctx.hudEl.appendChild(ui);

  const topBar = document.createElement("div");
  topBar.className = "game-top";
  const banner = document.createElement("div");
  banner.className = "anime-banner";
  topBar.appendChild(banner);
  ui.appendChild(topBar);

  const dock = document.createElement("div");
  dock.className = "game-dock";
  dock.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(dock);

  const stageBtns = [];
  for (let i = 0; i < STAGES.length; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dock-item";
    b.textContent = `第 ${i + 1} 關`;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      audio?.playTap?.();
      loadStage(i);
    });
    dock.appendChild(b);
    stageBtns.push(b);
  }

  let stageIdx = 0;
  let tiles = []; // 2D array [r][c]
  let hitTargets = [];
  let state = "puzzle"; // "puzzle" | "walking" | "celebrate"
  let walkWaypoints = [];
  let walkSeg = 0;
  let walkSegT = 0;
  let stageLayout = { spacing: 1.84, tileScale: 1.24, rows: 2, cols: 3 };
  const timers = [];
  let destroyed = false;

  function schedule(fn, ms) {
    const id = window.setTimeout(() => {
      if (!destroyed) fn();
    }, ms);
    timers.push(id);
  }

  function tileWorldPos(r, c) {
    const { spacing, rows, cols } = stageLayout;
    const x = (c - (cols - 1) * 0.5) * spacing;
    const z = (r - (rows - 1) * 0.5) * spacing;
    return new THREE.Vector3(x, 0.0, z);
  }

  function clearPuzzleGroup() {
    while (puzzleGroup.children.length > 0) {
      const ch = puzzleGroup.children[0];
      puzzleGroup.remove(ch);
    }
    tiles = [];
    hitTargets = [];
  }

  function loadStage(idx) {
    stageIdx = ((idx % STAGES.length) + STAGES.length) % STAGES.length;
    const st = STAGES[stageIdx];
    clearPuzzleGroup();
    state = "puzzle";
    walkWaypoints = [];

    // Compute flush spacing spanning canal gap [-2.84, +2.84]!
    const spacing = st.cols === 4 ? 1.42 : 1.86;
    const tileScale = st.cols === 4 ? 0.98 : 1.26;
    stageLayout = { spacing, tileScale, rows: st.rows, cols: st.cols };

    banner.textContent = `🐾 ${st.name} · 點點小橋幫咪醬連出送信的路！`;
    stageBtns.forEach((b, i) => b.classList.toggle("active", i === stageIdx));

    // Position start & goal markers + characters aligned with startRow & goalRow!
    const startP = tileWorldPos(st.startRow, 0);
    const goalP = tileWorldPos(st.goalRow, st.cols - 1);

    startMarker.position.set(-3.12, 0.43, startP.z);
    goalMarker.position.set(3.12, 0.43, goalP.z);

    mikan.root.position.set(-3.45, 0.44, startP.z);
    mikan.root.rotation.y = Math.PI * 0.5;
    mikanRig.baseY = 0.44;
    mikanRig.baseRotY = Math.PI * 0.5;

    villagerMame.root.position.set(3.55, 0.44, goalP.z);
    villagerMame.root.rotation.y = -Math.PI * 0.5;
    villagerRig.baseY = 0.44;
    villagerRig.baseRotY = -Math.PI * 0.5;

    const hitGeo = new THREE.BoxGeometry(spacing * 0.92, 0.85, spacing * 0.92);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const glowGeo = new THREE.RingGeometry(0.38, 0.50, 20);

    for (let r = 0; r < st.rows; r++) {
      const rowArr = [];
      for (let c = 0; c < st.cols; c++) {
        const spec = st.grid[r][c];
        const pos = tileWorldPos(r, c);
        const pivot = new THREE.Group();
        pivot.position.copy(pos);
        puzzleGroup.add(pivot);

        const mesh = tileTemplates[spec.type].clone(true);
        mesh.scale.setScalar(tileScale);
        pivot.add(mesh);

        const initRot = spec.rot % 4;
        const initAngle = -initRot * Math.PI * 0.5;
        pivot.rotation.y = initAngle;

        // Connected golden glow ring under tile
        const glowRing = new THREE.Mesh(
          glowGeo,
          new THREE.MeshBasicMaterial({ color: 0xFFE670, side: THREE.DoubleSide, transparent: true, opacity: 0.0 })
        );
        glowRing.rotation.x = -Math.PI * 0.5;
        glowRing.position.set(pos.x, 0.04, pos.z);
        glowRing.scale.setScalar(tileScale);
        puzzleGroup.add(glowRing);

        // Optional bonus Star Letter hovering above tile!
        let starMesh = null;
        if (spec.star) {
          starMesh = starTemplate.root.clone(true);
          starMesh.position.set(pos.x, 0.92, pos.z);
          starMesh.scale.setScalar(0.88);
          puzzleGroup.add(starMesh);
        }

        // Generous clickable box over tile
        const hit = new THREE.Mesh(hitGeo, hitMat);
        hit.position.set(pos.x, 0.35, pos.z);
        hit.userData.tileRC = [r, c];
        puzzleGroup.add(hit);
        hitTargets.push(hit);

        rowArr.push({
          r, c,
          type: spec.type,
          rotSteps: initRot,
          curAngle: initAngle,
          targetAngle: initAngle,
          bounceT: 0,
          pivot,
          glowRing,
          starMesh,
          starCollected: false,
          connected: false,
        });
      }
      tiles.push(rowArr);
    }

    evaluateConnectivity(false);
  }

  function evaluateConnectivity(allowWin = true) {
    const st = STAGES[stageIdx];
    for (let r = 0; r < st.rows; r++) {
      for (let c = 0; c < st.cols; c++) {
        tiles[r][c].connected = false;
      }
    }

    const startTile = tiles[st.startRow][0];
    const startPorts = getOpenPorts(startTile.type, startTile.rotSteps);
    const parentMap = new Map();

    // Must connect to Left Start Bank (West port = 3)!
    if (startPorts.includes(3)) {
      const q = [[st.startRow, 0]];
      startTile.connected = true;
      parentMap.set(`${st.startRow},0`, null);

      while (q.length > 0) {
        const [r, c] = q.shift();
        const cur = tiles[r][c];
        const ports = getOpenPorts(cur.type, cur.rotSteps);
        for (const d of ports) {
          const { dr, dc, opp } = DIR_DELTA[d];
          const nr = r + dr;
          const nc = c + dc;
          if (nr < 0 || nr >= st.rows || nc < 0 || nc >= st.cols) continue;
          const nxt = tiles[nr][nc];
          if (nxt.connected) continue;
          const nPorts = getOpenPorts(nxt.type, nxt.rotSteps);
          if (nPorts.includes(opp)) {
            nxt.connected = true;
            parentMap.set(`${nr},${nc}`, [r, c]);
            q.push([nr, nc]);
          }
        }
      }
    }

    // Visual golden glow for connected bridge tiles!
    for (let r = 0; r < st.rows; r++) {
      for (let c = 0; c < st.cols; c++) {
        tiles[r][c].glowRing.material.opacity = tiles[r][c].connected ? 0.85 : 0.0;
      }
    }

    // Did path reach Goal Bank (East port = 1 on (goalRow, cols-1))?!
    const goalTile = tiles[st.goalRow][st.cols - 1];
    if (allowWin && state === "puzzle" && goalTile.connected && getOpenPorts(goalTile.type, goalTile.rotSteps).includes(1)) {
      // Reconstruct exact tile-by-tile bridge path!
      const pathCells = [];
      let curKey = [st.goalRow, st.cols - 1];
      while (curKey) {
        pathCells.push(curKey);
        curKey = parentMap.get(`${curKey[0]},${curKey[1]}`);
      }
      pathCells.reverse();

      const startP = tileWorldPos(st.startRow, 0);
      const goalP = tileWorldPos(st.goalRow, st.cols - 1);
      walkWaypoints = [
        { pos: new THREE.Vector3(-3.45, 0.44, startP.z), tile: null },
        ...pathCells.map(([r, c]) => {
          const wp = tileWorldPos(r, c);
          wp.y = 0.44;
          return { pos: wp, tile: tiles[r][c] };
        }),
        { pos: new THREE.Vector3(2.92, 0.44, goalP.z), tile: null },
      ];
      walkSeg = 0;
      walkSegT = 0;
      state = "walking";
      banner.textContent = "🎉 道路連通囉！咪醬出發去送信！";
      triggerAnimeJoy(mikanRig, 0.9, 0.8);
      audio?.playBloom?.();
      audio?.playVoice?.("postman_go");
    }
  }

  function rotateTile(r, c) {
    if (state !== "puzzle") return;
    const t = tiles[r][c];
    t.rotSteps = (t.rotSteps + 1) % 4;
    t.targetAngle -= Math.PI * 0.5;
    t.bounceT = 1.0;
    const pos = tileWorldPos(r, c);
    bursts.burst(pos.x, 0.42, pos.z, 8, [0x7AE4FF, 0xFFF5D8], { speed: 1.8, grav: 4.5 });
    audio?.playWoodClack?.();
    evaluateConnectivity(true);
  }

  // Tap any river tile to rotate it 90°!
  const ptr = createPointerHelpers(camera, ctx.domElement);
  let downPos = null;
  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) { downPos = { x: e.clientX, y: e.clientY }; },
    onUp(e) {
      if (!downPos) return;
      const d = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      downPos = null;
      if (d > 15) return;
      const hits = ptr.pick(e.clientX, e.clientY, hitTargets);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.tileRC) o = o.parent;
      if (o && o.userData.tileRC) {
        const [r, c] = o.userData.tileRC;
        rotateTile(r, c);
      }
    },
  });

  loadStage(0);
  schedule(() => audio?.playVoice?.("intro_postman"), 350);

  return {
    scene,
    camera,
    resize: applyFraming,
    update(dt, elapsed) {
      if (destroyed) return;
      controls.update();

      // Smoothly animate tile rotation springs & bobbing star letters!
      for (const row of tiles) {
        for (const t of row) {
          t.curAngle += (t.targetAngle - t.curAngle) * Math.min(1, dt * 13.0);
          t.pivot.rotation.y = t.curAngle;
          if (t.bounceT > 0) {
            t.bounceT = Math.max(0, t.bounceT - dt * 3.8);
            t.pivot.position.y = Math.sin(t.bounceT * Math.PI) * 0.14;
          } else {
            t.pivot.position.y = 0;
          }
          if (t.starMesh && !t.starCollected) {
            t.starMesh.rotation.y = elapsed * 2.2;
            t.starMesh.position.y = 0.92 + Math.sin(elapsed * 3.5 + t.r + t.c) * 0.08;
          }
        }
      }

      // Animate Mikan Cat Postman trotting across connected bridge path!
      let walkingSpeed = 0;
      if (state === "walking" && walkSeg < walkWaypoints.length - 1) {
        walkingSpeed = 1.0;
        const a = walkWaypoints[walkSeg];
        const b = walkWaypoints[walkSeg + 1];
        const segLen = Math.max(0.2, a.pos.distanceTo(b.pos));
        walkSegT += (dt * 2.55) / segLen;

        if (walkSegT >= 1.0) {
          walkSeg += 1;
          walkSegT = 0;
          const arrived = walkWaypoints[walkSeg];
          if (arrived.tile && arrived.tile.starMesh && !arrived.tile.starCollected) {
            arrived.tile.starCollected = true;
            arrived.tile.starMesh.visible = false;
            bursts.burst(arrived.pos.x, 1.05, arrived.pos.z, 16, [0xFFE670, 0xFF8CA8, 0xFFFFFF]);
            audio?.playBloom?.();
          }
          if (walkSeg >= walkWaypoints.length - 1) {
            // DELIVERED!!
            state = "celebrate";
            mikan.root.position.copy(walkWaypoints[walkWaypoints.length - 1].pos);
            banner.textContent = "💌 叮咚！咪醬成功把信送到囉！太棒了！";
            triggerAnimeJoy(mikanRig, 2.5, 1.3);
            triggerAnimeJoy(villagerRig, 2.5, 1.3);
            bursts.burst(3.2, 1.4, mikan.root.position.z, 26, [0xFFE670, 0xFF9EC0, 0x7AE4FF, 0xFFFFFF], { speed: 3.4 });
            audio?.playFanfare?.();
            audio?.playVoice?.("postman_deliver");
            stageBtns[stageIdx].classList.add("done");
            schedule(() => loadStage(stageIdx + 1), 3200);
          }
        } else {
          mikan.root.position.lerpVectors(a.pos, b.pos, walkSegT);
          const dx = b.pos.x - a.pos.x;
          const dz = b.pos.z - a.pos.z;
          const targetYaw = Math.atan2(dx, dz);
          mikan.root.rotation.y = targetYaw;
          mikanRig.baseRotY = targetYaw;
        }
      }

      updateAnimeCharacterRig(mikanRig, dt, elapsed, ctx.pointerNdc, { walkSpeed: walkingSpeed });
      updateAnimeCharacterRig(villagerRig, dt, elapsed, ctx.pointerNdc);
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
