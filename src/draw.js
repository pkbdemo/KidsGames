// All artwork is drawn procedurally on Canvas 2D: flat, matte picture-book
// shapes with soft shading. No image assets are needed.

import { TAU, clamp, lerp, mulberry32 } from './util.js';

/* ------------------------------------------------------------------ */
/* Palettes: morning → noon → sunset → night                           */
/* ------------------------------------------------------------------ */

const BASE = {
  eye: '#2E2A3A', cheek: '#FF9DAA',
  duck: '#FFD94A', duckShade: '#F5B935', beak: '#FF9234',
  mom: '#FFFBF2', momShade: '#EADFCF', ribbon: '#FF7E8B',
};

export const PALETTES = [
  { // morning
    ...BASE,
    skyTop: '#A8DCEB', skyBot: '#FFF1D6', sun: '#FFD873', sunGlow: '#FFF3C4',
    hillFar: '#BFDCC7', hillNear: '#94C9A0', tree: '#6FB07E', treeTrunk: '#9C7A5B',
    bank: '#86BF79', bankDark: '#6AA562',
    waterTop: '#A6DBDC', waterBot: '#4C9EB0', waterHi: '#FFFFFF',
    reed: '#5E9F5C', reedDark: '#437F48', cattail: '#9B6A44',
    leaf: '#62B370', leafDark: '#469457',
    rock: '#BDB5A8', rockDark: '#988F83', rockHi: '#DCD6CA', moss: '#8DBB6A',
    bush: '#5DA765', bushDark: '#468C50', berry: '#FF7E8B',
    cloud: '#FFFFFF', ui: '#FFFBF2',
    sunX: 0.2, sunY: 0.58, moon: 0, stars: 0, fireflies: 0, cloudA: 0.95, waveA: 0.55,
  },
  { // noon
    ...BASE,
    skyTop: '#6EC6EA', skyBot: '#D3F0F7', sun: '#FFE07A', sunGlow: '#FFF8D8',
    hillFar: '#A9D6B6', hillNear: '#7EC28C', tree: '#5AA76B', treeTrunk: '#93714F',
    bank: '#77BA69', bankDark: '#5E9F56',
    waterTop: '#8CD3E0', waterBot: '#3B8FB5', waterHi: '#FFFFFF',
    reed: '#58A05A', reedDark: '#3E7F47', cattail: '#93613F',
    leaf: '#5AB26B', leafDark: '#3F9254',
    rock: '#C2BBAE', rockDark: '#9B9286', rockHi: '#E2DDD2', moss: '#86BC62',
    bush: '#56A560', bushDark: '#3F8A4C', berry: '#FF6F86',
    cloud: '#FFFFFF', ui: '#FFFBF2',
    sunX: 0.7, sunY: 0.36, moon: 0, stars: 0, fireflies: 0, cloudA: 1, waveA: 0.6,
  },
  { // sunset
    ...BASE,
    duck: '#FFD050', duckShade: '#F0A93A', beak: '#FF8A3A', mom: '#FFF1E6', momShade: '#E6CCC2',
    skyTop: '#7C79C2', skyBot: '#FFC08A', sun: '#FF9E6B', sunGlow: '#FFD2A8',
    hillFar: '#B48BB5', hillNear: '#8C76A8', tree: '#6C6A9A', treeTrunk: '#6E5574',
    bank: '#7F8E77', bankDark: '#68796A',
    waterTop: '#F2B9A4', waterBot: '#5F6AA3', waterHi: '#FFE6D0',
    reed: '#557A62', reedDark: '#3F5E52', cattail: '#7E5540',
    leaf: '#5F9467', leafDark: '#47775A',
    rock: '#A897A0', rockDark: '#857382', rockHi: '#C8B6BA', moss: '#7F9A6B',
    bush: '#4F8460', bushDark: '#3D6A53', berry: '#FF8A8A',
    cloud: '#FFD9C9', ui: '#FFF4EC',
    sunX: 0.7, sunY: 0.86, moon: 0, stars: 0.25, fireflies: 0.15, cloudA: 0.85, waveA: 0.45,
  },
  { // night
    ...BASE,
    duck: '#FFD54F', duckShade: '#E3AE3C', beak: '#FF9440', mom: '#F4F1EA', momShade: '#C9C6D6',
    cheek: '#F08FA5',
    skyTop: '#18204A', skyBot: '#3A4C86', sun: '#FFF5CF', sunGlow: '#8E9BD0',
    hillFar: '#2F3D6E', hillNear: '#253360', tree: '#203057', treeTrunk: '#1C2448',
    bank: '#2D4A5A', bankDark: '#243F50',
    waterTop: '#3C5C92', waterBot: '#16234A', waterHi: '#BFD0FF',
    reed: '#2F5D5A', reedDark: '#244A4A', cattail: '#4D4048',
    leaf: '#346B60', leafDark: '#28554F',
    rock: '#5D6787', rockDark: '#4A5372', rockHi: '#7E89A8', moss: '#3F6A5E',
    bush: '#2E5C55', bushDark: '#244A48', berry: '#E07A9A',
    cloud: '#4A5A8E', ui: '#F4F1EA',
    sunX: 0.7, sunY: 0.4, moon: 1, stars: 1, fireflies: 1, cloudA: 0.55, waveA: 0.35,
  },
];

