/**
 * KidsGames v14.0 — Sanrio × Animal Crossing × Japanese Anime 3D World Kit
 *
 * - Soft 3-step cel shading (`MeshToonMaterial`) tuned for pastel Sanrio/Animal Crossing warmth
 * - Seamless 3D anime sky dome + matching pastel distance fog (ZERO 2D/3D horizon clash!)
 * - Curved Animal Crossing rolling pastel hills & sakura plaza meadows
 * - Pre-baked soft radial contact shadows (AGENTS.md §1: ZERO GPU ShadowMaps!)
 * - Dual-axis responsive camera framing (`hFov` + `vFov`) for iPad Landscape & iPhone Portrait
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

let sharedToonGrad = null;
let sharedShadowTex = null;
let sharedMeadowTex = null;

export function getSanrioToonGradient() {
  if (!sharedToonGrad) {
    // 3-step pastel anime cel ramp: soft sunlit highlight, warm midtone, gentle pastel shadow
    const data = new Uint8Array([
      172, 172, 172, 255,
      230, 230, 230, 255,
      255, 255, 255, 255,
    ]);
    sharedToonGrad = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
    sharedToonGrad.minFilter = THREE.NearestFilter;
    sharedToonGrad.magFilter = THREE.NearestFilter;
    sharedToonGrad.generateMipmaps = false;
    sharedToonGrad.needsUpdate = true;
    sharedToonGrad.userData.keepAlive = true;
  }
  return sharedToonGrad;
}

export function getContactShadowTexture() {
  if (!sharedShadowTex) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    g.addColorStop(0, "rgba(92, 62, 74, 0.34)");
    g.addColorStop(0.55, "rgba(92, 62, 74, 0.14)");
    g.addColorStop(1, "rgba(92, 62, 74, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    sharedShadowTex = new THREE.CanvasTexture(c);
    sharedShadowTex.colorSpace = THREE.SRGBColorSpace;
    sharedShadowTex.generateMipmaps = false;
    sharedShadowTex.userData.keepAlive = true;
  }
  return sharedShadowTex;
}

export function createContactShadow(radius = 0.55, opacity = 0.9) {
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.012;
  return mesh;
}

export function createSanrioLighting(scene, preset = "sunny") {
  const presets = {
    sunny: {
      keyColor: 0xfff8ec, keyInt: 1.42, keyPos: [4.5, 7.0, 5.2],
      rimColor: 0xffd6e8, rimInt: 0.52, rimPos: [-4.0, 4.2, -4.5],
      ambColor: 0xe6f3ff, ambInt: 0.56,
      fogColor: 0xdff4ff, fogDensity: 0.022,
    },
    onsen: {
      keyColor: 0xffecd2, keyInt: 1.38, keyPos: [4.0, 6.2, 4.8],
      rimColor: 0xffc6d9, rimInt: 0.58, rimPos: [-4.2, 3.8, -4.0],
      ambColor: 0xffeef4, ambInt: 0.58,
      fogColor: 0xfce7ef, fogDensity: 0.024,
    },
    kitchen: {
      keyColor: 0xfffaf0, keyInt: 1.35, keyPos: [3.2, 6.0, 5.2],
      rimColor: 0xffe4b8, rimInt: 0.45, rimPos: [-3.5, 3.5, -3.5],
      ambColor: 0xfff4e6, ambInt: 0.65,
      fogColor: 0xfff5e8, fogDensity: 0.020,
    },
  };
  const cfg = presets[preset] || presets.sunny;

  const key = new THREE.DirectionalLight(cfg.keyColor, cfg.keyInt);
  key.position.set(...cfg.keyPos);
  scene.add(key);

  const rim = new THREE.DirectionalLight(cfg.rimColor, cfg.rimInt);
  rim.position.set(...cfg.rimPos);
  scene.add(rim);

  const amb = new THREE.AmbientLight(cfg.ambColor, cfg.ambInt);
  scene.add(amb);

  scene.fog = new THREE.FogExp2(cfg.fogColor, cfg.fogDensity);
  scene.background = new THREE.Color(cfg.fogColor);
}

export function createAnimeSkyDome(scene, preset = "sunny") {
  const palettes = {
    sunny: [
      [0.0, "#64b8ff"],
      [0.32, "#9edaff"],
      [0.54, "#dff4ff"],
      [0.68, "#fff2f6"],
      [1.0, "#c8eeb4"],
    ],
    onsen: [
      [0.0, "#7ea8f8"],
      [0.28, "#b7c9ff"],
      [0.50, "#ffd6e6"],
      [0.66, "#ffebd6"],
      [1.0, "#d8e9c6"],
    ],
    kitchen: [
      [0.0, "#fff2d8"],
      [0.45, "#fff8eb"],
      [0.75, "#ffe9f0"],
      [1.0, "#f5dec4"],
    ],
  };
  const stops = palettes[preset] || palettes.sunny;

  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const ctx = c.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  for (const [pos, col] of stops) grad.addColorStop(pos, col);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(42, 24, 16),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false })
  );
  scene.add(dome);
  return dome;
}

function getPastelMeadowTexture() {
  if (!sharedMeadowTex) {
    const W = 512;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = W;
    const ctx = c.getContext("2d");

    // Soft Animal Crossing spring meadow gradient base
    ctx.fillStyle = "#9be285";
    ctx.fillRect(0, 0, W, W);

    // Subtle organic pastel turf patches (Animal Crossing signature clover/triangle pattern!)
    for (let i = 0; i < 160; i++) {
      const x = ((i * 97) % W);
      const y = ((i * 151) % W);
      const r = 10 + (i % 14);
      ctx.fillStyle = i % 2 === 0 ? "rgba(130, 214, 108, 0.55)" : "rgba(179, 240, 146, 0.45)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Tiny cute pastel daisy & sakura petal specks on the grass
    const flowerCols = ["#fffef7", "#ffc2da", "#ffe47a"];
    for (let i = 0; i < 42; i++) {
      const x = ((i * 131 + 23) % (W - 24)) + 12;
      const y = ((i * 197 + 41) % (W - 24)) + 12;
      ctx.fillStyle = flowerCols[i % flowerCols.length];
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    sharedMeadowTex = new THREE.CanvasTexture(c);
    sharedMeadowTex.colorSpace = THREE.SRGBColorSpace;
    sharedMeadowTex.wrapS = THREE.RepeatWrapping;
    sharedMeadowTex.wrapT = THREE.RepeatWrapping;
    sharedMeadowTex.repeat.set(8, 8);
    sharedMeadowTex.userData.keepAlive = true;
  }
  return sharedMeadowTex;
}

export function createRollingMeadow(scene, { plazaColor = 0xfff3de, plazaRadius = 3.2, withHills = true } = {}) {
  const group = new THREE.Group();
  const grad = getSanrioToonGradient();

  // Main lush spring grass ground plane (seamless with fog!)
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(36, 48),
    new THREE.MeshToonMaterial({ map: getPastelMeadowTexture(), gradientMap: grad })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = 0;
  group.add(ground);

  // Soft creamy Animal Crossing cobblestone plaza circle in center
  if (plazaRadius > 0) {
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(plazaRadius, plazaRadius + 0.14, 0.03, 40),
      new THREE.MeshToonMaterial({ color: plazaColor, gradientMap: grad })
    );
    plaza.position.y = 0.004;
    group.add(plaza);

    // Soft pastel border ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(plazaRadius - 0.08, plazaRadius + 0.08, 40),
      new THREE.MeshBasicMaterial({ color: 0xffd7e4, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.022;
    group.add(ring);
  }

  // Rolling Animal Crossing pastel background hills so horizon feels lush and curved!
  if (withHills) {
    const hillMat1 = new THREE.MeshToonMaterial({ color: 0x8ad87d, gradientMap: grad });
    const hillMat2 = new THREE.MeshToonMaterial({ color: 0xa4e496, gradientMap: grad });
    const hills = [
      [-9.5, -1.6, -12.5, 7.5, 3.2, 5.5, hillMat1],
      [0.5, -2.0, -15.0, 9.2, 3.8, 6.0, hillMat2],
      [10.2, -1.7, -12.0, 7.8, 3.3, 5.5, hillMat1],
      [-14.5, -1.5, -6.0, 6.2, 2.7, 5.0, hillMat2],
      [14.5, -1.5, -6.5, 6.4, 2.8, 5.0, hillMat2],
    ];
    for (const [x, y, z, sx, sy, sz, mat] of hills) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), mat);
      m.position.set(x, y, z);
      m.scale.set(sx, sy, sz);
      group.add(m);
    }
  }

  scene.add(group);
  return group;
}

export function stylizePropToon(root, { outline = false, outlineScale = 1.028, outlineColor = 0x4a312c, tint = null, emissive = null } = {}) {
  const grad = getSanrioToonGradient();
  const meshes = [];
  root.traverse((o) => {
    if (o.isMesh && o.material) meshes.push(o);
  });
  for (const o of meshes) {
    o.castShadow = false;
    o.receiveShadow = false;
    const convert = (m) => {
      if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
      const baseCol = tint ? new THREE.Color(tint) : (m.color ? m.color.clone() : new THREE.Color(0xffffff));
      const isAlpha = !!m.transparent || m.alphaMode === "MASK" || m.alphaTest > 0;
      return new THREE.MeshToonMaterial({
        color: baseCol,
        map: m.map || null,
        gradientMap: grad,
        transparent: !!m.transparent,
        alphaTest: isAlpha ? (m.alphaTest || 0.35) : 0,
        side: isAlpha ? THREE.DoubleSide : (m.side ?? THREE.FrontSide),
        emissive: emissive ? new THREE.Color(emissive) : new THREE.Color(0x000000),
        emissiveIntensity: emissive ? 0.32 : 0,
      });
    };
    o.material = Array.isArray(o.material) ? o.material.map(convert) : convert(o.material);

    if (outline && !o.isSkinnedMesh && o.geometry && !o.material?.transparent) {
      const outMesh = new THREE.Mesh(
        o.geometry,
        new THREE.MeshBasicMaterial({ color: outlineColor, side: THREE.BackSide })
      );
      outMesh.scale.setScalar(outlineScale);
      outMesh.raycast = () => {}; // Never block raycast clicks!
      o.add(outMesh);
    }
  }
  return root;
}

const propLoader = new GLTFLoader();

export async function loadProp(name, opts = {}) {
  const gltf = await propLoader.loadAsync(`./models/props/${name}.glb`);
  const obj = gltf.scene;
  stylizePropToon(obj, opts);
  if (opts.scale !== undefined) {
    if (typeof opts.scale === "number") obj.scale.setScalar(opts.scale);
    else obj.scale.set(...opts.scale);
  }
  if (opts.position) obj.position.set(...opts.position);
  if (opts.rotation) obj.rotation.set(...opts.rotation);
  return obj;
}

export async function addDriftingClouds(scene, count = 4) {
  const clouds = [];
  const specs = [
    [-7.5, 6.2, -13.5, 1.35, 0.14],
    [1.8, 7.0, -15.5, 1.55, 0.11],
    [8.2, 5.8, -12.8, 1.25, 0.16],
    [-3.2, 5.4, -10.8, 0.95, 0.19],
  ];
  for (let i = 0; i < Math.min(count, specs.length); i++) {
    const [x, y, z, sc, spd] = specs[i];
    const c = await loadProp("cloud", { scale: sc, position: [x, y, z] });
    clouds.push({ obj: c, speed: spd, baseY: y, phase: i * 1.6 });
    scene.add(c);
  }
  return {
    update(dt, t) {
      for (const cl of clouds) {
        cl.obj.position.x += cl.speed * dt;
        if (cl.obj.position.x > 13.5) cl.obj.position.x = -13.5;
        cl.obj.position.y = cl.baseY + Math.sin(t * 0.6 + cl.phase) * 0.14;
      }
    },
  };
}

/**
 * Dual-axis responsive camera framing (AGENTS.md §3):
 * Ensures subject halfWidth & halfHeight BOTH fit comfortably on iPad Landscape AND iPhone Portrait!
 */
