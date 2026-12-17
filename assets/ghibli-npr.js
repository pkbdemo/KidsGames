/**
 * KidsGames v12.0 — Studio Ghibli Anime NPR Cel-Shading & Hand-Painted Sky Engine
 *
 * Mobile WebGL2 hardened (AGENTS.md compliant):
 *   - Mediump-safe, ZERO ShadowMap, ZERO backdrop-filter, normal alpha blending only
 *   - Crisp 3-Band Stepped Cel Shading (Luminous Cool Shadow | Rich Gouache Midtone | Warm Sunlit Highlight)
 *   - Stepped Sunlit Anime Rim Light + Painterly Gouache Micro-Grain
 *   - Dedicated Fast-Path Inverted-Hull Ink Outline Shader (`surface: "ink"`, FrontSide backface-culled)
 *   - Hand-Painted Ghibli Sky Domes (Azure Summer Cumulus / Golden Sunset / Moonlit Harbor / Twilight Forest)
 *   - Shared Ghibli Contact Shadow Discs & Expressive 60fps Node-Rig / Particle Engine
 */

let T = null;
const sharedGeo = new Map();
const animatedMats = new Set();
let shaderTime = 0;

export function initGhibliNPR(threeApi) {
  T = threeApi;
}

export function getGhibliThree() {
  return T;
}

export function getSharedGhibliGeo(key, factory) {
  let g = sharedGeo.get(key);
  if (!g) {
    g = factory();
    g.userData.keepAlive = true;
    sharedGeo.set(key, g);
  }
  return g;
}

export function updateGhibliShaders(dt) {
  shaderTime = (shaderTime + Math.min(0.05, Math.max(0.001, dt))) % 628.31853;
  for (const m of animatedMats) {
    if (m && m.uniforms && m.uniforms.uTime) {
      m.uniforms.uTime.value = shaderTime;
    } else {
      animatedMats.delete(m);
    }
  }
}

export function clearGhibliSceneAnimated() {
  for (const m of animatedMats) {
    if (!m.userData?.keepAlive) animatedMats.delete(m);
  }
}