const rgbCache = new Map();
function rgbOf(hex) {
  let v = rgbCache.get(hex);
  if (!v) {
    const n = parseInt(hex.slice(1), 16);
    v = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache.set(hex, v);
  }
  return v;
}

export function mixPalette(a, b, t) {
  if (t <= 0) return a;
  if (t >= 1) return b;
  const out = {};
  for (const k in a) {
    const va = a[k];
    const vb = b[k];
    if (typeof va === 'number') {
      out[k] = va + (vb - va) * t;
    } else {
      const ca = rgbOf(va);
      const cb = rgbOf(vb);
      out[k] = `rgb(${Math.round(ca[0] + (cb[0] - ca[0]) * t)},${Math.round(ca[1] + (cb[1] - ca[1]) * t)},${Math.round(ca[2] + (cb[2] - ca[2]) * t)})`;
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Scenery (generated once per layout with a fixed seed)               */
/* ------------------------------------------------------------------ */

export function makeScenery(L) {
  const r = mulberry32(20261218);
  const { W, S, horizonY } = L;
  const far = [];
  const near = [];
  const a1 = r() * TAU, a2 = r() * TAU, a3 = r() * TAU;
  const n = 48;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = W * u;
    far.push([x, horizonY - S * 0.13 - Math.sin(u * 5.2 + a1) * S * 0.035 - Math.sin(u * 11 + a2) * S * 0.012]);
    near.push([x, horizonY - S * 0.055 - Math.sin(u * 3.4 + a3) * S * 0.028 - Math.sin(u * 8.3 + a1) * S * 0.01]);
  }
  const nearAt = (x) => {
    const f = clamp(x / W, 0, 1) * n;
    const i = Math.min(n - 1, Math.floor(f));
    return lerp(near[i][1], near[i + 1][1], f - i);
  };
  const trees = [];
  const treeCount = Math.max(3, Math.round(W / 260));
  for (let i = 0; i < treeCount; i++) {
    const x = W * ((i + 0.2 + r() * 0.6) / treeCount);
    trees.push({ x, y: nearAt(x) + S * 0.01, s: S * (0.028 + r() * 0.018) });
  }
  const stars = [];
  for (let i = 0; i < 46; i++) stars.push({ u: r(), v: r() * 0.85, s: 0.6 + r() * 1.4, ph: r() * TAU });
  const clouds = [];
  for (let i = 0; i < 3; i++) clouds.push({ u: (i + r() * 0.6) / 3, v: 0.18 + r() * 0.4, s: 0.75 + r() * 0.5, sp: 5 + r() * 7 });
  const waves = [];
  for (let i = 0; i < 18; i++) waves.push({ u: r(), v: 0.04 + r() * 0.92, len: 0.5 + r(), ph: r() * TAU });
  const flies = [];
  for (let i = 0; i < 14; i++) flies.push({ u: r(), v: r(), ph: r() * TAU });
  const flowers = [];
  for (let i = 0; i < Math.round(W / 22); i++) flowers.push({ u: r(), v: 0.2 + r() * 0.6, c: r() < 0.55 ? 0 : 1 });
  return { far, near, trees, stars, clouds, waves, flies, flowers };
}

function hillPath(ctx, pts, bottom) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], bottom);
  ctx.lineTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last[0], last[1]);
  ctx.lineTo(last[0], bottom);
  ctx.closePath();
}

export function sunPos(L, P) {
  return { x: L.W * P.sunX, y: L.horizonY * P.sunY, r: L.sunR };
}