export function fitResponsiveCamera(camera, width, height, {
  target = new THREE.Vector3(0, 0.95, 0),
  halfW = 2.0,
  halfH = 1.45,
  fov = 34,
  elevation = 0.24,
  yaw = 0,
  minDist = 3.2,
  portraitOffsetY = 0,
} = {}) {
  const aspect = Math.max(0.4, width / Math.max(1, height));
  const isPortrait = aspect < 0.85;
  camera.fov = isPortrait ? fov + 4 : fov;
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  const vFovRad = THREE.MathUtils.degToRad(camera.fov);
  const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);

  const distV = halfH / Math.tan(vFovRad / 2);
  const distH = halfW / Math.tan(hFovRad / 2);
  const dist = Math.max(minDist, distV, distH);

  const tgt = target.clone();
  if (isPortrait) tgt.y += portraitOffsetY;

  const horiz = dist * Math.cos(elevation);
  const camY = tgt.y + dist * Math.sin(elevation);
  camera.position.set(
    tgt.x + Math.sin(yaw) * horiz,
    camY,
    tgt.z + Math.cos(yaw) * horiz
  );
  camera.lookAt(tgt);
}

/**
 * Lightweight juicy animation manager (elastic squash-and-stretch, pop-in, smooth arc flights).
 */
