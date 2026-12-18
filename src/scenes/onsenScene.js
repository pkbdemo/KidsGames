/**
 * KidsGames v14.0 — Game 2 (2–3 歲): 溫泉小柴犬 (Sanrio × Animal Crossing Hot Spring)
 *
 * Cast & Props:
 *   - 靜香姊姊 (Sendagaya_Shino, VRM) cheering beside the hinoki hot spring + Lip-Sync
 *   - 圓滾滾手繪柴犬 豆豆 (zixisun02, CC-BY 4.0) soaking inside the wooden Hinoki Onsen tub
 *   - 溫泉小黃鴨 (sanch_aozz, CC-BY 4.0) bobbing in the warm turquoise bathwater
 *   - 日式石燈籠 + 竹林 + 櫻花樹 + 蒸氣雲霧 + 頭頂折疊毛巾 + 漂浮黃金柚子
 */

import * as THREE from "three";
import { loadVrmActor } from "../engine/vrmStudio.js";
import {
  createSanrioLighting,
  createAnimeSkyDome,
  createRollingMeadow,
  createContactShadow,
  getSanrioToonGradient,
  loadProp,
  fitResponsiveCamera,
  TweenRunner,
} from "../engine/sanrioWorld.js";
import { AnimeParticleSystem } from "../engine/animeParticles.js";
import { AC_ICONS, createSpeechBubble } from "../ui/acHud.js";

