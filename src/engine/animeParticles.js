/**
 * KidsGames v14.0 — Hand-Drawn Anime Sprite Particles
 * Replaces boxy squares with crisp Canvas2D sakura petals, anime 4-point sparkles,
 * iridescent soap bubbles, glossy water droplets, pastel hearts, and warm onsen steam.
 */

import * as THREE from "three";

const texCache = new Map();

function makeSpriteTex(kind) {
  if (texCache.has(kind)) return texCache.get(kind);
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");

  if (kind === "sakura") {
    ctx.translate(32, 32);
    ctx.rotate(-0.3);
    const g = ctx.createRadialGradient(-4, -6, 2, 0, 0, 26);
    g.addColorStop(0, "#fff5f9");
    g.addColorStop(0.55, "#ffb7d2");
    g.addColorStop(1, "#ff87b2");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.bezierCurveTo(-22, 6, -20, -18, -5, -22);
    ctx.lineTo(0, -13);
    ctx.lineTo(5, -22);
    ctx.bezierCurveTo(20, -18, 22, 6, 0, 20);
    ctx.closePath();
    ctx.fill();
  } else if (kind === "star") {
    ctx.translate(32, 32);
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.45, "#ffe46e");
    g.addColorStop(1, "rgba(255, 210, 80, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? 28 : 9;
      const a = (i * Math.PI) / 4;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  } else if (kind === "bubble") {
    const g = ctx.createRadialGradient(22, 20, 4, 32, 32, 28);
    g.addColorStop(0, "rgba(255, 255, 255, 0.92)");
    g.addColorStop(0.35, "rgba(195, 240, 255, 0.45)");
    g.addColorStop(0.82, "rgba(255, 200, 235, 0.65)");
    g.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(32, 32, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(32, 32, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.beginPath();
    ctx.ellipse(22, 20, 6, 4, -0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "drop") {
    const g = ctx.createLinearGradient(32, 8, 32, 56);
    g.addColorStop(0, "#d8f5ff");
    g.addColorStop(0.55, "#68cbff");
    g.addColorStop(1, "#3ba7f2");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(32, 8);
    ctx.bezierCurveTo(48, 28, 52, 46, 32, 56);
    ctx.bezierCurveTo(12, 46, 16, 28, 32, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.ellipse(26, 36, 4, 7, -0.25, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "heart") {
    ctx.fillStyle = "#ff7fa5";
    ctx.beginPath();
    ctx.moveTo(32, 54);
    ctx.bezierCurveTo(8, 38, 6, 18, 20, 13);
    ctx.bezierCurveTo(27, 10, 32, 17, 32, 21);
    ctx.bezierCurveTo(32, 17, 37, 10, 44, 13);
    ctx.bezierCurveTo(58, 18, 56, 38, 32, 54);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.ellipse(22, 22, 5, 3, -0.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // soft warm steam puff
    const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
    g.addColorStop(0, "rgba(255, 255, 255, 0.72)");
    g.addColorStop(0.6, "rgba(255, 248, 252, 0.32)");
    g.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.userData.keepAlive = true;
  texCache.set(kind, tex);
  return tex;
}

export class AnimeParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.particles = [];
    this.ambientPetals = [];
    this.ambientSteam = [];
  }

  spawnBurst(origin, { kind = "star", count = 14, spread = 1.6, upSpeed = 2.0, size = 0.26, gravity = -3.4, life = 1.15 } = {}) {
    const tex = makeSpriteTex(kind);
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
      const sp = new THREE.Sprite(mat);
      sp.position.copy(origin);
      const s = size * (0.7 + Math.random() * 0.65);
      sp.scale.set(s, s, 1);
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.75) * spread;
      this.group.add(sp);
      this.particles.push({
        sprite: sp,
        vel: new THREE.Vector3(Math.cos(ang) * spd, upSpeed * (0.55 + Math.random() * 0.7), Math.sin(ang) * spd),
        gravity,
        life: life * (0.75 + Math.random() * 0.5),
        age: 0,
        baseSize: s,
        rotSpeed: (Math.random() - 0.5) * 4.0,
      });
    }
  }

  enableSakuraFall(count = 26, area = { x: 6.5, yMax: 4.5, zMin: -4.0, zMax: 3.0 }) {
    const tex = makeSpriteTex("sakura");
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false });
      const sp = new THREE.Sprite(mat);
      const s = 0.14 + Math.random() * 0.10;
      sp.scale.set(s, s, 1);
      sp.position.set(
        (Math.random() - 0.5) * area.x * 2,
        Math.random() * area.yMax + 0.3,
        area.zMin + Math.random() * (area.zMax - area.zMin)
      );
      this.group.add(sp);
      this.ambientPetals.push({
        sprite: sp,
        area,
        fallSpeed: 0.35 + Math.random() * 0.32,
        swayAmp: 0.4 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  enableOnsenSteam(center, count = 12, radius = 0.8) {
    const tex = makeSpriteTex("steam");
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.38, depthWrite: false });
      const sp = new THREE.Sprite(mat);
      const s = 0.45 + Math.random() * 0.35;
      sp.scale.set(s, s, 1);
      this.group.add(sp);
      this.ambientSteam.push({
        sprite: sp,
        center: center.clone(),
        radius,
        age: Math.random() * 2.5,
        life: 2.2 + Math.random() * 1.1,
        angle: Math.random() * Math.PI * 2,
        dist: Math.random() * radius,
        baseSize: s,
      });
    }
  }

  update(dt, elapsed) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.group.remove(p.sprite);
        p.sprite.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y += p.gravity * dt;
      p.sprite.position.addScaledVector(p.vel, dt);
      p.sprite.material.rotation += p.rotSpeed * dt;
      const t = p.age / p.life;
      p.sprite.material.opacity = t < 0.7 ? 1 : Math.max(0, (1 - t) / 0.3);
      const sc = p.baseSize * (1 + t * 0.15);
      p.sprite.scale.set(sc, sc, 1);
    }

    for (const pt of this.ambientPetals) {
      pt.sprite.position.y -= pt.fallSpeed * dt;
      pt.sprite.position.x += Math.sin(elapsed * 1.4 + pt.phase) * pt.swayAmp * dt;
      pt.sprite.material.rotation = Math.sin(elapsed * 2.1 + pt.phase) * 0.8;
      if (pt.sprite.position.y < 0.05) {
        pt.sprite.position.y = pt.area.yMax + Math.random() * 0.6;
        pt.sprite.position.x = (Math.random() - 0.5) * pt.area.x * 2;
      }
    }

    for (const st of this.ambientSteam) {
      st.age += dt;
      if (st.age >= st.life) {
        st.age = 0;
        st.angle = Math.random() * Math.PI * 2;
        st.dist = Math.random() * st.radius;
      }
      const p = st.age / st.life;
      st.sprite.position.set(
        st.center.x + Math.cos(st.angle) * st.dist + Math.sin(elapsed + st.angle) * 0.12,
        st.center.y + p * 1.35,
        st.center.z + Math.sin(st.angle) * st.dist
      );
      const sc = st.baseSize * (0.65 + p * 1.15);
      st.sprite.scale.set(sc, sc, 1);
      st.sprite.material.opacity = Math.sin(p * Math.PI) * 0.42;
    }
  }

  dispose() {
    for (const p of this.particles) p.sprite.material.dispose();
    for (const pt of this.ambientPetals) pt.sprite.material.dispose();
    for (const st of this.ambientSteam) st.sprite.material.dispose();
    this.particles.length = 0;
    this.ambientPetals.length = 0;
    this.ambientSteam.length = 0;
    this.scene.remove(this.group);
  }
}
