/**
 * KidsGames v13.0 — Mobile WebGL2 Hardened Three.js Stage Host
 *
 * Strictly enforces ALL AGENTS.md rules:
 *   - Mobile/tablet `antialias: !isMobile`, `powerPreference: 'default'`, `stencil: false`,
 *     `precision: isMobile ? 'mediump' : 'highp'`
 *   - PixelRatio capped at <= 1.5 on phones (`min(w,h) < 560`) and <= 2 on tablets/desktop
 *   - `renderer.shadowMap.enabled = false` (ZERO GPU ShadowMaps!)
 *   - `renderer.toneMapping = THREE.NoToneMapping` + `SRGBColorSpace` (Blender Standard equivalent!)
 *   - `webglcontextlost` / `webglcontextrestored` (15s/2-retry sessionStorage guard) + `visibilitychange` pause
 *   - Set-deduped disposal of geometries, materials, textures + `scene.clear()` + `renderer.renderLists.dispose()`
 */

import * as THREE from "three";

const CTX_LOST_KEY = "kidsgames_v13_ctx_lost";

export class AnimeThreeHost {
  constructor(mountEl, hudEl) {
    this.mountEl = mountEl;
    this.hudEl = hudEl;
    this.renderer = null;
    this.activeScene = null;
    this.rafId = 0;
    this.paused = false;
    this.lastTs = 0;
    this.elapsed = 0;
    this.pointerNdc = { x: 0, y: 0 };
    this._mountedToken = 0;

    this._initRenderer();
    this._bindGlobalEvents();
  }

  _isMobileDevice() {
    return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || Math.min(window.innerWidth, window.innerHeight) < 720;
  }

  _getPixelRatio() {
    const minSide = Math.min(window.innerWidth, window.innerHeight);
    const cap = minSide < 560 ? 1.5 : 2.0;
    return Math.min(window.devicePixelRatio || 1, cap);
  }

  _initRenderer() {
    const isMobile = this._isMobileDevice();
    this.renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: false,
      powerPreference: "default",
      stencil: false,
      precision: isMobile ? "mediump" : "highp",
    });
    this.renderer.shadowMap.enabled = false;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Matches Blender Color Management: Standard View Transform (vibrant pure anime colors!)
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.setPixelRatio(this._getPixelRatio());
    this.renderer.setSize(this.mountEl.clientWidth || window.innerWidth, this.mountEl.clientHeight || window.innerHeight, false);

    this.mountEl.innerHTML = "";
    this.mountEl.appendChild(this.renderer.domElement);

    const canvas = this.renderer.domElement;
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.paused = true;
      this._handleContextLost();
    });
    canvas.addEventListener("webglcontextrestored", () => {
      this.paused = false;
      this.lastTs = performance.now();
    });
  }

  _handleContextLost() {
    try {
      const now = Date.now();
      const raw = sessionStorage.getItem(CTX_LOST_KEY);
      const list = raw ? JSON.parse(raw).filter((t) => now - t < 15000) : [];
      if (list.length < 2) {
        list.push(now);
        sessionStorage.setItem(CTX_LOST_KEY, JSON.stringify(list));
        window.location.reload();
      }
    } catch {}
  }

  _bindGlobalEvents() {
    const onResize = () => this.resize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", () => setTimeout(onResize, 120));

    document.addEventListener("visibilitychange", () => {
      this.paused = document.hidden;
      if (!this.paused) this.lastTs = performance.now();
    });

    // Global smooth pointer tracking for real-time Anime Gaze Tracking across all scenes!
    window.addEventListener(
      "pointermove",
      (e) => {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        this.pointerNdc.x = (e.clientX / w) * 2 - 1;
        this.pointerNdc.y = -(e.clientY / h) * 2 + 1;
      },
      { passive: true }
    );
    window.addEventListener(
      "pointerdown",
      (e) => {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        this.pointerNdc.x = (e.clientX / w) * 2 - 1;
        this.pointerNdc.y = -(e.clientY / h) * 2 + 1;
      },
      { passive: true }
    );
  }

  resize() {
    if (!this.renderer) return;
    const w = this.mountEl.clientWidth || window.innerWidth;
    const h = this.mountEl.clientHeight || window.innerHeight;
    this.renderer.setPixelRatio(this._getPixelRatio());
    this.renderer.setSize(w, h, false);
    if (this.activeScene?.resize) {
      this.activeScene.resize(w, h);
    }
  }

  async mountScene(factory, options = {}) {
    const token = ++this._mountedToken;
    this._disposeActive();

    const w = this.mountEl.clientWidth || window.innerWidth;
    const h = this.mountEl.clientHeight || window.innerHeight;
    this.hudEl.innerHTML = "";

    const ctx = {
      width: w,
      height: h,
      domElement: this.renderer.domElement,
      hudEl: this.hudEl,
      pointerNdc: this.pointerNdc,
      options,
    };

    try {
      const created = await factory(ctx);
      if (token !== this._mountedToken) {
        // User switched scenes mid-load: safely dispose stale scene
        this._disposeSceneObject(created);
        return false;
      }
      this.activeScene = created;
      if (created.resize) created.resize(w, h);
      // Render Frame 0 immediately so camera is snapped before returning!
      if (created.scene && created.camera) {
        this.renderer.render(created.scene, created.camera);
      }
      this._startLoop();
      return true;
    } catch (err) {
      console.error("Failed to mount anime scene:", err);
      this.hudEl.innerHTML = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;pointer-events:auto;"><div class="anime-pill" style="padding:16px 22px;text-align:center;">畫面載入遇到小狀況，點左上角小房子即可回到小鎮喔！</div></div>`;
      return false;
    }
  }

  _startLoop() {
    if (this.rafId) return;
    this.lastTs = performance.now();
    const tick = (ts) => {
      this.rafId = requestAnimationFrame(tick);
      if (this.paused || !this.activeScene) return;
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      this.elapsed += dt;
      try {
        this.activeScene.update?.(dt, this.elapsed);
        if (this.activeScene.scene && this.activeScene.camera) {
          this.renderer.render(this.activeScene.scene, this.activeScene.camera);
        }
      } catch (err) {
        console.error("Frame render error:", err);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _disposeActive() {
    if (!this.activeScene) return;
    const old = this.activeScene;
    this.activeScene = null;
    this._disposeSceneObject(old);
  }

  _disposeSceneObject(sc) {
    if (!sc) return;
    try {
      sc.dispose?.();
    } catch {}
    if (sc.scene) {
      const geos = new Set();
      const mats = new Set();
      const texs = new Set();
      sc.scene.traverse((obj) => {
        if (obj.geometry && !obj.geometry.userData?.keepAlive) geos.add(obj.geometry);
        if (obj.material) {
          const list = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of list) {
            if (!m || m.userData?.keepAlive) continue;
            mats.add(m);
            for (const key of ["map", "gradientMap", "alphaMap", "emissiveMap"]) {
              if (m[key] && !m[key].userData?.keepAlive) texs.add(m[key]);
            }
          }
        }
      });
      geos.forEach((g) => { try { g.dispose(); } catch {} });
      mats.forEach((m) => { try { m.dispose(); } catch {} });
      texs.forEach((t) => { try { t.dispose(); } catch {} });
      sc.scene.clear();
    }
    if (this.renderer?.renderLists) {
      try { this.renderer.renderLists.dispose(); } catch {}
    }
  }
}
