/**
 * KidsGames v14.0 — Game 4 (4–5 歲): 晴空郵差送信去 (Sanrio × Animal Crossing Village Delivery)
 *
 * Cast & Props:
 *   - 晴空哥哥 (Sakurada_Fumiriya, VRM) wearing a smooth 3D Postman Cap attached to his head bone!
 *   - 喵喵橘貓小搭檔 (Khyoocumber, CC-BY 4.0) standing right beside him with a glowing Sakura Letter
 *   - 3 Color-Coded Animal Crossing Delivery Houses:
 *       1) 紅屋頂・和服小貓家 (KayKit Red Cottage + 日式紅郵筒 + 和服小貓)
 *       2) 藍屋頂・柴犬豆豆家 (KayKit Blue Cottage + 日式紅郵筒 + 圓滾滾柴犬)
 *       3) 黃屋頂・風車小鴨家 (KayKit Yellow Windmill + 日式紅郵筒 + 溫泉小黃鴨)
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

const STOPS = [
  {
    id: "red",
    label: "紅屋頂・和服小貓",
    short: "紅屋頂小貓",
    color: "#ff6b7c",
    bg: "#ffe6ea",
    icon: AC_ICONS.houseRed,
    cottage: "cottage_red",
    resident: "kimono_cat",
    resScale: 0.78,
    x: -2.25,
    z: -1.45,
    rotY: 0.34,
  },
  {
    id: "blue",
    label: "藍屋頂・柴犬豆豆",
    short: "藍屋頂柴犬",
    color: "#57b2ff",
    bg: "#e2f3ff",
    icon: AC_ICONS.houseBlue,
    cottage: "cottage_blue",
    resident: "shiba",
    resScale: 0.75,
    x: 0.0,
    z: -1.95,
    rotY: 0.0,
  },
  {
    id: "yellow",
    label: "黃屋頂・風車小鴨",
    short: "黃屋頂小鴨",
    color: "#f5b82e",
    bg: "#fff5d6",
    icon: AC_ICONS.houseYellow,
    cottage: "cottage_yellow",
    resident: "rubber_duck",
    resScale: 1.05,
    x: 2.25,
    z: -1.45,
    rotY: -0.34,
  },
];

export async function createPostmanScene({ width, height, domElement, hudEl, pointerNdc, options }) {
  const { audio } = options;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / Math.max(1, height), 0.1, 100);

  createSanrioLighting(scene, "sunny");
  createAnimeSkyDome(scene, "sunny");
  createRollingMeadow(scene, { plazaColor: 0xfff4df, plazaRadius: 3.6, withHills: true });

  const particles = new AnimeParticleSystem(scene);
  particles.enableSakuraFall(22, { x: 6.5, yMax: 4.8, zMin: -4.0, zMax: 2.5 });
  const tweens = new TweenRunner();

  const [
    sora,
    cap,
    tabby,
    letter,
    mailboxTpl,
    sakuraL,
    sakuraR,
    clouds,
    ...stopAssets
  ] = await Promise.all([
    loadVrmActor("sora", { animNames: ["Goodbye", "Jump", "Clapping", "Thinking"], smile: 0.36 }),
    loadProp("postman_cap", { scale: 1.08 }),
    loadProp("tabby_cat", { scale: 0.88, position: [-0.82, 0, 1.25], rotation: [0, 0.22, 0] }),
    loadProp("sakura_letter", { scale: 0.82 }),
    loadProp("jp_mailbox", { scale: 0.72 }),
    loadProp("sakura_lush", { scale: 1.0, position: [-3.95, 0, -2.35], rotation: [0, 0.3, 0] }),
    loadProp("sakura_lush", { scale: 0.98, position: [3.95, 0, -2.45], rotation: [0, -0.4, 0] }),
    addDriftingClouds(scene, 4),
    ...STOPS.flatMap((s) => [
      loadProp(s.cottage, { scale: 0.92 }),
      loadProp(s.resident, { scale: s.resScale }),
    ]),
  ]);

  // Attach smooth 3D Postman Cap cleanly onto Sora's VRM head bone!
  sora.attachToBone("head", cap, [0, 0.165, 0.015], [-0.08, Math.PI, 0], 1.08);
  sora.root.position.set(-1.62, 0, 1.12);
  sora.root.rotation.y = 0.38;
  scene.add(sora.root, tabby, sakuraL, sakuraR);

  const soraShadow = createContactShadow(0.52);
  soraShadow.position.set(-1.62, 0.022, 1.12);
  const tabbyShadow = createContactShadow(0.42);
  tabbyShadow.position.set(-0.82, 0.022, 1.25);
  scene.add(soraShadow, tabbyShadow);

  // Cute pastel stepping stones leading toward the 3 village cottages!
  const stoneMat = new THREE.MeshBasicMaterial({ color: 0xffd7e4, side: THREE.DoubleSide });
  for (const [sx, sz] of [[-1.1, 0.15], [0.0, -0.25], [1.1, 0.15], [0.0, 0.55]]) {
    const st = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), stoneMat);
    st.rotation.x = -Math.PI / 2;
    st.position.set(sx, 0.024, sz);
    scene.add(st);
  }

  // Floating sakura letter home position cleanly beside Tabby Cat
  const letterHome = new THREE.Vector3(-0.62, 0.84, 1.46);
  letter.position.copy(letterHome);
  scene.add(letter);

  // Build the 3 Color-Coded Delivery Stops!
  const stopGroups = [];
  STOPS.forEach((s, i) => {
    const cottage = stopAssets[i * 2];
    const resident = stopAssets[i * 2 + 1];
    const mailbox = mailboxTpl.clone();

    const g = new THREE.Group();
    g.position.set(s.x, 0, s.z);
    g.rotation.y = s.rotY;
    scene.add(g);

    cottage.position.set(0, 0, 0);
    g.add(cottage);

    mailbox.position.set(-0.62, 0, 0.82);
    g.add(mailbox);

    resident.position.set(0.55, 0, 0.78);
    g.add(resident);

    // Glowing ground beacon ring matching house roof color
    const beacon = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.15, 32),
      new THREE.MeshBasicMaterial({ color: s.color, side: THREE.DoubleSide, transparent: true, opacity: 0.45 })
    );
    beacon.rotation.x = -Math.PI / 2;
    beacon.position.y = 0.026;
    g.add(beacon);

    stopGroups.push({ def: s, group: g, cottage, mailbox, resident, beacon });
  });

  let targetIdx = 0;
  let stars = 0;
  let delivering = false;
  let nextTimer = 0;

  // Build Animal Crossing Postman HUD
  hudEl.innerHTML = `
    <div class="game-top-bar">
      <div class="game-title-pill" style="--pill-accent:#69cb8b">
        <span>晴空郵差送信去</span>
      </div>
      <div class="star-counter">${AC_ICONS.star}<span id="postman-stars">0</span></div>
    </div>

    <div class="postman-letter-badge" id="postman-badge">
      <div class="letter-stamp" id="letter-stamp"></div>
      <div class="letter-meta">
        <span>這封櫻花信要送到：</span>
        <strong id="letter-dest">紅屋頂・和服小貓</strong>
      </div>
    </div>

    <div class="game-dock-wrap">
      <div class="tool-dock" id="postman-dock">
        ${STOPS.map(
          (s, idx) => `
          <button class="tool-btn" data-stop="${idx}" style="--tool-bg:${s.bg};--tool-border:${s.color}">
            ${s.icon}<span>${s.short}</span>
          </button>
        `
        ).join("")}
      </div>
    </div>
  `;

  const speech = createSpeechBubble(hudEl, "晴空哥哥", "#59b97c", "看看信封徽章的顏色，點選對應的小屋送信吧！");
  const starEl = hudEl.querySelector("#postman-stars");
  const stampEl = hudEl.querySelector("#letter-stamp");
  const destEl = hudEl.querySelector("#letter-dest");
  const badgeEl = hudEl.querySelector("#postman-badge");
  const dockEl = hudEl.querySelector("#postman-dock");

  function pickNextLetter(excludeIdx = -1) {
    let next = Math.floor(Math.random() * STOPS.length);
    if (next === excludeIdx) next = (next + 1) % STOPS.length;
    targetIdx = next;
    const target = STOPS[targetIdx];

    badgeEl.style.borderColor = target.color;
    stampEl.innerHTML = target.icon;
    destEl.textContent = target.label;
    destEl.style.color = target.color;

    letter.visible = true;
    letter.position.copy(letterHome);
    tweens.popIn(letter, 0.92, 0.48);

    stopGroups.forEach((sg, idx) => {
      sg.beacon.material.opacity = idx === targetIdx ? 0.55 : 0.22;
    });
    speech.say(`新信件來囉！請幫我把櫻花信送到「${target.label}」喔！`);
  }

  function tryDeliver(stopIndex) {
    if (delivering) return;
    const chosen = stopGroups[stopIndex];
    if (!chosen) return;

    if (stopIndex !== targetIdx) {
      // Gentle Montessori positive guidance!
      audio.playBoing(0.85);
      sora.playEmote("Thinking", { mood: "surprised", moodWeight: 0.45, duration: 1.6 });
      const right = STOPS[targetIdx];
      speech.say(`再看看信封徽章喔～這封信是要送去「${right.label}」的！`);
      tweens.jellyBounce(stopGroups[targetIdx].cottage, 0.92, 0.16, 0.55);
      return;
    }

    delivering = true;
    audio.playPop(1.2);
    audio.playVoice("postman_go");
    sora.playEmote("Goodbye", { mood: "happy", moodWeight: 0.72, duration: 2.0 });
    tweens.jellyBounce(tabby, 0.88, 0.22, 0.45);

    // Fly the Sakura Letter in a joyful high arc right into the matching red Japanese mailbox!
    const mailboxWorld = new THREE.Vector3();
    chosen.mailbox.getWorldPosition(mailboxWorld);
    mailboxWorld.y += 0.65;

    tweens.flyArc(letter, letterHome, mailboxWorld, 1.55, 0.78, () => {
      letter.visible = false;
      stars += 1;
      starEl.textContent = String(stars);
      audio.playFanfare();
      audio.playVoice("postman_deliver");

      particles.spawnBurst(mailboxWorld, { kind: "heart", count: 12, spread: 1.3, upSpeed: 1.8, size: 0.15 });
      particles.spawnBurst(mailboxWorld, { kind: "sakura", count: 12, spread: 1.35, upSpeed: 1.7, size: 0.14 });

      tweens.jellyBounce(chosen.mailbox, 0.72, 0.28, 0.55);
      tweens.jellyBounce(chosen.resident, chosen.def.resScale, 0.3, 0.65);
      sora.playEmote("Jump", { mood: "happy", moodWeight: 0.86, duration: 2.5 });
      speech.say(`叮咚！送到「${chosen.def.label}」囉！謝謝小郵差！`);

      clearTimeout(nextTimer);
      nextTimer = window.setTimeout(() => {
        delivering = false;
        pickNextLetter(stopIndex);
      }, 2500);
    });
  }

  dockEl.addEventListener("pointerdown", (e) => e.stopPropagation());
  dockEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".tool-btn");
    if (!btn) return;
    e.stopPropagation();
    audio.unlock();
    tryDeliver(Number(btn.dataset.stop));
  });

  // Direct tap on ANY 3D cottage, mailbox, or resident animal!
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const onCanvasDown = (e) => {
    if (e.target !== domElement) return;
    const rect = domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    audio.unlock();

    for (let i = 0; i < stopGroups.length; i++) {
      if (raycaster.intersectObject(stopGroups[i].group, true).length > 0) {
        tryDeliver(i);
        return;
      }
    }
    if (raycaster.intersectObject(tabby, true).length > 0) {
      audio.playBoing(1.25);
      tweens.jellyBounce(tabby, 0.82, 0.25, 0.45);
      particles.spawnBurst(new THREE.Vector3(0.32, 0.75, 1.02), { kind: "star", count: 10, size: 0.2 });
    }
  };
  domElement.addEventListener("pointerdown", onCanvasDown);

  pickNextLetter(-1);
  const introTimer = window.setTimeout(() => {
    audio.playVoice("intro_postman");
    sora.playEmote("Goodbye", { mood: "happy", moodWeight: 0.72, duration: 2.2 });
  }, 450);

  function resize(w, h) {
    const isPortrait = w / Math.max(1, h) < 0.85;
    fitResponsiveCamera(camera, w, h, {
      target: new THREE.Vector3(0, isPortrait ? 0.62 : 0.75, -0.3),
      halfW: isPortrait ? 2.95 : 3.25,
      halfH: isPortrait ? 1.85 : 1.45,
      fov: 35,
      elevation: 0.25,
      minDist: isPortrait ? 6.2 : 4.8,
      portraitOffsetY: -0.16,
    });
  }
  resize(width, height);

  return {
    scene,
    camera,
    resize,
    update(dt, elapsed) {
      sora.update(dt, elapsed, { audio, pointerNdc });
      clouds.update(dt, elapsed);
      particles.update(dt, elapsed);
      tweens.update(dt);

      // Floating glowing letter gentle bob & sway when idle
      if (!delivering && letter.visible) {
        letter.position.y = letterHome.y + Math.sin(elapsed * 3.0) * 0.06;
        letter.rotation.y = Math.sin(elapsed * 1.8) * 0.35;
      }

      tabby.position.y = Math.abs(Math.sin(elapsed * 2.7)) * 0.035;
      stopGroups.forEach((sg, idx) => {
        sg.resident.position.y = Math.abs(Math.sin(elapsed * 2.3 + idx * 1.4)) * 0.03;
        if (idx === targetIdx && !delivering) {
          const p = 0.96 + Math.sin(elapsed * 4.0) * 0.07;
          sg.beacon.scale.setScalar(p);
        }
      });
    },
    dispose() {
      clearTimeout(introTimer);
      clearTimeout(nextTimer);
      speech.dispose();
      domElement.removeEventListener("pointerdown", onCanvasDown);
      sora.dispose();
      particles.dispose();
      tweens.clear();
    },
  };
}
