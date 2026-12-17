/**
 * KidsGames v13.0 — Three.js Japanese Anime NPR (`THREE.MeshToonMaterial`) Engine
 *
 * Implements the exact user-specified Three.js Phase:
 *   1. Load Blender `.glb` via `GLTFLoader` (preserving UV textures & applied Sphere DataTransfer normals!)
 *   2. Traverse every mesh and replace materials with `THREE.MeshToonMaterial` using tiered crisp
 *      `NearestFilter` `DataTexture` `gradientMap`s (separate shading bands for skin, hair, cloth,
 *      wood, stone, foliage, water, shiny!) + luminous chromatic anime shadow/rim tinting
 *   3. Crisp single `THREE.DirectionalLight` (hard anime key sun) + soft balanced `HemisphereLight`
 *      so face shadow terminators slice cleanly across Sphere-DataTransfer normals!
 *   4. Hand-painted Makoto Shinkai / Studio Ghibli sky/window backdrop + floating anime sakura petals
 *   5. Real-time Pointer/Touch Gaze Tracking (HeadPivot + floating EyeIrisL/R smoothly follow child!)
 *      + natural blinking + squash-and-stretch Joy Bounce + bounded `OrbitControls`!
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const gltfLoader = new GLTFLoader();
const texLoader = new THREE.TextureLoader();

const glbCache = new Map();       // url -> Promise<GLTF>
const backdropCache = new Map();  // url -> THREE.Texture
const gradientCache = new Map();  // tier -> THREE.DataTexture

// ─────────────────────────────────────────────────────────────────────────────
// 1. Tiered Crisp `NearestFilter` Toon Gradient Maps (Cel Shading Material Layering!)
// ─────────────────────────────────────────────────────────────────────────────

function createToonGradient(stops) {
  const data = new Uint8Array(stops.length * 4);
  for (let i = 0; i < stops.length; i++) {
    const v = Math.max(0, Math.min(255, Math.round(stops[i])));
    data[i * 4 + 0] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, stops.length, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  tex.userData.keepAlive = true;
  return tex;
}

function getGradientForTier(tier) {
  if (gradientCache.has(tier)) return gradientCache.get(tier);
  // Crisp anime cel bands per material tier!
  const palettes = {
    skin:    [188, 255, 255],           // Radiant soft anime face shadow cutoff (clean cheek crescent!)
    hair:    [140, 218, 255],           // 3-band cel shading for layered hair strands
    cloth:   [146, 224, 255],           // Crisp 3-band fabric cel shading
    wood:    [142, 218, 255],           // Warm Japanese hinoki wood cel bands
    stone:   [148, 218, 255],           // Clean garden stone steps
    foliage: [158, 232, 255],           // Sunlit anime greenery & sakura blooms
    water:   [182, 238, 255],           // Luminous sparkling turquoise water
    shiny:   [128, 212, 255, 255],      // High-contrast cel pop for brass/ceramic/fruits
  };
  const tex = createToonGradient(palettes[tier] || palettes.cloth);
  gradientCache.set(tier, tex);
  return tex;
}

// Chromatic shadow tint & rim light injected cleanly into THREE.MeshToonMaterial!
function enhanceToonMaterial(mat, tier, rimStrength = 0.25) {
  const shadowTint =
    tier === "skin"
      ? new THREE.Color(1.06, 0.90, 0.88) // Warm rosy peach skin shadow (never muddy gray!)
      : tier === "foliage"
        ? new THREE.Color(0.84, 0.96, 1.04) // Luminous Miyazaki cool teal-emerald shadow
        : new THREE.Color(0.88, 0.91, 1.08); // Classic anime crisp sky-indigo shadow tint

  const rimCol =
    tier === "skin"
      ? new THREE.Color(1.0, 0.94, 0.88)
      : new THREE.Color(1.0, 0.98, 0.90);

  mat.customProgramCacheKey = () => `anime_toon_${tier}_${Math.round(rimStrength * 20)}`;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uAnimeShadowTint = { value: shadowTint };
    shader.uniforms.uAnimeRimColor = { value: rimCol };
    shader.uniforms.uAnimeRimStrength = { value: rimStrength };

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec3 uAnimeShadowTint;
        uniform vec3 uAnimeRimColor;
        uniform float uAnimeRimStrength;`
      )
      .replace(
        "#include <dithering_fragment>",
        `// Chromatic anime cel shadow tint + crisp stepped backlit rim light
        float lumApprox = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
        float shdMask = 1.0 - smoothstep(0.32, 0.68, lumApprox);
        gl_FragColor.rgb *= mix(vec3(1.0), uAnimeShadowTint, shdMask * 0.65);

        #ifdef USE_NORMAL
          vec3 nV = normalize(vNormal);
          vec3 vD = normalize(vViewPosition);
          float rimF = 1.0 - clamp(dot(nV, vD), 0.0, 1.0);
          float rimBand = smoothstep(0.62, 0.72, rimF) * uAnimeRimStrength;
          gl_FragColor.rgb += uAnimeRimColor * rimBand * 0.42;
        #endif
        #include <dithering_fragment>`
      );
  };
  return mat;
}

/**
 * Traverse a loaded GLTF scene and convert EVERY mesh's material to:
 *   - `THREE.MeshToonMaterial` (for cel-shaded anime bodies, faces, hair, clothes, props)
 *   - `THREE.MeshBasicMaterial` (for `ink` inverted-hull outlines, unlit luminous anime `eye` irises, `emissive`)
 */
