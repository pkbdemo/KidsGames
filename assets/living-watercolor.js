/**
 * KidsGames v9.0 — Living Watercolor Shader & Facial Expression Engine
 *
 * Mobile-hardened (WebGL2 mediump-safe, zero ShadowMap, normal alpha blending,
 * zero extra texture memory per character) GLSL vertex micro-deformation +
 * pixel-locked procedural watercolor facial expressions (blinking, happy ^ ^ eyes,
 * pointer gaze tracking, rosy cheek blush, animated talking/chewing, sparkle glints)
 * + floating watercolor emote stickers.
 */

let T = null;
const sharedPlaneCache = new Map();
const activeLiving = new Set();
let emoteAtlasTex = null;
let emoteQuadGeo = null;
let emotePool = [];
let emoteActive = [];
let emoteScene = null;
let globalTime = 0;

// Pointer state in NDC (-1..1) and approximate worldXY for gaze tracking
const pointerState = {
  ndcX: 0,
  ndcY: 0,
  active: false,
  lastMoveAt: 0,
};

// ─────────────────────────────────────────────────────────────────────────────
// 1. Bespoke Per-Asset Deformation & Pixel-Verified Facial Landmark Profiles
//    Coordinates are in exact dc() 256×256 standee UV space:
//      u: 0 (left) -> 1 (right), v: 0 (bottom) -> 1 (top)
// ─────────────────────────────────────────────────────────────────────────────
// Archetypes:
//   0 = animal (breathing + neck head sway + dual localized zones + jelly + lean)
//   1 = foliage (root-locked wind sway + multi-wave leaf rustle)
//   2 = prop (plump bounce + top-stem/lid anticipation wiggle + lean)
//   3 = radiant (radial sunbeams / soap-bubble membrane wobble / moon dream float)
//   4 = silhouette (subtle mysterious living sway)

const DEFAULT_FACE = {
  hasFace: 0,
  alreadyHappy: 0,
  eyeL: [0.44, 0.68, 0.02, 0.02],
  eyeR: [0.58, 0.68, 0.02, 0.02],
  furL: [0.95, 0.85, 0.72],
  furR: [0.95, 0.85, 0.72],
  cheekL: [0.40, 0.63],
  cheekR: [0.62, 0.63],
  cheekRSize: 0.042,
  mouth: [0.50, 0.60, 0.028, 0.0], // x, y, radius, openStyle (0=cute smile/o, 1=already open mouth pulse)
  eyeTilt: 0.0,
  isBubbleFace: 0,
};