export async function createOnsenScene({ width, height, domElement, hudEl, pointerNdc, options }) {
  const { audio } = options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / Math.max(1, height), 0.1, 100);

  createSanrioLighting(scene, "onsen");
  createAnimeSkyDome(scene, "onsen");
  createRollingMeadow(scene, { plazaColor: 0xf0e1cc, plazaRadius: 3.1, withHills: true });

  const particles = new AnimeParticleSystem(scene);
  particles.enableSakuraFall(18, { x: 5.2, yMax: 4.4, zMin: -3.0, zMax: 2.2 });
  const tubPos = new THREE.Vector3(0.32, 0, 0.25);
  particles.enableOnsenSteam(new THREE.Vector3(tubPos.x, 0.72, tubPos.z), 12, 0.75);
  const tweens = new TweenRunner();

  const [
    shino,
    tub,
    shiba,
    duck,
    headTowel,
    yuzuTpl,
    lanternL,
    lanternR,
    bambooL,
    bambooR,
    sakuraBg,
    jpWell,
  ] = await Promise.all([
    loadVrmActor("shino", { animNames: ["Clapping", "Blush", "Jump", "Goodbye"], smile: 0.46 }),
    loadProp("sanrio_onsen_tub", { scale: 1.08, position: [tubPos.x, 0, tubPos.z] }),
    loadProp("shiba", { scale: 1.12 }),
    loadProp("rubber_duck", { scale: 0.78 }),
    loadProp("sanrio_head_towel", { scale: 0.96 }),
    loadProp("sanrio_yuzu", { scale: 0.88 }),
    loadProp("jp_lantern", { scale: 0.95, position: [-2.1, 0, -1.1], rotation: [0, 0.4, 0] }),
    loadProp("jp_lantern", { scale: 0.88, position: [2.15, 0, -1.15], rotation: [0, -0.5, 0] }),
    loadProp("bamboo", { scale: 1.05, position: [-2.75, 0, -2.5], rotation: [0, 0.2, 0] }),
    loadProp("bamboo", { scale: 1.08, position: [2.65, 0, -2.4], rotation: [0, -0.3, 0] }),
    loadProp("sakura_lush", { scale: 1.0, position: [0.3, 0, -3.5], rotation: [0, 0.3, 0] }),
    loadProp("jp_well", { scale: 0.82, position: [2.55, 0, -0.45], rotation: [0, -0.8, 0] }),
  ]);

  shino.root.position.set(-1.32, 0, -0.18);
  shino.root.rotation.y = 0.38;
  scene.add(shino.root, tub, lanternL, lanternR, bambooL, bambooR, sakuraBg, jpWell);

  // Soft baked shadows
  const sh1 = createContactShadow(0.55);
  sh1.position.set(-1.32, 0.022, -0.18);
  const sh2 = createContactShadow(1.18);
  sh2.position.set(tubPos.x, 0.022, tubPos.z);
  scene.add(sh1, sh2);

  // Shiba group sitting warmly & prominently inside the Hinoki bath!
  const shibaBaseY = 0.44;
  const shibaGroup = new THREE.Group();
  shibaGroup.position.set(tubPos.x - 0.06, shibaBaseY, tubPos.z + 0.04);
  shibaGroup.rotation.y = -0.22;
  shibaGroup.add(shiba);
  scene.add(shibaGroup);

  // Rubber duck floating beside Shiba in the water!
  duck.position.set(tubPos.x + 0.56, 0.62, tubPos.z + 0.32);
  duck.rotation.y = -0.85;
  scene.add(duck);

  // Soft folded head towel perched snugly right on Shiba's crown between the ears!
  headTowel.position.set(0, 0.73, 0.14);
  headTowel.rotation.set(0.15, 0.04, -0.03);
  headTowel.visible = false;
  shibaGroup.add(headTowel);

  // 3D Iridescent Foam Soap Bubble Cluster around Shiba's fluffy head & cheeks!
  const foamGroup = new THREE.Group();
  foamGroup.visible = false;
  const foamMat = new THREE.MeshToonMaterial({
    color: 0xfff8ff,
    gradientMap: getSanrioToonGradient(),
    transparent: true,
    opacity: 0.94,
  });
  const foamOffsets = [
    [0.0, 0.88, 0.12, 0.13],
    [-0.14, 0.84, 0.14, 0.11],
    [0.14, 0.83, 0.13, 0.11],
    [0.04, 0.94, 0.04, 0.09],
    [-0.30, 0.58, 0.24, 0.11],
    [0.30, 0.56, 0.22, 0.11],
    [-0.20, 0.44, 0.36, 0.09],
    [0.20, 0.46, 0.34, 0.09],
  ];
  const foamSpheres = [];
  for (const [fx, fy, fz, fr] of foamOffsets) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(fr, 16, 12), foamMat);
    m.position.set(fx, fy, fz);
    foamGroup.add(m);
    foamSpheres.push({ mesh: m, baseR: fr, phase: Math.random() * Math.PI * 2 });
  }
  shibaGroup.add(foamGroup);

  // 4 Floating Golden Yuzu Citrus around the tub (hidden until step 4!)
  const yuzus = [];
  for (let i = 0; i < 4; i++) {
    const yz = yuzuTpl.clone();
    const ang = (i * Math.PI) / 2 + 0.5;
    yz.position.set(tubPos.x + Math.cos(ang) * 0.64, 0.62, tubPos.z + Math.sin(ang) * 0.64);
    yz.visible = false;
    scene.add(yz);
    yuzus.push({ obj: yz, angle: ang, radius: 0.64 });
  }

  let step = 0; // 0: ready -> 1: soapy -> 2: rinsed -> 3: towel -> 4: yuzu spa!
  let stars = 0;
  let resetTimer = 0;
  let shibaWiggleTimer = 0;

  // Build Animal Crossing Onsen HUD
  hudEl.innerHTML = `
    <div class="game-top-bar">
      <div class="game-title-pill" style="--pill-accent:#57b9ff">
        <span>溫泉小柴犬</span>
      </div>
      <div class="star-counter">${AC_ICONS.star}<span id="onsen-stars">0</span></div>
    </div>
    <div class="game-dock-wrap">
      <div class="tool-dock" id="onsen-tools">
        <button class="tool-btn active" data-step="soap" style="--tool-bg:#ffe5f1;--tool-border:#ff8bb8">
          ${AC_ICONS.soap}<span>搓泡泡</span>
        </button>
        <button class="tool-btn" data-step="rinse" style="--tool-bg:#dff6ff;--tool-border:#62c2ff">
          ${AC_ICONS.rinse}<span>溫水沖</span>
        </button>
        <button class="tool-btn" data-step="towel" style="--tool-bg:#fff7e6;--tool-border:#f2b263">
          ${AC_ICONS.towel}<span>頂毛巾</span>
        </button>
        <button class="tool-btn" data-step="yuzu" style="--tool-bg:#fff5cc;--tool-border:#f5be36">
          ${AC_ICONS.yuzu}<span>放柚子</span>
        </button>
      </div>
    </div>
  `;

  const speech = createSpeechBubble(hudEl, "靜香姊姊", "#69b3ff", "幫豆豆搓出蓬鬆香香的泡泡吧！");
  const starEl = hudEl.querySelector("#onsen-stars");
  const toolsEl = hudEl.querySelector("#onsen-tools");
  const stepOrder = ["soap", "rinse", "towel", "yuzu"];

  function highlightStep(name) {
    toolsEl.querySelectorAll(".tool-btn").forEach((b) => b.classList.toggle("active", b.dataset.step === name));
  }

  function runBathAction(action) {
    const shibaTop = new THREE.Vector3(tubPos.x, 1.25, tubPos.z);
    if (action === "soap") {
      step = 1;
      foamGroup.visible = true;
      tweens.popIn(foamGroup, 1.0, 0.55);
      tweens.jellyBounce(shiba, 1.12, 0.18, 0.5);
      audio.playBubbles();
      audio.playVoice("onsen_soap");
      particles.spawnBurst(shibaTop, { kind: "bubble", count: 14, spread: 1.2, upSpeed: 1.3, gravity: 0.35, size: 0.15 });
      speech.say("哇～滿頭蓬鬆泡泡！豆豆好舒服喔，接著用溫水沖沖吧！");
      shino.playEmote("Clapping", { mood: "happy", moodWeight: 0.72, duration: 2.1 });
      highlightStep("rinse");
    } else if (action === "rinse") {
      step = 2;
      foamGroup.visible = false;
      tweens.jellyBounce(shiba, 1.12, 0.2, 0.5);
      tweens.jellyBounce(duck, 0.78, 0.28, 0.45);
      audio.playWater();
      audio.playVoice("onsen_rinse");
      particles.spawnBurst(shibaTop, { kind: "drop", count: 16, spread: 1.25, upSpeed: 1.8, gravity: -4.2, size: 0.14 });
      speech.say("沖得亮晶晶！幫豆豆在頭頂放一條暖呼呼的毛巾吧！");
      shino.playEmote("Clapping", { mood: "happy", moodWeight: 0.76, duration: 2.1 });
      highlightStep("towel");
    } else if (action === "towel") {
      step = 3;
      foamGroup.visible = false;
      headTowel.visible = true;
      tweens.popIn(headTowel, 1.18, 0.55);
      tweens.jellyBounce(shiba, 1.12, 0.16, 0.45);
      audio.playBreeze();
      audio.playVoice("onsen_dry");
      particles.spawnBurst(shibaTop, { kind: "heart", count: 10, spread: 1.15, upSpeed: 1.5, gravity: -0.5, size: 0.15 });
      speech.say("頭頂毛巾好可愛～最後放進香香的黃金柚子泡湯吧！");
      shino.playEmote("Blush", { mood: "happy", moodWeight: 0.78, duration: 2.2 });
      highlightStep("yuzu");
    } else if (action === "yuzu") {
      step = 4;
      foamGroup.visible = false;
      headTowel.visible = true;
      yuzus.forEach((y, i) => {
        y.obj.visible = true;
        window.setTimeout(() => tweens.popIn(y.obj, 0.88, 0.5), i * 80);
      });
      shibaWiggleTimer = 1.6;
      tweens.jellyBounce(shiba, 1.12, 0.22, 0.65);
      stars += 1;
      starEl.textContent = String(stars);
      audio.playFanfare();
      audio.playVoice("onsen_dress");
      particles.spawnBurst(shibaTop, { kind: "sakura", count: 12, spread: 1.35, upSpeed: 1.8, size: 0.15 });
      particles.spawnBurst(shibaTop, { kind: "heart", count: 10, spread: 1.2, upSpeed: 1.7, size: 0.14 });
      speech.say("太幸福啦！香噴噴的柚子溫泉完成，豆豆開心搖搖頭！");
      shino.playEmote("Jump", { mood: "happy", moodWeight: 0.88, duration: 2.8 });

      clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        step = 0;
        headTowel.visible = false;
        yuzus.forEach((y) => (y.obj.visible = false));
        highlightStep("soap");
        speech.say("豆豆還想再洗一次泡泡澡喔！");
      }, 4500);
    }
  }

  const onToolClick = (e) => {
    const btn = e.target.closest(".tool-btn");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    runBathAction(btn.dataset.step);
  };
  toolsEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  toolsEl.addEventListener("click", onToolClick);

  // Direct tap on Shiba, Rubber Duck, or Shino!
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const onCanvasDown = (e) => {
    if (e.target !== domElement) return;
    const rect = domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    audio.unlock();

    if (raycaster.intersectObject(duck, true).length > 0) {
      audio.playPop(1.55);
      tweens.jellyBounce(duck, 0.78, 0.32, 0.45);
      particles.spawnBurst(duck.position.clone().add(new THREE.Vector3(0, 0.3, 0)), { kind: "bubble", count: 10, size: 0.2 });
      return;
    }
    if (raycaster.intersectObject(shibaGroup, true).length > 0 || raycaster.intersectObject(tub, true).length > 0) {
      const nextName = stepOrder[step % stepOrder.length];
      runBathAction(nextName);
      return;
    }
    if (raycaster.intersectObject(shino.root, true).length > 0) {
      audio.playBoing(1.1);
      shino.playEmote("Goodbye", { mood: "happy", moodWeight: 0.78, duration: 2.2 });
      particles.spawnBurst(new THREE.Vector3(-1.32, 1.35, -0.15), { kind: "heart", count: 10, size: 0.22 });
    }
  };
  domElement.addEventListener("pointerdown", onCanvasDown);

  const introTimer = window.setTimeout(() => {
    audio.playVoice("intro_onsen");
    shino.playEmote("Goodbye", { mood: "happy", moodWeight: 0.72, duration: 2.4 });
  }, 400);

  function resize(w, h) {
    const isPortrait = w / Math.max(1, h) < 0.85;
    fitResponsiveCamera(camera, w, h, {
      target: new THREE.Vector3(-0.28, isPortrait ? 0.65 : 0.76, 0.12),
      halfW: isPortrait ? 1.72 : 2.15,
      halfH: isPortrait ? 1.55 : 1.25,
      fov: 34,
      elevation: 0.22,
      minDist: isPortrait ? 4.45 : 3.9,
      portraitOffsetY: -0.12,
    });
  }
  resize(width, height);

  return {
    scene,
    camera,
    resize,
    update(dt, elapsed) {
      shino.update(dt, elapsed, { audio, pointerNdc });
      particles.update(dt, elapsed);
      tweens.update(dt);

      // Gentle happy bath bobbing + joyful front-facing wiggle for Shiba!
      shibaGroup.position.y = shibaBaseY + Math.sin(elapsed * 2.5) * 0.03;
      if (shibaWiggleTimer > 0) {
        shibaWiggleTimer = Math.max(0, shibaWiggleTimer - dt);
        shibaGroup.rotation.y = -0.22 + Math.sin(elapsed * 11.0) * 0.32;
        shibaGroup.rotation.z = Math.sin(elapsed * 9.0) * 0.1;
      } else {
        shibaGroup.rotation.y += (-0.22 - shibaGroup.rotation.y) * Math.min(1, dt * 6);
        shibaGroup.rotation.z = Math.sin(elapsed * 2.0) * 0.04;
      }

      // Rubber duck & floating yuzus gently bobbing in the hot spring!
      duck.position.y = 0.61 + Math.sin(elapsed * 3.1) * 0.025;
      duck.rotation.z = Math.sin(elapsed * 2.4) * 0.08;

      for (const y of yuzus) {
        if (!y.obj.visible) continue;
        y.angle += dt * 0.45;
        y.obj.position.x = tubPos.x + Math.cos(y.angle) * y.radius;
        y.obj.position.z = tubPos.z + Math.sin(y.angle) * y.radius;
        y.obj.position.y = 0.61 + Math.sin(elapsed * 3.0 + y.angle) * 0.02;
      }

      if (foamGroup.visible) {
        for (const fs of foamSpheres) {
          const s = 1 + Math.sin(elapsed * 4.2 + fs.phase) * 0.06;
          fs.mesh.scale.setScalar(s);
        }
      }
    },
    dispose() {
      clearTimeout(introTimer);
      clearTimeout(resetTimer);
      speech.dispose();
      domElement.removeEventListener("pointerdown", onCanvasDown);
      toolsEl.removeEventListener("click", onToolClick);
      shino.dispose();
      particles.dispose();
      tweens.clear();
    },
  };
}
