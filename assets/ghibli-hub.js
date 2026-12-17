/**
 * KidsGames v12.0 — Studio Ghibli 3D Hilltop Windmill Village Hub
 * Uses ONLY isolated `assets/models/hub/*.glb` assets (zero cross-game sharing).
 */

import { getGhibliThree, createGhibliSky, createGhibliContactShadow, createGhibliBurstPool, createGhibliCelMaterial, getSharedGhibliGeo } from "./ghibli-npr.js";
import { instantiateSceneGLB } from "./glb-loader.js";
import { fitGhibliCamera, createRayHelper, bindWindowPointer, createCharRigState, triggerCharJoy, tickCharRig } from "./games/common.js";

export const GHIBLI_GAMES_2YO = [
  { key: "shapes",    icon: "🪨", title: "石碑古蹟拼圖", sub: "形狀符文", color: "#E4F4DC" },
  { key: "sizes",     icon: "🌿", title: "森林木靈疊疊樂", sub: "大小排序", color: "#DCF2E6" },
  { key: "colors",    icon: "🚂", title: "海原海上列車", sub: "色彩配對", color: "#DCEEFB" },
  { key: "shadows",   icon: "🏮", title: "月光皮影森林", sub: "剪影猜猜", color: "#ECE4FA" },
  { key: "bubbles",   icon: "🫧", title: "空中花園泡泡", sub: "風車飛船", color: "#DEF4FA" },
  { key: "peekaboo",  icon: "🌳", title: "森林樹洞捉迷藏", sub: "林間探險", color: "#E6F4D8" },
  { key: "fireworks", icon: "🎆", title: "星夜飛船煙火祭", sub: "天燈煙火", color: "#E2E8FA" },
  { key: "xylophone", icon: "🎋", title: "風之谷流水竹琴", sub: "八音竹韻", color: "#FBF0D6" },
  { key: "feedbear",  icon: "🥐", title: "森林烘焙坊", sub: "下午茶點", color: "#FCE8D6" },
];

export const GHIBLI_GAMES_5YO = [
  { key: "blocks",    icon: "🏰", title: "天空之島建築師", sub: "360° 浮島建造", color: "#DEF2FA" },
  { key: "memory",    icon: "📖", title: "魔法圖書館翻牌", sub: "魔導書記憶", color: "#EFE6FA" },
  { key: "driver",    icon: "🚗", title: "海濱公路雙翼車", sub: "海岸環島探險", color: "#FCE8D8" },
  { key: "runner",    icon: "🧹", title: "魔女掃帚大冒險", sub: "天空飛行衝刺", color: "#E2F2E4" },
];