const ASSET_PROFILES = {
  bear: {
    archetype: 0,
    breathAmp: 0.032,
    breathRate: 2.35,
    swayAmp: 0.026,
    // Zone A: left & right round bear ears wiggle; Zone B: gentle ribbon/paw sway
    zoneA: [0.36, 0.85, 0.16, 1.0],
    zoneB: [0.70, 0.85, 0.16, 1.0],
    zoneAmpA: [0.016, 0.020, 3.1],
    zoneAmpB: [-0.016, 0.020, 3.4],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.443, 0.688, 0.019, 0.021],
      eyeR: [0.585, 0.687, 0.019, 0.021],
      furL: [0.96, 0.84, 0.65],
      furR: [0.96, 0.82, 0.62],
      cheekL: [0.402, 0.642],
      cheekR: [0.625, 0.642],
      cheekRSize: 0.048,
      mouth: [0.506, 0.606, 0.032, 0.0],
      eyeTilt: 0.0,
    },
  },
  bear_open: {
    archetype: 0,
    breathAmp: 0.042,
    breathRate: 3.1,
    swayAmp: 0.032,
    zoneA: [0.28, 0.80, 0.16, 1.0],
    zoneB: [0.57, 0.87, 0.16, 1.0],
    zoneAmpA: [0.022, 0.024, 4.2],
    zoneAmpB: [-0.022, 0.024, 4.6],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.430, 0.679, 0.019, 0.021],
      eyeR: [0.561, 0.713, 0.017, 0.020],
      furL: [0.93, 0.78, 0.57],
      furR: [0.95, 0.81, 0.63],
      cheekL: [0.382, 0.622],
      cheekR: [0.600, 0.668],
      cheekRSize: 0.050,
      mouth: [0.515, 0.598, 0.042, 1.0],
      eyeTilt: 0.20,
    },
  },
  bear_happy: {
    archetype: 0,
    breathAmp: 0.044,
    breathRate: 3.6,
    swayAmp: 0.042,
    zoneA: [0.34, 0.82, 0.16, 1.0],
    zoneB: [0.63, 0.88, 0.16, 1.0],
    zoneAmpA: [0.024, 0.026, 5.2],
    zoneAmpB: [-0.024, 0.026, 5.5],
    face: {
      hasFace: 1,
      alreadyHappy: 1,
      eyeL: [0.430, 0.676, 0.022, 0.020],
      eyeR: [0.562, 0.710, 0.022, 0.020],
      furL: [0.95, 0.83, 0.65],
      furR: [0.95, 0.83, 0.65],
      cheekL: [0.382, 0.632],
      cheekR: [0.602, 0.676],
      cheekRSize: 0.054,
      mouth: [0.500, 0.624, 0.028, 0.0],
      eyeTilt: 0.22,
    },
  },
  cat: {
    archetype: 0,
    breathAmp: 0.030,
    breathRate: 2.6,
    swayAmp: 0.028,
    // Zone A: pointy ears twitch; Zone B: curled tail swishes bottom-left!
    zoneA: [0.56, 0.84, 0.22, 1.0],
    zoneB: [0.31, 0.18, 0.18, 2.0],
    zoneAmpA: [0.018, 0.022, 3.8],
    zoneAmpB: [0.042, 0.026, 4.4],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.548, 0.663, 0.033, 0.028],
      eyeR: [0.665, 0.682, 0.027, 0.029],
      furL: [0.97, 0.86, 0.73],
      furR: [0.98, 0.92, 0.85],
      cheekL: [0.515, 0.618],
      cheekR: [0.705, 0.642],
      cheekRSize: 0.044,
      mouth: [0.635, 0.598, 0.022, 0.0],
      eyeTilt: 0.12,
    },
  },
  dog: {
    archetype: 0,
    breathAmp: 0.036,
    breathRate: 3.1,
    swayAmp: 0.032,
    // Zone A: bouncy ears; Zone B: super happy wagging Shiba tail on right!
    zoneA: [0.47, 0.84, 0.21, 1.0],
    zoneB: [0.74, 0.34, 0.19, 2.0],
    zoneAmpA: [0.018, 0.022, 4.0],
    zoneAmpB: [0.056, 0.032, 9.2],
    face: {
      hasFace: 1,
      alreadyHappy: 1,
      eyeL: [0.392, 0.706, 0.024, 0.018],
      eyeR: [0.502, 0.692, 0.024, 0.018],
      furL: [0.96, 0.86, 0.70],
      furR: [0.96, 0.86, 0.70],
      cheekL: [0.355, 0.672],
      cheekR: [0.528, 0.652],
      cheekRSize: 0.046,
      mouth: [0.435, 0.602, 0.038, 1.0],
      eyeTilt: -0.08,
    },
  },
  bunny: {
    archetype: 0,
    breathAmp: 0.032,
    breathRate: 2.8,
    swayAmp: 0.028,
    // Zone A & B: tall adorable floppy bunny ears moving asynchronously!
    zoneA: [0.40, 0.80, 0.20, 1.0],
    zoneB: [0.60, 0.81, 0.20, 1.0],
    zoneAmpA: [0.038, 0.022, 3.6],
    zoneAmpB: [-0.036, 0.024, 4.3],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.463, 0.588, 0.028, 0.030],
      eyeR: [0.606, 0.594, 0.022, 0.029],
      furL: [0.97, 0.91, 0.85],
      furR: [0.98, 0.93, 0.88],
      cheekL: [0.445, 0.536],
      cheekR: [0.620, 0.548],
      cheekRSize: 0.044,
      mouth: [0.556, 0.518, 0.020, 0.0],
      eyeTilt: 0.05,
    },
  },
  duck: {
    archetype: 0,
    breathAmp: 0.034,
    breathRate: 2.9,
    swayAmp: 0.030,
    // Zone A: bouncy head-tuft curl; Zone B: fluttering duckling wing & tail!
    zoneA: [0.54, 0.88, 0.14, 1.0],
    zoneB: [0.36, 0.46, 0.20, 2.0],
    zoneAmpA: [0.026, 0.024, 4.6],
    zoneAmpB: [0.032, 0.038, 5.4],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.560, 0.709, 0.021, 0.021],
      eyeR: [0.697, 0.727, 0.019, 0.022],
      furL: [0.99, 0.90, 0.59],
      furR: [0.99, 0.90, 0.55],
      cheekL: [0.520, 0.656],
      cheekR: [0.708, 0.674],
      cheekRSize: 0.044,
      mouth: [0.655, 0.632, 0.028, 1.0],
      eyeTilt: 0.10,
    },
  },
  frog: {
    archetype: 0,
    breathAmp: 0.038,
    breathRate: 2.5,
    swayAmp: 0.024,
    // Zone A: inflating vocal throat sac! Zone B: playful wide frog eyes subtle bob
    zoneA: [0.55, 0.54, 0.19, 3.0],
    zoneB: [0.55, 0.81, 0.22, 1.0],
    zoneAmpA: [0.036, 0.028, 2.8],
    zoneAmpB: [0.012, 0.016, 2.5],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.422, 0.785, 0.045, 0.045],
      eyeR: [0.673, 0.816, 0.042, 0.042],
      furL: [0.76, 0.86, 0.69],
      furR: [0.81, 0.87, 0.71],
      cheekL: [0.392, 0.680],
      cheekR: [0.720, 0.730],
      cheekRSize: 0.046,
      mouth: [0.550, 0.652, 0.042, 0.0],
      eyeTilt: 0.08,
    },
  },
  cloud: {
    archetype: 2,
    breathAmp: 0.034,
    breathRate: 1.9,
    swayAmp: 0.028,
    zoneA: [0.24, 0.50, 0.22, 3.0],
    zoneB: [0.76, 0.50, 0.22, 3.0],
    zoneAmpA: [0.022, 0.018, 2.1],
    zoneAmpB: [0.022, 0.018, 2.4],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.429, 0.513, 0.016, 0.016],
      eyeR: [0.569, 0.513, 0.016, 0.016],
      furL: [0.93, 0.90, 0.85],
      furR: [0.93, 0.90, 0.85],
      cheekL: [0.372, 0.465],
      cheekR: [0.628, 0.465],
      cheekRSize: 0.044,
      mouth: [0.500, 0.474, 0.026, 0.0],
      eyeTilt: 0.0,
    },
  },
  sun: {
    archetype: 3,
    breathAmp: 0.028,
    breathRate: 2.2,
    swayAmp: 0.022,
    zoneA: [0.50, 0.50, 0.23, 4.0], // inner face radius = 0.23; rays outside ripple!
    zoneB: [0.50, 0.50, 0.42, 0.0],
    zoneAmpA: [0.036, 0.036, 4.2],
    zoneAmpB: [0.0, 0.0, 1.0],
    face: {
      hasFace: 1,
      alreadyHappy: 1,
      eyeL: [0.412, 0.530, 0.032, 0.022],
      eyeR: [0.588, 0.530, 0.032, 0.022],
      furL: [0.99, 0.88, 0.49],
      furR: [0.99, 0.88, 0.49],
      cheekL: [0.372, 0.470],
      cheekR: [0.628, 0.470],
      cheekRSize: 0.052,
      mouth: [0.500, 0.432, 0.034, 0.0],
      eyeTilt: 0.0,
    },
  },
  moon: {
    archetype: 3,
    breathAmp: 0.030,
    breathRate: 1.6,
    swayAmp: 0.032,
    zoneA: [0.50, 0.50, 0.50, 0.0],
    zoneB: [0.50, 0.50, 0.50, 0.0],
    zoneAmpA: [0.014, 0.014, 2.0],
    zoneAmpB: [0.0, 0.0, 1.0],
    face: {
      hasFace: 1,
      alreadyHappy: 1,
      eyeL: [0.39, 0.53, 0.03, 0.02],
      eyeR: [0.48, 0.53, 0.03, 0.02],
      furL: [0.98, 0.86, 0.52],
      furR: [0.98, 0.86, 0.52],
      cheekL: [0.34, 0.47],
      cheekR: [0.53, 0.47],
      cheekRSize: 0.045,
      mouth: [0.44, 0.46, 0.028, 0.0],
      eyeTilt: 0.0,
    },
  },
  bubble: {
    archetype: 3,
    breathAmp: 0.022,
    breathRate: 2.6,
    swayAmp: 0.016,
    zoneA: [0.50, 0.50, 0.44, 5.0], // mode 5 = silky harmonic soap bubble membrane wobble
    zoneB: [0.50, 0.50, 0.44, 0.0],
    zoneAmpA: [0.013, 0.011, 3.2],
    zoneAmpB: [0.0, 0.0, 1.0],
    face: {
      hasFace: 1,
      alreadyHappy: 0,
      eyeL: [0.421, 0.496, 0.023, 0.023],
      eyeR: [0.579, 0.496, 0.023, 0.023],
      furL: [0.96, 0.96, 0.98],
      furR: [0.96, 0.96, 0.98],
      cheekL: [0.368, 0.456],
      cheekR: [0.632, 0.456],
      cheekRSize: 0.056,
      mouth: [0.500, 0.458, 0.030, 0.0],
      eyeTilt: 0.0,
      isBubbleFace: 1,
    },
  },
  bubble_charm: {
    archetype: 3,
    breathAmp: 0.022,
    breathRate: 2.6,
    swayAmp: 0.016,
    zoneA: [0.50, 0.50, 0.44, 5.0],
    zoneB: [0.50, 0.50, 0.44, 0.0],
    zoneAmpA: [0.013, 0.011, 3.2],
    zoneAmpB: [0.0, 0.0, 1.0],
    face: DEFAULT_FACE,
  },
  // Foliage & hiding spots
  bush: {
    archetype: 1,
    breathAmp: 0.026,
    breathRate: 2.1,
    swayAmp: 0.044,
    zoneA: [0.50, 0.72, 0.42, 1.0],
    zoneB: [0.50, 0.48, 0.36, 1.0],
    zoneAmpA: [0.032, 0.018, 3.4],
    zoneAmpB: [-0.022, 0.014, 4.8],
    face: DEFAULT_FACE,
  },
  tree: {
    archetype: 1,
    breathAmp: 0.024,
    breathRate: 1.9,
    swayAmp: 0.042,
    zoneA: [0.50, 0.70, 0.38, 1.0],
    zoneB: [0.30, 0.62, 0.25, 1.0],
    zoneAmpA: [0.034, 0.016, 2.7],
    zoneAmpB: [0.022, 0.014, 3.9],
    face: DEFAULT_FACE,
  },
  mushroom: {
    archetype: 1,
    breathAmp: 0.034,
    breathRate: 2.3,
    swayAmp: 0.036,
    zoneA: [0.50, 0.68, 0.34, 3.0],
    zoneB: [0.50, 0.68, 0.28, 1.0],
    zoneAmpA: [0.020, 0.022, 2.6],
    zoneAmpB: [0.024, 0.010, 3.1],
    face: DEFAULT_FACE,
  },
  barn: {
    archetype: 2,
    breathAmp: 0.030,
    breathRate: 2.2,
    swayAmp: 0.026,
    zoneA: [0.50, 0.76, 0.30, 1.0],
    zoneB: [0.50, 0.42, 0.28, 3.0],
    zoneAmpA: [0.020, 0.024, 3.2],
    zoneAmpB: [0.016, 0.016, 2.8],
    face: DEFAULT_FACE,
  },
  gift: {
    archetype: 2,
    breathAmp: 0.038,
    breathRate: 2.8,
    swayAmp: 0.034,
    zoneA: [0.50, 0.80, 0.26, 1.0],
    zoneB: [0.50, 0.50, 0.30, 3.0],
    zoneAmpA: [0.026, 0.034, 4.2],
    zoneAmpB: [0.020, 0.020, 3.2],
    face: DEFAULT_FACE,
  },
  // Delicious watercolor foods — bouncy, juicy, top leaf/icing flutter!
  strawberry: {
    archetype: 2,
    breathAmp: 0.032,
    breathRate: 2.6,
    swayAmp: 0.026,
    zoneA: [0.52, 0.82, 0.22, 1.0],
    zoneB: [0.50, 0.45, 0.30, 3.0],
    zoneAmpA: [0.030, 0.020, 3.8],
    zoneAmpB: [0.016, 0.016, 2.6],
    face: DEFAULT_FACE,
  },
  apple: {
    archetype: 2,
    breathAmp: 0.030,
    breathRate: 2.4,
    swayAmp: 0.024,
    zoneA: [0.54, 0.84, 0.20, 1.0],
    zoneB: [0.50, 0.46, 0.32, 3.0],
    zoneAmpA: [0.028, 0.018, 3.5],
    zoneAmpB: [0.015, 0.015, 2.4],
    face: DEFAULT_FACE,
  },
  banana: {
    archetype: 2,
    breathAmp: 0.030,
    breathRate: 2.7,
    swayAmp: 0.032,
    zoneA: [0.28, 0.72, 0.24, 1.0],
    zoneB: [0.74, 0.34, 0.24, 1.0],
    zoneAmpA: [0.024, 0.020, 3.4],
    zoneAmpB: [-0.024, 0.020, 3.4],
    face: DEFAULT_FACE,
  },
  watermelon: {
    archetype: 2,
    breathAmp: 0.030,
    breathRate: 2.5,
    swayAmp: 0.028,
    zoneA: [0.50, 0.74, 0.28, 1.0],
    zoneB: [0.50, 0.38, 0.32, 3.0],
    zoneAmpA: [0.022, 0.018, 3.2],
    zoneAmpB: [0.016, 0.016, 2.5],
    face: DEFAULT_FACE,
  },
  cupcake: {
    archetype: 2,
    breathAmp: 0.034,
    breathRate: 2.6,
    swayAmp: 0.028,
    zoneA: [0.50, 0.82, 0.24, 1.0],
    zoneB: [0.50, 0.62, 0.28, 3.0],
    zoneAmpA: [0.026, 0.022, 3.9],
    zoneAmpB: [0.018, 0.016, 2.6],
    face: DEFAULT_FACE,
  },
  cookie: {
    archetype: 2,
    breathAmp: 0.030,
    breathRate: 2.5,
    swayAmp: 0.024,
    zoneA: [0.50, 0.50, 0.38, 3.0],
    zoneB: [0.50, 0.72, 0.24, 1.0],
    zoneAmpA: [0.016, 0.016, 2.8],
    zoneAmpB: [0.016, 0.014, 3.0],
    face: DEFAULT_FACE,
  },
};