export function disposeGhibliShared() {
  animatedMats.clear();
  for (const g of sharedGeo.values()) {
    try { g.dispose(); } catch {}
  }
  sharedGeo.clear();
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Ghibli 3-Band Anime Cel-Shading Shader (Matches Blender NPR ColorRamp!)
// ─────────────────────────────────────────────────────────────────────────────

const CEL_VERT = /* glsl */ `
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vec4 mvPos = viewMatrix * wp;
    vViewDir = normalize(-mvPos.xyz);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const CEL_FRAG = /* glsl */ `
  uniform vec3  uBaseColor;
  uniform vec3  uShadowColor;
  uniform vec3  uHiColor;
  uniform vec3  uEmissive;
  uniform float uGlow;
  uniform float uRim;
  uniform float uSpec;
  uniform float uOpacity;
  uniform float uSurface;   // 0=cel, 1=foliage, 2=wood, 3=water, 4=emissive, 5=silhouette

  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  // Soft Kazuo Oga hand-painted gouache brushstroke grain
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float brushNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = mix(hash31(i), hash31(i + vec3(1,0,0)), f.x);
    float b = mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x);
    float c = mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x);
    float d = mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x);
    return mix(mix(a, b, f.y), mix(c, d, f.y), f.z);
  }

  void main() {
    vec3 N = normalize(vWorldNormal);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);
    vec3 Nview = normalize((viewMatrix * vec4(N, 0.0)).xyz);

    // Shadow Theater Silhouette fast path
    if (uSurface > 4.5) {
      float ndv = clamp(dot(Nview, V), 0.0, 1.0);
      float rimMask = smoothstep(0.55, 0.72, 1.0 - ndv);
      vec3 col = mix(uBaseColor * 0.26, uBaseColor * 0.92 + vec3(0.18, 0.14, 0.06), rimMask * 0.65);
      gl_FragColor = vec4(col, uOpacity);
      #include <colorspace_fragment>
      return;
    }

    // Pure Emissive Cel Glow (lanterns, magic crystals, moon, glints!)
    if (uSurface > 3.5 && uSurface < 4.5) {
      float ndv = clamp(dot(Nview, V), 0.0, 1.0);
      vec3 core = mix(uBaseColor, vec3(1.0, 0.98, 0.90), smoothstep(0.35, 0.95, ndv) * 0.35);
      gl_FragColor = vec4(core * (1.0 + uGlow * 0.22), uOpacity);
      #include <colorspace_fragment>
      return;
    }

    // Warm Golden Ghibli Sun Key Direction (top-front-right)
    vec3 L = normalize(vec3(0.48, 0.76, 0.44));
    float ndl = dot(N, L) * 0.5 + 0.5; // Half-Lambert 0..1

    // Subtle gouache brushwork perturbation on the cel-terminator edge (authentic hand-painted anime feel!)
    float grain = brushNoise(vWorldPos * 3.8) * 0.055;
    float lightVal = ndl + grain - 0.025;

    // CRISP 3-BAND ANIME CEL SHADING (Tight antialiasing feather so color blocks stay razor-clear!)
    float bandMid = smoothstep(0.42, 0.46, lightVal);
    float bandHi  = smoothstep(0.79, 0.83, lightVal);

    vec3 shdCol = uShadowColor;
    vec3 midCol = uBaseColor;
    vec3 hiCol  = uHiColor;

    // Foliage dappled sunlit leaf texture
    if (uSurface > 0.5 && uSurface < 1.5) {
      float dapple = brushNoise(vWorldPos * 2.4 + vec3(1.7, 0.5, 2.3));
      float leafPatch = smoothstep(0.56, 0.64, dapple);
      midCol = mix(midCol, hiCol, leafPatch * 0.32);
    } else if (uSurface > 1.5 && uSurface < 2.5) {
      // Hand-painted timber wood grain strokes
      float plank = sin(vWorldPos.x * 8.0 + brushNoise(vWorldPos * 3.0) * 3.2) * 0.5 + 0.5;
      midCol = mix(midCol * 0.92, midCol * 1.05, smoothstep(0.35, 0.65, plank));
    } else if (uSurface > 2.5 && uSurface < 3.5) {
      // Ghibli sparkling anime sea ripples
      float wave = sin(vWorldPos.x * 3.2 + vWorldPos.z * 2.6 + brushNoise(vWorldPos * 1.5) * 4.0);
      hiCol = mix(hiCol, vec3(0.95, 0.99, 1.0), smoothstep(0.72, 0.86, wave) * 0.55);
    }

    vec3 col = mix(shdCol, midCol, bandMid);
    col = mix(col, hiCol, bandHi);

    // Crisp Stepped Anime Rim Light on sunlit back-edge!
    float ndv = clamp(dot(Nview, V), 0.0, 1.0);
    float rimZone = smoothstep(0.58, 0.66, 1.0 - ndv) * smoothstep(0.38, 0.58, ndl);
    col = mix(col, hiCol * 1.12 + vec3(0.08, 0.07, 0.04), rimZone * uRim);

    // Optional Crisp Cel Specular Dot (glass, ceramic, eyes, shiny roofs)
    if (uSpec > 0.05) {
      vec3 Lv = normalize((viewMatrix * vec4(L, 0.0)).xyz);
      vec3 H = normalize(Lv + V);
      float sp = smoothstep(0.93, 0.96, max(dot(Nview, H), 0.0));
      col += vec3(1.0, 0.98, 0.92) * sp * uSpec * 0.72;
    }

    // Dynamic magic highlight glow (when tapped / struck / matched!)
    if (uGlow > 0.01) {
      col = mix(col, mix(uEmissive, vec3(1.0, 0.97, 0.85), 0.35) * 1.18, clamp(uGlow * 0.72, 0.0, 0.90));
    }

    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`;

// Fast-path Inverted-Hull Anime Ink Outline Shader (Warm Sepia/Forest Contour!)
const INK_VERT = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const INK_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
    #include <colorspace_fragment>
  }
`;