export function createGhibliHubScene(ctx, deps) {
  const T = getGhibliThree();
  const { audio } = deps;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(42, ctx.width / Math.max(1, ctx.height), 0.1, 140);

  // Hand-painted Miyazaki summer cumulus sky backdrop
  const sky = createGhibliSky("summer", 76, 54, -18);
  scene.add(sky);

  const world = new T.Group();
  scene.add(world);

  // 1. Hilltop Meadow Island
  const island = instantiateSceneGLB("hub", "hilltop_island");
  if (island) {
    island.root.position.set(0, -0.35, 0);
    world.add(island.root);
  }

  // 2. Hilltop Windmill (spinning sails!)
  let sailsPivot = null;
  let windmillBoost = 0;
  const windmill = instantiateSceneGLB("hub", "windmill");
  if (windmill) {
    windmill.root.position.set(-2.35, 0.02, -1.05);
    windmill.root.rotation.y = 0.34;
    windmill.root.scale.setScalar(0.86);
    sailsPivot = windmill.parts.SailsPivot || null;
    world.add(windmill.root);
  }

  // 3. Giant Sacred Camphor Tree
  let canopyPivot = null;
  const camphor = instantiateSceneGLB("hub", "camphor_tree");
  if (camphor) {
    camphor.root.position.set(2.45, 0.0, -1.25);
    camphor.root.rotation.y = -0.30;
    camphor.root.scale.setScalar(0.88);
    canopyPivot = camphor.parts.CanopyPivot || null;
    world.add(camphor.root);
  }

  // 4. Three Expressive Interactive Ghibli Characters on the Meadow!
  const charConfigs = [
    { id: "meadow_spirit", x: -0.78, y: 0.08, z: 0.72, scale: 0.96, ry: 0.16, sfx: () => audio?.playPeekaboo?.(), label: "森林精靈打招呼！" },
    { id: "explorer_kid",  x: 0.72,  y: 0.08, z: 0.92, scale: 0.94, ry: -0.18, sfx: () => audio?.playGiggle?.(), label: "小小探險家出發！" },
    { id: "little_fox",    x: 1.72,  y: 0.06, z: 1.08, scale: 0.96, ry: -0.38, sfx: () => audio?.playBoing?.(1.3), label: "小狐狸搖尾巴！" },
  ];

  const chars = [];
  const clickables = [];
  const shadowGeo = getSharedGhibliGeo("hub_shd_plane", () => new T.PlaneGeometry(1.4, 1.4));

  for (const cfg of charConfigs) {
    const inst = instantiateSceneGLB("hub", cfg.id);
    if (!inst) continue;
    inst.root.position.set(cfg.x, cfg.y, cfg.z);
    inst.root.scale.setScalar(cfg.scale);
    inst.root.rotation.y = cfg.ry;
    inst.root.userData.hubAction = cfg;
    world.add(inst.root);

    const shd = new T.Mesh(shadowGeo, createGhibliContactShadow(0.24));
    shd.rotation.x = -Math.PI * 0.5;
    shd.position.set(cfg.x, cfg.y + 0.02, cfg.z);
    world.add(shd);

    const rig = createCharRigState(inst, { baseY: cfg.y });
    chars.push({ cfg, rig, inst });
    clickables.push(inst.root);
  }
  if (windmill) {
    windmill.root.userData.hubWindmill = true;
    clickables.push(windmill.root);
  }

  // Gentle floating sunlit Ghibli meadow motes
  const motes = [];
  const moteGeo = getSharedGhibliGeo("hub_mote", () => new T.SphereGeometry(0.055, 6, 5));
  const moteMat = createGhibliCelMaterial(0xFFF9C4, { surface: "cel_emissive", glow: 0.85, opacity: 0.85 });
  for (let i = 0; i < 16; i++) {
    const m = new T.Mesh(moteGeo, moteMat);
    const a = (i / 16) * Math.PI * 2;
    const rad = 1.4 + (i % 4) * 1.15;
    m.position.set(Math.cos(a) * rad, 0.7 + (i % 5) * 0.55, Math.sin(a) * 2.2);
    m.userData = { bx: m.position.x, by: m.position.y, bz: m.position.z, sp: 0.6 + (i % 3) * 0.25, ph: i * 0.9 };
    world.add(m);
    motes.push(m);
  }

  const burstPool = createGhibliBurstPool(scene, 36);
  const ray = createRayHelper(camera, ctx.domElement);

  const unbindPtr = bindWindowPointer(ctx.domElement, {
    onDown(e) {
      const hits = ray.pick(e.clientX, e.clientY, clickables);
      if (!hits.length) return;
      let o = hits[0].object;
      while (o && !o.userData.hubAction && !o.userData.hubWindmill) o = o.parent;
      if (!o) return;
      if (o.userData.hubWindmill) {
        windmillBoost = 4.5;
        audio?.playSparkleNote?.(0.75);
        burstPool.burst(-2.35, 2.35, -0.3, 10, 0xFFE680);
        return;
      }
      const hitChar = chars.find((c) => c.inst.root === o);
      if (hitChar) {
        triggerCharJoy(hitChar.rig, 1.35, 4.8);
        hitChar.cfg.sfx?.();
        burstPool.burst(hitChar.cfg.x, hitChar.cfg.y + 1.1, hitChar.cfg.z + 0.3, 12, 0xFFE266);
      }
    },
  });

  // ── Build Studio Ghibli Storybook Hub Overlay UI (ZERO backdrop-filter!) ──
  let activeZone = ctx.options?.zone === "5yo" ? "5yo" : "2yo";
  const hudEl = ctx.hudEl;
  hudEl.innerHTML = "";

  const ui = document.createElement("div");
  ui.style.cssText =
    "position:absolute;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;padding:max(10px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));font-family:'Hiragino Maru Gothic ProN','PingFang TC','Noto Sans TC',sans-serif;user-select:none;-webkit-user-select:none;";
  hudEl.appendChild(ui);

  // Top Header + Zone Switcher
  const header = document.createElement("div");
  header.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none;margin-top:2px;";
  ui.appendChild(header);

  const titleBanner = document.createElement("div");
  titleBanner.style.cssText =
    "background:#FFFDF5;color:#3E2A1E;border:3px solid #5D4230;border-radius:999px;padding:6px 18px;box-shadow:0 4px 0 #5D4230;font-weight:900;font-size:clamp(15px,3.8vw,21px);letter-spacing:0.03em;display:inline-flex;align-items:center;gap:8px;";
  titleBanner.textContent = "🍃 吉卜力 3D 繪本樂園";
  header.appendChild(titleBanner);

  const tabRow = document.createElement("div");
  tabRow.style.cssText = "display:inline-flex;gap:8px;pointer-events:auto;";
  header.appendChild(tabRow);

  const makeTab = (zoneId, label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.zone = zoneId;
    b.textContent = label;
    b.style.cssText =
      "border:3px solid #5D4230;border-radius:999px;padding:6px 14px;font-weight:900;font-size:clamp(12px,3vw,15px);cursor:pointer;font-family:inherit;touch-action:manipulation;box-shadow:0 3px 0 #5D4230;";
    b.addEventListener("pointerdown", (e) => e.stopPropagation());
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      if (activeZone === zoneId) return;
      activeZone = zoneId;
      audio?.playSoftTap?.();
      ctx.options?.onZoneChange?.(zoneId);
      renderDeck();
    });
    tabRow.appendChild(b);
    return b;
  };
  const tab2 = makeTab("2yo", "🌱 1–2歲 森林童話 (9)");
  const tab5 = makeTab("5yo", "✨ 5歲 天空冒險 (4)");

  // Bottom Storybook Game Card Deck
  const deckWrap = document.createElement("div");
  deckWrap.style.cssText =
    "pointer-events:auto;background:rgba(255,253,245,0.95);border:3px solid #5D4230;border-radius:22px;padding:10px;box-shadow:0 6px 0 #5D4230;max-width:960px;width:100%;margin:0 auto;max-height:46vh;overflow-y:auto;-webkit-overflow-scrolling:touch;";
  deckWrap.addEventListener("pointerdown", (e) => e.stopPropagation());
  ui.appendChild(deckWrap);

  const grid = document.createElement("div");
  grid.style.cssText = "display:grid;gap:8px;";
  deckWrap.appendChild(grid);

  function updateGridCols(w) {
    const is5 = activeZone === "5yo";
    const cols = w < 540 ? (is5 ? 2 : 3) : is5 ? 4 : w < 860 ? 3 : 5;
    grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
  }

  function renderDeck() {
    tab2.style.background = activeZone === "2yo" ? "#FFE078" : "#FFFDF5";
    tab2.style.color = "#3E2A1E";
    tab5.style.background = activeZone === "5yo" ? "#FFE078" : "#FFFDF5";
    tab5.style.color = "#3E2A1E";

    grid.innerHTML = "";
    const list = activeZone === "5yo" ? GHIBLI_GAMES_5YO : GHIBLI_GAMES_2YO;
    const is5 = activeZone === "5yo";
    updateGridCols(ctx.width);

    for (const g of list) {
      const card = document.createElement("button");
      card.type = "button";
      card.dataset.gameKey = g.key;
      card.style.cssText = `background:${g.color};color:#3E2A1E;border:2.5px solid #5D4230;border-radius:15px;padding:8px 6px;box-shadow:0 3px 0 #5D4230;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;font-family:inherit;touch-action:manipulation;text-align:center;min-height:${is5 ? "72px" : "64px"};`;
      card.innerHTML = `<span style="font-size:clamp(20px,5vw,26px);line-height:1.05;">${g.icon}</span><span style="font-weight:900;font-size:clamp(11px,2.9vw,14px);line-height:1.15;">${g.title}</span><span style="font-weight:700;font-size:clamp(10px,2.3vw,11px);color:#6B4D36;">${g.sub}</span>`;
      card.addEventListener("pointerdown", (e) => e.stopPropagation());
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        ctx.options?.onOpenGame?.(g.key, g.title, is5);
      });
      grid.appendChild(card);
    }
  }

  renderDeck();

  function applyCamera(w, h) {
    const portrait = h > w;
    fitGhibliCamera(camera, w, h, {
      worldW: portrait ? 7.8 : 9.4,
      worldH: portrait ? 8.2 : 6.0,
      targetX: 0,
      targetY: portrait ? 0.25 : 0.72,
      targetZ: 0.2,
      elevDeg: portrait ? 16 : 14,
      minDist: 8.6,
      maxDist: 16.5,
    });
    updateGridCols(w);
  }
  applyCamera(ctx.width, ctx.height);

  let elapsed = 0;

  return {
    scene,
    camera,
    resize(w, h) {
      ctx.width = w;
      ctx.height = h;
      applyCamera(w, h);
    },
    update(dt) {
      elapsed += dt;
      // Gentle windmill spin + tap boost
      if (sailsPivot) {
        sailsPivot.rotation.z -= (0.65 + windmillBoost) * dt;
        windmillBoost = Math.max(0, windmillBoost - dt * 2.4);
      }
      if (canopyPivot) {
        canopyPivot.rotation.z = Math.sin(elapsed * 1.1) * 0.035;
      }
      for (const c of chars) {
        tickCharRig(c.rig, dt, elapsed);
      }
      for (const m of motes) {
        const u = m.userData;
        m.position.x = u.bx + Math.sin(elapsed * u.sp + u.ph) * 0.35;
        m.position.y = u.by + Math.cos(elapsed * u.sp * 0.8 + u.ph) * 0.24;
      }
      burstPool.update(dt);
    },
    destroy() {
      unbindPtr();
      hudEl.innerHTML = "";
    },
  };
}
