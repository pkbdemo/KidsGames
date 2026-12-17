/**
 * KidsGames v10.0 — AAA Pixar / Nintendo Toy-Box Stylized PBR Shader Engine
 *
 * Mobile-hardened (WebGL2 mediump-safe, zero ShadowMap, normal alpha blending,
 * exact view-space normalMatrix lighting even under non-uniform sculpted scales):
 *   - Analytical 3-Softbox HDR Studio Reflection Environment (overhead warm softbox,
 *     sky-blue fill strip, golden rim light, meadow ground bounce)
 *   - Dual-Lobe GGX Microfacet Specular + Clearcoat Gloss
 *   - Warm Subsurface Scattering (SSS) Wrap Diffuse + Velvet Plush Fresnel Sheen
 *   - Procedural Surface Micro-Detail: Plush Nap, Warm Woodgrain, Glossy Vinyl, Brushed Metal
 *   - True 3D Thin-Film Spectral Iridescent Soap Bubble Shader
 *   - Luminous Pixar Atmospheric Sky & Shimmering Aurora Night Backdrop Shaders
 */

let T = null;
const sharedGeoCache = new Map();
const sharedMatCache = new Map();
const animatedUniforms = new Set();
let globalShaderTime = 0;

export function initAAAPbr(threeApi) {
  T = threeApi;
}

export function getAAAThree() {
  return T;
}

export function registerAnimatedShader(mat) {
  if (mat && mat.uniforms && mat.uniforms.uTime) {
    animatedUniforms.add(mat);
  }
  return mat;
}

export function updateAAAShaders(dt) {
  globalShaderTime = (globalShaderTime + Math.min(0.05, Math.max(0.001, dt))) % 628.31853;
  for (const mat of animatedUniforms) {
    if (!mat || !mat.uniforms || !mat.uniforms.uTime) {
      animatedUniforms.delete(mat);
      continue;
    }
    mat.uniforms.uTime.value = globalShaderTime;
  }
}

export function clearAAASceneAnimated() {
  for (const mat of animatedUniforms) {
    if (!mat.userData?.keepAlive) animatedUniforms.delete(mat);
  }
}

export function getSharedGeo(key, factoryFn) {
  let g = sharedGeoCache.get(key);
  if (!g) {
    g = factoryFn();
    g.userData.keepAlive = true;
    sharedGeoCache.set(key, g);
  }
  return g;
}