export function convertModelToAnimeToon(root, { cloneMaterials = false } = {}) {
  const parts = {};
  root.traverse((obj) => {
    if (obj.name) parts[obj.name] = obj;
    if (!obj.isMesh) return;

    obj.castShadow = false;
    obj.receiveShadow = false;

    const oldMats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const newMats = oldMats.map((oldMat) => {
      if (!oldMat) return oldMat;
      const ex = oldMat.userData || {};
      const name = oldMat.name || "";
      const tier = ex.animeTier || (name.startsWith("INK_") ? "ink" : "cloth");
      const doubleSide = !!ex.doubleSide || oldMat.side === THREE.DoubleSide;
      const opacity = typeof ex.opacity === "number" ? ex.opacity : (oldMat.opacity ?? 1.0);
      const transparent = opacity < 0.99 || !!oldMat.transparent;

      // Preserve packed Blender UV texture cleanly in sRGB!
      const map = oldMat.map || null;
      if (map) {
        map.colorSpace = THREE.SRGBColorSpace;
        map.needsUpdate = true;
      }

      // 1. Inverted-Hull Anime Ink Outline (Blender Solidify flipped normals -> FrontSide draws outer silhouette!)
      if (tier === "ink" || name.startsWith("INK_")) {
        const inkCol = typeof ex.hexColor === "number" ? new THREE.Color(ex.hexColor) : (oldMat.color ? oldMat.color.clone() : new THREE.Color(0x3D2822));
        return new THREE.MeshBasicMaterial({
          color: inkCol,
          side: THREE.FrontSide,
          transparent,
          opacity,
        });
      }

      // 2. Unlit Luminous Anime Eyes & Emissive Lanterns/Windows (catchlights stay 100% pure!)
      if (tier === "eye" || tier === "emissive") {
        const col = map ? new THREE.Color(0xFFFFFF) : (oldMat.color ? oldMat.color.clone() : new THREE.Color(0xFFFFFF));
        return new THREE.MeshBasicMaterial({
          color: col,
          map,
          side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
          transparent,
          opacity,
        });
      }

      // 3. Genuine THREE.MeshToonMaterial with Tiered Crisp GradientMap + Chromatic Cel Tint!
      const color = oldMat.color ? oldMat.color.clone() : new THREE.Color(0xFFFFFF);
      const toon = new THREE.MeshToonMaterial({
        color,
        map,
        gradientMap: getGradientForTier(tier),
        side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
        transparent,
        opacity,
      });

      if (typeof ex.emissive === "number" && ex.emissive > 0.05) {
        toon.emissive = color.clone();
        toon.emissiveIntensity = ex.emissive * 0.45;
      }

      enhanceToonMaterial(toon, tier, typeof ex.rim === "number" ? ex.rim : 0.24);
      if (cloneMaterials) toon.userData.cloned = true;
      return toon;
    });

    obj.material = Array.isArray(obj.material) ? newMats : newMats[0];
  });

  return { root, parts };
}