export function drawBackground(ctx, L, P, t, sc, sunFx) {
  const { W, H, S, horizonY, waterTop } = L;

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, waterTop);
  sky.addColorStop(0, P.skyTop);
  sky.addColorStop(1, P.skyBot);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, waterTop + 2);

  // Stars
  if (P.stars > 0.02) {
    ctx.fillStyle = '#FFF8DC';
    for (const st of sc.stars) {
      const a = P.stars * (0.45 + 0.55 * Math.sin(t * 1.7 + st.ph));
      if (a <= 0.02) continue;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(st.u * W, st.v * horizonY, st.s * (S / 500 + 0.4), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Sun / moon with a gentle face
  const sp = sunPos(L, P);
  const pulse = sunFx.t < 1 ? Math.sin(sunFx.t * Math.PI) * 0.18 : 0;
  const r = sp.r * (1 + pulse);
  ctx.fillStyle = P.sunGlow;
  ctx.globalAlpha = 0.35 + 0.05 * Math.sin(t * 1.3);
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, r * 1.65, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = P.sun;
  ctx.beginPath();
  ctx.arc(sp.x, sp.y, r, 0, TAU);
  ctx.fill();
  if (P.moon > 0.02) {
    ctx.globalAlpha = P.moon * 0.22;
    ctx.fillStyle = '#C9C2A0';
    ctx.beginPath(); ctx.arc(sp.x - r * 0.42, sp.y - r * 0.38, r * 0.16, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(sp.x + r * 0.5, sp.y + r * 0.05, r * 0.11, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }
  drawSunFace(ctx, sp.x, sp.y + r * 0.08, r, P.moon, sunFx.t < 1);

  // Clouds
  for (const c of sc.clouds) {
    const cw = S * 0.22 * c.s;
    const span = W + cw * 2;
    const x = ((c.u * span + t * c.sp) % span) - cw;
    const y = horizonY * c.v;
    ctx.globalAlpha = P.cloudA;
    ctx.fillStyle = P.cloud;
    drawCloud(ctx, x, y, cw);
    ctx.globalAlpha = 1;
  }

  // Hills & trees
  ctx.fillStyle = P.hillFar;
  hillPath(ctx, sc.far, waterTop);
  ctx.fill();
  ctx.fillStyle = P.hillNear;
  hillPath(ctx, sc.near, waterTop);
  ctx.fill();
  for (const tr of sc.trees) {
    ctx.fillStyle = P.treeTrunk;
    ctx.fillRect(tr.x - tr.s * 0.14, tr.y - tr.s * 1.1, tr.s * 0.28, tr.s * 1.1);
    ctx.fillStyle = P.tree;
    ctx.beginPath();
    ctx.ellipse(tr.x, tr.y - tr.s * 1.55, tr.s * 0.78, tr.s * 0.95, 0, 0, TAU);
    ctx.fill();
  }

  // Far bank (grass strip)
  const bankTop = horizonY - S * 0.012;
  ctx.fillStyle = P.bank;
  ctx.beginPath();
  ctx.moveTo(0, waterTop + 1);
  ctx.lineTo(0, bankTop);
  const steps = 12;
  for (let i = 1; i <= steps; i++) {
    const x = (W * i) / steps;
    const xm = (W * (i - 0.5)) / steps;
    ctx.quadraticCurveTo(xm, bankTop - S * 0.012 * ((i % 2) + 0.4), x, bankTop);
  }
  ctx.lineTo(W, waterTop + 1);
  ctx.closePath();
  ctx.fill();
  for (const f of sc.flowers) {
    ctx.fillStyle = f.c ? P.berry : '#FFFFFF';
    ctx.globalAlpha = 0.85 - P.stars * 0.4;
    ctx.beginPath();
    ctx.arc(f.u * W, bankTop + (waterTop - bankTop) * f.v, S * 0.0055, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Water
  const wg = ctx.createLinearGradient(0, waterTop, 0, H);
  wg.addColorStop(0, P.waterTop);
  wg.addColorStop(1, P.waterBot);
  ctx.fillStyle = wg;
  ctx.fillRect(0, waterTop, W, H - waterTop);
  // shoreline reflection
  ctx.fillStyle = P.bankDark;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, waterTop, W, S * 0.012);
  ctx.globalAlpha = 1;

  // Sun reflection shimmer
  ctx.fillStyle = P.sunGlow;
  for (let k = 0; k < 5; k++) {
    const y = waterTop + S * (0.03 + k * 0.032);
    const w = sp.r * (1.5 - k * 0.24) * (0.8 + 0.2 * Math.sin(t * 2 + k * 1.7));
    ctx.globalAlpha = 0.4 * (1 - k / 5);
    roundRect(ctx, sp.x - w / 2, y - S * 0.004, w, S * 0.008, S * 0.004);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Drifting wave lines
  ctx.strokeStyle = P.waterHi;
  ctx.lineCap = 'round';
  for (const w of sc.waves) {
    const depth = 0.45 + w.v * 0.9;
    const len = S * 0.075 * w.len * depth;
    const x = w.u * W + Math.sin(t * 0.45 + w.ph) * S * 0.03;
    const y = waterTop + w.v * (H - waterTop);
    ctx.globalAlpha = P.waveA * (0.55 + 0.45 * Math.sin(t * 0.8 + w.ph));
    ctx.lineWidth = Math.max(1.5, S * 0.0065 * depth);
    ctx.beginPath();
    ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x, y - S * 0.006 * depth, x + len / 2, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawFireflies(ctx, L, P, t, sc) {
  if (P.fireflies < 0.02) return;
  const { W, S, horizonY, laneY } = L;
  for (const f of sc.flies) {
    const x = f.u * W + Math.sin(t * 0.6 + f.ph) * S * 0.06;
    const y = lerp(horizonY - S * 0.08, laneY - S * 0.12, f.v) + Math.cos(t * 0.8 + f.ph * 1.3) * S * 0.035;
    const a = P.fireflies * (0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + f.ph)));
    ctx.fillStyle = '#FFE45C';
    ctx.globalAlpha = a * 0.22;
    ctx.beginPath(); ctx.arc(x, y, S * 0.024, 0, TAU); ctx.fill();
    ctx.globalAlpha = a * 0.4;
    ctx.beginPath(); ctx.arc(x, y, S * 0.012, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFBD6';
    ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(x, y, S * 0.0065, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawSunFace(ctx, x, y, r, moon, excited) {
  ctx.save();
  ctx.strokeStyle = '#5B4636';
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = Math.max(1.5, r * 0.07);
  ctx.lineCap = 'round';
  const ex = r * 0.32;
  const ey = -r * 0.12;
  // eyes: happy arcs by day, sleepy arcs at night
  for (const s of [-1, 1]) {
    ctx.beginPath();
    if (moon > 0.5) ctx.arc(x + s * ex, y + ey - r * 0.04, r * 0.12, 0.15 * Math.PI, 0.85 * Math.PI);
    else ctx.arc(x + s * ex, y + ey + r * 0.06, r * 0.12, 1.15 * Math.PI, 1.85 * Math.PI);
    ctx.stroke();
  }
  ctx.beginPath();
  if (excited) {
    ctx.fillStyle = '#5B4636';
    ctx.ellipse(x, y + r * 0.2, r * 0.13, r * 0.11, 0, 0, TAU);
    ctx.fill();
  } else {
    ctx.arc(x, y + r * 0.08, r * 0.2, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = '#FF8E8E';
  ctx.beginPath(); ctx.ellipse(x - r * 0.5, y + r * 0.12, r * 0.13, r * 0.08, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + r * 0.5, y + r * 0.12, r * 0.13, r * 0.08, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

function drawCloud(ctx, x, y, w) {
  // moveTo the arc start of each puff so no stray chords are drawn
  ctx.beginPath();
  for (const [cx, cy, r] of [[-0.24, 0, 0.2], [0.04, -0.08, 0.28], [0.3, 0.02, 0.18]]) {
    ctx.moveTo(x + (cx + r) * w, y + cy * w);
    ctx.arc(x + cx * w, y + cy * w, r * w, 0, TAU);
  }
  ctx.fill();
  roundRect(ctx, x - w * 0.45, y - w * 0.02, w * 0.92, w * 0.2, w * 0.1);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/* ------------------------------------------------------------------ */
/* Ducks                                                               */
/* ------------------------------------------------------------------ */

// Draws a duck facing right (facing = -1 mirrors). Origin = waterline centre.
// `d` = body length in px. Shapes are authored in units of d.
export function drawDuck(ctx, x, y, d, o) {
  ctx.save();
  ctx.translate(x, y);
  if (o.tilt) ctx.rotate(o.tilt);
  const sq = o.squash || 0;
  ctx.scale((o.facing || 1) * d * (1 + sq * 0.14), d * (1 - sq * 0.14));
  if (o.alpha != null) ctx.globalAlpha = o.alpha;

  // body
  ctx.beginPath();
  ctx.moveTo(-0.52, -0.42);
  ctx.bezierCurveTo(-0.5, -0.05, -0.3, 0.06, 0, 0.06);
  ctx.bezierCurveTo(0.3, 0.06, 0.47, -0.02, 0.45, -0.22);
  ctx.bezierCurveTo(0.43, -0.38, 0.2, -0.4, 0, -0.36);
  ctx.bezierCurveTo(-0.2, -0.33, -0.36, -0.28, -0.52, -0.42);
  ctx.closePath();
  ctx.fillStyle = o.body;
  ctx.fill();
  if (!o.flat) {
    ctx.save();
    ctx.clip();
    ctx.fillStyle = o.shade;
    ctx.beginPath();
    ctx.ellipse(0.02, 0.1, 0.62, 0.17, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // wing
  ctx.save();
  ctx.translate(0.1, -0.24);
  ctx.rotate(-0.22 - (o.wing || 0) * 0.7);
  ctx.fillStyle = o.shade;
  ctx.beginPath();
  ctx.ellipse(-0.16, 0, 0.22, 0.115, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // head
  ctx.fillStyle = o.body;
  ctx.beginPath();
  ctx.arc(0.27, -0.58, 0.25, 0, TAU);
  ctx.fill();

  if (o.tuft) {
    ctx.beginPath();
    ctx.moveTo(0.19, -0.79);
    ctx.quadraticCurveTo(0.16, -0.95, 0.29, -0.93);
    ctx.quadraticCurveTo(0.23, -0.87, 0.27, -0.8);
    ctx.closePath();
    ctx.fill();
  }

  // beak (lower half opens when talking)
  ctx.fillStyle = o.beak;
  ctx.save();
  ctx.translate(0.46, -0.52);
  ctx.rotate((o.mouth || 0) * 0.55);
  ctx.beginPath();
  ctx.moveTo(-0.02, 0);
  ctx.quadraticCurveTo(0.14, 0.02, 0.16, 0.05);
  ctx.quadraticCurveTo(0.09, 0.1, -0.02, 0.06);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(0.44, -0.6);
  ctx.quadraticCurveTo(0.66, -0.63, 0.67, -0.53);
  ctx.quadraticCurveTo(0.6, -0.49, 0.44, -0.52);
  ctx.closePath();
  ctx.fill();

  if (o.eye) {
    // cheek
    ctx.globalAlpha = (o.alpha ?? 1) * 0.55;
    ctx.fillStyle = o.cheek;
    ctx.beginPath();
    ctx.ellipse(0.27, -0.47, 0.075, 0.045, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = o.alpha ?? 1;
    // eye
    const er = o.mom ? 0.045 : 0.055;
    if (o.blink) {
      ctx.strokeStyle = o.eye;
      ctx.lineWidth = 0.032;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0.33, -0.63, er, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.fillStyle = o.eye;
      ctx.beginPath();
      ctx.arc(0.33, -0.62, er, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0.345, -0.638, er * 0.36, 0, TAU);
      ctx.fill();
    }
  }

  if (o.ribbon) {
    ctx.fillStyle = o.ribbon;
    ctx.save();
    ctx.translate(0.1, -0.76);
    ctx.rotate(-0.4);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-0.16, -0.12, -0.15, 0.06);
    ctx.closePath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(0.16, -0.12, 0.15, 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 0.045, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Water cuts across the bottom of a floating duck and leaves a ring.
// A duckling's behind poking out of a hiding spot. Units of the spot's size,
// origin at the cover's edge, pointing right. wag -1..1.
export function drawTail(ctx, P, wag) {
  ctx.save();
  ctx.rotate(wag * 0.1);
  ctx.save();
  ctx.translate(0.08, -0.05);
  ctx.rotate(wag * 0.35);
  for (const [a, len, color] of [[0.95, 0.15, P.duckShade], [0.05, 0.16, P.duckShade], [0.5, 0.19, P.duck]]) {
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-0.06, 0.02);
    ctx.quadraticCurveTo(-0.055, -len * 0.75, 0.015, -len);
    ctx.quadraticCurveTo(0.065, -len * 0.6, 0.06, 0.02);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.fillStyle = P.duckShade;
  ctx.beginPath(); ctx.ellipse(-0.03, 0.045, 0.19, 0.15, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = P.duck;
  ctx.beginPath(); ctx.ellipse(-0.03, 0.02, 0.187, 0.142, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

export function drawWaterline(ctx, x, y, d, P, t, phase) {
  ctx.fillStyle = P.waterTop;
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  ctx.ellipse(x, y + d * 0.055, d * 0.56, d * 0.06, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = P.waterHi;
  ctx.lineWidth = Math.max(1.2, d * 0.03);
  ctx.beginPath();
  ctx.ellipse(x, y + d * 0.04, d * (0.62 + 0.03 * Math.sin(t * 2.4 + phase)), d * 0.085, 0, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ */
/* Hiding-spot covers (authored in units of spot size, origin = base)  */
/* ------------------------------------------------------------------ */

export function makeShape(type, seed) {
  const r = mulberry32(seed);
  if (type === 'reeds') {
    const n = 9;
    const blades = [];
    for (let i = 0; i < n; i++) {
      const dx = lerp(-0.4, 0.4, i / (n - 1)) + (r() - 0.5) * 0.05;
      blades.push({
        dx,
        h: (0.66 + r() * 0.3) * (1 - Math.abs(dx) * 0.35),
        w: 0.1 + r() * 0.04,
        lean: dx * 0.25 + (r() - 0.5) * 0.12,
        dark: i % 2 === 0,
        cattail: i % 3 === 1,
        dir: dx < -0.03 ? -1 : dx > 0.03 ? 1 : (r() < 0.5 ? -1 : 1),
        ph: r() * TAU,
      });
    }
    blades.sort((a, b) => (a.dark === b.dark ? 0 : a.dark ? -1 : 1));
    return { blades };
  }
  if (type === 'rock') {
    const radii = [];
    for (let i = 0; i < 9; i++) radii.push(0.9 + r() * 0.18);
    return { radii, moss: r() < 0.7 };
  }
  if (type === 'bush') {
    return { flip: r() < 0.5 ? -1 : 1, berries: r() < 0.6 };
  }
  return { tilt: (r() - 0.5) * 0.12 }; // leaf
}

export function drawCover(ctx, s, P, t) {
  switch (s.type) {
    case 'reeds': return drawReeds(ctx, s.shape, P, s.open, t);
    case 'leaf': return drawLeafClump(ctx, s.shape, P, s.open);
    case 'rock': return drawRock(ctx, s.shape, P, s.open);
    case 'bush': return drawBush(ctx, s.shape, P, s.open);
  }
}

function drawReeds(ctx, sh, P, open, t) {
  ctx.fillStyle = P.reedDark;
  ctx.beginPath();
  ctx.ellipse(0, -0.02, 0.4, 0.08, 0, 0, TAU);
  ctx.fill();
  for (const b of sh.blades) {
    const ang = b.dir * open * 0.8 + Math.sin(t * 1.1 + b.ph) * 0.03;
    ctx.save();
    ctx.translate(b.dx, 0);
    ctx.rotate(ang);
    const tipX = b.lean * b.h;
    ctx.fillStyle = b.dark ? P.reedDark : P.reed;
    ctx.beginPath();
    ctx.moveTo(-b.w / 2, 0.02);
    ctx.quadraticCurveTo(-b.w * 0.35 + tipX * 0.4, -b.h * 0.6, tipX, -b.h);
    ctx.quadraticCurveTo(b.w * 0.35 + tipX * 0.4, -b.h * 0.6, b.w / 2, 0.02);
    ctx.closePath();
    ctx.fill();
    if (b.cattail) {
      ctx.strokeStyle = P.reedDark;
      ctx.lineWidth = 0.018;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tipX * 0.5, -b.h * 0.5);
      ctx.lineTo(tipX * 1.02, -b.h * 1.12);
      ctx.stroke();
      ctx.fillStyle = P.cattail;
      ctx.beginPath();
      ctx.ellipse(tipX * 0.92, -b.h * 0.95, 0.04, 0.1, b.lean * 0.8, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
}

function leafShape(ctx) {
  ctx.beginPath();
  ctx.moveTo(0, 0.42);
  ctx.bezierCurveTo(-0.28, 0.36, -0.52, 0.1, -0.48, -0.14);
  ctx.bezierCurveTo(-0.45, -0.38, -0.18, -0.46, 0, -0.3);
  ctx.bezierCurveTo(0.18, -0.46, 0.45, -0.38, 0.48, -0.14);
  ctx.bezierCurveTo(0.52, 0.1, 0.28, 0.36, 0, 0.42);
  ctx.closePath();
}

function drawOneLeaf(ctx, P, px, sc, stem, ang, drop) {
  ctx.save();
  ctx.translate(px, 0);
  ctx.rotate(ang);
  ctx.strokeStyle = P.leafDark;
  ctx.lineCap = 'round';
  ctx.lineWidth = 0.05 * sc + 0.012;
  ctx.beginPath();
  ctx.moveTo(0, 0.02);
  ctx.quadraticCurveTo(0.04 * sc, -stem * 0.5, 0, -stem);
  ctx.stroke();
  ctx.translate(0, -stem);
  ctx.scale(sc, sc);
  leafShape(ctx);
  ctx.fillStyle = P.leaf;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = P.leafDark;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(0, -0.6, 0.6, 1.1);
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.strokeStyle = P.leafDark;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 0.02;
  ctx.beginPath();
  ctx.moveTo(0, -0.28);
  ctx.lineTo(0, 0.38);
  for (const s of [-1, 1]) {
    ctx.moveTo(0, -0.05);
    ctx.quadraticCurveTo(s * 0.18, -0.16, s * 0.36, -0.24);
    ctx.moveTo(0, 0.08);
    ctx.quadraticCurveTo(s * 0.22, 0.06, s * 0.4, 0.06);
    ctx.moveTo(0, 0.2);
    ctx.quadraticCurveTo(s * 0.14, 0.24, s * 0.24, 0.3);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (drop) {
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.arc(-0.2, 0.05, 0.045, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-0.12, 0.14, 0.022, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawLeafClump(ctx, sh, P, open) {
  const big = 0.92 + sh.tilt * 0.2;
  drawOneLeaf(ctx, P, 0, big, 0.5, sh.tilt + open * 1.2, true);
  drawOneLeaf(ctx, P, -0.27, 0.5, 0.22, -0.2 - open * 0.9, false);
  drawOneLeaf(ctx, P, 0.29, 0.46, 0.2, 0.22 + open * 0.9, false);
}

function drawRock(ctx, sh, P, open) {
  ctx.save();
  ctx.translate(open * 0.5, -open * 0.05);
  ctx.rotate(open * 0.4);
  const n = sh.radii.length;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    let py = -0.32 + Math.sin(a) * 0.36 * sh.radii[i];
    if (py > -0.01) py = -0.01 + (py + 0.01) * 0.15;
    pts.push([Math.cos(a) * 0.48 * sh.radii[i], py]);
  }
  ctx.beginPath();
  const m0 = [(pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2];
  ctx.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
  ctx.fillStyle = P.rock;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = P.rockDark;
  ctx.beginPath();
  ctx.ellipse(0.14, 0.02, 0.62, 0.22, 0, 0, TAU);
  ctx.fill();
  if (sh.moss) {
    ctx.fillStyle = P.moss;
    ctx.beginPath();
    ctx.ellipse(0.06, -0.7, 0.3, 0.1, 0.1, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = P.rockHi;
  ctx.beginPath();
  ctx.ellipse(-0.2, -0.47, 0.13, 0.06, -0.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

const BUSH_L = [[-0.31, -0.25, 0.26], [-0.13, -0.5, 0.28], [-0.02, -0.27, 0.27]];
const BUSH_R = [[0.31, -0.24, 0.25], [0.14, -0.53, 0.27], [0.03, -0.3, 0.26]];
const BERRY_L = [[-0.27, -0.36], [-0.12, -0.62], [-0.06, -0.2]];
const BERRY_R = [[0.25, -0.3], [0.17, -0.58], [0.06, -0.42]];

function drawBush(ctx, sh, P, open) {
  for (const side of [-1, 1]) {
    const circles = side * sh.flip < 0 ? BUSH_L : BUSH_R;
    const berries = side * sh.flip < 0 ? BERRY_L : BERRY_R;
    ctx.save();
    ctx.scale(sh.flip, 1);
    ctx.translate(side * sh.flip * open * 0.36, 0);
    ctx.rotate(side * sh.flip * open * 0.18);
    ctx.fillStyle = P.bushDark;
    for (const c of circles) { ctx.beginPath(); ctx.arc(c[0], c[1] + 0.04, c[2], 0, TAU); ctx.fill(); }
    ctx.fillStyle = P.bush;
    for (const c of circles) { ctx.beginPath(); ctx.arc(c[0], c[1], c[2] * 0.94, 0, TAU); ctx.fill(); }
    if (sh.berries) {
      for (const b of berries) {
        ctx.fillStyle = P.berry;
        ctx.beginPath(); ctx.arc(b[0], b[1], 0.04, 0, TAU); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = 0.7;
        ctx.beginPath(); ctx.arc(b[0] - 0.012, b[1] - 0.012, 0.012, 0, TAU); ctx.fill();
        ctx.globalAlpha = 1;
      }
    } else {
      ctx.fillStyle = '#FFFFFF';
      for (const b of berries) {
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * TAU;
          ctx.beginPath(); ctx.arc(b[0] + Math.cos(a) * 0.03, b[1] + Math.sin(a) * 0.03, 0.022, 0, TAU); ctx.fill();
        }
        ctx.fillStyle = '#FFD94A';
        ctx.beginPath(); ctx.arc(b[0], b[1], 0.018, 0, TAU); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
      }
    }
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/* Surprise friends (units: 1 = creature width, origin = base)         */
/* ------------------------------------------------------------------ */

const INK = '#2E2A3A';

export function drawFrog(ctx, o) {
  const green = '#7CC66B';
  const dark = '#5FA85A';
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.ellipse(-0.36, -0.08, 0.18, 0.1, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.36, -0.08, 0.18, 0.1, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = green;
  ctx.beginPath(); ctx.ellipse(0, -0.3, 0.42, 0.3, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#CDEB9C';
  ctx.beginPath(); ctx.ellipse(0, -0.2, 0.26, 0.17, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = green;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 0.2, -0.58, 0.15, 0, TAU); ctx.fill(); }
  for (const s of [-1, 1]) {
    if (o.blink) {
      ctx.strokeStyle = INK; ctx.lineWidth = 0.035; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(s * 0.2, -0.6, 0.07, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else {
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(s * 0.2, -0.59, 0.1, 0, TAU); ctx.fill();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(s * 0.2 + 0.015, -0.585, 0.055, 0, TAU); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(s * 0.2 + 0.03, -0.605, 0.02, 0, TAU); ctx.fill();
    }
  }
  if (o.mouth > 0.1) {
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.ellipse(0, -0.36, 0.17, 0.08 * o.mouth + 0.02, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath(); ctx.ellipse(0, -0.34 + 0.04 * o.mouth, 0.07, 0.03 * o.mouth + 0.01, 0, 0, TAU); ctx.fill();
  } else {
    ctx.strokeStyle = INK; ctx.lineWidth = 0.035; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -0.46, 0.2, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  }
  ctx.fillStyle = '#FF9DAA'; ctx.globalAlpha = 0.6;
  ctx.beginPath(); ctx.ellipse(-0.27, -0.38, 0.06, 0.035, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.27, -0.38, 0.06, 0.035, 0, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.ellipse(-0.15, -0.02, 0.08, 0.05, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.15, -0.02, 0.08, 0.05, 0, 0, TAU); ctx.fill();
}

export function drawFish(ctx) {
  const body = '#FF8A4C';
  ctx.fillStyle = '#FF7238';
  ctx.beginPath();
  ctx.moveTo(-0.34, 0);
  ctx.quadraticCurveTo(-0.5, -0.04, -0.62, -0.2);
  ctx.quadraticCurveTo(-0.56, 0, -0.62, 0.2);
  ctx.quadraticCurveTo(-0.5, 0.04, -0.34, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-0.1, -0.15);
  ctx.quadraticCurveTo(0.0, -0.32, 0.12, -0.15);
  ctx.fill();
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 0, 0.42, 0.19, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#FFF4EC';
  ctx.beginPath(); ctx.ellipse(-0.08, -0.08, 0.15, 0.09, 0.3, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.1, 0.14, 0.18, 0.08, 0, 0, TAU); ctx.fill();
  ctx.restore();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0.25, -0.04, 0.045, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0.262, -0.055, 0.016, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 0.025; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0.33, 0.03, 0.05, 0.1 * Math.PI, 0.7 * Math.PI); ctx.stroke();
}

export function drawTurtle(ctx, o) {
  const skin = '#A6D98A';
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.ellipse(-0.27, -0.03, 0.1, 0.07, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0.22, -0.03, 0.1, 0.07, 0, 0, TAU); ctx.fill();
  const hx = lerp(0.28, 0.46, o.head);
  const hy = -0.2 - Math.sin(o.bob) * 0.02;
  ctx.beginPath(); ctx.ellipse((hx + 0.22) / 2, -0.15, 0.13, 0.07, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(hx, hy, 0.14, 0, TAU); ctx.fill();
  if (o.blink) {
    ctx.strokeStyle = INK; ctx.lineWidth = 0.03; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(hx + 0.05, hy - 0.03, 0.035, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(hx + 0.05, hy - 0.03, 0.035, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(hx + 0.06, hy - 0.042, 0.012, 0, TAU); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 0.025; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(hx + 0.06, hy + 0.02, 0.05, 0.1 * Math.PI, 0.6 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#FF9DAA'; ctx.globalAlpha = 0.6;
  ctx.beginPath(); ctx.ellipse(hx + 0.0, hy + 0.04, 0.04, 0.025, 0, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  // shell
  ctx.fillStyle = '#C98A4B';
  ctx.beginPath(); ctx.ellipse(0, -0.1, 0.46, 0.075, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E9A75F';
  ctx.beginPath(); ctx.ellipse(0, -0.12, 0.42, 0.36, 0, Math.PI, TAU); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#F6CB8C';
  for (const c of [[-0.2, -0.26, 0.09], [0.04, -0.36, 0.1], [0.22, -0.22, 0.08], [-0.02, -0.18, 0.07], [-0.32, -0.14, 0.06]]) {
    ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, TAU); ctx.fill();
  }
  ctx.restore();
}

export function drawButterfly(ctx, flap) {
  const k = 0.25 + 0.75 * Math.abs(Math.cos(flap));
  for (const s of [-1, 1]) {
    ctx.save();
    ctx.scale(s * k, 1);
    ctx.fillStyle = '#FF9CC2';
    ctx.beginPath(); ctx.ellipse(0.2, -0.12, 0.22, 0.17, -0.5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFC4D8';
    ctx.beginPath(); ctx.ellipse(0.15, 0.1, 0.14, 0.11, 0.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.arc(0.24, -0.14, 0.05, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.ellipse(0, 0, 0.035, 0.16, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 0.02; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-0.01, -0.14); ctx.quadraticCurveTo(-0.06, -0.26, -0.1, -0.28);
  ctx.moveTo(0.01, -0.14); ctx.quadraticCurveTo(0.06, -0.26, 0.1, -0.28);
  ctx.stroke();
}

/* ------------------------------------------------------------------ */
/* Little decorations                                                  */
/* ------------------------------------------------------------------ */

export function drawHeart(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x - s * 0.6, y - s * 0.05, x - s * 0.35, y - s * 0.6, x, y - s * 0.25);
  ctx.bezierCurveTo(x + s * 0.35, y - s * 0.6, x + s * 0.6, y - s * 0.05, x, y + s * 0.35);
  ctx.fill();
}

export function drawSparkle(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y - s);
  ctx.quadraticCurveTo(x, y, x + s, y);
  ctx.quadraticCurveTo(x, y, x, y + s);
  ctx.quadraticCurveTo(x, y, x - s, y);
  ctx.quadraticCurveTo(x, y, x, y - s);
  ctx.fill();
}

// A music note; r = size of its round part times two
export function drawNote(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = r * 0.17;
  ctx.beginPath(); ctx.ellipse(x - r * 0.18, y + r * 0.5, r * 0.36, r * 0.28, -0.35, 0, TAU); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + r * 0.1, y + r * 0.42);
  ctx.lineTo(x + r * 0.1, y - r * 0.68);
  ctx.quadraticCurveTo(x + r * 0.2, y - r * 0.3, x + r * 0.52, y - r * 0.16);
  ctx.stroke();
}

// A white glove tapping at (x, y), with a ring where it touches. A sets the size.
export function drawPointer(ctx, x, y, A, time, show = 1) {
  const cycle = (time * 1.15) % 1;
  const press = Math.max(0, Math.sin(cycle * TAU)); // down, then up again
  const ring = clamp((cycle - 0.2) / 0.7, 0, 1);
  ctx.strokeStyle = '#FFD94A';
  ctx.globalAlpha = show * (1 - ring);
  ctx.lineWidth = A * 0.022;
  ctx.beginPath(); ctx.arc(x, y, A * lerp(0.07, 0.2, ring), 0, TAU); ctx.stroke();
  ctx.globalAlpha = show;
  ctx.save();
  const up = A * 0.075 * (1 - press);
  ctx.translate(x + up * 0.7 + A * 0.015, y + up + A * 0.015);
  ctx.rotate(-0.42);
  ctx.scale(A * 0.27, A * 0.27);
  const parts = [[-0.12, 0, 0.24, 0.66, 0.12], [-0.12, 0.38, 0.62, 0.48, 0.2], [0.07, 0.3, 0.2, 0.3, 0.1], [0.24, 0.34, 0.18, 0.3, 0.09]];
  const thumb = () => { ctx.beginPath(); ctx.ellipse(-0.16, 0.58, 0.1, 0.2, -0.5, 0, TAU); };
  ctx.strokeStyle = '#4A5666';
  ctx.lineWidth = 0.09;
  ctx.lineJoin = 'round';
  for (const q of parts) { roundRect(ctx, ...q); ctx.stroke(); }
  thumb(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const q of parts) { roundRect(ctx, ...q); ctx.fill(); }
  thumb(); ctx.fill();
  ctx.fillStyle = '#FF9E8C'; // cuff
  roundRect(ctx, -0.08, 0.84, 0.54, 0.17, 0.07); ctx.stroke(); ctx.fill();
  ctx.lineWidth = 0.035;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0.13, 0.42); ctx.lineTo(0.13, 0.56); ctx.moveTo(0.29, 0.44); ctx.lineTo(0.29, 0.56); ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;
}
