/**
 * KidsGames v14.0 — Game 1 (2–3 歲): 櫻花小園丁 (Sanrio × Animal Crossing Flower Garden)
 *
 * Cast & Props:
 *   - 花花姊姊 (AvatarSample_A, VRM) cheering with Clapping/Jump/Goodbye + real-time Lip-Sync
 *   - 3 Plump Pastel Ceramic Flower Pots (種種子 → 澆澆水 → 曬太陽開出微笑大花！)
 *   - Animated Pastel Sanrio Watering Can pouring glossy water droplets
 *   - Lush Sakura Trees, Japanese Well, Green Cottage, Wooden Bridge & Falling Petals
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
import { AC_ICONS, createSpeechBubble } from "../ui/acHud.js";

const BLOOM_KINDS = [
  { file: "sanrio_bloom_sakura", label: "微笑櫻花" },
  { file: "sanrio_bloom_tulip", label: "微笑鬱金香" },
  { file: "sanrio_bloom_sunflower", label: "微笑向日葵" },
];

export async function createGardenScene({ width, height, domElement, hudEl, pointerNdc, options }) {
  const { audio } = options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / Math.max(1, height), 0.1, 100);

  createSanrioLighting(scene, "sunny");
  createAnimeSkyDome(scene, "sunny");
  createRollingMeadow(scene, { plazaColor: 0xfff7e6, plazaRadius: 2.9, withHills: true });

  const particles = new AnimeParticleSystem(scene);
  particles.enableSakuraFall(24, { x: 5.5, yMax: 4.5, zMin: -3.2, zMax: 2.5 });
  const tweens = new TweenRunner();

  const [
    hana,
    wateringCan,
    potTpl,
    sproutTpl,
    bloom0,
    bloom1,
    bloom2,
    sakuraL,
    sakuraR,
    jpWell,
    cottageGreen,
    clouds,
  ] = await Promise.all([
    loadVrmActor("hana", { animNames: ["Clapping", "Goodbye", "Jump"], smile: 0.48 }),
    loadProp("sanrio_watering_can", { scale: 0.95, position: [2.05, 0.48, 0.62], rotation: [0, -0.55, 0] }),
    loadProp("sanrio_flower_pot", { scale: 0.86 }),
    loadProp("sanrio_sprout", { scale: 0.85 }),
    loadProp("sanrio_bloom_sakura", { scale: 0.82 }),
    loadProp("sanrio_bloom_tulip", { scale: 0.82 }),
    loadProp("sanrio_bloom_sunflower", { scale: 0.82 }),
    loadProp("sakura_lush", { scale: 1.02, position: [-3.2, 0, -2.2], rotation: [0, 0.4, 0] }),
    loadProp("sakura_lush", { scale: 0.96, position: [3.3, 0, -2.2], rotation: [0, -0.5, 0] }),
    loadProp("jp_well", { scale: 0.88, position: [-2.45, 0, -1.55], rotation: [0, 0.55, 0] }),
    loadProp("cottage_green", { scale: 0.95, position: [2.45, 0, -3.5], rotation: [0, -0.45, 0] }),
    addDriftingClouds(scene, 4),
  ]);

  hana.root.position.set(-1.38, 0, -0.22);
  hana.root.rotation.y = 0.36;
  scene.add(hana.root, wateringCan, sakuraL, sakuraR, jpWell, cottageGreen);

  const hanaShadow = createContactShadow(0.55);
  hanaShadow.position.set(-1.38, 0.022, -0.22);
  scene.add(hanaShadow);

  const bloomTemplates = [bloom0, bloom1, bloom2];
  const potPositions = [
    [-0.25, 0.68],
    [0.62, 0.52],
    [1.48, 0.68],
  ];
  const pots = [];

  for (let i = 0; i < 3; i++) {
    const [px, pz] = potPositions[i];
    const group = new THREE.Group();
    group.position.set(px, 0, pz);
    scene.add(group);

    const potMesh = potTpl.clone();
    group.add(potMesh);

    const sh = createContactShadow(0.35);
    sh.position.set(px, 0.022, pz);
    scene.add(sh);

    const sprout = sproutTpl.clone();
    sprout.position.set(0, 0.27, 0);
    sprout.visible = false;
    group.add(sprout);

    const bloom = bloomTemplates[i];
    bloom.position.set(0, 0.27, 0);
    bloom.visible = false;
    group.add(bloom);

    // Subtle pastel ring highlighter under active pot
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.30, 0.37, 28),
      new THREE.MeshBasicMaterial({ color: 0xffd56b, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.028;
    group.add(ring);

    pots.push({ index: i, group, potMesh, sprout, bloom, ring, stage: 0 });
  }

  let selectedTool = "seed"; // seed | water | sun
  let stars = 0;
  let resetTimer = 0;
  let wateringBusy = false;
  const canHome = new THREE.Vector3(2.05, 0.48, 0.62);

  // Build Animal Crossing HUD
  hudEl.innerHTML = `
    <div class="game-top-bar">
      <div class="game-title-pill" style="--pill-accent:#ff88ab">
        <span>櫻花小園丁</span>
      </div>
      <div class="star-counter">${AC_ICONS.star}<span id="garden-stars">0</span></div>
    </div>
    <div class="game-dock-wrap">
      <div class="tool-dock" id="garden-tools">
        <button class="tool-btn active" data-tool="seed" style="--tool-bg:#ffe5ec;--tool-border:#ff8fb1">
          ${AC_ICONS.seed}<span>種種子</span>
        </button>
        <button class="tool-btn" data-tool="water" style="--tool-bg:#dff6ff;--tool-border:#67c4ff">
          ${AC_ICONS.water}<span>澆澆水</span>
        </button>
        <button class="tool-btn" data-tool="sun" style="--tool-bg:#fff3cc;--tool-border:#ffbf3c">
          ${AC_ICONS.sun}<span>曬太陽</span>
        </button>
      </div>
    </div>
  `;

  const speech = createSpeechBubble(hudEl, "花花姊姊", "#ff85a8", "點一點小花盆，一起種出微笑櫻花吧！");
  const starEl = hudEl.querySelector("#garden-stars");
  const toolsEl = hudEl.querySelector("#garden-tools");

  function setActiveTool(t) {
    selectedTool = t;
    toolsEl.querySelectorAll(".tool-btn").forEach((b) => b.classList.toggle("active", b.dataset.tool === t));
  }

  function advancePot(pot, forcedStage = null) {
    if (pot.stage >= 3) {
      // Already bloomed: cute happy jiggle & petal burst!
      audio.playBoing(1.25);
      tweens.jellyBounce(pot.bloom, 1.05, 0.2, 0.45);
      particles.spawnBurst(pot.group.position.clone().add(new THREE.Vector3(0, 0.9, 0)), { kind: "sakura", count: 12, size: 0.24 });
      return;
    }

    const nextStage = forcedStage ?? pot.stage + 1;
    if (nextStage === 1 && pot.stage === 0) {
      pot.stage = 1;
      pot.sprout.visible = true;
      tweens.popIn(pot.sprout, 0.95, 0.5);
      tweens.jellyBounce(pot.potMesh, 1.08, 0.14, 0.4);
      audio.playPop(1.0);
      audio.playVoice("garden_plant");
      particles.spawnBurst(pot.group.position.clone().add(new THREE.Vector3(0, 0.45, 0)), { kind: "star", count: 10, size: 0.22 });
      speech.say("哇！可愛的小嫩芽探出頭囉，幫它澆澆水吧！");
      hana.playEmote("Clapping", { mood: "happy", moodWeight: 0.72, duration: 2.0 });
    } else if (nextStage === 2 && pot.stage === 1) {
      pot.stage = 2;
      audio.playWater();
      audio.playVoice("garden_water");
      speech.say("咕嚕咕嚕喝飽水～長大好多！現在來曬太陽吧！");
      // Swoop watering can over the pot & pour shimmering droplets!
      if (!wateringBusy) {
        wateringBusy = true;
        const above = pot.group.position.clone().add(new THREE.Vector3(-0.35, 1.15, 0.08));
        tweens.flyArc(wateringCan, wateringCan.position, above, 0.45, 0.35, () => {
          wateringCan.rotation.z = -0.58;
          particles.spawnBurst(pot.group.position.clone().add(new THREE.Vector3(0, 0.85, 0)), { kind: "drop", count: 16, spread: 0.65, upSpeed: 0.5, gravity: -4.2, size: 0.2 });
          tweens.popIn(pot.sprout, 1.38, 0.5);
          window.setTimeout(() => {
            wateringCan.rotation.z = 0;
            tweens.flyArc(wateringCan, wateringCan.position, canHome, 0.35, 0.4, () => { wateringBusy = false; });
          }, 520);
        });
      } else {
        tweens.popIn(pot.sprout, 1.38, 0.5);
      }
      hana.playEmote("Clapping", { mood: "happy", moodWeight: 0.76, duration: 2.0 });
    } else if (nextStage === 3 && pot.stage === 2) {
      pot.stage = 3;
      pot.sprout.visible = false;
      pot.bloom.visible = true;
      pot.ring.visible = false;
      tweens.popIn(pot.bloom, 0.84, 0.62);
      audio.playBloom();
      const origin = pot.group.position.clone().add(new THREE.Vector3(0, 0.72, 0));
      particles.spawnBurst(origin, { kind: "sakura", count: 12, spread: 1.25, upSpeed: 1.8, size: 0.15 });
      particles.spawnBurst(origin, { kind: "star", count: 10, spread: 1.15, upSpeed: 2.0, size: 0.14 });

      const allDone = pots.every((p) => p.stage >= 3);
      if (allDone) {
        stars += 1;
        starEl.textContent = String(stars);
        audio.playFanfare();
        audio.playVoice("garden_all");
        speech.say("太棒了！三盆微笑花全部盛開了，你好會種花喔！");
        hana.playEmote("Jump", { mood: "happy", moodWeight: 0.88, duration: 2.8 });
        clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          pots.forEach((p) => {
            p.stage = 0;
            p.sprout.visible = false;
            p.bloom.visible = false;
            p.ring.visible = true;
          });
          setActiveTool("seed");
          speech.say("魔法微風吹過～再來種一輪新花朵吧！");
        }, 4200);
      } else {
        audio.playVoice("garden_bloom");
        speech.say(`開出好可愛的${BLOOM_KINDS[pot.index].label}囉！繼續照顧其他花盆吧！`);
        hana.playEmote("Clapping", { mood: "happy", moodWeight: 0.8, duration: 2.2 });
      }
    }

    // Auto-guide next tool highlight for toddlers!
    const minStage = Math.min(...pots.map((p) => p.stage));
    if (minStage === 0) setActiveTool("seed");
    else if (minStage === 1) setActiveTool("water");
    else if (minStage === 2) setActiveTool("sun");
  }

  // Tool button tap: BOTH selects tool AND immediately applies it to the next eligible pot (2-year-old friendly!)
  const onToolClick = (e) => {
    const btn = e.target.closest(".tool-btn");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    const t = btn.dataset.tool;
    setActiveTool(t);
    const neededStage = t === "seed" ? 0 : t === "water" ? 1 : 2;
    const match = pots.find((p) => p.stage === neededStage) || pots.find((p) => p.stage < 3);
    if (match) advancePot(match);
  };
  toolsEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  toolsEl.addEventListener("click", onToolClick);

  // Direct tap on ANY flower pot OR 花花姊姊!
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const onCanvasDown = (e) => {
    if (e.target !== domElement) return;
    const rect = domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    audio.unlock();

    for (const pot of pots) {
      if (raycaster.intersectObject(pot.group, true).length > 0) {
        advancePot(pot);
        return;
      }
    }
    if (raycaster.intersectObject(hana.root, true).length > 0) {
      audio.playBoing(1.1);
      hana.playEmote("Goodbye", { mood: "happy", moodWeight: 0.78, duration: 2.2 });
      particles.spawnBurst(new THREE.Vector3(-1.38, 1.35, -0.2), { kind: "heart", count: 8, size: 0.15 });
    }
  };
  domElement.addEventListener("pointerdown", onCanvasDown);

  const introTimer = window.setTimeout(() => {
    audio.playVoice("intro_garden");
    hana.playEmote("Goodbye", { mood: "happy", moodWeight: 0.75, duration: 2.4 });
  }, 400);

  function resize(w, h) {
    const isPortrait = w / Math.max(1, h) < 0.85;
    fitResponsiveCamera(camera, w, h, {
      target: new THREE.Vector3(0.05, isPortrait ? 0.62 : 0.74, 0.15),
      halfW: isPortrait ? 1.85 : 2.35,
      halfH: isPortrait ? 1.65 : 1.28,
      fov: 34,
      elevation: 0.22,
      minDist: isPortrait ? 4.65 : 4.2,
      portraitOffsetY: -0.14,
    });
  }
  resize(width, height);

  return {
    scene,
    camera,
    resize,
    update(dt, elapsed) {
      hana.update(dt, elapsed, { audio, pointerNdc });
      clouds.update(dt, elapsed);
      particles.update(dt, elapsed);
      tweens.update(dt);

      if (!wateringBusy) {
        wateringCan.position.y = canHome.y + Math.sin(elapsed * 2.2) * 0.06;
      }
      for (const p of pots) {
        if (p.ring.visible) {
          const pulse = 0.96 + Math.sin(elapsed * 3.5 + p.index) * 0.06;
          p.ring.scale.setScalar(pulse);
        }
        if (p.bloom.visible) {
          p.bloom.rotation.z = Math.sin(elapsed * 2.4 + p.index * 1.3) * 0.07;
        }
        if (p.sprout.visible) {
          p.sprout.rotation.z = Math.sin(elapsed * 2.8 + p.index) * 0.06;
        }
      }
    },
    dispose() {
      clearTimeout(introTimer);
      clearTimeout(resetTimer);
      speech.dispose();
      domElement.removeEventListener("pointerdown", onCanvasDown);
      toolsEl.removeEventListener("click", onToolClick);
      hana.dispose();
      particles.dispose();
      tweens.clear();
    },
  };
}