function deriveShadowColor(baseCol, cool = true) {
  const c = baseCol.clone();
  if (cool) {
    c.r = Math.max(0, Math.min(1, c.r * 0.58 + 0.015));
    c.g = Math.max(0, Math.min(1, c.g * 0.62 + 0.025));
    c.b = Math.max(0, Math.min(1, c.b * 0.78 + 0.06));
  } else {
    c.r = Math.max(0, Math.min(1, c.r * 0.68 + 0.02));
    c.g = Math.max(0, Math.min(1, c.g * 0.60 + 0.015));
    c.b = Math.max(0, Math.min(1, c.b * 0.62 + 0.02));
  }
  return c;
}

function deriveHiColor(baseCol) {
  const c = baseCol.clone();
  c.r = Math.min(1, c.r * 0.86 + 0.18);
  c.g = Math.min(1, c.g * 0.88 + 0.16);
  c.b = Math.min(1, c.b * 0.82 + 0.10);
  return c;
}

export function createGhibliInkMaterial(hex = 0x382820, opacity = 1.0) {
  const mat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: new T.Color(hex) },
      uOpacity: { value: opacity },
    },
    vertexShader: INK_VERT,
    fragmentShader: INK_FRAG,
    side: T.FrontSide, // Inverted hull normals face inward -> FrontSide draws ONLY the back silhouette shell!
    transparent: opacity < 0.99,
    depthWrite: true,
  });
  Object.defineProperty(mat, "color", { get: () => mat.uniforms.uColor.value, set: (v) => mat.uniforms.uColor.value.set(v) });
  Object.defineProperty(mat, "opacity", { get: () => mat.uniforms.uOpacity.value, set: (v) => { mat.uniforms.uOpacity.value = v; } });
  return mat;
}

const SURF_IDS = {
  cel: 0,
  cel_skin: 0,
  cel_foliage: 1,
  cel_wood: 2,
  cel_water: 3,
  cel_emissive: 4,
  silhouette: 5,
};

