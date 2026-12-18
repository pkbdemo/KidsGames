/**
 * KidsGames v14.0 — Hub Scene: 晴空櫻丘小鎮 (Sanrio × Animal Crossing Sakura Plaza)
 *
 * Cast on Stage:
 *   - 小梅 (Vivi, VRM) welcoming children with wave & clapping animations + Lip-Sync
 *   - 柴犬豆豆 (zixisun02, CC-BY 4.0) + 和服櫻花小貓 & 喵喵橘貓 (Khyoocumber, CC-BY 4.0)
 *   - 豐盛櫻花樹 + 動森風彩頂童話小屋 + 風車 + 鳥居 + 漂浮雲朵 + 櫻花花瓣雨
 */

import * as THREE from "three";
import { loadVrmActor } from "../engine/vrmStudio.js";
import {
  createSanrioLighting,
  createAnimeSkyDome,
  createRollingMeadow,
  createContactShadow,
  loadProp,
  addDriftingClouds,
  fitResponsiveCamera,
  TweenRunner,
} from "../engine/sanrioWorld.js";
import { AnimeParticleSystem } from "../engine/animeParticles.js";

const GAMES = [
  {
    key: "garden",
    title: "櫻花小園丁",
    age: "2–3歲",
    color: "#ff88ab",
    thumb: "./art/card_garden.webp",
    sub: "花花姊姊種花趣",
  },
  {
    key: "onsen",
    title: "溫泉小柴犬",
    age: "2–3歲",
    color: "#57b9ff",
    thumb: "./art/card_onsen.webp",
    sub: "幫豆豆洗香香",
  },
  {
    key: "bento",
    title: "可愛便當職人",
    age: "4–5歲",
    color: "#ffb444",
    thumb: "./art/card_bento.webp",
    sub: "小梅做點心便當",
  },
  {
    key: "postman",
    title: "晴空郵差送信",
    age: "4–5歲",
    color: "#69cb8b",
    thumb: "./art/card_postman.webp",
    sub: "晴空哥哥送花信",
  },
];