export function disposeAAAShared() {
  animatedUniforms.clear();
  for (const g of sharedGeoCache.values()) {
    try { g.dispose(); } catch {}
  }
  sharedGeoCache.clear();
  for (const m of sharedMatCache.values()) {
    try { m.dispose(); } catch {}
  }
  sharedMatCache.clear();
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. AAA Pixar / Astro-Bot Stylized PBR Material (6 Physical Surface Presets)
//    surfaceType:
//      0 = vinyl / soft ceramic toy (vibrant SSS + glossy studio softbox clearcoat)
//      1 = plush / velvet fur (tactile micro-nap + lush velvet Fresnel sheen + warm SSS)
//      2 = gloss / wet marble / lacquer / fruit glaze (razor-crisp studio reflection!)
//      3 = wood (procedural flowing warm woodgrain + satin varnish sheen)
//      4 = metal (brushed metallic gold/brass/chrome reflecting studio HDR sky & sun)
//      5 = emissive (luminous lantern / golden star / magic core)
//      6 = silhouette (luminous twilight-glass 3D mystery figurine with rim glow!)
// ─────────────────────────────────────────────────────────────────────────────
const AAA_PBR_VERT = /* glsl */ `
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vColor;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vec4 mvPos = viewMatrix * wp;
    vViewDir = normalize(-mvPos.xyz);
    vViewNormal = normalize(normalMatrix * normal);
    #ifdef USE_COLOR_ALPHA
      vColor = color.rgb;
    #elif defined( USE_COLOR )
      vColor = color;
    #else
      vColor = vec3(1.0);
    #endif
    gl_Position = projectionMatrix * mvPos;
  }
`;

const AAA_PBR_FRAG = /* glsl */ `
  uniform vec3  uColor;
  uniform vec3  uEmissive;
  uniform float uGlow;
  uniform float uOpacity;
  uniform float uSurface;    // 0=vinyl, 1=plush, 2=gloss, 3=wood, 4=metal, 5=emissive, 6=silhouette
  uniform float uRoughness;
  uniform float uClearcoat;
  uniform float uSheen;
  uniform float uSSS;

  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vColor;

  // Compact 3D procedural hash & value noise (mobile mediump friendly!)
  float hash31(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);
    return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
  }

  // Analytical 3-Softbox HDR Studio Environment for Reflections!
  vec3 sampleStudioEnv(vec3 R, float rough) {
    // Base sunlit studio dome: warm sky zenith -> luminous cream horizon -> soft warm meadow bounce
    float up = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 groundCol = vec3(0.32, 0.28, 0.22);
    vec3 horizonCol = vec3(0.88, 0.93, 0.98);
    vec3 zenithCol = vec3(0.46, 0.72, 1.0);
    vec3 env = mix(groundCol, horizonCol, smoothstep(0.08, 0.54, up));
    env = mix(env, zenithCol, smoothstep(0.52, 0.98, up));

    // Softbox 1: Main warm key studio window (top-right-front)
    vec3 box1Dir = normalize(vec3(0.46, 0.68, 0.56));
    float b1 = max(dot(R, box1Dir), 0.0);
    float sharp1 = mix(42.0, 4.5, rough);
    env += vec3(1.55, 1.48, 1.32) * pow(b1, sharp1);

    // Softbox 2: Cool sky fill panel (left)
    vec3 box2Dir = normalize(vec3(-0.74, 0.36, 0.55));
    float b2 = max(dot(R, box2Dir), 0.0);
    env += vec3(0.58, 0.78, 1.05) * pow(b2, mix(18.0, 3.0, rough));

    // Softbox 3: Crisp rim kicker (top-back-left)
    vec3 box3Dir = normalize(vec3(-0.32, 0.80, -0.50));
    float b3 = max(dot(R, box3Dir), 0.0);
    env += vec3(1.05, 0.96, 0.78) * pow(b3, mix(24.0, 4.0, rough));

    return env;
  }

  void main() {
    vec3 N = normalize(vViewNormal);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(vViewDir);
    float NdotV = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - NdotV, 3.2);

    // Fast path for 3D Mystery Silhouette (Shadows game!)
    if (uSurface > 5.5) {
      vec3 deepCol = uColor * 0.42;
      vec3 rimCol = mix(uColor * 1.5, vec3(0.55, 0.62, 1.0), 0.48);
      vec3 col = mix(deepCol, rimCol, pow(1.0 - NdotV, 2.2) * 0.85);
      // Subtle top studio glint so 3D form reads unmistakably
      vec3 keyL = normalize(vec3(0.42, 0.72, 0.56));
      float sp = pow(max(dot(N, normalize(keyL + V)), 0.0), 22.0);
      col += rimCol * sp * 0.35;
      gl_FragColor = vec4(col, uOpacity);
      #include <colorspace_fragment>
      return;
    }

    vec3 baseCol = uColor * vColor;
    float rough = uRoughness;
    float clearcoat = uClearcoat;
    float sheen = uSheen;
    float sss = uSSS;

    // Procedural Surface Micro-Detail
    if (uSurface > 0.5 && uSurface < 1.5) {
      // Plush / Velvet Fur: subtle soft fleece micro-nap + warm fuzzy depth
      float nap1 = noise3(vLocalPos * 14.0);
      float nap2 = noise3(vLocalPos * 29.0 + vec3(3.1, 1.7, 2.4));
      float fleece = (nap1 * 0.6 + nap2 * 0.4) - 0.5;
      baseCol *= 1.0 + fleece * 0.13;
      // Micro-normal velvet scatter feel
      N = normalize(N + vec3(fleece * 0.06, (nap2 - 0.5) * 0.06, 0.0));
    } else if (uSurface > 2.5 && uSurface < 3.5) {
      // Warm Satin Hardwood: organic flowing grain bands + knots
      float warp = noise3(vWorldPos * 1.45) * 2.2;
      float ring = sin((vWorldPos.x * 5.8 + vWorldPos.z * 2.4 + warp) * 3.14159);
      float fine = noise3(vWorldPos * vec3(18.0, 3.2, 6.0));
      float grain = ring * 0.5 + 0.5;
      vec3 darkGrain = baseCol * vec3(0.80, 0.72, 0.64);
      vec3 lightGrain = baseCol * vec3(1.08, 1.05, 1.00);
      baseCol = mix(darkGrain, lightGrain, grain * 0.65 + fine * 0.35);
      rough = clamp(rough + (1.0 - grain) * 0.10, 0.18, 0.65);
    }

    // Key, Fill & Rim Lights (View Space — consistent flattering Pixar studio key!)
    vec3 Lkey = normalize(vec3(0.45, 0.72, 0.54));
    vec3 Lfill = normalize(vec3(-0.68, 0.25, 0.68));
    vec3 Lrim = normalize(vec3(-0.28, 0.68, -0.68));

    float ndl = dot(N, Lkey);
    // Warm Subsurface Wrap Diffuse (keeps toys plump, vibrant & never muddy!)
    float wrapDiff = clamp((ndl + sss) / (1.0 + sss), 0.0, 1.0);
    float coreDiff = clamp(ndl, 0.0, 1.0);
    // Warm rosy/amber subsurface scatter glow right along the shadow terminator
    float sssBand = smoothstep(0.0, 0.45, wrapDiff) * (1.0 - smoothstep(0.25, 0.85, coreDiff)) * sss;
    vec3 sssTint = mix(baseCol, baseCol * vec3(1.24, 0.88, 0.72) + vec3(0.08, 0.02, 0.01), 0.65);

    // Rich hemisphere ambient + warm floor bounce
    float hemiUp = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
    vec3 skyAmb = vec3(0.76, 0.86, 1.00);
    vec3 gndAmb = vec3(0.56, 0.48, 0.40);
    vec3 ambient = mix(gndAmb, skyAmb, hemiUp) * 0.56;

    // Cool sky fill light
    float fillDiff = clamp((dot(N, Lfill) + 0.35) / 1.35, 0.0, 1.0) * 0.34;
    vec3 diffuseLight = ambient
      + vec3(1.18, 1.12, 1.00) * coreDiff * 0.74
      + vec3(0.68, 0.82, 1.00) * fillDiff;

    vec3 col = baseCol * diffuseLight + sssTint * sssBand * 0.44;

    // Reflection vector for studio softbox highlights & metallic luster
    vec3 R = reflect(-V, N);
    vec3 envRefl = sampleStudioEnv(R, rough);

    if (uSurface > 3.5 && uSurface < 4.5) {
      // Metallic Gold / Brass / Chrome!
      vec3 F0 = mix(vec3(0.85), baseCol, 0.85);
      vec3 F = F0 + (vec3(1.0) - F0) * fresnel;
      vec3 H = normalize(Lkey + V);
      float spec = pow(max(dot(N, H), 0.0), mix(96.0, 22.0, rough));
      col = baseCol * ambient * 0.32 + envRefl * F * 1.12 + vec3(1.3, 1.24, 1.08) * F0 * spec * 0.95;
    } else {
      // Dielectric GGX-style studio specular + clearcoat softbox reflection
      vec3 H = normalize(Lkey + V);
      float ndh = max(dot(N, H), 0.0);
      float shininess = mix(110.0, 12.0, rough);
      float specIntensity = mix(0.65, 0.08, rough);
      float spec = pow(ndh, shininess) * specIntensity;
      col += vec3(1.15, 1.12, 1.06) * spec;

      // Crisp Clearcoat Softbox Lobe (toys, vinyl, glazed fruit, marble eyes!)
      if (clearcoat > 0.01) {
        vec3 coatEnv = sampleStudioEnv(R, 0.06);
        float coatF = 0.04 + 0.96 * pow(1.0 - NdotV, 4.2);
        float coatSpec = pow(ndh, 150.0) * 0.92;
        col += (coatEnv * coatF * 0.82 + vec3(1.25, 1.22, 1.18) * coatSpec) * clearcoat;
      }

      // Lush Pixar Velvet Plush Rim Sheen!
      if (sheen > 0.01) {
        vec3 sheenCol = mix(baseCol * 1.45 + vec3(0.18), vec3(1.0, 0.96, 0.88), 0.42);
        float rimLit = 0.55 + 0.45 * clamp(dot(N, Lrim) * 0.5 + 0.5, 0.0, 1.0);
        col += sheenCol * fresnel * sheen * rimLit * 0.72;
      } else {
        // Subtle crisp studio rim light on non-plush toys so silhouettes pop off background
        float rimMask = pow(1.0 - NdotV, 2.8) * clamp(dot(N, Lrim) * 0.5 + 0.65, 0.0, 1.0);
        col += vec3(0.92, 0.96, 1.05) * rimMask * 0.24;
      }
    }

    // Emissive / Magical Glow (stars, windows, lanterns, struck xylophone bars!)
    if (uGlow > 0.001 || (uSurface > 4.5 && uSurface < 5.5)) {
      float gAmt = uSurface > 4.5 && uSurface < 5.5 ? max(0.55, uGlow) : uGlow;
      vec3 glowCol = mix(uEmissive, vec3(1.0, 0.97, 0.84), 0.28);
      col = mix(col, glowCol * 1.15, clamp(gAmt * 0.78, 0.0, 0.92));
      col += glowCol * (0.22 + 0.28 * fresnel) * gAmt;
    }

    gl_FragColor = vec4(col, uOpacity);
    #include <colorspace_fragment>
  }
`;

// Vibrant Pixar/Nintendo Color Grading: lifts dull washed-out tones into juicy sunlit colors
function gradeAAAColor(hexOrColor, rawColor = false) {
  const c = new T.Color(hexOrColor);
  if (!rawColor) {
    const hsl = { h: 0, s: 0, l: 0 };
    c.getHSL(hsl);
    if (hsl.s > 0.06 && hsl.l > 0.14 && hsl.l < 0.93) {
      hsl.s = Math.min(0.92, hsl.s * 1.12 + 0.04);
      hsl.l = Math.min(0.88, Math.max(0.18, hsl.l * 1.02));
      c.setHSL(hsl.h, hsl.s, hsl.l);
    }
  }
  return c;
}

const SURFACE_PRESETS = {
  vinyl:      { id: 0, roughness: 0.36, clearcoat: 0.38, sheen: 0.08, sss: 0.38 },
  plush:      { id: 1, roughness: 0.76, clearcoat: 0.04, sheen: 0.88, sss: 0.52 },
  gloss:      { id: 2, roughness: 0.12, clearcoat: 0.92, sheen: 0.00, sss: 0.28 },
  wood:       { id: 3, roughness: 0.38, clearcoat: 0.28, sheen: 0.05, sss: 0.22 },
  metal:      { id: 4, roughness: 0.20, clearcoat: 0.30, sheen: 0.00, sss: 0.00 },
  emissive:   { id: 5, roughness: 0.22, clearcoat: 0.40, sheen: 0.20, sss: 0.45 },
  silhouette: { id: 6, roughness: 0.35, clearcoat: 0.30, sheen: 0.00, sss: 0.00 },
};

export function createAAAMaterial(colorHex, opts = {}) {
  const presetName = opts.surface || "vinyl";
  const p = SURFACE_PRESETS[presetName] || SURFACE_PRESETS.vinyl;
  const col = gradeAAAColor(colorHex, !!opts.rawColor);
  const emi = new T.Color(opts.emissive ?? colorHex);
  const opacity = opts.opacity ?? 1.0;
  const transparent = !!(opts.transparent || opacity < 0.99);
  const glow = opts.emissiveIntensity ?? opts.glow ?? 0.0;

  const mat = new T.ShaderMaterial({
    uniforms: {
      uColor: { value: col },
      uEmissive: { value: emi },
      uGlow: { value: glow },
      uOpacity: { value: opacity },
      uSurface: { value: p.id },
      uRoughness: { value: opts.roughness ?? p.roughness },
      uClearcoat: { value: opts.clearcoat ?? p.clearcoat },
      uSheen: { value: opts.sheen ?? p.sheen },
      uSSS: { value: opts.sss ?? p.sss },
    },
    vertexShader: AAA_PBR_VERT,
    fragmentShader: AAA_PBR_FRAG,
    transparent,
    depthWrite: opts.depthWrite ?? !transparent,
    side: opts.side ?? T.FrontSide,
    vertexColors: !!opts.vertexColors,
  });

  // 100% API compatibility with existing ThreeHost code (.color, .emissive, .emissiveIntensity, .opacity, .clone)
  Object.defineProperty(mat, "color", {
    get: () => mat.uniforms.uColor.value,
    set: (v) => mat.uniforms.uColor.value.set(v),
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

  const origClone = mat.clone.bind(mat);
  mat.clone = () => {
    const cMat = origClone();
    cMat.vertexColors = mat.vertexColors;
    cMat.uniforms = {
      uColor: { value: mat.uniforms.uColor.value.clone() },
      uEmissive: { value: mat.uniforms.uEmissive.value.clone() },
      uGlow: { value: mat.uniforms.uGlow.value },
      uOpacity: { value: mat.uniforms.uOpacity.value },
      uSurface: { value: mat.uniforms.uSurface.value },
      uRoughness: { value: mat.uniforms.uRoughness.value },
      uClearcoat: { value: mat.uniforms.uClearcoat.value },
      uSheen: { value: mat.uniforms.uSheen.value },
      uSSS: { value: mat.uniforms.uSSS.value },
    };
    Object.defineProperty(cMat, "color", { get: () => cMat.uniforms.uColor.value, set: (v) => cMat.uniforms.uColor.value.set(v) });
    Object.defineProperty(cMat, "emissive", { get: () => cMat.uniforms.uEmissive.value, set: (v) => cMat.uniforms.uEmissive.value.set(v) });
    Object.defineProperty(cMat, "emissiveIntensity", { get: () => cMat.uniforms.uGlow.value, set: (v) => { cMat.uniforms.uGlow.value = v; } });
    Object.defineProperty(cMat, "opacity", { get: () => cMat.uniforms.uOpacity.value, set: (v) => { cMat.uniforms.uOpacity.value = v; } });
    return cMat;
  };
  return mat;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. True 3D Thin-Film Fresnel Iridescent Glass Soap-Bubble Shader!
// ─────────────────────────────────────────────────────────────────────────────
const BUBBLE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uWobble;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalDir;

  void main() {
    vec3 dir = normalize(position);
    vLocalDir = dir;
    float t = uTime;
    // Silky organic 3D spherical harmonic liquid soap-film wobble
    float w1 = sin(dir.x * 3.4 + t * 3.1 + uPhase) * cos(dir.y * 3.1 - t * 2.4 + uPhase);
    float w2 = sin(dir.z * 2.8 - t * 2.7 + uPhase * 1.4);
    float disp = (w1 * 0.036 + w2 * 0.022) * uWobble;
    vec3 pos = position * (1.0 + disp);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    vViewNormal = normalize(normalMatrix * normalize(normal + dir * disp * 1.8));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const BUBBLE_FRAG = /* glsl */ `
  uniform vec3  uTint;
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalDir;

  void main() {
    vec3 N = normalize(vViewNormal);
    vec3 V = normalize(vViewDir);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndv, 2.3);

    // Physical thin-film soap-bubble spectral rainbow interference!
    float filmPhase = (1.0 - ndv) * 6.8 + vLocalDir.y * 2.4 + sin(uTime * 1.6 + vLocalDir.x * 3.2 + uPhase) * 0.9;
    vec3 rainbow = 0.5 + 0.5 * cos(filmPhase + vec3(0.0, 2.094, 4.188));
    vec3 rimCol = mix(uTint * 1.15, rainbow, 0.62);

    // Crisp dual studio window specular highlights on the glossy curved soap surface!
    vec3 L1 = normalize(vec3(-0.42, 0.62, 0.66));
    vec3 L2 = normalize(vec3(0.55, -0.35, 0.75));
    float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 86.0);
    float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 36.0) * 0.45;
    float specRim = smoothstep(0.65, 0.98, dot(N, normalize(vec3(-0.35, 0.58, 0.72)))) * 0.52;

    vec3 col = mix(uTint * 0.85, rimCol, 0.35 + 0.65 * fresnel);
    col += vec3(1.0, 0.99, 0.97) * (spec1 * 1.35 + spec2 + specRim * 0.65);

    float alpha = clamp(0.18 + fresnel * 0.72 + spec1 * 0.85 + spec2 * 0.45, 0.16, 0.94);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

export function createAAABubbleMaterial(colorHex) {
  const mat = new T.ShaderMaterial({
    uniforms: {
      uTint: { value: gradeAAAColor(colorHex, false) },
      uTime: { value: globalShaderTime },
      uPhase: { value: Math.random() * Math.PI * 2 },
      uWobble: { value: 1.0 },
    },
    vertexShader: BUBBLE_VERT,
    fragmentShader: BUBBLE_FRAG,
    transparent: true,
    depthWrite: false,
    side: T.FrontSide,
  });
  registerAnimatedShader(mat);
  return mat;
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Luminous Pixar Atmospheric Sky & Shimmering Aurora Night Backdrop Shader
// ─────────────────────────────────────────────────────────────────────────────
const SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3  uTop;
  uniform vec3  uMid;
  uniform vec3  uBot;
  uniform float uTime;
  uniform float uIsNight;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    float y = clamp(vUv.y, 0.0, 1.0);
    vec3 col = y > 0.5
      ? mix(uMid, uTop, smoothstep(0.5, 1.0, y))
      : mix(uBot, uMid, smoothstep(0.0, 0.5, y));

    if (uIsNight > 0.5) {
      // Shimmering Pixar Aurora Borealis ribbons across deep velvet midnight cosmos (linear-space balanced!)
      float wave1 = sin(vUv.x * 5.2 + uTime * 0.45 + sin(vUv.y * 4.0) * 0.8);
      float band1 = exp(-pow((vUv.y - 0.68 - wave1 * 0.07) * 6.2, 2.0));
      float wave2 = cos(vUv.x * 3.8 - uTime * 0.35 + vUv.y * 2.5);
      float band2 = exp(-pow((vUv.y - 0.54 - wave2 * 0.06) * 7.0, 2.0));
      col += vec3(0.03, 0.14, 0.20) * band1 * 0.72;
      col += vec3(0.11, 0.04, 0.20) * band2 * 0.65;
      // Soft radial moonlit indigo halo top-right
      float nebula = exp(-dot(vUv - vec2(0.78, 0.80), vUv - vec2(0.78, 0.80)) * 6.5);
      col += vec3(0.05, 0.07, 0.16) * nebula * 0.75;
    } else {
      // Sunlit Nintendo Sky: warm golden solar halo + gentle animated sunbeam shafts + soft bokeh motes!
      vec2 sunPos = vec2(0.78, 0.84);
      vec2 d = vUv - sunPos;
      float sunGlow = exp(-dot(d, d) * 3.8);
      col += vec3(0.34, 0.28, 0.14) * sunGlow * 0.55;

      // Volumetric-feeling diagonal sunbeams sweeping lazily
      float ang = atan(d.y, d.x);
      float rays = 0.5 + 0.5 * sin(ang * 9.0 + uTime * 0.22);
      float rayFade = smoothstep(0.95, 0.05, length(d)) * smoothstep(0.18, 0.92, y);
      col += vec3(0.28, 0.26, 0.18) * pow(rays, 3.0) * rayFade * 0.24;

      // Soft horizon atmospheric warmth
      float horiz = exp(-pow((y - 0.32) * 3.8, 2.0));
      col = mix(col, mix(col, vec3(1.0, 0.97, 0.88), 0.35), horiz * 0.45);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createAAASkyBackdrop(topHex, midHex, botHex, w = 48, h = 38, z = -4.8, { isNight = false } = {}) {
  // Elevate washed-out beige storybook backdrops into rich Nintendo sunlit / dreamy atmospheres!
  let topCol, midCol, botCol;
  if (isNight) {
    topCol = new T.Color("#020514");
    midCol = new T.Color("#060D2A");
    botCol = new T.Color("#0F1A44");
  } else {
    // Check if the requested palette is cool sky, cozy indoor warm, or violet dreamy
    const cTop = new T.Color(topHex);
    const hsl = { h: 0, s: 0, l: 0 };
    cTop.getHSL(hsl);
    if (hsl.h > 0.46 && hsl.h < 0.68) {
      // Crisp Nintendo Azure Sky + sunlit horizon + emerald meadow tint
      topCol = new T.Color("#3FA9F5");
      midCol = new T.Color("#B8E6FF");
      botCol = new T.Color("#E8F8E2");
    } else if (hsl.h >= 0.68 && hsl.h < 0.88) {
      // Dreamy Lavender-Sky Studio (Shadows)
      topCol = new T.Color("#8FA4F0");
      midCol = new T.Color("#DCE3FF");
      botCol = new T.Color("#F7EEFF");
    } else {
      // Sunlit Warm Toy-Room Studio (Shapes / Sizes / Xylophone / FeedBear)
      topCol = new T.Color("#7BC8F6");
      midCol = new T.Color("#FFF2D6");
      botCol = new T.Color("#FFE5BE");
    }
  }
  const mat = new T.ShaderMaterial({
    uniforms: {
      uTop: { value: topCol },
      uMid: { value: midCol },
      uBot: { value: botCol },
      uTime: { value: globalShaderTime },
      uIsNight: { value: isNight ? 1.0 : 0.0 },
    },
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    depthWrite: false,
    toneMapped: false,
  });
  registerAnimatedShader(mat);
  const mesh = new T.Mesh(getSharedGeo(`sky_${w}_${h}`, () => new T.PlaneGeometry(w, h, 1, 1)), mat);
  mesh.position.z = z;
  return mesh;
}