export async function loadAnimeGLB(url) {
  let promise = glbCache.get(url);
  if (!promise) {
    promise = new Promise((resolve, reject) => {
      gltfLoader.load(
        url,
        (gltf) => resolve(gltf),
        undefined,
        (err) => reject(err)
      );
    });
    glbCache.set(url, promise);
  }
  const gltf = await promise;
  const clone = gltf.scene.clone(true);
  // Clone materials per instance so glow/highlight/tint changes never bleed across clones
  clone.traverse((o) => {
    if (o.isMesh) {
      o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone();
    }
  });
  return convertModelToAnimeToon(clone, { cloneMaterials: true });
}

export async function preloadGLBs(urls) {
  await Promise.all(urls.map((u) => loadAnimeGLB(u).catch((err) => console.warn("GLB preload warning:", u, err))));
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Anime Lighting Rig (Hard DirectionalLight Key + Gentle Balanced Fill!)
// ─────────────────────────────────────────────────────────────────────────────

export function setupAnimeLighting(scene, {
  sunPos = [5.5, 9.0, 6.2],
  sunColor = 0xFFFBF0,
  sunIntensity = 1.65,
  skyColor = 0xD2EDFF,
  groundColor = 0xC8D8B8,
  hemiIntensity = 0.72,
} = {}) {
  // Single hard directional sunlight — drives crisp cel-shading face shadow edge!
  const sun = new THREE.DirectionalLight(sunColor, sunIntensity);
  sun.position.set(sunPos[0], sunPos[1], sunPos[2]);
  sun.castShadow = false; // AGENTS.md mandatory: ZERO GPU ShadowMap!
  scene.add(sun);

  // Soft anime sky/ground bounce so dark side stays vibrant & clean
  const hemi = new THREE.HemisphereLight(skyColor, groundColor, hemiIntensity);
  scene.add(hemi);

  return { sun, hemi };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Hand-Painted Makoto Shinkai / Studio Ghibli Backdrop & Contact Shadows
// ─────────────────────────────────────────────────────────────────────────────

export function attachAnimeBackdrop(scene, imageUrl) {
  let tex = backdropCache.get(imageUrl);
  if (!tex) {
    tex = texLoader.load(imageUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.userData.keepAlive = true;
    backdropCache.set(imageUrl, tex);
  }
  scene.background = tex;
  return tex;
}

let sharedContactTex = null;
export function createContactShadow(radius = 0.65, opacity = 0.22) {
  if (!sharedContactTex) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, "rgba(44, 34, 52, 0.85)");
    grad.addColorStop(0.6, "rgba(44, 34, 52, 0.35)");
    grad.addColorStop(1, "rgba(44, 34, 52, 0.0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    sharedContactTex = new THREE.CanvasTexture(c);
    sharedContactTex.userData.keepAlive = true;
  }
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({
      map: sharedContactTex,
      transparent: true,
      opacity,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI * 0.5;
  return mesh;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Dual-Axis Anime Telephoto Camera & Bounded Toddler-Safe OrbitControls
// ─────────────────────────────────────────────────────────────────────────────

export function fitAnimeCamera(camera, width, height, {
  worldW = 7.6,
  worldH = 5.4,
  targetX = 0,
  targetY = 0.9,
  targetZ = 0,
  elevDeg = 16,
  azimDeg = 0,
  minDist = 6.2,
  maxDist = 17.0,
} = {}) {
  const aspect = Math.max(0.4, width / Math.max(1, height));
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  const vFov = THREE.MathUtils.degToRad(camera.fov);
  const hFov = 2 * Math.atan(Math.tan(vFov * 0.5) * aspect);

  const distH = (worldH * 0.5) / Math.tan(vFov * 0.5);
  const distW = (worldW * 0.5) / Math.tan(hFov * 0.5);
  const dist = THREE.MathUtils.clamp(Math.max(distH, distW), minDist, maxDist);

  const elev = THREE.MathUtils.degToRad(elevDeg);
  const azim = THREE.MathUtils.degToRad(azimDeg);
  const horiz = dist * Math.cos(elev);

  camera.position.set(
    targetX + Math.sin(azim) * horiz,
    targetY + dist * Math.sin(elev),
    targetZ + Math.cos(azim) * horiz
  );
  camera.lookAt(targetX, targetY, targetZ);
  return dist;
}

export function createAnimeOrbitControls(camera, domElement, {
  target = [0, 0.9, 0],
  minPolar = 0.72,
  maxPolar = 1.44,
  minAzimuth = -0.58,
  maxAzimuth = 0.58,
  enableZoom = false,
} = {}) {
  const controls = new OrbitControls(camera, domElement);
  controls.target.set(target[0], target[1], target[2]);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = enableZoom;
  controls.rotateSpeed = 0.55;
  controls.minPolarAngle = minPolar;
  controls.maxPolarAngle = maxPolar;
  controls.minAzimuthAngle = minAzimuth;
  controls.maxAzimuthAngle = maxAzimuth;
  controls.update();
  return controls;
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Real-Time Gaze-Tracking + Blinking + Joy-Bounce Anime Character Rig!
// ─────────────────────────────────────────────────────────────────────────────

export function createAnimeCharacterRig(inst, { baseY = 0, baseRotY = 0, phase = 0 } = {}) {
  const p = inst.parts || {};
  const rig = {
    root: inst.root,
    body: p.BodyPivot || null,
    head: p.HeadPivot || null,
    armL: p.ArmLPivot || null,
    armR: p.ArmRPivot || null,
    legL: p.LegLPivot || null,
    legR: p.LegRPivot || null,
    earL: p.EarLPivot || null,
    earR: p.EarRPivot || null,
    tail: p.TailPivot || null,
    hat: p.HatPivot || null,
    irisL: p.EyeIrisL || null,
    irisR: p.EyeIrisR || null,
    lidL: p.LidL || null,
    lidR: p.LidR || null,
    mouthOpen: p.MouthOpen || null,
    baseY,
    baseRotY,
    baseScale: inst.root.scale.x || 1,
    phase: phase || Math.random() * 6.28,
    blinkTimer: 2.2 + Math.random() * 2.5,
    blinkProgress: 0,
    joyTime: 0,
    joyStrength: 1.0,
    gazeYaw: 0,
    gazePitch: 0,
    irisBasePosL: p.EyeIrisL ? p.EyeIrisL.position.clone() : null,
    irisBasePosR: p.EyeIrisR ? p.EyeIrisR.position.clone() : null,
    headBaseRot: p.HeadPivot ? p.HeadPivot.rotation.clone() : new THREE.Euler(),
    armLBaseRot: p.ArmLPivot ? p.ArmLPivot.rotation.clone() : new THREE.Euler(),
    armRBaseRot: p.ArmRPivot ? p.ArmRPivot.rotation.clone() : new THREE.Euler(),
  };
  if (rig.mouthOpen) rig.mouthOpen.visible = false;
  if (rig.lidL) rig.lidL.visible = false;
  if (rig.lidR) rig.lidR.visible = false;
  return rig;
}

export function triggerAnimeJoy(rig, duration = 1.25, strength = 1.0) {
  if (!rig) return;
  rig.joyTime = Math.max(rig.joyTime, duration);
  rig.joyStrength = strength;
}

export function updateAnimeCharacterRig(rig, dt, elapsed, pointerNdc = { x: 0, y: 0 }, { walkSpeed = 0 } = {}) {
  if (!rig) return;
  const t = elapsed + rig.phase;

  // 1. Soft breathing squash & stretch
  const breath = Math.sin(t * 2.4) * 0.022;
  let jumpY = 0;
  let sx = 1.0 - breath * 0.6;
  let sy = 1.0 + breath;
  let sz = 1.0 - breath * 0.6;

  // 2. Joy celebration bounce + happy waving arms + open anime D-smile!
  let joyWave = 0;
  if (rig.joyTime > 0) {
    rig.joyTime = Math.max(0, rig.joyTime - dt);
    const k = Math.min(1, rig.joyTime * 2.2);
    const hop = Math.abs(Math.sin(t * 10.5)) * 0.24 * rig.joyStrength * k;
    jumpY = hop;
    const sq = Math.sin(t * 21.0) * 0.06 * k;
    sy += sq;
    sx -= sq * 0.5;
    sz -= sq * 0.5;
    joyWave = Math.sin(t * 15.0) * 0.65 * k;
    if (rig.mouthOpen) {
      rig.mouthOpen.visible = k > 0.15;
      rig.mouthOpen.scale.set(1.0, 0.85 * k, 1.0);
    }
  } else if (rig.mouthOpen) {
    rig.mouthOpen.visible = false;
  }

  // Walking trot cycle (used by Mikan Cat Postman crossing bridges!)
  if (walkSpeed > 0.05) {
    const w = elapsed * 13.5;
    jumpY += Math.abs(Math.sin(w)) * 0.09;
    if (rig.legL) rig.legL.rotation.x = Math.sin(w) * 0.62;
    if (rig.legR) rig.legR.rotation.x = -Math.sin(w) * 0.62;
    if (rig.armL) rig.armL.rotation.x = -Math.sin(w) * 0.45;
    if (rig.armR) rig.armR.rotation.x = Math.sin(w) * 0.45;
  } else {
    if (rig.legL) rig.legL.rotation.x *= 0.85;
    if (rig.legR) rig.legR.rotation.x *= 0.85;
    if (rig.armL) {
      rig.armL.rotation.z = rig.armLBaseRot.z + Math.sin(t * 2.1) * 0.06 - (rig.joyTime > 0 ? 0.85 + joyWave * 0.5 : 0);
    }
    if (rig.armR) {
      rig.armR.rotation.z = rig.armRBaseRot.z - Math.sin(t * 2.1) * 0.06 + (rig.joyTime > 0 ? 0.85 - joyWave * 0.5 : 0);
    }
  }

  rig.root.position.y = rig.baseY + jumpY;
  if (rig.body) rig.body.scale.set(sx, sy, sz);

  // 3. Smooth Real-Time Cursor/Touch Gaze Tracking (Head + Floating Anime Irises!)
  const targetYaw = THREE.MathUtils.clamp(pointerNdc.x * 0.36 - rig.baseRotY * 0.25, -0.42, 0.42);
  const targetPitch = THREE.MathUtils.clamp(-pointerNdc.y * 0.20, -0.22, 0.22);
  const lerpK = 1 - Math.exp(-7.5 * dt);
  rig.gazeYaw += (targetYaw - rig.gazeYaw) * lerpK;
  rig.gazePitch += (targetPitch - rig.gazePitch) * lerpK;

  if (rig.head) {
    rig.head.rotation.y = rig.headBaseRot.y + rig.gazeYaw + Math.sin(t * 1.3) * 0.04;
    rig.head.rotation.x = rig.headBaseRot.x + rig.gazePitch + Math.sin(t * 2.4) * 0.025;
    rig.head.rotation.z = Math.sin(t * 1.5) * 0.035;
  }

  // Floating Iris Micro-Tracking inside Eye Sockets!
  const irisX = THREE.MathUtils.clamp(pointerNdc.x * 0.015, -0.016, 0.016);
  const irisY = THREE.MathUtils.clamp(pointerNdc.y * 0.012, -0.013, 0.013);
  if (rig.irisL && rig.irisBasePosL) {
    rig.irisL.position.x = rig.irisBasePosL.x + irisX;
    rig.irisL.position.y = rig.irisBasePosL.y + irisY;
  }
  if (rig.irisR && rig.irisBasePosR) {
    rig.irisR.position.x = rig.irisBasePosR.x + irisX;
    rig.irisR.position.y = rig.irisBasePosR.y + irisY;
  }

  // 4. Natural Anime Blinking
  rig.blinkTimer -= dt;
  if (rig.blinkTimer <= 0) {
    rig.blinkProgress = 1.0;
    rig.blinkTimer = 2.6 + Math.random() * 3.2;
  }
  if (rig.blinkProgress > 0) {
    rig.blinkProgress = Math.max(0, rig.blinkProgress - dt * 6.5);
    const shut = Math.sin(rig.blinkProgress * Math.PI);
    const active = shut > 0.06;
    if (rig.lidL) {
      rig.lidL.visible = active;
      rig.lidL.scale.set(1.0, Math.max(0.05, shut), 1.0);
    }
    if (rig.lidR) {
      rig.lidR.visible = active;
      rig.lidR.scale.set(1.0, Math.max(0.05, shut), 1.0);
    }
  } else {
    if (rig.lidL) rig.lidL.visible = false;
    if (rig.lidR) rig.lidR.visible = false;
  }

  // 5. Cute Ear Twitches & Fluffy Tail Wagging!
  if (rig.earL) rig.earL.rotation.z = Math.sin(t * 3.2) * 0.05 + (rig.joyTime > 0 ? 0.14 : 0);
  if (rig.earR) rig.earR.rotation.z = -Math.sin(t * 3.2 + 0.5) * 0.05 - (rig.joyTime > 0 ? 0.14 : 0);
  if (rig.tail) rig.tail.rotation.y = Math.sin(t * (rig.joyTime > 0 ? 14.0 : 5.2)) * (rig.joyTime > 0 ? 0.42 : 0.22);
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. Anime Sparkle, Water Droplet & Drifting Sakura Petal Particle Systems!
// ─────────────────────────────────────────────────────────────────────────────

export function createSakuraPetalSystem(scene, count = 24, bounds = { x: 6, yMin: 0.3, yMax: 5.2, z: 3.5 }) {
  const geo = new THREE.PlaneGeometry(0.14, 0.10);
  const mat = new THREE.MeshBasicMaterial({ color: 0xFFB8CE, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const group = new THREE.Group();
  scene.add(group);
  const petals = [];
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(
      (Math.random() - 0.5) * bounds.x * 2,
      bounds.yMin + Math.random() * (bounds.yMax - bounds.yMin),
      (Math.random() - 0.5) * bounds.z * 2
    );
    m.userData = {
      vy: 0.28 + Math.random() * 0.26,
      vx: -0.25 - Math.random() * 0.25,
      ph: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 3.5,
    };
    group.add(m);
    petals.push(m);
  }
  return {
    update(dt, elapsed) {
      for (const p of petals) {
        p.position.y -= p.userData.vy * dt;
        p.position.x += (p.userData.vx + Math.sin(elapsed * 1.8 + p.userData.ph) * 0.22) * dt;
        p.rotation.x += p.userData.spin * dt;
        p.rotation.y += p.userData.spin * 0.7 * dt;
        if (p.position.y < bounds.yMin || p.position.x < -bounds.x) {
          p.position.y = bounds.yMax;
          p.position.x = bounds.x * (0.4 + Math.random() * 0.7);
        }
      }
    },
  };
}

export function createAnimeBurstPool(scene, count = 48) {
  const geo = new THREE.OctahedronGeometry(0.085, 0);
  const items = [];
  for (let i = 0; i < count; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0xFFE678, transparent: true, opacity: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    scene.add(mesh);
    items.push({ mesh, mat, life: 0, maxLife: 0.8, vx: 0, vy: 0, vz: 0, grav: 4.0 });
  }
  let cursor = 0;
  return {
    burst(x, y, z, n = 12, colors = [0xFFE678, 0xFF9EC0, 0x7AE4FF], { speed = 2.6, grav = 3.8, size = 1.0 } = {}) {
      for (let i = 0; i < n; i++) {
        const it = items[cursor % items.length];
        cursor += 1;
        const col = Array.isArray(colors) ? colors[i % colors.length] : colors;
        it.mat.color.setHex(col);
        it.mat.opacity = 1;
        it.mesh.position.set(x, y, z);
        it.mesh.scale.setScalar(size * (0.7 + Math.random() * 0.7));
        const a = Math.random() * Math.PI * 2;
        const sp = speed * (0.45 + Math.random() * 0.75);
        it.vx = Math.cos(a) * sp;
        it.vy = speed * (0.6 + Math.random() * 0.85);
        it.vz = Math.sin(a) * sp;
        it.grav = grav;
        it.maxLife = 0.55 + Math.random() * 0.4;
        it.life = it.maxLife;
        it.mesh.visible = true;
      }
    },
    update(dt) {
      for (const it of items) {
        if (it.life <= 0) continue;
        it.life -= dt;
        if (it.life <= 0) {
          it.mesh.visible = false;
          continue;
        }
        it.vy -= it.grav * dt;
        it.mesh.position.x += it.vx * dt;
        it.mesh.position.y += it.vy * dt;
        it.mesh.position.z += it.vz * dt;
        it.mesh.rotation.y += dt * 5.0;
        it.mesh.rotation.z += dt * 4.0;
        const k = it.life / it.maxLife;
        it.mat.opacity = Math.min(1, k * 1.4);
      }
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. Window-Bound Pointer & Raycast Helper (AGENTS.md §4 compliant!)
// ─────────────────────────────────────────────────────────────────────────────

export function createPointerHelpers(camera, domElement) {
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2(0, 0);

  function toNDC(clientX, clientY) {
    const r = domElement.getBoundingClientRect();
    ndc.x = ((clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    ndc.y = -((clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
    return ndc;
  }

  function pick(clientX, clientY, targets) {
    toNDC(clientX, clientY);
    raycaster.setFromCamera(ndc, camera);
    return raycaster.intersectObjects(targets, true);
  }

  function intersectPlaneY(clientX, clientY, planeY = 0) {
    toNDC(clientX, clientY);
    raycaster.setFromCamera(ndc, camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
    const hit = new THREE.Vector3();
    return raycaster.ray.intersectPlane(plane, hit) ? hit : null;
  }

  return { ndc, toNDC, pick, intersectPlaneY };
}

export function bindWindowPointer(domElement, { onDown, onMove, onUp } = {}) {
  const handleDown = (e) => onDown?.(e);
  const handleMove = (e) => onMove?.(e);
  const handleUp = (e) => onUp?.(e);

  domElement.addEventListener("pointerdown", handleDown);
  window.addEventListener("pointermove", handleMove, { passive: true });
  window.addEventListener("pointerup", handleUp);
  window.addEventListener("pointercancel", handleUp);

  return () => {
    domElement.removeEventListener("pointerdown", handleDown);
    window.removeEventListener("pointermove", handleMove);
    window.removeEventListener("pointerup", handleUp);
    window.removeEventListener("pointercancel", handleUp);
  };
}