export async function createHubScene({ width, height, domElement, hudEl, pointerNdc, options }) {
  const { audio, onOpenGame } = options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / Math.max(1, height), 0.1, 100);

  createSanrioLighting(scene, "sunny");
  createAnimeSkyDome(scene, "sunny");
  createRollingMeadow(scene, { plazaColor: 0xfff5e4, plazaRadius: 3.1, withHills: true });

  const particles = new AnimeParticleSystem(scene);
  particles.enableSakuraFall(28, { x: 6.0, yMax: 4.8, zMin: -3.5, zMax: 2.5 });
  const tweens = new TweenRunner();

  // Load Hero Mascot VRM (Vivi) + adorable Sanrio/Animal Crossing friends & village in parallel!
  const [
    vivi,
    shiba,
    kimonoCat,
    tabbyCat,
    sakuraL,
    sakuraR,
    cottageRed,
    cottageBlue,
    windmill,
    torii,
    mailbox,
    clouds,
  ] = await Promise.all([
    loadVrmActor("ume", { animNames: ["Goodbye", "Clapping", "Jump"], smile: 0.52 }),
    loadProp("shiba", { scale: 0.96, position: [0.92, 0, 0.36], rotation: [0, -0.35, 0] }),
    loadProp("kimono_cat", { scale: 0.98, position: [-0.98, 0, 0.32], rotation: [0, 0.38, 0] }),
    loadProp("tabby_cat", { scale: 0.95, position: [1.78, 0, -0.05], rotation: [0, -0.55, 0] }),
    loadProp("sakura_lush", { scale: 1.05, position: [-3.3, 0, -2.1], rotation: [0, 0.5, 0] }),
    loadProp("sakura_lush", { scale: 1.0, position: [3.4, 0, -2.2], rotation: [0, -0.7, 0] }),
    loadProp("cottage_red", { scale: 1.05, position: [-2.85, 0, -4.6], rotation: [0, 0.42, 0] }),
    loadProp("cottage_blue", { scale: 1.0, position: [2.95, 0, -4.8], rotation: [0, -0.45, 0] }),
    loadProp("windmill", { scale: 1.15, position: [0.2, 0, -6.4], rotation: [0, -0.2, 0] }),
    loadProp("jp_torii", { scale: 0.92, position: [-1.45, 0, -3.7], rotation: [0, 0.15, 0] }),
    loadProp("jp_mailbox", { scale: 0.82, position: [-1.95, 0, -0.2], rotation: [0, 0.45, 0] }),
    addDriftingClouds(scene, 4),
  ]);

  vivi.root.position.set(0, 0, -0.05);
  scene.add(vivi.root, shiba, kimonoCat, tabbyCat, sakuraL, sakuraR, cottageRed, cottageBlue, windmill, torii, mailbox);

  // Soft baked contact shadows under every actor (AGENTS.md §1)
  const shadows = [
    [0, -0.05, 0.55],
    [0.98, 0.36, 0.48],
    [-1.02, 0.32, 0.48],
    [1.62, -0.42, 0.44],
    [-1.95, -0.2, 0.38],
  ];
  for (const [sx, sz, sr] of shadows) {
    const sh = createContactShadow(sr);
    sh.position.set(sx, 0.024, sz);
    scene.add(sh);
  }

  // Clickable cast for delightful kid interactions right on the Hub!
  const clickables = [
    { obj: vivi.root, baseScale: 1, name: "vivi", voice: "char_ume", kind: "heart" },
    { obj: shiba, baseScale: 0.96, name: "shiba", voice: "char_mame", kind: "star" },
    { obj: kimonoCat, baseScale: 0.98, name: "kimono", voice: "char_hana", kind: "sakura" },
    { obj: tabbyCat, baseScale: 0.88, name: "tabby", voice: "char_mikan", kind: "star" },
  ];

  // Friendly welcome wave on enter!
  const welcomeTimer = window.setTimeout(() => {
    vivi.playEmote("Goodbye", { mood: "happy", moodWeight: 0.78, duration: 2.6 });
  }, 450);

  // Build crisp Animal Crossing Hub HUD
  hudEl.innerHTML = `
    <div class="hub-top-bar">
      <div class="hub-title-pill">
        <span class="hub-title-dot"></span>
        <h1>晴空櫻丘小鎮</h1>
        <span class="hub-sub-tag">動漫童話遊樂園</span>
      </div>
    </div>
    <div class="hub-dock-wrap">
      <div class="hub-cards-grid" id="hub-cards">
        ${GAMES.map(
          (g) => `
          <button class="hub-card" data-game="${g.key}" style="--card-accent:${g.color}" aria-label="${g.title}">
            <div class="hub-card-thumb">
              <img src="${g.thumb}" alt="${g.title}" loading="eager" />
              <span class="hub-age-pill" style="background:${g.color}">${g.age}</span>
            </div>
            <div class="hub-card-meta">
              <strong>${g.title}</strong>
              <span>${g.sub}</span>
            </div>
          </button>
        `
        ).join("")}
      </div>
    </div>
  `;

  const cardsEl = hudEl.querySelector("#hub-cards");
  const onCardClick = (e) => {
    const btn = e.target.closest(".hub-card");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    audio.playPop(1.15);
    onOpenGame(btn.dataset.game);
  };
  cardsEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  cardsEl.addEventListener("click", onCardClick);

  // Raycast petting on 3D canvas
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const onCanvasDown = (e) => {
    if (e.target !== domElement) return;
    const rect = domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);

    for (const c of clickables) {
      const hits = raycaster.intersectObject(c.obj, true);
      if (hits.length > 0) {
        audio.unlock();
        audio.playBoing(c.name === "shiba" ? 1.15 : 1.0);
        audio.playVoice(c.voice);
        const pos = new THREE.Vector3();
        c.obj.getWorldPosition(pos);
        pos.y += c.name === "vivi" ? 1.25 : 0.72;
        particles.spawnBurst(pos, { kind: c.kind, count: 14, spread: 1.3, upSpeed: 1.9, size: 0.24 });
        if (c.name === "vivi") {
          vivi.playEmote(Math.random() > 0.5 ? "Clapping" : "Jump", { mood: "happy", moodWeight: 0.85, duration: 2.4 });
        } else {
          tweens.jellyBounce(c.obj, c.baseScale, 0.22, 0.52);
          vivi.playEmote("Clapping", { mood: "happy", moodWeight: 0.72, duration: 2.0 });
        }
        return;
      }
    }
  };
  domElement.addEventListener("pointerdown", onCanvasDown);

  function resize(w, h) {
    const isPortrait = w / Math.max(1, h) < 0.85;
    fitResponsiveCamera(camera, w, h, {
      target: new THREE.Vector3(0.15, isPortrait ? 0.52 : 0.68, 0.0),
      halfW: isPortrait ? 2.02 : 2.35,
      halfH: isPortrait ? 1.55 : 1.25,
      fov: 34,
      elevation: 0.16,
      minDist: isPortrait ? 4.85 : 3.9,
      portraitOffsetY: -0.18,
    });
  }
  resize(width, height);

  return {
    scene,
    camera,
    resize,
    update(dt, elapsed) {
      vivi.update(dt, elapsed, { audio, pointerNdc });
      clouds.update(dt, elapsed);
      particles.update(dt, elapsed);
      tweens.update(dt);

      // Gentle joyful breathing & bobbing on our 3 Sanrio animal friends
      shiba.position.y = Math.abs(Math.sin(elapsed * 2.4)) * 0.035;
      shiba.rotation.z = Math.sin(elapsed * 1.9) * 0.04;
      kimonoCat.position.y = Math.abs(Math.sin(elapsed * 2.1 + 1.1)) * 0.03;
      kimonoCat.rotation.z = Math.sin(elapsed * 1.6 + 0.7) * 0.035;
      tabbyCat.position.y = Math.abs(Math.sin(elapsed * 2.6 + 2.2)) * 0.04;
    },
    dispose() {
      clearTimeout(welcomeTimer);
      domElement.removeEventListener("pointerdown", onCanvasDown);
      cardsEl.removeEventListener("click", onCardClick);
      vivi.dispose();
      particles.dispose();
      tweens.clear();
    },
  };
}