export class TweenRunner {
  constructor() {
    this.items = [];
  }

  add({ duration = 0.5, onUpdate, onComplete }) {
    const item = { elapsed: 0, duration: Math.max(0.01, duration), onUpdate, onComplete };
    this.items.push(item);
    return item;
  }

  popIn(obj, targetScale = 1, duration = 0.52) {
    obj.visible = true;
    return this.add({
      duration,
      onUpdate: (p) => {
        // Elastic ease-out bounce
        const s = p === 1 ? 1 : 1 - Math.pow(2, -10 * p) * Math.cos((p * 10 - 0.75) * ((2 * Math.PI) / 3));
        obj.scale.setScalar(Math.max(0.01, targetScale * s));
      },
    });
  }

  jellyBounce(obj, baseScale = 1, strength = 0.22, duration = 0.48) {
    return this.add({
      duration,
      onUpdate: (p) => {
        const wave = Math.sin(p * Math.PI * 2.5) * (1 - p) * strength;
        obj.scale.set(
          baseScale * (1 - wave * 0.65),
          baseScale * (1 + wave),
          baseScale * (1 - wave * 0.65)
        );
      },
      onComplete: () => obj.scale.setScalar(baseScale),
    });
  }

  flyArc(obj, from, to, arcHeight = 1.2, duration = 0.65, onComplete = null) {
    const p0 = from.clone();
    const p1 = to.clone();
    return this.add({
      duration,
      onUpdate: (t) => {
        const e = 1 - Math.pow(1 - t, 3);
        obj.position.lerpVectors(p0, p1, e);
        obj.position.y += Math.sin(t * Math.PI) * arcHeight;
      },
      onComplete,
    });
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.elapsed += dt;
      const p = Math.min(1, it.elapsed / it.duration);
      try { it.onUpdate?.(p); } catch {}
      if (p >= 1) {
        this.items.splice(i, 1);
        try { it.onComplete?.(); } catch {}
      }
    }
  }

  clear() {
    this.items.length = 0;
  }
}
