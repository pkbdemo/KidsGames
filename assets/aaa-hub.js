/**
 * KidsGames v10.0 — Live 60fps AAA 3D Toyland Showcase Hub Scene
 *
 * Replaces the flat 2D beige watercolor card screen with a vibrant sunlit
 * Pixar/Nintendo 3D floating Toyland Island featuring live articulated 3D animals
 * (Bear, Bunny, Cat, Duck), rotating 3D Sun, floating thin-film iridescent 3D
 * bubbles, 3D rainbow arch, drifting 3D clouds, and a crisp glass-free tactile
 * Nintendo-style game launcher dock.
 */

import {
  getAAAThree,
  createAAAMaterial,
  createAAASkyBackdrop,
  getSharedGeo,
} from "./aaa-pbr.js";
import {
  createBear3D,
  createBunny3D,
  createCat3D,
  createDuck3D,
  createSun3D,
  createBubble3D,
  createSpot3D,
  spawnAAAEmote,
  findAAARig,
} from "./aaa-characters.js";
import { instantiateGLB } from "./glb-loader.js";

const GAMES_2YO = [
  { key: "shapes", label: "形狀配對", accent: "#FF6B6B", lip: "#D44848", bg: "#FFF2F0", icon: "🧩" },
  { key: "sizes", label: "大小配對", accent: "#FFA834", lip: "#D88218", bg: "#FFF7E6", icon: "🐻" },
  { key: "colors", label: "顏色火車", accent: "#3CC978", lip: "#249B56", bg: "#ECFFF3", icon: "🚂" },
  { key: "shadows", label: "影子配對", accent: "#9B72F2", lip: "#724CC8", bg: "#F4EEFF", icon: "🐰" },
  { key: "bubbles", label: "戳泡泡", accent: "#39B5F5", lip: "#1B89C7", bg: "#EBF8FF", icon: "🫧" },
  { key: "peekaboo", label: "躲貓貓", accent: "#2EC4B6", lip: "#19968A", bg: "#EBFFFC", icon: "🎁" },
  { key: "fireworks", label: "魔法煙火", accent: "#6B7BFF", lip: "#4553D6", bg: "#EEF0FF", icon: "✨" },
  { key: "xylophone", label: "彩虹木琴", accent: "#FF7BA9", lip: "#D45080", bg: "#FFF0F6", icon: "🎵" },
  { key: "feedbear", label: "餵小熊", accent: "#F59E3D", lip: "#C9781E", bg: "#FFF5E8", icon: "🍓" },
];

const GAMES_5YO = [
  { key: "blocks", label: "3D 積木小鎮", tag: "空間建構", accent: "#39B5F5", lip: "#1B89C7", bg: "#EBF8FF", icon: "🏰" },
  { key: "memory", label: "3D 翻翻記憶", tag: "記憶配對", accent: "#9B72F2", lip: "#724CC8", bg: "#F4EEFF", icon: "🃏" },
  { key: "driver", label: "3D 彩虹小車", tag: "數數探險", accent: "#FF6B6B", lip: "#D44848", bg: "#FFF2F0", icon: "🚗" },
  { key: "runner", label: "薑餅人跑酷", tag: "橫向跑酷", accent: "#FFA834", lip: "#D88218", bg: "#FFF7E6", icon: "🏃" },
];