export function createGhibliCelMaterial(hex, opts = {}) {
  const surface = opts.surface || "cel";
  if (surface === "ink") return createGhibliInkMaterial(hex, opts.opacity ?? 1.0);

  const baseCol = new T.Color(hex);
  const shdCol = opts.shadowHex !== undefined ? new T.Color(opts.shadowHex) : deriveShadowColor(baseCol, surface !== "cel_skin");
  const hiCol = opts.hiHex !== undefined ? new T.Color(opts.hiHex) : deriveHiColor(baseCol);
  const emiCol = new T.Color(opts.emissive ?? hex);
  const opacity = opts.opacity ?? 1.0;
  const transparent = !!(opts.transparent || opacity < 0.99);

  const mat = new T.ShaderMaterial({
    uniforms: {
      uBaseColor: { value: baseCol },
      uShadowColor: { value: shdCol },
      uHiColor: { value: hiCol },
      uEmissive: { value: emiCol },
      uGlow: { value: opts.glow ?? 0.0 },
      uRim: { value: opts.rim ?? 0.34 },
      uSpec: { value: opts.spec ?? 0.16 },
      uOpacity: { value: opacity },
      uSurface: { value: SURF_IDS[surface] ?? 0 },
    },
    vertexShader: CEL_VERT,
    fragmentShader: CEL_FRAG,
    transparent,
    depthWrite: opts.depthWrite ?? !transparent,
    side: opts.doubleSide ? T.DoubleSide : (opts.side ?? T.FrontSide),
  });

  // Clean property compatibility (.color, .emissive, .emissiveIntensity, .opacity)
  Object.defineProperty(mat, "color", {
    get: () => mat.uniforms.uBaseColor.value,
    set: (v) => {
      mat.uniforms.uBaseColor.value.set(v);
      mat.uniforms.uShadowColor.value.copy(deriveShadowColor(mat.uniforms.uBaseColor.value, true));
      mat.uniforms.uHiColor.value.copy(deriveHiColor(mat.uniforms.uBaseColor.value));
    },
  });
  Object.defineProperty(mat, "emissive", {
    get: () => mat.uniforms.uEmissive.value,
    set: (v) => mat.uniforms.uEmissive.value.set(v),
  });
  Object.defineProperty(mat, "emissiveIntensity", {
    get: () => mat.uniforms.uGlow.value,
    set: (v) => { mat.uniforms.uGlow.value = v; },
  });
  Object.defineProperty(mat, "opacity", {
    get: () => mat.uniforms.uOpacity.value,
    set: (v) => { mat.uniforms.uOpacity.value = v; },
  });

  return mat;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Hand-Painted Ghibli Anime Sky Backdrop (Painted Cumulus Clouds & Sunlit Horizon!)
// ─────────────────────────────────────────────────────────────────────────────

const GHIBLI_SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GHIBLI_SKY_FRAG = /* glsl */ `
  uniform vec3  uTop;
  uniform vec3  uMid;
  uniform vec3  uBot;
  uniform vec3  uCloudLit;
  uniform vec3  uCloudShd;
  uniform float uTime;
  uniform float uMode; // 0=day summer, 1=golden sunset, 2=starry night, 3=forest mist
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.5);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * vnoise(p);
      p = p * 2.02 + vec2(3.7, 1.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float y = clamp((vUv.y - 0.22) / 0.56, 0.0, 1.0);
    vec3 col = y > 0.45
      ? mix(uMid, uTop, smoothstep(0.45, 1.0, y))
      : mix(uBot, uMid, smoothstep(0.0, 0.45, y));

    if (uMode > 1.5 && uMode < 2.5) {
      // Ghibli Starry Summer Night + Shimmering Milky Way Ribbon!
      float mw = exp(-pow((y - 0.58 - sin(vUv.x * 3.8 + 0.5) * 0.12) * 4.8, 2.0));
      float dust = fbm(vUv * vec2(8.0, 5.0) + vec2(uTime * 0.012, 0.0));
      col += vec3(0.09, 0.15, 0.28) * mw * (0.5 + 0.5 * dust);
      vec2 grid = floor(vUv * vec2(62.0, 42.0));
      vec2 f = fract(vUv * vec2(62.0, 42.0)) - 0.5;
      float r = hash21(grid);
      if (r > 0.945 && y > 0.18) {
        float tw = 0.65 + 0.35 * sin(uTime * 3.2 + r * 40.0);
        float star = smoothstep(0.24, 0.04, length(f));
        col += vec3(1.0, 0.96, 0.80) * star * tw * 0.95;
      }
    } else {
      // Iconic Miyazaki Painted Cumulus Clouds floating against rich azure sky!
      vec2 cu = vec2(vUv.x * 4.4 + uTime * 0.015, y * 3.2);
      float n = fbm(cu);
      float nTop = fbm(cu + vec2(0.0, -0.16));
      float band = smoothstep(0.10, 0.34, y) * (1.0 - smoothstep(0.68, 0.92, y));
      float cloudMask = smoothstep(0.57, 0.62, n * band + 0.07 * band);
      float shadeBand = smoothstep(0.52, 0.57, nTop * band + 0.06 * band);
      vec3 cloudCol = mix(uCloudShd, uCloudLit, shadeBand);
      col = mix(col, cloudCol, cloudMask * 0.92);

      // Subtle warm golden sun glow in upper-right sky
      vec2 sunP = uMode > 0.5 && uMode < 1.5 ? vec2(0.72, 0.44) : vec2(0.78, 0.86);
      float halo = exp(-dot(vec2(vUv.x, y) - sunP, vec2(vUv.x, y) - sunP) * 7.0);
      col += vec3(0.24, 0.21, 0.10) * halo * 0.42;
    }

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createGhibliSky(preset = "summer", w = 72, h = 52, z = -16) {
  const presets = {
    summer:  { top: "#1B6CD8", mid: "#56B6F6", bot: "#C8EEFA", cLit: "#FFFDF6", cShd: "#BFD9EC", mode: 0 },
    sea:     { top: "#1462C8", mid: "#4AAEF2", bot: "#BCEEFF", cLit: "#FFFFFF", cShd: "#B2D2EC", mode: 0 },
    sunset:  { top: "#3D4C8A", mid: "#E68268", bot: "#FFD98E", cLit: "#FFF2C8", cShd: "#C8767A", mode: 1 },
    forest:  { top: "#247E96", mid: "#66C6DC", bot: "#D4F2D8", cLit: "#FFFDF4", cShd: "#B4D8CE", mode: 3 },
    bakery:  { top: "#4E9AD6", mid: "#9AD2F2", bot: "#FAEAD0", cLit: "#FFFDF8", cShd: "#DFD0BE", mode: 3 },
    night:   { top: "#0B1633", mid: "#182B54", bot: "#2A4373", cLit: "#4A5E8A", cShd: "#182442", mode: 2 },
    library: { top: "#2A243C", mid: "#4A3A58", bot: "#785A56", cLit: "#A68A7C", cShd: "#42344A", mode: 2 },
  };
  const p = presets[preset] || presets.summer;
  const mat = new T.ShaderMaterial({
    uniforms: {
      uTop: { value: new T.Color(p.top) },
      uMid: { value: new T.Color(p.mid) },
      uBot: { value: new T.Color(p.bot) },
      uCloudLit: { value: new T.Color(p.cLit) },
      uCloudShd: { value: new T.Color(p.cShd) },
      uTime: { value: shaderTime },
      uMode: { value: p.mode },
    },
    vertexShader: GHIBLI_SKY_VERT,
    fragmentShader: GHIBLI_SKY_FRAG,
    depthWrite: false,
    toneMapped: false,
  });
  animatedMats.add(mat);
  const mesh = new T.Mesh(getSharedGhibliGeo(`gsky_${w}_${h}`, () => new T.PlaneGeometry(w, h, 1, 1)), mat);
  mesh.position.z = z;
  return mesh;
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Hand-Painted Anime Cel Glass Bubble Shader (For Sky Garden Bubbles!)
// ─────────────────────────────────────────────────────────────────────────────

const CEL_BUBBLE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vViewN;
  varying vec3 vViewD;
  void main() {
    vec3 dir = normalize(position);
    float w = sin(dir.x * 3.0 + uTime * 2.8 + uPhase) * cos(dir.y * 2.8 - uTime * 2.2) * 0.032;
    vec4 mv = modelViewMatrix * vec4(position * (1.0 + w), 1.0);
    vViewD = normalize(-mv.xyz);
    vViewN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }
`;

const CEL_BUBBLE_FRAG = /* glsl */ `
  uniform vec3 uTint;
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vViewN;
  varying vec3 vViewD;
  void main() {
    vec3 N = normalize(vViewN);
    vec3 V = normalize(vViewD);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    // Crisp anime cel rim ring + cartoon curved shine crescent!
    float rim = smoothstep(0.48, 0.72, 1.0 - ndv);
    float inkEdge = smoothstep(0.84, 0.92, 1.0 - ndv);
    float glint1 = smoothstep(0.92, 0.95, dot(N, normalize(vec3(-0.42, 0.62, 0.66))));
    float glint2 = smoothstep(0.95, 0.98, dot(N, normalize(vec3(0.45, -0.45, 0.76))));
    vec3 col = mix(uTint * 1.08, vec3(1.0, 0.99, 0.96), rim * 0.45);
    col = mix(col, vec3(0.24, 0.28, 0.36), inkEdge * 0.55);
    col += vec3(1.0) * (glint1 * 0.95 + glint2 * 0.55);
    float alpha = clamp(0.16 + rim * 0.55 + inkEdge * 0.40 + glint1 * 0.85, 0.16, 0.92);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

export function createGhibliBubbleMaterial(hex) {
  const mat = new T.ShaderMaterial({
    uniforms: {
      uTint: { value: new T.Color(hex) },
      uTime: { value: shaderTime },
      uPhase: { value: Math.random() * Math.PI * 2 },
    },
    vertexShader: CEL_BUBBLE_VERT,
    fragmentShader: CEL_BUBBLE_FRAG,
    transparent: true,
    depthWrite: false,
    side: T.FrontSide,
  });
  animatedMats.add(mat);
  return mat;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Shared Soft Contact Shadow Disc + Ghibli Drifting Petals / Sparkles Helper
// ─────────────────────────────────────────────────────────────────────────────

let contactTexCache = null;

export function createGhibliContactShadow(opacity = 0.26) {
  if (!contactTexCache) {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(32, 32, 6, 32, 32, 29);
    g.addColorStop(0, "rgba(42, 52, 68, 0.75)");
    g.addColorStop(0.68, "rgba(42, 52, 68, 0.35)");
    g.addColorStop(1, "rgba(42, 52, 68, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    contactTexCache = new T.CanvasTexture(c);
    contactTexCache.colorSpace = T.SRGBColorSpace;
    contactTexCache.generateMipmaps = false;
    contactTexCache.minFilter = T.LinearFilter;
    contactTexCache.magFilter = T.LinearFilter;
    contactTexCache.userData.keepAlive = true;
  }
  return new T.MeshBasicMaterial({
    map: contactTexCache,
    transparent: true,
    opacity,
    depthWrite: false,
  });
}

export function createGhibliBadge(text, { bg = "#FFFDF5", border = "#6B4E38", color = "#3D2B1F", w = 220, h = 84, worldW = 1.25, worldH = 0.48, fontSize = 40 } = {}) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  const r = h * 0.42;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, r);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = border;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = `900 ${fontSize}px "Hiragino Maru Gothic ProN", "PingFang TC", "Noto Sans TC", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, w / 2, h / 2 + 2);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = T.LinearFilter;
  tex.magFilter = T.LinearFilter;
  const mat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
  return new T.Mesh(new T.PlaneGeometry(worldW, worldH), mat);
}