function getProfile(key) {
  return ASSET_PROFILES[key] || ASSET_PROFILES.cookie;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Unified Mobile-Safe GLSL Vertex & Fragment Shaders
//    Single program across all standees/bubbles/shadows -> zero shader stutter!
// ─────────────────────────────────────────────────────────────────────────────
const LIVING_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uArchetype;
  uniform float uBreathAmp;
  uniform float uBreathRate;
  uniform float uSwayAmp;
  uniform vec4  uZoneA;
  uniform vec4  uZoneB;
  uniform vec3  uZoneAmpA;
  uniform vec3  uZoneAmpB;
  uniform float uSquish;
  uniform float uExcite;
  uniform vec2  uLean;
  uniform vec2  uPokeUV;
  uniform float uPokeAmt;
  uniform float uTalk;

  varying vec2 vUv;
  varying float vRimWave;

  void main() {
    vUv = uv;
    vRimWave = 0.0;
    vec3 pos = position;
    vec2 size = vec2(1.0); // deformation is scaled relative to local plane coordinates
    float t = uTime;
    float ph = uPhase;
    float exciteBoost = 1.0 + uExcite * 1.45;
    float h = clamp(uv.y, 0.0, 1.0);
    float cx = uv.x - 0.5;
    float cy = uv.y - 0.5;

    // 1. Area-conserving organic breathing + joyful bounce
    float bWave = sin(t * uBreathRate * (1.0 + uExcite * 0.65) + ph);
    float breath = bWave * uBreathAmp * (1.0 + uExcite * 0.55);
    float bellyMask = sin(h * 3.14159);
    float topMask = smoothstep(0.08, 0.92, h);

    if (uArchetype < 0.5) {
      // Archetype 0: Living Animal (bottom-anchored breathing + neck-pivoted head sway)
      pos.x *= 1.0 + breath * (0.45 + 0.85 * bellyMask);
      pos.y += -breath * 0.35 * bellyMask + breath * 0.82 * topMask;
      // Gentle neck-pivoted head curiosity tilt & excited groove
      float headMask = smoothstep(0.42, 0.86, h);
      float sway = sin(t * (1.45 + uExcite * 2.2) + ph * 1.3) * uSwayAmp * exciteBoost;
      pos.x += sway * headMask * 1.6;
      pos.y += -cx * sway * headMask * 0.9;
      // Subtle happy hop rhythm when excited
      if (uExcite > 0.02) {
        float hop = abs(sin(t * 7.8 + ph)) * uExcite * 0.075;
        pos.y += hop * smoothstep(0.05, 0.35, h);
        pos.x *= 1.0 - hop * 0.45;
      }
      // Talking / chewing gentle jaw-cheek pulse
      if (uTalk > 0.01) {
        float chew = sin(t * 17.0 + ph) * uTalk * 0.032;
        float jawMask = exp(-dot(uv - vec2(0.50, 0.60), uv - vec2(0.50, 0.60)) / 0.026);
        pos.y += -abs(chew) * jawMask * 1.4;
        pos.x += sign(cx) * chew * 0.6 * jawMask;
      }
    } else if (uArchetype < 1.5) {
      // Archetype 1: Foliage (wind-swept cantilever sway + layered leaf rustle)
      float rootLock = pow(h, 1.45);
      float wind = sin(t * uBreathRate + ph) * uSwayAmp * exciteBoost;
      float gust = sin(t * 4.3 + uv.x * 5.2 + uv.y * 3.1 + ph) * 0.016 * exciteBoost;
      pos.x += (wind * 1.85 + gust) * rootLock;
      pos.y += (cos(t * 3.2 + uv.x * 6.0 + ph) * 0.014 + breath * 0.5) * rootLock;
      // Rustling anticipation shiver when excited (animal peeking inside!)
      if (uExcite > 0.02) {
        float shiv = sin(t * 24.0 + uv.y * 9.0 + ph) * uExcite * 0.042 * smoothstep(0.15, 0.85, h);
        pos.x += shiv;
      }
    } else if (uArchetype < 2.5) {
      // Archetype 2: Bouncy Prop / Cloud / Food
      pos.x *= 1.0 + breath * (0.6 + 0.6 * bellyMask);
      pos.y += breath * 0.65 * topMask;
      float bob = sin(t * (uBreathRate * 0.85) + ph) * uSwayAmp * exciteBoost;
      pos.x += bob * topMask * 1.25;
      if (uExcite > 0.02) {
        float pop = sin(t * 12.0 + ph) * uExcite * 0.045;
        pos.x *= 1.0 + pop;
        pos.y *= 1.0 - pop * 0.7;
      }
    } else if (uArchetype < 3.5) {
      // Archetype 3: Radiant (Sunbeams / Soap Bubble / Night Moon)
      vec2 rel = uv - vec2(0.5);
      float rad = length(rel);
      float ang = atan(rel.y, rel.x);
      if (uZoneA.w > 4.5) {
        // Soap Bubble harmonic liquid membrane wobble!
        float w3 = sin(ang * 3.0 + t * uZoneAmpA.z + ph) * uZoneAmpA.x;
        float w2 = sin(ang * 2.0 - t * (uZoneAmpA.z * 0.78) + ph * 1.4) * (uZoneAmpA.y * 0.8);
        float w4 = cos(ang * 4.0 + t * 2.2 - ph) * 0.004;
        float rimW = smoothstep(0.08, 0.44, rad);
        float radialPush = (w3 + w2 + w4) * rimW * exciteBoost;
        vec2 dir = rad > 0.001 ? rel / rad : vec2(0.0);
        pos.xy += dir * radialPush * 2.1;
        vRimWave = radialPush * 12.0;
      } else if (uZoneA.w > 3.5) {
        // Sun: outer sunbeams dance radially while center smiling face stays crisp!
        float rayMask = smoothstep(uZoneA.z, uZoneA.z + 0.14, rad);
        float rayPulse = sin(ang * 8.0 + t * uZoneAmpA.z + ph) * uZoneAmpA.x * exciteBoost;
        float rayTwist = cos(ang * 5.0 - t * 2.4 + ph) * 0.022 * exciteBoost;
        vec2 dir = rad > 0.001 ? rel / rad : vec2(0.0);
        vec2 tanDir = vec2(-dir.y, dir.x);
        pos.xy += (dir * rayPulse + tanDir * rayTwist) * rayMask * 2.0;
        pos.xy *= 1.0 + breath * 0.7;
      } else {
        // Night Moon gentle dream-breathe
        pos.x *= 1.0 + breath * 0.85;
        pos.y *= 1.0 - breath * 0.45;
        pos.x += sin(t * 1.2 + ph) * uSwayAmp * topMask;
      }
    } else {
      // Archetype 4: Living Silhouette (subtle inviting sway)
      float sw = sin(t * 1.7 + ph) * 0.022 * topMask;
      pos.x += sw;
      pos.x *= 1.0 + breath * 0.55 * bellyMask;
      pos.y += breath * 0.45 * topMask;
    }

    // 2. Dual Localized Micro-Deformation Zones (Ears, Wagging Tail, Wings, Vocal Sac, Stems)
    if (uArchetype < 2.5) {
      if (uZoneA.w > 0.5) {
        vec2 dA = uv - uZoneA.xy;
        float wA = exp(-dot(dA, dA) / max(0.002, uZoneA.z * uZoneA.z));
        float fA = uZoneAmpA.z * (1.0 + uExcite * 0.75);
        if (uZoneA.w > 2.5) {
          // Mode 3: radial inflate/pulse (frog throat sac, cloud puff)
          float pA = (0.5 + 0.5 * sin(t * fA + ph)) * exciteBoost;
          pos.xy += normalize(dA + vec2(0.0001)) * wA * uZoneAmpA.xy * pA * 2.2;
        } else {
          // Mode 1/2: directional sway/wag/flutter
          float sA = sin(t * fA + ph) * exciteBoost;
          float cA = cos(t * fA * 0.5 + ph) * exciteBoost;
          pos.x += wA * uZoneAmpA.x * sA * 2.4;
          pos.y += wA * uZoneAmpA.y * cA * 1.9;
        }
      }
      if (uZoneB.w > 0.5) {
        vec2 dB = uv - uZoneB.xy;
        float wB = exp(-dot(dB, dB) / max(0.002, uZoneB.z * uZoneB.z));
        float fB = uZoneAmpB.z * (1.0 + uExcite * 0.85);
        if (uZoneB.w > 2.5) {
          float pB = (0.5 + 0.5 * sin(t * fB + ph + 1.1)) * exciteBoost;
          pos.xy += normalize(dB + vec2(0.0001)) * wB * uZoneAmpB.xy * pB * 2.2;
        } else {
          float sB = sin(t * fB + ph + 1.35) * exciteBoost;
          float cB = cos(t * fB * 0.55 + ph + 0.7) * exciteBoost;
          pos.x += wB * uZoneAmpB.x * sB * 2.4;
          pos.y += wB * uZoneAmpB.y * cB * 1.9;
        }
      }
    }

    // 3. Interactive Jelly Squash-and-Stretch Impulse (tap / eat / match / pop)
    float sq = clamp(uSquish, -0.32, 0.32);
    pos.x *= 1.0 + sq;
    pos.y *= 1.0 - sq * 0.82;
    pos.y -= sq * 0.12 * (1.0 - h);

    // 4. Touch / Poke Ripple Wave emanating from poke UV
    if (uPokeAmt > 0.005) {
      vec2 dp = uv - uPokeUV;
      float pd = length(dp);
      float ripple = sin(pd * 26.0 - t * 18.0) * exp(-pd * 5.2) * uPokeAmt * 0.085;
      pos.xy += normalize(dp + vec2(0.0001)) * ripple;
      pos.z += ripple * 0.65;
    }

    // 5. Drag Velocity Inertia Follow-Through Bend!
    float bendW = smoothstep(0.08, 0.96, h);
    pos.x += -uLean.x * bendW * 0.42;
    pos.y += -uLean.y * bendW * 0.24 - abs(uLean.x) * cx * bendW * 0.28;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const LIVING_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uAlphaTest;
  uniform float uIsShadow;
  uniform float uIsBubble;

  // Facial Expression Uniforms (zero extra draw calls, 100% locked to vertex UV!)
  uniform float uHasFace;
  uniform float uAlreadyHappy;
  uniform float uIsBubbleFace;
  uniform vec4  uEyeL;      // (u, v, rx, ry)
  uniform vec4  uEyeR;      // (u, v, rx, ry)
  uniform vec3  uFurL;
  uniform vec3  uFurR;
  uniform vec2  uCheekL;
  uniform vec2  uCheekR;
  uniform float uCheekRSize;
  uniform vec4  uMouth;     // (u, v, radius, openStyle)
  uniform float uEyeTilt;

  // Live Animated Expression Channels
  uniform float uBlink;     // 0 = open, 1 = closed blink
  uniform float uHappy;     // 0 = normal, 1 = joyful crescent ^ ^ eyes
  uniform float uBlush;     // 0..1 extra warm coral-rose cheek blush
  uniform float uTalk;      // 0..1 cute animated singing/chewing mouth
  uniform float uExcite;    // 0..1 sparkle catchlight + warm golden glaze
  uniform vec2  uLook;      // (-1..1, -1..1) gaze offset toward pointer/food!

  varying vec2 vUv;
  varying float vRimWave;

  // Helper: evaluate one living eye (smooth animated eyelid blink OR happy crescent ^ OR twinkling gaze catchlight)
  vec3 applyLivingEye(vec3 col, vec2 uv, vec4 eye, vec3 furCol, float tilt, float blinkAmt, float happyAmt, float exciteAmt, vec2 lookDir, float isBub) {
    // Rotate into eye-local coordinates to match tilted animal heads (cat, bear_open, frog, duck)
    vec2 d = uv - eye.xy;
    float cs = cos(tilt);
    float sn = sin(tilt);
    vec2 rd = vec2(d.x * cs + d.y * sn, -d.x * sn + d.y * cs);
    vec2 lp = rd / max(vec2(0.005), eye.zw * 1.18);
    float r2 = dot(lp, lp);
    if (r2 > 1.85) return col;
    float r = sqrt(r2);

    vec3 inkCol = vec3(0.098, 0.045, 0.023); // warm storybook sepia nib-pen ink (linear)

    // A. Happy Joyful Crescent Eyes (^ ^)
    if (happyAmt > 0.01) {
      float cover = smoothstep(1.18, 0.80, r) * happyAmt;
      vec3 lidCol = isBub > 0.5 ? mix(col, vec3(1.0, 0.96, 0.92), 0.72) : furCol * (1.0 - 0.07 * max(0.0, lp.y));
      col = mix(col, lidCol, cover);
      // Hand-drawn curved happy smile eye: y = 0.34 - 0.68 * x^2
      if (abs(lp.x) < 0.90) {
        float cy = 0.34 - 0.68 * lp.x * lp.x;
        float thick = 0.175 * (1.0 - 0.34 * lp.x * lp.x);
        float lineDist = abs(lp.y - cy);
        float endTaper = smoothstep(0.90, 0.72, abs(lp.x));
        float inkMask = smoothstep(thick + 0.07, thick - 0.02, lineDist) * endTaper * happyAmt;
        col = mix(col, inkCol, inkMask);
      }
      return col;
    }

    // B. Natural Smooth Descending Eyelid Blink (sweeps top -> bottom!)
    if (blinkAmt > 0.01) {
      float cover = smoothstep(1.18, 0.80, r);
      // Eyelid edge descends from lp.y = +1.15 down to -0.18 as blinkAmt goes 0 -> 1
      float edgeY = mix(1.15, -0.18, blinkAmt) + 0.28 * lp.x * lp.x;
      float lidMask = smoothstep(edgeY - 0.14, edgeY + 0.08, lp.y) * cover * smoothstep(0.0, 0.18, blinkAmt);
      vec3 lidCol = isBub > 0.5 ? mix(col, vec3(1.0, 0.96, 0.92), 0.72) : furCol * (1.0 - 0.08 * max(0.0, lp.y));
      col = mix(col, lidCol, lidMask);
      // Crisp sepia lash curve riding along the descending eyelid rim
      if (abs(lp.x) < 0.88) {
        float thick = (0.10 + 0.055 * blinkAmt) * (1.0 - 0.35 * lp.x * lp.x);
        float lineDist = abs(lp.y - edgeY);
        float endTaper = smoothstep(0.88, 0.70, abs(lp.x));
        float lashMask = smoothstep(thick + 0.07, thick - 0.02, lineDist) * endTaper * smoothstep(0.10, 0.35, blinkAmt);
        col = mix(col, inkCol, lashMask);
      }
    }

    // C. Living Eye Catchlight Glint + Pointer Gaze Tracking when eye is open!
    float openAmt = clamp(1.0 - blinkAmt * 1.4, 0.0, 1.0);
    if (openAmt > 0.15 && r < 0.92) {
      // Softly detect dark pupil pixels (in linear space!) so catchlight only shines inside dark iris/pupil
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      float darkIris = smoothstep(0.22, 0.05, lum);
      vec2 glintCenter = vec2(0.18, 0.24) + lookDir * 0.26;
      float gd = length(lp - glintCenter);
      float twinkle = 0.84 + 0.16 * sin(uTime * 5.2 + eye.x * 14.0);
      float glintR = 0.24 + exciteAmt * 0.12;
      float glint = smoothstep(glintR, glintR * 0.22, gd) * darkIris * openAmt * twinkle;
      // Extra tiny secondary sparkle star when excited!
      vec2 glint2 = vec2(-0.22, -0.18) + lookDir * 0.16;
      float g2 = smoothstep(0.18, 0.03, length(lp - glint2)) * darkIris * openAmt * (0.28 + exciteAmt * 0.65);
      col = mix(col, vec3(1.0, 0.98, 0.90), clamp((glint * 0.88 + g2 * 0.72), 0.0, 0.94));
    }

    return col;
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (uAlphaTest > 0.001 && tex.a < uAlphaTest) discard;

    vec3 col = tex.rgb;
    float alpha = tex.a * uOpacity;

    if (uIsShadow < 0.5) {
      // Subtle iridescent watercolor pearl sheen for floating soap bubbles
      if (uIsBubble > 0.5) {
        float rad = length(vUv - vec2(0.5));
        float rim = smoothstep(0.20, 0.44, rad);
        vec3 irid = vec3(
          0.5 + 0.5 * sin(uTime * 1.9 + vUv.x * 5.5 + vRimWave),
          0.5 + 0.5 * sin(uTime * 1.9 + vUv.y * 5.5 + 2.094 + vRimWave),
          0.5 + 0.5 * sin(uTime * 1.9 + (vUv.x - vUv.y) * 4.5 + 4.188)
        );
        col = mix(col, mix(vec3(1.0, 0.98, 0.92), irid * irid, 0.45), rim * 0.18);
      }

      // Facial Expression Layer (100% locked to deformed UV!)
      if (uHasFace > 0.5) {
        if (uAlreadyHappy < 0.5) {
          col = applyLivingEye(col, vUv, uEyeL, uFurL, uEyeTilt, uBlink, uHappy, uExcite, uLook, uIsBubbleFace);
          col = applyLivingEye(col, vUv, uEyeR, uFurR, uEyeTilt, uBlink, uHappy, uExcite, uLook, uIsBubbleFace);
        } else if (uExcite > 0.04 || uHappy > 0.04) {
          float tw = max(uExcite, uHappy * 0.7) * (0.65 + 0.35 * sin(uTime * 8.0));
          float d1 = length((vUv - (uEyeL.xy + vec2(-0.028, 0.020))) / vec2(0.018));
          float d2 = length((vUv - (uEyeR.xy + vec2( 0.028, 0.020))) / vec2(0.018));
          float sp = (smoothstep(1.0, 0.15, d1) + smoothstep(1.0, 0.15, d2)) * tw * 0.42;
          col = mix(col, vec3(1.0, 0.94, 0.62), clamp(sp, 0.0, 0.55));
        }

        // Breathing Rosy Watercolor Cheek Blush Bloom! (linear coral-rose)
        float blushAmt = clamp(0.10 + 0.08 * sin(uTime * 2.6) + uBlush * 0.46 + uHappy * 0.30 + uExcite * 0.24, 0.0, 0.72);
        if (blushAmt > 0.01 && uCheekRSize > 0.005) {
          vec2 cScale = vec2(uCheekRSize, uCheekRSize * 0.74);
          float cL = length((vUv - uCheekL) / cScale);
          float cR = length((vUv - uCheekR) / cScale);
          float cheekMask = smoothstep(1.0, 0.12, cL) + smoothstep(1.0, 0.12, cR);
          vec3 roseWater = vec3(0.91, 0.27, 0.30);
          col = mix(col, roseWater, clamp(cheekMask * blushAmt * 0.42, 0.0, 0.38));
        }

        // Cute Animated Talking / Cheering / Singing Watercolor Mouth ("o / D")
        if (uTalk > 0.04 && uMouth.z > 0.005 && uMouth.w < 0.5) {
          float openPulse = (0.35 + 0.65 * abs(sin(uTime * 12.5))) * uTalk;
          vec2 md = (vUv - (uMouth.xy + vec2(0.0, -0.004 * openPulse))) / vec2(uMouth.z * 0.62, uMouth.z * (0.28 + 0.54 * openPulse));
          float mDist = length(md);
          if (mDist < 1.15) {
            float inside = smoothstep(0.95, 0.68, mDist);
            float rim = smoothstep(1.12, 0.86, mDist) - inside;
            vec3 mouthCol = mix(vec3(0.28, 0.04, 0.05), vec3(0.85, 0.28, 0.32), smoothstep(0.25, -0.75, md.y));
            vec3 inkCol = vec3(0.11, 0.05, 0.025);
            col = mix(col, mouthCol, inside * openPulse * 0.86);
            col = mix(col, inkCol, clamp(rim * openPulse * 0.72, 0.0, 0.72));
          }
        }
      }

      // Warm Excited Sun-Glint Glaze
      if (uExcite > 0.02) {
        float pulse = 0.75 + 0.25 * sin(uTime * 8.5);
        col = mix(col, col * vec3(1.05, 1.03, 0.96) + vec3(0.045, 0.032, 0.010), uExcite * 0.32 * pulse);
      }
    }

    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

// ─────────────────────────────────────────────────────────────────────────────
// 3. Shared Subdivided Geometry & Shader Material Factory
// ─────────────────────────────────────────────────────────────────────────────
export function initLivingEngine(threeApi) {
  T = threeApi;
}

function getSharedPlane(w, h, segX = 12, segY = 12) {
  const key = `${w.toFixed(3)}_${h.toFixed(3)}_${segX}_${segY}`;
  let geo = sharedPlaneCache.get(key);
  if (!geo) {
    geo = new T.PlaneGeometry(w, h, segX, segY);
    geo.userData.keepAlive = true;
    sharedPlaneCache.set(key, geo);
  }
  return geo;
}

function makeUniforms(tex, profile, opts = {}) {
  const f = profile.face || DEFAULT_FACE;
  return {
    uMap: { value: tex },
    uTime: { value: 0 },
    uPhase: { value: opts.phase ?? Math.random() * Math.PI * 2 },
    uArchetype: { value: opts.archetype ?? profile.archetype },
    uBreathAmp: { value: (opts.breathScale ?? 1.0) * profile.breathAmp },
    uBreathRate: { value: (opts.rateScale ?? 1.0) * profile.breathRate },
    uSwayAmp: { value: profile.swayAmp },
    uZoneA: { value: new Float32Array(profile.zoneA) },
    uZoneB: { value: new Float32Array(profile.zoneB) },
    uZoneAmpA: { value: new Float32Array(profile.zoneAmpA) },
    uZoneAmpB: { value: new Float32Array(profile.zoneAmpB) },
    uSquish: { value: 0 },
    uExcite: { value: 0 },
    uLean: { value: new T.Vector2(0, 0) },
    uPokeUV: { value: new T.Vector2(0.5, 0.5) },
    uPokeAmt: { value: 0 },
    uOpacity: { value: opts.opacity ?? 1.0 },
    uAlphaTest: { value: opts.alphaTest ?? 0.03 },
    uIsShadow: { value: opts.isShadow ? 1.0 : 0.0 },
    uIsBubble: { value: opts.isBubble ? 1.0 : 0.0 },
    // Face
    uHasFace: { value: opts.isShadow || opts.noFace ? 0.0 : (f.hasFace || 0) },
    uAlreadyHappy: { value: f.alreadyHappy || 0 },
    uIsBubbleFace: { value: f.isBubbleFace || 0 },
    uEyeL: { value: new Float32Array(f.eyeL) },
    uEyeR: { value: new Float32Array(f.eyeR) },
    uFurL: { value: new T.Color(f.furL[0], f.furL[1], f.furL[2]).convertSRGBToLinear() },
    uFurR: { value: new T.Color(f.furR[0], f.furR[1], f.furR[2]).convertSRGBToLinear() },
    uCheekL: { value: new T.Vector2(f.cheekL[0], f.cheekL[1]) },
    uCheekR: { value: new T.Vector2(f.cheekR[0], f.cheekR[1]) },
    uCheekRSize: { value: f.cheekRSize || 0.044 },
    uMouth: { value: new Float32Array(f.mouth) },
    uEyeTilt: { value: f.eyeTilt || 0 },
    uBlink: { value: 0 },
    uHappy: { value: 0 },
    uBlush: { value: 0 },
    uTalk: { value: 0 },
    uLook: { value: new T.Vector2(0, 0) },
  };
}

function createLivingMaterial(tex, profile, opts = {}) {
  const mat = new T.ShaderMaterial({
    uniforms: makeUniforms(tex, profile, opts),
    vertexShader: LIVING_VERT,
    fragmentShader: LIVING_FRAG,
    transparent: true,
    depthWrite: opts.depthWrite ?? !opts.isShadow,
    toneMapped: false,
    side: T.DoubleSide,
  });
  // Keep `mat.map` getter/setter compatible with existing code like bear's `e.map = a`!
  Object.defineProperty(mat, "map", {
    get: () => mat.uniforms.uMap.value,
    set: (v) => {
      mat.uniforms.uMap.value = v;
      mat.uniformsNeedUpdate = true;
    },
  });
  Object.defineProperty(mat, "opacity", {
    get: () => mat.uniforms.uOpacity.value,
    set: (v) => {
      mat.uniforms.uOpacity.value = v;
      mat.uniformsNeedUpdate = true;
    },
  });
  return mat;
}

function applyProfileToUniforms(u, profile, isShadow, noFace) {
  const f = profile.face || DEFAULT_FACE;
  u.uArchetype.value = profile.archetype;
  u.uBreathAmp.value = profile.breathAmp;
  u.uBreathRate.value = profile.breathRate;
  u.uSwayAmp.value = profile.swayAmp;
  u.uZoneA.value.set(profile.zoneA);
  u.uZoneB.value.set(profile.zoneB);
  u.uZoneAmpA.value.set(profile.zoneAmpA);
  u.uZoneAmpB.value.set(profile.zoneAmpB);
  u.uHasFace.value = isShadow || noFace ? 0.0 : (f.hasFace || 0);
  u.uAlreadyHappy.value = f.alreadyHappy || 0;
  u.uIsBubbleFace.value = f.isBubbleFace || 0;
  u.uEyeL.value.set(f.eyeL);
  u.uEyeR.value.set(f.eyeR);
  u.uFurL.value.setRGB(f.furL[0], f.furL[1], f.furL[2]).convertSRGBToLinear();
  u.uFurR.value.setRGB(f.furR[0], f.furR[1], f.furR[2]).convertSRGBToLinear();
  u.uCheekL.value.set(f.cheekL[0], f.cheekL[1]);
  u.uCheekR.value.set(f.cheekR[0], f.cheekR[1]);
  u.uCheekRSize.value = f.cheekRSize || 0.044;
  u.uMouth.value.set(f.mouth);
  u.uEyeTilt.value = f.eyeTilt || 0;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. Living Standee / Silhouette / Bubble / Moon Builders
// ─────────────────────────────────────────────────────────────────────────────
function createLivingController(group, assetKey, mats, profile, opts = {}) {
  const phase = opts.phase ?? Math.random() * Math.PI * 2;
  const ctrl = {
    group,
    assetKey,
    mats, // [frontMat] or [frontMat, shadowMat]
    profile,
    phase,
    // Spring-damped jelly squish
    squishVal: 0,
    squishVel: 0,
    // Drag follow-through inertia
    prevWorld: new T.Vector3(),
    hasPrevWorld: false,
    leanX: 0,
    leanY: 0,
    leanVelX: 0,
    leanVelY: 0,
    // Expression state machine
    blinkTimer: 1.1 + Math.random() * 3.2,
    blinkProg: -1, // -1 = idle, 0..1 = blinking
    doubleBlinkPending: false,
    happyHold: 0,
    happyVal: 0,
    exciteHold: 0,
    exciteVal: 0,
    blushHold: 0,
    blushVal: 0,
    talkHold: 0,
    talkVal: 0,
    pokeAmt: 0,
    lookX: 0,
    lookY: 0,
    manualLook: null, // optional {x, y} world target (e.g. food in FeedBear!)
    rustleMode: false, // for Peekaboo unrevealed covers

    poke(strength = 1.0, uvX = 0.5, uvY = 0.55) {
      this.squishVel += 2.6 * strength;
      this.pokeAmt = Math.min(1.2, this.pokeAmt + 0.9 * strength);
      this.blushHold = Math.max(this.blushHold, 0.9);
      for (const m of this.mats) {
        m.uniforms.uPokeUV.value.set(uvX, uvY);
      }
    },
    setHappy(duration = 1.4, withTalk = false) {
      this.happyHold = Math.max(this.happyHold, duration);
      this.exciteHold = Math.max(this.exciteHold, duration * 0.9);
      this.blushHold = Math.max(this.blushHold, duration + 0.4);
      if (withTalk) this.talkHold = Math.max(this.talkHold, Math.min(1.1, duration * 0.7));
      this.squishVel += 2.2;
    },
    setExcited(duration = 1.1, withTalk = true) {
      this.exciteHold = Math.max(this.exciteHold, duration);
      this.blushHold = Math.max(this.blushHold, duration * 0.8);
      if (withTalk) this.talkHold = Math.max(this.talkHold, Math.min(0.85, duration * 0.65));
      this.squishVel += 1.65;
    },
    setTalking(duration = 0.75) {
      this.talkHold = Math.max(this.talkHold, duration);
      this.squishVel += 1.0;
    },
    setRustle(enabled) {
      this.rustleMode = !!enabled;
    },
    setManualLook(worldPosOrNull) {
      this.manualLook = worldPosOrNull;
    },
    swapProfile(newKey) {
      this.assetKey = newKey;
      this.profile = getProfile(newKey);
      this.mats.forEach((m, idx) => {
        applyProfileToUniforms(m.uniforms, this.profile, idx > 0, false);
      });
      this.squishVel += 2.1;
    },
  };

  group.userData.living = ctrl;
  activeLiving.add(ctrl);
  return ctrl;
}

export function createLivingStandee(assetKey, scale, { baseSize = 2.02 } = {}, getTexFn) {
  const group = new T.Group();
  const { frontTex, shadowTex } = getTexFn(assetKey);
  const profile = getProfile(assetKey);
  const phase = Math.random() * Math.PI * 2;
  const geo = getSharedPlane(baseSize, baseSize, 12, 12);

  // Subtle size-proportional breathing tempo (smaller critters breathe slightly faster!)
  const rateScale = scale < 0.72 ? 1.24 : scale > 1.15 ? 0.90 : 1.0;

  const shadowMat = createLivingMaterial(shadowTex, profile, {
    phase,
    rateScale,
    isShadow: true,
    alphaTest: 0.0,
    depthWrite: false,
  });
  const shadowMesh = new T.Mesh(geo, shadowMat);
  shadowMesh.position.set(0.045, -0.055, -0.055);
  group.add(shadowMesh);

  const frontMat = createLivingMaterial(frontTex, profile, {
    phase,
    rateScale,
    isShadow: false,
    alphaTest: 0.03,
    depthWrite: true,
  });
  const frontMesh = new T.Mesh(geo, frontMat);
  frontMesh.position.z = 0.025;
  group.add(frontMesh);

  group.scale.setScalar(scale);
  group.userData.standee = {
    frontMesh,
    shadowMesh,
    frontMat,
    shadowMat,
  };
  createLivingController(group, assetKey, [frontMat, shadowMat], profile, { phase });
  return group;
}

export function createLivingSilhouette(assetKey, scale, tex, { baseSize = 2.02 } = {}) {
  const group = new T.Group();
  const profile = { ...getProfile(assetKey), archetype: 4 };
  const phase = Math.random() * Math.PI * 2;
  const geo = getSharedPlane(baseSize, baseSize, 8, 8);
  const mat = createLivingMaterial(tex, profile, {
    phase,
    archetype: 4,
    noFace: true,
    alphaTest: 0.0,
    depthWrite: false,
  });
  const mesh = new T.Mesh(geo, mat);
  group.add(mesh);
  group.scale.setScalar(scale);
  createLivingController(group, assetKey, [mat], profile, { phase });
  return group;
}

export function createLivingBubble(colorHex, radius = 0.75, charmKind = null, getBubbleTexFn, getCharmTexFn) {
  const group = new T.Group();
  const diameter = radius * 2.22;
  const phase = Math.random() * Math.PI * 2;

  if (charmKind) {
    const charmTex = getCharmTexFn(charmKind);
    const charmMat = new T.MeshBasicMaterial({
      map: charmTex,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      side: T.DoubleSide,
    });
    const charmMesh = new T.Mesh(getSharedPlane(radius * 1.15, radius * 1.15, 1, 1), charmMat);
    charmMesh.position.set(0, -radius * 0.04, -0.02);
    group.add(charmMesh);
    group.userData.charm = charmMesh;
  }

  const hasBubbleFace = !charmKind;
  const profile = getProfile(hasBubbleFace ? "bubble" : "bubble_charm");
  const bubTex = getBubbleTexFn(colorHex, hasBubbleFace);
  const geo = getSharedPlane(diameter, diameter, 12, 12);
  const mat = createLivingMaterial(bubTex, profile, {
    phase,
    isBubble: true,
    noFace: !hasBubbleFace,
    alphaTest: 0.0,
    depthWrite: false,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.position.z = 0.04;
  group.add(mesh);
  createLivingController(group, hasBubbleFace ? "bubble" : "bubble_charm", [mat], profile, { phase });
  return group;
}

export function createLivingMoon(moonTex, size = 2.45) {
  const profile = getProfile("moon");
  const phase = Math.random() * Math.PI * 2;
  const geo = getSharedPlane(size, size, 10, 10);
  const mat = createLivingMaterial(moonTex, profile, {
    phase,
    alphaTest: 0.0,
    depthWrite: false,
  });
  const mesh = new T.Mesh(geo, mat);
  createLivingController(mesh, "moon", [mat], profile, { phase });
  return mesh;
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. Floating Hand-Painted Watercolor Emote Stickers (1 shared 256×256 atlas)
//    4 quadrants: 0=heart, 1=sparkle, 2=note, 3=blossom
// ─────────────────────────────────────────────────────────────────────────────
function ensureEmoteAtlas() {
  if (emoteAtlasTex) return emoteAtlasTex;
  const size = 256;
  const half = 128;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  // Quadrant 0 (top-left): Watercolor Rosy Heart
  ctx.save();
  ctx.translate(64, 68);
  const hr = 36;
  ctx.beginPath();
  ctx.moveTo(0, hr * 0.82);
  ctx.bezierCurveTo(-hr * 1.38, -hr * 0.06, -hr * 0.88, -hr * 1.18, 0, -hr * 0.36);
  ctx.bezierCurveTo(hr * 0.88, -hr * 1.18, hr * 1.38, -hr * 0.06, 0, hr * 0.82);
  ctx.closePath();
  const hg = ctx.createRadialGradient(-10, -14, 4, 0, 0, 44);
  hg.addColorStop(0, "#FFF0F4");
  hg.addColorStop(0.55, "#F28FA1");
  hg.addColorStop(1, "#D86378");
  ctx.fillStyle = hg;
  ctx.fill();
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = "#6C4C3A";
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();

  // Quadrant 1 (top-right): Golden Watercolor 4-Point Sparkle + Star
  ctx.save();
  ctx.translate(192, 64);
  const sgGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
  sgGlow.addColorStop(0, "rgba(255, 244, 185, 0.72)");
  sgGlow.addColorStop(0.6, "rgba(252, 218, 118, 0.25)");
  sgGlow.addColorStop(1, "rgba(252, 218, 118, 0)");
  ctx.fillStyle = sgGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? 44 : 15;
    const x = Math.cos(ang) * rad;
    const y = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  const sg = ctx.createRadialGradient(-6, -8, 4, 0, 0, 44);
  sg.addColorStop(0, "#FFFDF0");
  sg.addColorStop(0.55, "#F7D36C");
  sg.addColorStop(1, "#DB9F38");
  ctx.fillStyle = sg;
  ctx.fill();
  ctx.lineWidth = 3.0;
  ctx.strokeStyle = "#705238";
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();

  // Quadrant 2 (bottom-left): Joyful Watercolor Music Note
  ctx.save();
  ctx.translate(58, 196);
  ctx.fillStyle = "#6DA6CA";
  ctx.strokeStyle = "#5B4333";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.ellipse(-10, 18, 17, 13, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, 14);
  ctx.lineTo(4, -34);
  ctx.quadraticCurveTo(30, -28, 26, -6);
  ctx.lineWidth = 7.5;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#5B4333";
  ctx.stroke();
  ctx.lineWidth = 4.2;
  ctx.strokeStyle = "#88BFDF";
  ctx.stroke();
  ctx.restore();

  // Quadrant 3 (bottom-right): Cute Watercolor Blossom
  ctx.save();
  ctx.translate(192, 192);
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const px = Math.cos(a) * 20;
    const py = Math.sin(a) * 20;
    const pg = ctx.createRadialGradient(px - 3, py - 3, 2, px, py, 20);
    pg.addColorStop(0, "#FFF6F8");
    pg.addColorStop(0.65, "#F5B3C4");
    pg.addColorStop(1, "#DC8098");
    ctx.beginPath();
    ctx.ellipse(px, py, 16, 13, a, 0, Math.PI * 2);
    ctx.fillStyle = pg;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#6C4C3A";
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#F5CF64";
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "#6C4C3A";
  ctx.stroke();
  ctx.restore();

  emoteAtlasTex = new T.CanvasTexture(c);
  emoteAtlasTex.colorSpace = T.SRGBColorSpace;
  emoteAtlasTex.generateMipmaps = false;
  emoteAtlasTex.minFilter = T.LinearFilter;
  emoteAtlasTex.magFilter = T.LinearFilter;
  emoteAtlasTex.needsUpdate = true;
  emoteAtlasTex.userData.keepAlive = true;
  return emoteAtlasTex;
}

const EMOTE_UVS = {
  heart: [0, 0.5, 0.5, 1.0],
  sparkle: [0.5, 0.5, 1.0, 1.0],
  note: [0, 0.0, 0.5, 0.5],
  blossom: [0.5, 0.0, 1.0, 0.5],
};

function getEmoteGeo(kind) {
  if (!emoteQuadGeo) emoteQuadGeo = {};
  if (emoteQuadGeo[kind]) return emoteQuadGeo[kind];
  const g = new T.PlaneGeometry(0.64, 0.64, 1, 1);
  const [u0, v0, u1, v1] = EMOTE_UVS[kind] || EMOTE_UVS.heart;
  const uv = g.attributes.uv;
  uv.setXY(0, u0, v1);
  uv.setXY(1, u1, v1);
  uv.setXY(2, u0, v0);
  uv.setXY(3, u1, v0);
  uv.needsUpdate = true;
  g.userData.keepAlive = true;
  emoteQuadGeo[kind] = g;
  return g;
}

export function spawnLivingEmote(scene, x, y, z = 0.85, kind = "heart", { count = 1, scale = 1.0, spread = 0.55 } = {}) {
  if (!T || !scene) return;
  if (emoteScene !== scene) {
    // Switch scene cleanly
    emotePool = [];
    emoteActive = [];
    emoteScene = scene;
  }
  const tex = ensureEmoteAtlas();
  const kinds = Array.isArray(kind) ? kind : [kind];
  for (let i = 0; i < count; i++) {
    const k = kinds[i % kinds.length];
    let item = emotePool.pop();
    if (!item) {
      const mat = new T.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        side: T.DoubleSide,
      });
      const mesh = new T.Mesh(getEmoteGeo(k), mat);
      mesh.renderOrder = 30;
      scene.add(mesh);
      item = { mesh, mat, vx: 0, vy: 0, life: 0, maxLife: 1, baseScale: 1, phase: 0 };
    } else {
      item.mesh.geometry = getEmoteGeo(k);
      if (item.mesh.parent !== scene) scene.add(item.mesh);
    }
    const ox = (Math.random() - 0.5) * spread * 2;
    const oy = (Math.random() - 0.25) * spread;
    item.mesh.position.set(x + ox, y + oy, z);
    item.mesh.rotation.set(0, 0, (Math.random() - 0.5) * 0.35);
    item.mesh.scale.setScalar(0.01);
    item.mesh.visible = true;
    item.mat.opacity = 1;
    item.vx = (Math.random() - 0.5) * 0.75 + ox * 0.45;
    item.vy = 1.15 + Math.random() * 0.75;
    item.life = 0;
    item.maxLife = 0.85 + Math.random() * 0.38;
    item.baseScale = scale * (0.85 + Math.random() * 0.32);
    item.phase = Math.random() * Math.PI * 2;
    emoteActive.push(item);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. Scene-Wide Living Helpers (Trigger Reactions by Group or World Position)
// ─────────────────────────────────────────────────────────────────────────────
export function findLivingController(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData.living) return cur.userData.living;
    cur = cur.parent;
  }
  // Search immediate children if wrapper group was passed
  if (obj && obj.children) {
    for (const ch of obj.children) {
      if (ch.userData && ch.userData.living) return ch.userData.living;
    }
  }
  return null;
}

export function triggerLivingHappy(obj, scene, { duration = 1.5, emotes = ["heart", "sparkle"], count = 2 } = {}) {
  const ctrl = findLivingController(obj);
  if (!ctrl) return;
  ctrl.setHappy(duration, true);
  if (scene) {
    const wp = new T.Vector3();
    ctrl.group.getWorldPosition(wp);
    spawnLivingEmote(scene, wp.x, wp.y + 0.95, Math.max(0.85, wp.z + 0.35), emotes, { count, scale: 1.05 });
  }
}

export function triggerLivingExcited(obj, scene, { duration = 1.1, emotes = ["sparkle"], count = 1 } = {}) {
  const ctrl = findLivingController(obj);
  if (!ctrl) return;
  ctrl.setExcited(duration, true);
  if (scene && count > 0) {
    const wp = new T.Vector3();
    ctrl.group.getWorldPosition(wp);
    spawnLivingEmote(scene, wp.x + 0.35, wp.y + 0.85, Math.max(0.85, wp.z + 0.35), emotes, { count, scale: 0.92 });
  }
}

export function setLivingPointerNDC(ndcX, ndcY) {
  pointerState.ndcX = Math.max(-1, Math.min(1, ndcX));
  pointerState.ndcY = Math.max(-1, Math.min(1, ndcY));
  pointerState.active = true;
  pointerState.lastMoveAt = performance.now();
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. Per-Frame Global Living Update (called once per frame in ThreeHost._loop!)
// ─────────────────────────────────────────────────────────────────────────────
const tmpWorld = { x: 0, y: 0, z: 0 };
let scratchVec = null;
let scratchProj = null;

export function updateLivingEngine(dt, camera = null) {
  if (!T) return;
  const clampedDt = Math.min(0.05, Math.max(0.001, dt));
  // Wrap time cleanly every 200*PI to keep WebGL mediump sin() razor-sharp forever
  globalTime = (globalTime + clampedDt) % 628.31853;
  if (!scratchVec) {
    scratchVec = new T.Vector3();
    scratchProj = new T.Vector3();
  }
  const pointerFresh = pointerState.active && (performance.now() - pointerState.lastMoveAt) < 4200;

  for (const ctrl of activeLiving) {
    const grp = ctrl.group;
    // Auto-prune if detached from any scene or parent chain broken (except temporarily hidden Peekaboo covers)
    if (!grp) {
      activeLiving.delete(ctrl);
      continue;
    }

    // 1. Automatic world-velocity drag follow-through bend!
    grp.getWorldPosition(scratchVec);
    if (ctrl.hasPrevWorld && grp.visible) {
      const vx = (scratchVec.x - ctrl.prevWorld.x) / clampedDt;
      const vy = (scratchVec.y - ctrl.prevWorld.y) / clampedDt;
      // Ignore teleports (> 35 units/s)
      if (Math.hypot(vx, vy) < 35) {
        const targetLeanX = Math.max(-1.0, Math.min(1.0, vx * 0.11));
        const targetLeanY = Math.max(-0.8, Math.min(0.8, vy * 0.08));
        const k = 150;
        const damp = Math.exp(-14 * clampedDt);
        ctrl.leanVelX = (ctrl.leanVelX + (targetLeanX - ctrl.leanX) * k * clampedDt) * damp;
        ctrl.leanVelY = (ctrl.leanVelY + (targetLeanY - ctrl.leanY) * k * clampedDt) * damp;
        ctrl.leanX += ctrl.leanVelX * clampedDt;
        ctrl.leanY += ctrl.leanVelY * clampedDt;
      }
    }
    ctrl.prevWorld.copy(scratchVec);
    ctrl.hasPrevWorld = true;

    // 2. Spring-damped jelly squish
    const sqForce = -ctrl.squishVal * 260;
    ctrl.squishVel = (ctrl.squishVel + sqForce * clampedDt) * Math.exp(-11.5 * clampedDt);
    ctrl.squishVal += ctrl.squishVel * clampedDt;
    if (Math.abs(ctrl.squishVal) < 0.0005 && Math.abs(ctrl.squishVel) < 0.0005) {
      ctrl.squishVal = 0;
      ctrl.squishVel = 0;
    }

    // 3. Poke ripple decay
    ctrl.pokeAmt = Math.max(0, ctrl.pokeAmt - clampedDt * 2.4);

    // 4. Smooth Expression Timers & Curves
    if (ctrl.happyHold > 0) ctrl.happyHold = Math.max(0, ctrl.happyHold - clampedDt);
    const happyTarget = ctrl.happyHold > 0 ? 1.0 : 0.0;
    ctrl.happyVal += (happyTarget - ctrl.happyVal) * Math.min(1, clampedDt * 12);

    if (ctrl.exciteHold > 0) ctrl.exciteHold = Math.max(0, ctrl.exciteHold - clampedDt);
    const rustlePulse = ctrl.rustleMode
      ? Math.max(0, Math.sin(globalTime * 2.1 + ctrl.phase) - 0.58) * 1.9
      : 0;
    const exciteTarget = Math.min(1.0, (ctrl.exciteHold > 0 ? 1.0 : 0.0) + rustlePulse);
    ctrl.exciteVal += (exciteTarget - ctrl.exciteVal) * Math.min(1, clampedDt * 9);

    if (ctrl.blushHold > 0) ctrl.blushHold = Math.max(0, ctrl.blushHold - clampedDt);
    const blushTarget = ctrl.blushHold > 0 ? 1.0 : 0.0;
    ctrl.blushVal += (blushTarget - ctrl.blushVal) * Math.min(1, clampedDt * 7);

    if (ctrl.talkHold > 0) ctrl.talkHold = Math.max(0, ctrl.talkHold - clampedDt);
    const talkTarget = ctrl.talkHold > 0 ? 1.0 : 0.0;
    ctrl.talkVal += (talkTarget - ctrl.talkVal) * Math.min(1, clampedDt * 14);

    // 5. Natural Human-Like Random Eyelid Blinking (with cute occasional double-blink!)
    let blinkAmt = 0;
    if (ctrl.profile.face && ctrl.profile.face.hasFace && !ctrl.profile.face.alreadyHappy && ctrl.happyVal < 0.25) {
      if (ctrl.blinkProg >= 0) {
        ctrl.blinkProg += clampedDt / 0.165; // crisp 165ms natural blink
        if (ctrl.blinkProg >= 1.0) {
          ctrl.blinkProg = -1;
          if (ctrl.doubleBlinkPending) {
            ctrl.doubleBlinkPending = false;
            ctrl.blinkTimer = 0.11;
          } else {
            ctrl.blinkTimer = 2.4 + Math.random() * 3.4;
          }
        } else {
          // Asymmetric fast-close, gentle-open curve
          const p = ctrl.blinkProg;
          blinkAmt = p < 0.42 ? Math.sin((p / 0.42) * Math.PI * 0.5) : Math.cos(((p - 0.42) / 0.58) * Math.PI * 0.5);
        }
      } else {
        ctrl.blinkTimer -= clampedDt;
        if (ctrl.blinkTimer <= 0) {
          ctrl.blinkProg = 0;
          ctrl.doubleBlinkPending = Math.random() < 0.24;
        }
      }
    }

    // 6. Live Eye Gaze Tracking (eyes subtly look toward dragged food / child's finger!)
    let targetLookX = Math.sin(globalTime * 0.85 + ctrl.phase) * 0.22;
    let targetLookY = Math.cos(globalTime * 0.65 + ctrl.phase) * 0.14;
    if (ctrl.manualLook) {
      const dx = ctrl.manualLook.x - scratchVec.x;
      const dy = ctrl.manualLook.y - scratchVec.y;
      targetLookX = Math.max(-1, Math.min(1, dx * 0.35));
      targetLookY = Math.max(-1, Math.min(1, dy * 0.35));
    } else if (pointerFresh && camera) {
      scratchProj.copy(scratchVec).project(camera);
      const dx = pointerState.ndcX - scratchProj.x;
      const dy = pointerState.ndcY - scratchProj.y;
      targetLookX = Math.max(-1, Math.min(1, dx * 1.45));
      targetLookY = Math.max(-1, Math.min(1, dy * 1.45));
    }
    ctrl.lookX += (targetLookX - ctrl.lookX) * Math.min(1, clampedDt * 8.5);
    ctrl.lookY += (targetLookY - ctrl.lookY) * Math.min(1, clampedDt * 8.5);

    // 7. Push Uniforms to Front & Shadow Materials in Lockstep
    for (let i = 0; i < ctrl.mats.length; i++) {
      const u = ctrl.mats[i].uniforms;
      u.uTime.value = globalTime;
      u.uSquish.value = ctrl.squishVal;
      u.uExcite.value = ctrl.exciteVal;
      u.uLean.value.set(ctrl.leanX, ctrl.leanY);
      u.uPokeAmt.value = ctrl.pokeAmt;
      u.uTalk.value = ctrl.talkVal;
      if (i === 0) {
        u.uBlink.value = blinkAmt;
        u.uHappy.value = ctrl.happyVal;
        u.uBlush.value = ctrl.blushVal;
        u.uLook.value.set(ctrl.lookX, ctrl.lookY);
      }
    }
  }

  // 8. Update Floating Watercolor Emote Stickers
  for (let i = emoteActive.length - 1; i >= 0; i--) {
    const it = emoteActive[i];
    it.life += clampedDt;
    const p = it.life / it.maxLife;
    if (p >= 1) {
      it.mesh.visible = false;
      emoteActive.splice(i, 1);
      emotePool.push(it);
      continue;
    }
    it.mesh.position.x += (it.vx + Math.sin(globalTime * 5.2 + it.phase) * 0.42) * clampedDt;
    it.mesh.position.y += it.vy * clampedDt;
    it.vy *= Math.pow(0.96, clampedDt * 60);
    it.mesh.rotation.z = Math.sin(globalTime * 6.0 + it.phase) * 0.18;
    // Elastic pop-in -> gentle float -> soft fade-out
    const popScale = p < 0.18 ? Math.sin((p / 0.18) * Math.PI * 0.65) * 1.18 : 1.0 + (p - 0.18) * 0.14;
    it.mesh.scale.setScalar(Math.max(0.01, it.baseScale * popScale));
    it.mat.opacity = p < 0.62 ? 1.0 : Math.max(0, 1.0 - (p - 0.62) / 0.38);
  }
}

export function unregisterLiving(ctrl) {
  if (ctrl) activeLiving.delete(ctrl);
}

export function clearLivingScene() {
  activeLiving.clear();
  for (const it of emoteActive) {
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.mat.dispose();
  }
  for (const it of emotePool) {
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.mat.dispose();
  }
  emoteActive = [];
  emotePool = [];
  emoteScene = null;
}

export function disposeLivingShared() {
  clearLivingScene();
  for (const geo of sharedPlaneCache.values()) {
    try { geo.dispose(); } catch {}
  }
  sharedPlaneCache.clear();
  if (emoteAtlasTex) {
    try { emoteAtlasTex.dispose(); } catch {}
    emoteAtlasTex = null;
  }
  if (emoteQuadGeo) {
    for (const g of Object.values(emoteQuadGeo)) {
      try { g.dispose(); } catch {}
    }
    emoteQuadGeo = null;
  }
}