export function createAAAHubScene(ctx, deps) {
  const T = getAAAThree();
  const { audio, onOpenGame, onZoneChange, initialZone = "2yo", ContactShadowMat, ParticleBurst, Raycaster } = deps;

  class AAAHubScene {
    constructor() {
      this.domElement = ctx.domElement;
      this.hudEl = ctx.hudEl;
      this.w = ctx.width || 1180;
      this.h = ctx.height || 820;
      this.activeZone = initialZone === "5yo" ? "5yo" : "2yo";
      this.scene = new T.Scene();
      this.camera = new T.PerspectiveCamera(38, this.w / Math.max(1, this.h), 0.1, 140);
      this.time = 0;
      this.destroyed = false;
      this.raycaster = new Raycaster();
      this.heroPickables = [];
      this.clouds = [];
      this.bubbles = [];
      this.flowers = [];
      this.trees = [];

      this._buildWorld();
      this._buildHud();
      this.resize(this.w, this.h);

      this._onDown = (e) => this._handleTap(e);
      this.domElement.addEventListener("pointerdown", this._onDown);
    }

    _buildWorld() {
      this.scene.background = new T.Color("#56B8F5");
      // Lush sunlit Pixar sky with animated volumetric sunbeams!
      this.sky = createAAASkyBackdrop("#3FA9F5", "#B8E6FF", "#E8F8E2", 64, 44, -14, { isNight: false });
      this.scene.add(this.sky);

      this.bursts = new ParticleBurst(this.scene, 72);
      const shadowMat = ContactShadowMat(0.28);
      const shadowGeo = getSharedGeo("hub_shd_1", () => new T.PlaneGeometry(1, 1));

      this.islandRoot = new T.Group();
      this.scene.add(this.islandRoot);

      // 1. Floating Stylized Low-Poly Toyland Island (with built-in Rainbow Arch, Stepping Stones & Picket Fences!)
      const glbIsland = instantiateGLB("hub_island", { scale: 1.0 });
      if (glbIsland) {
        glbIsland.root.position.set(0, 0.10, -0.35);
        this.islandRoot.add(glbIsland.root);
      } else {
        const earthMat = createAAAMaterial(0xc47e45, { surface: "wood" });
        const grassMat = createAAAMaterial(0x52cc5e, { surface: "plush", sheen: 0.58 });
        const hillMat = createAAAMaterial(0x6be068, { surface: "plush", sheen: 0.62 });
        const pathMat = createAAAMaterial(0xffe9be, { surface: "vinyl", clearcoat: 0.35 });
        const baseMesh = new T.Mesh(getSharedGeo("hub_earth", () => new T.CylinderGeometry(5.6, 3.6, 1.8, 28)), earthMat);
        baseMesh.position.set(0, -1.25, 0);
        this.islandRoot.add(baseMesh);
        const grassTop = new T.Mesh(getSharedGeo("hub_grass", () => new T.CylinderGeometry(5.95, 5.7, 0.58, 28)), grassMat);
        grassTop.position.set(0, -0.18, 0);
        this.islandRoot.add(grassTop);
        [[-3.2, -0.15, -2.1, 2.3, 1.15, 2.0], [3.3, -0.15, -2.0, 2.4, 1.25, 2.0], [0, -0.25, -3.2, 2.8, 1.4, 2.2]].forEach(
          ([x, y, z, sx, sy, sz]) => {
            const m = new T.Mesh(getSharedGeo("hub_sph16", () => new T.SphereGeometry(1, 16, 12)), hillMat);
            m.position.set(x, y, z);
            m.scale.set(sx, sy, sz);
            this.islandRoot.add(m);
          }
        );
        const pathDisk = new T.Mesh(getSharedGeo("hub_path", () => new T.CylinderGeometry(2.6, 2.75, 0.12, 24)), pathMat);
        pathDisk.position.set(0, 0.11, 0.65);
        this.islandRoot.add(pathDisk);
        const rbColors = [0xff5964, 0xffa834, 0xffe04a, 0x4cd964, 0x45b8f5, 0xa874ff];
        const rbGroup = new T.Group();
        rbGroup.position.set(0, 0.2, -3.9);
        rbColors.forEach((hex, i) => {
          const r = 4.6 - i * 0.24;
          const arch = new T.Mesh(
            getSharedGeo(`rb_${i}`, () => new T.TorusGeometry(r, 0.13, 10, 32, Math.PI)),
            createAAAMaterial(hex, { surface: "gloss", clearcoat: 0.92, glow: 0.14 })
          );
          rbGroup.add(arch);
        });
        this.islandRoot.add(rbGroup);
      }

      // 3. Miniature Stylized Low-Poly Trees & Colorful Wildflowers
      [[-3.95, 0.08, -1.75, 1.18], [4.05, 0.08, -1.65, 1.24]].forEach(([x, y, z, sc]) => {
        const glbTree = instantiateGLB("tree_round", { scale: sc });
        const tr = glbTree ? glbTree.root : createSpot3D("tree", sc);
        tr.position.set(x, glbTree ? y : 0.85, z);
        this.islandRoot.add(tr);
        this.trees.push(tr);
      });

      const flwColors = [0xff7eb3, 0xffe04a, 0x74d4ff, 0xff9f5a, 0xc98eff];
      [[-2.9, 0.14, 1.8], [3.0, 0.14, 1.6], [-4.2, 0.14, 0.4], [4.1, 0.14, 0.5], [-1.7, 0.14, 2.5], [1.9, 0.14, 2.4]].forEach(
        ([x, y, z], idx) => {
          const col = flwColors[idx % flwColors.length];
          const glbF = instantiateGLB("flower", { scale: 1.15, tintColor: col });
          let f;
          if (glbF) {
            f = glbF.root;
            f.position.set(x, y, z);
          } else {
            f = new T.Group();
            f.position.set(x, y + 0.10, z);
            const stem = new T.Mesh(getSharedGeo("flw_stem", () => new T.CylinderGeometry(0.03, 0.03, 0.34, 6)), createAAAMaterial(0x52cc5e, { surface: "plush" }));
            stem.position.y = 0.14;
            f.add(stem);
            const head = new T.Mesh(getSharedGeo("flw_head", () => new T.SphereGeometry(0.14, 10, 8)), createAAAMaterial(col, { surface: "gloss", glow: 0.12 }));
            head.position.y = 0.32;
            f.add(head);
          }
          this.islandRoot.add(f);
          this.flowers.push({ group: f, phase: idx * 1.1 });
        }
      );

      // 4. FOUR LIVE ARTICULATED 3D HERO ANIMALS WELCOMING THE PLAYER!!
      const addHero = (mesh, { id, voiceId, pos, rotY, shdScale }) => {
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.y = rotY;
        this.islandRoot.add(mesh);

        const shd = new T.Mesh(shadowGeo, shadowMat);
        shd.rotation.x = -Math.PI * 0.5;
        shd.position.set(pos[0], 0.18, pos[2]);
        shd.scale.setScalar(shdScale);
        this.islandRoot.add(shd);

        mesh.traverse((o) => {
          o.userData.hubHero = { id, voiceId, mesh };
        });
        this.heroPickables.push(mesh);
        return mesh;
      };

      this.heroBear = addHero(createBear3D(1.38), {
        id: "bear",
        voiceId: "animal_bear",
        pos: [0, 1.15, 0.45],
        rotY: 0,
        shdScale: 1.95,
      });
      this.heroBunny = addHero(createBunny3D(1.06), {
        id: "bunny",
        voiceId: "animal_bunny",
        pos: [-2.15, 0.92, 0.95],
        rotY: 0.38,
        shdScale: 1.35,
      });
      this.heroCat = addHero(createCat3D(1.08), {
        id: "cat",
        voiceId: "animal_cat",
        pos: [2.15, 0.94, 0.92],
        rotY: -0.38,
        shdScale: 1.35,
      });
      this.heroDuck = addHero(createDuck3D(0.92), {
        id: "duck",
        voiceId: "animal_duck",
        pos: [1.18, 0.90, 2.05],
        rotY: -0.25,
        shdScale: 1.1,
      });

      // 5. Rotating 3D Golden Sun & Fluffy Drifting 3D Clouds
      this.sun = createSun3D(1.15);
      this.sun.position.set(-4.1, 4.35, -3.2);
      this.sun.traverse((o) => {
        o.userData.hubHero = { id: "sun", voiceId: "sun_hello", mesh: this.sun };
      });
      this.heroPickables.push(this.sun);
      this.scene.add(this.sun);

      [[-5.2, 3.6, -5.8, 0.95], [4.6, 3.9, -5.4, 1.05], [0.5, 4.8, -6.5, 0.85]].forEach(([x, y, z, sc], i) => {
        const cl = createSpot3D("cloud", sc);
        cl.position.set(x, y, z);
        this.scene.add(cl);
        this.clouds.push({ mesh: cl, baseX: x, baseY: y, phase: i * 2.1 });
      });

      // 6. Floating Thin-Film Iridescent 3D Soap Bubbles drifting gently!
      [
        [0xff7eb3, 0.42, "star", -3.4, 2.2, 1.2],
        [0x56c6ff, 0.36, null, 3.5, 2.6, 1.0],
        [0xffe04a, 0.34, "heart", -1.4, 3.2, -0.6],
        [0x72e088, 0.32, null, 2.6, 3.4, -0.8],
      ].forEach(([hex, rad, charm, x, y, z], i) => {
        const b = createBubble3D(hex, rad, charm);
        b.position.set(x, y, z);
        this.scene.add(b);
        this.bubbles.push({ mesh: b, baseX: x, baseY: y, phase: i * 1.6 });
      });
    }

    _buildHud() {
      const renderCards = () => {
        const list = this.activeZone === "5yo" ? GAMES_5YO : GAMES_2YO;
        return list
          .map(
            (g) => `
          <button class="aaa-card ${this.activeZone === "5yo" ? "aaa-card-5yo" : ""}" data-game="${g.key}"
            style="--c-accent:${g.accent};--c-lip:${g.lip};--c-bg:${g.bg}" type="button">
            ${g.tag ? `<span class="aaa-badge-3d">3D</span>` : ""}
            <span class="aaa-card-ico" aria-hidden="true">${g.icon}</span>
            <span class="aaa-card-lbl">${g.label}</span>
          </button>
        `
          )
          .join("");
      };

      this.hudEl.innerHTML = `
        <div class="aaa-hub-shell" id="aaa-hub-shell">
          <div class="aaa-hub-header">
            <h1 class="aaa-hub-title">小小遊樂園</h1>
            <div class="aaa-zone-tabs" id="aaa-zone-tabs" role="tablist">
              <button class="aaa-tab ${this.activeZone === "2yo" ? "active" : ""}" data-zone="2yo" type="button">1-2歲 寶寶啟蒙館</button>
              <button class="aaa-tab ${this.activeZone === "5yo" ? "active" : ""}" data-zone="5yo" type="button">5歲 3D探險館</button>
            </div>
          </div>

          <div class="aaa-hub-stage-hint" aria-hidden="true">點點小動物打招呼 ✨</div>

          <div class="aaa-dock-wrap">
            <div class="aaa-card-grid ${this.activeZone === "5yo" ? "grid-5yo" : "grid-2yo"}" id="aaa-card-grid">
              ${renderCards()}
            </div>
          </div>
        </div>
      `;

      const tabsEl = this.hudEl.querySelector("#aaa-zone-tabs");
      const gridEl = this.hudEl.querySelector("#aaa-card-grid");

      tabsEl.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        const btn = e.target.closest(".aaa-tab");
        if (!btn) return;
        const z = btn.dataset.zone === "5yo" ? "5yo" : "2yo";
        if (z === this.activeZone) return;
        this.activeZone = z;
        audio.unlock();
        audio.playGiggle();
        audio.playVoice(z === "5yo" ? "zone_5yo" : "zone_2yo", { force: true });
        tabsEl.querySelectorAll(".aaa-tab").forEach((b) => b.classList.toggle("active", b.dataset.zone === z));
        gridEl.className = `aaa-card-grid ${z === "5yo" ? "grid-5yo" : "grid-2yo"}`;
        gridEl.innerHTML = renderCards();
        // Make all hero animals jump joyfully on zone switch!
        [this.heroBear, this.heroBunny, this.heroCat, this.heroDuck].forEach((m) => findAAARig(m)?.setHappy(1.3, true));
        this.bursts.burst(0, 2.0, 1.0, { count: 24, speed: 5.0, upBoost: 5.0, scale: 1.05 });
        if (onZoneChange) onZoneChange(z);
      });

      gridEl.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        const btn = e.target.closest(".aaa-card");
        if (!btn) return;
        const key = btn.dataset.game;
        if (!key) return;
        audio.unlock();
        if (onOpenGame) onOpenGame(key, e.clientX, e.clientY);
      });
    }

    _handleTap(e) {
      if (this.destroyed) return;
      audio.unlock();
      const rect = this.domElement.getBoundingClientRect();
      const ndc = new (getAAAThree().Vector2)(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      this.raycaster.setFromCamera(ndc, this.camera);
      const hits = this.raycaster.intersectObjects(this.heroPickables, true);
      if (hits.length > 0) {
        const hero = hits[0].object.userData.hubHero;
        if (hero) {
          const rig = findAAARig(hero.mesh);
          rig?.setHappy(1.9, true);
          rig?.poke(1.4);
          audio.playGiggle();
          audio.playVoice(hero.voiceId, { force: true });
          const wp = new (getAAAThree().Vector3)();
          hero.mesh.getWorldPosition(wp);
          spawnAAAEmote(this.scene, wp.x, wp.y + 1.15, wp.z + 0.5, ["heart", "sparkle", "note"], { count: 4, scale: 1.15, spread: 0.75 });
          this.bursts.burst(wp.x, wp.y + 0.6, wp.z + 0.4, { count: 18, speed: 4.4, upBoost: 4.5, scale: 0.95 });
          return;
        }
      }
      // Tapping anywhere in the sky/island makes Bear wave and bursts sparkles!
      findAAARig(this.heroBear)?.setHappy(1.1, false);
      audio.playSoftTap();
      this.bursts.burst(ndc.x * 3.5, 1.8 + ndc.y * 1.8, 1.5, { count: 12, speed: 3.4, upBoost: 3.5, scale: 0.8 });
    }

    resize(w, h) {
      this.w = w;
      this.h = h;
      const isPort = h > w;
      this.camera.aspect = w / Math.max(1, h);
      this.camera.fov = isPort ? 44 : 38;
      this.camera.updateProjectionMatrix();
      // Frame the 3D Toyland Island cleanly in the center window between header tabs and bottom dock!
      if (isPort) {
        this.baseCamPos = { x: 0, y: 2.65, z: 15.6 };
        this.camLookAt = { x: 0, y: 0.15, z: 0.2 };
        this.sun.position.set(-3.1, 4.35, -2.5);
      } else {
        this.baseCamPos = { x: 0, y: 2.85, z: 13.6 };
        this.camLookAt = { x: 0, y: 0.72, z: 0.2 };
        this.sun.position.set(-4.8, 4.25, -2.6);
      }
      this.camera.position.set(this.baseCamPos.x, this.baseCamPos.y, this.baseCamPos.z);
      this.camera.lookAt(this.camLookAt.x, this.camLookAt.y, this.camLookAt.z);
    }

    update(dt) {
      this.time += dt;
      this.bursts.update(dt);
      // Gentle living floating island breath & subtle cinematic Nintendo camera sway
      this.islandRoot.position.y = Math.sin(this.time * 1.15) * 0.12;
      if (this.baseCamPos) {
        this.camera.position.x = this.baseCamPos.x + Math.sin(this.time * 0.42) * 0.45;
        this.camera.position.y = this.baseCamPos.y + Math.cos(this.time * 0.55) * 0.14;
        this.camera.lookAt(this.camLookAt.x, this.camLookAt.y, this.camLookAt.z);
      }
      for (const c of this.clouds) {
        c.mesh.position.x = c.baseX + Math.sin(this.time * 0.25 + c.phase) * 0.9;
        c.mesh.position.y = c.baseY + Math.cos(this.time * 0.45 + c.phase) * 0.16;
      }
      for (const b of this.bubbles) {
        b.mesh.position.y = b.baseY + Math.sin(this.time * 1.2 + b.phase) * 0.35;
        b.mesh.position.x = b.baseX + Math.cos(this.time * 0.85 + b.phase) * 0.24;
      }
      for (const f of this.flowers) {
        f.group.rotation.z = Math.sin(this.time * 2.4 + f.phase) * 0.14;
      }
    }

    destroy() {
      this.destroyed = true;
      this.domElement.removeEventListener("pointerdown", this._onDown);
      this.heroPickables = [];
    }
  }

  return new AAAHubScene();
}