export function createGhibliBurstPool(scene, count = 48) {
  const geo = getSharedGhibliGeo("g_burst_orb", () => new T.SphereGeometry(0.11, 8, 6));
  const pool = [];
  const active = [];
  const colors = [0xFFD95A, 0xFF8896, 0x7ED8FF, 0x8AE07E, 0xFFF7D6];
  for (let i = 0; i < count; i++) {
    const mat = createGhibliCelMaterial(colors[i % colors.length], { surface: "cel_emissive", glow: 0.75 });
    const mesh = new T.Mesh(geo, mat);
    mesh.visible = false;
    scene.add(mesh);
    pool.push({ mesh, mat, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.8, scale: 1 });
  }
  return {
    burst(x, y, z = 0.4, n = 10, hex = null) {
      for (let i = 0; i < n; i++) {
        const it = pool.pop();
        if (!it) break;
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
        const sp = 1.6 + Math.random() * 2.8;
        it.vx = Math.cos(a) * sp;
        it.vy = Math.sin(a) * sp + 1.5;
        it.vz = (Math.random() - 0.5) * 1.4;
        it.life = 0;
        it.maxLife = 0.55 + Math.random() * 0.35;
        it.scale = 0.75 + Math.random() * 0.65;
        if (hex) it.mat.color.setHex(hex);
        it.mesh.position.set(x, y, z);
        it.mesh.scale.setScalar(it.scale);
        it.mesh.visible = true;
        active.push(it);
      }
    },
    update(dt) {
      for (let i = active.length - 1; i >= 0; i--) {
        const it = active[i];
        it.life += dt;
        const p = it.life / it.maxLife;
        if (p >= 1) {
          it.mesh.visible = false;
          active.splice(i, 1);
          pool.push(it);
          continue;
        }
        it.vy -= 5.8 * dt;
        it.mesh.position.x += it.vx * dt;
        it.mesh.position.y += it.vy * dt;
        it.mesh.position.z += it.vz * dt;
        it.mesh.scale.setScalar(Math.max(0.01, it.scale * (1.0 - p * 0.85)));
      }
    },
  };
}
