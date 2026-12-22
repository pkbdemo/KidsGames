// The animals of the bath and the sleepy town, front view, sitting. Everything is authored in units
// of the animal's height: origin = floor between the feet, head top ≈ -0.9.

import { TAU } from './util.js';

const INK = '#2E2A3A';

export const KINDS = ['dog', 'cat', 'pig', 'cow', 'sheep'];
export const TOWNSFOLK = [...KINDS, 'duck', 'rabbit', 'bear'];

const COAT = {
  dog: { body: '#EDBE82', shade: '#D9A263', belly: '#FFF1DC', ear: '#A8703F', acc: '#5FA9D6' },
  cat: { body: '#BFC5D3', shade: '#A1A9BC', belly: '#F6F5F8', ear: '#BFC5D3', acc: '#FF7E8B' },
  pig: { body: '#FFBCC6', shade: '#F59FAE', belly: '#FFD6DB', ear: '#F59FAE', acc: '#FFD94A' },
  cow: { body: '#FFFAF2', shade: '#E6DCD0', belly: '#FFFFFF', ear: '#FFFAF2', acc: '#FF9234' },
  sheep: { body: '#FFF8EA', shade: '#EADFCB', belly: '#FFFDF6', ear: '#E8BF9C', acc: '#7CC66B' },
  duck: { body: '#FFDB57', shade: '#F3B93C', belly: '#FFEDA6', ear: '#FFDB57', acc: '#FF7E8B' },
  rabbit: { body: '#F7EEF0', shade: '#DDCDD6', belly: '#FFFFFF', ear: '#F7EEF0', acc: '#FF9FB2' },
  bear: { body: '#BE8F68', shade: '#A17350', belly: '#F0D6B2', ear: '#A17350', acc: '#6FB6C9' },
};
const PATCH = '#6B5550';

// Where mud sits (and foam grows). High enough to stay above the tub's rim.
export const MUD = [[-0.14, -0.81], [0.2, -0.78], [-0.24, -0.5], [0.21, -0.47], [0.01, -0.33]];

const E = (ctx, x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const C = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };

// o: blink, happy, mouth 0..1, tilt (head), acc (dressed up), inTub (no tail)
export function drawAnimal(ctx, kind, o = {}) {
  const K = COAT[kind];
  drawBody(ctx, kind, K, o.inTub);
  ctx.save();
  ctx.translate(0, -0.38);
  ctx.rotate(o.tilt || 0);
  ctx.translate(0, 0.38);
  drawHead(ctx, kind, o);
  ctx.restore();
}

function drawBody(ctx, kind, K, inTub) {
  // tail
  ctx.strokeStyle = kind === 'dog' ? K.ear : K.shade;
  ctx.lineCap = 'round';
  ctx.lineWidth = 0.055;
  if (!inTub && (kind === 'dog' || kind === 'cat')) {
    ctx.beginPath();
    ctx.moveTo(0.2, -0.1);
    ctx.quadraticCurveTo(0.38, -0.1, 0.35, -0.28);
    ctx.stroke();
  }
  if (kind === 'sheep') {
    ctx.fillStyle = K.shade;
    for (const [x, y] of [[-0.2, -0.12], [0.2, -0.12], [-0.23, -0.26], [0.23, -0.26], [-0.1, -0.06], [0.1, -0.06]]) C(ctx, x, y, 0.105);
    ctx.fillStyle = K.body;
    for (const [x, y] of [[-0.18, -0.15], [0.18, -0.15], [-0.2, -0.29], [0.2, -0.29], [0, -0.12], [0, -0.28]]) C(ctx, x, y, 0.11);
  } else {
    ctx.fillStyle = K.shade;
    E(ctx, 0, -0.19, 0.265, 0.2);
    ctx.fillStyle = K.body;
    E(ctx, 0, -0.22, 0.255, 0.21);
    ctx.fillStyle = K.belly;
    E(ctx, 0, -0.17, 0.15, 0.145);
  }
  if (kind === 'cow') {
    ctx.fillStyle = PATCH;
    E(ctx, -0.18, -0.2, 0.06, 0.09, 0.2);
    E(ctx, 0.19, -0.29, 0.05, 0.06, -0.3);
  }
  // feet
  ctx.fillStyle = kind === 'cow' || kind === 'sheep' ? PATCH : K.body;
  E(ctx, -0.13, -0.035, 0.09, 0.045);
  E(ctx, 0.13, -0.035, 0.09, 0.045);
  // front legs
  ctx.fillStyle = K.body;
  E(ctx, -0.2, -0.24, 0.055, 0.1, 0.45);
  E(ctx, 0.2, -0.24, 0.055, 0.1, -0.45);
}

// Two paws hooked over the tub's rim; drawn after the tub.
export function drawPaws(ctx, kind, y) {
  const K = COAT[kind];
  const hoof = kind === 'cow' || kind === 'sheep';
  for (const s of [-1, 1]) {
    ctx.fillStyle = hoof ? PATCH : K.body;
    E(ctx, s * 0.2, y, 0.07, 0.055);
    ctx.strokeStyle = hoof ? '#54413D' : K.shade;
    ctx.lineWidth = 0.012;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (hoof) { ctx.moveTo(s * 0.2, y + 0.012); ctx.lineTo(s * 0.2, y + 0.045); }
    else for (const k of [-0.022, 0.022]) { ctx.moveTo(s * 0.2 + k, y + 0.012); ctx.lineTo(s * 0.2 + k, y + 0.042); }
    ctx.stroke();
  }
}

export function drawHead(ctx, kind, o = {}) {
  const K = COAT[kind];
  switch (kind) {
    case 'dog': {
      head(ctx, K);
      ctx.fillStyle = K.belly;
      E(ctx, 0, -0.51, 0.15, 0.105);
      ctx.fillStyle = K.ear;
      E(ctx, 0.135, -0.65, 0.085, 0.1, 0.15);
      E(ctx, -0.3, -0.63, 0.085, 0.19, 0.28);
      E(ctx, 0.3, -0.63, 0.085, 0.19, -0.28);
      eyes(ctx, o, -0.645, 0.13);
      ctx.fillStyle = INK;
      E(ctx, 0, -0.565, 0.05, 0.034);
      mouth(ctx, o, -0.505);
      break;
    }
    case 'cat': {
      for (const s of [-1, 1]) {
        ctx.fillStyle = K.body;
        ear(ctx, s, 1);
        ctx.fillStyle = '#FFB3BE';
        ear(ctx, s, 0.55);
      }
      head(ctx, K);
      ctx.strokeStyle = K.shade;
      ctx.lineWidth = 0.026;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (const [x, h] of [[-0.075, 0.075], [0, 0.1], [0.075, 0.075]]) { ctx.moveTo(x, -0.86); ctx.lineTo(x * 0.85, -0.86 + h); }
      ctx.stroke();
      ctx.fillStyle = K.belly;
      E(ctx, 0, -0.51, 0.12, 0.08);
      eyes(ctx, o, -0.635, 0.135);
      ctx.fillStyle = '#FF8FA3';
      ctx.beginPath();
      ctx.moveTo(-0.034, -0.572);
      ctx.quadraticCurveTo(0, -0.584, 0.034, -0.572);
      ctx.quadraticCurveTo(0.02, -0.545, 0, -0.538);
      ctx.quadraticCurveTo(-0.02, -0.545, -0.034, -0.572);
      ctx.fill();
      ctx.strokeStyle = K.shade;
      ctx.lineWidth = 0.011;
      ctx.beginPath();
      for (const s of [-1, 1]) {
        ctx.moveTo(s * 0.17, -0.54); ctx.lineTo(s * 0.34, -0.565);
        ctx.moveTo(s * 0.17, -0.51); ctx.lineTo(s * 0.34, -0.5);
      }
      ctx.stroke();
      mouth(ctx, o, -0.505, 0.75);
      break;
    }
    case 'pig': {
      head(ctx, K);
      ctx.fillStyle = K.ear;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 0.09, -0.87);
        ctx.quadraticCurveTo(s * 0.2, -1.03, s * 0.31, -0.95);
        ctx.quadraticCurveTo(s * 0.35, -0.86, s * 0.25, -0.75);
        ctx.quadraticCurveTo(s * 0.21, -0.83, s * 0.09, -0.87);
        ctx.fill();
      }
      eyes(ctx, o, -0.655, 0.145);
      ctx.fillStyle = '#FF93A5';
      E(ctx, 0, -0.55, 0.115, 0.08);
      ctx.fillStyle = '#D9657C';
      E(ctx, -0.04, -0.55, 0.018, 0.028);
      E(ctx, 0.04, -0.55, 0.018, 0.028);
      mouth(ctx, o, -0.455, 0.85);
      break;
    }
    case 'cow': {
      ctx.fillStyle = '#F2D9A8';
      for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 0.09, -0.84);
        ctx.quadraticCurveTo(s * 0.12, -0.98, s * 0.21, -1.0);
        ctx.quadraticCurveTo(s * 0.23, -0.9, s * 0.18, -0.8);
        ctx.fill();
      }
      for (const s of [-1, 1]) {
        ctx.fillStyle = s < 0 ? PATCH : K.shade;
        E(ctx, s * 0.35, -0.72, 0.115, 0.06, s * 0.35);
        ctx.fillStyle = '#FFB9C4';
        E(ctx, s * 0.35, -0.715, 0.07, 0.032, s * 0.35);
      }
      head(ctx, K);
      ctx.save();
      headPath(ctx);
      ctx.clip();
      ctx.fillStyle = PATCH;
      E(ctx, -0.19, -0.73, 0.16, 0.17, 0.4);
      ctx.restore();
      if (!o.blink && !o.happy) { ctx.fillStyle = '#FFFFFF'; C(ctx, -0.135, -0.67, 0.05); }
      eyes(ctx, o, -0.67, 0.135, '#FFFFFF');
      ctx.fillStyle = '#FFC7C9';
      E(ctx, 0, -0.49, 0.195, 0.115);
      ctx.fillStyle = '#D98A93';
      E(ctx, -0.075, -0.53, 0.02, 0.026);
      E(ctx, 0.075, -0.53, 0.02, 0.026);
      mouth(ctx, o, -0.475);
      break;
    }
    case 'sheep': {
      ctx.fillStyle = K.ear;
      E(ctx, -0.32, -0.62, 0.105, 0.052, -0.4);
      E(ctx, 0.32, -0.62, 0.105, 0.052, 0.4);
      ctx.fillStyle = K.shade;
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.2; C(ctx, Math.cos(a) * 0.215, -0.62 + Math.sin(a) * 0.185, 0.105); }
      ctx.fillStyle = K.body;
      for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.2; C(ctx, Math.cos(a) * 0.21, -0.64 + Math.sin(a) * 0.185, 0.1); }
      ctx.fillStyle = '#F6D3B3';
      E(ctx, 0, -0.58, 0.205, 0.19);
      ctx.fillStyle = K.body;
      for (const x of [-0.1, 0, 0.1]) C(ctx, x, -0.775 - (x ? 0 : 0.015), 0.075);
      eyes(ctx, o, -0.61, 0.105);
      ctx.fillStyle = '#D9907A';
      E(ctx, 0, -0.535, 0.034, 0.022);
      mouth(ctx, o, -0.49, 0.8);
      break;
    }
    case 'duck': {
      ctx.fillStyle = K.body;
      E(ctx, -0.035, -0.9, 0.03, 0.07, -0.5);
      E(ctx, 0.035, -0.9, 0.03, 0.07, 0.5);
      head(ctx, K);
      eyes(ctx, o, -0.65, 0.15);
      const m = o.mouth || 0;
      ctx.fillStyle = '#E8772B';
      E(ctx, 0, -0.545 + 0.035 * m, 0.085, 0.035 + 0.03 * m);
      ctx.fillStyle = '#FF9A45';
      E(ctx, 0, -0.57, 0.115, 0.042);
      break;
    }
    case 'rabbit': {
      for (const s of [-1, 1]) {
        ctx.fillStyle = s < 0 ? K.body : K.shade;
        E(ctx, s * 0.14, -0.97, 0.075, 0.2, s * 0.16);
        ctx.fillStyle = '#FFBDC9';
        E(ctx, s * 0.14, -0.97, 0.036, 0.14, s * 0.16);
      }
      head(ctx, K);
      eyes(ctx, o, -0.64, 0.14);
      ctx.fillStyle = '#FF8FA3';
      E(ctx, 0, -0.56, 0.032, 0.022);
      mouth(ctx, o, -0.515, 0.8);
      break;
    }
    case 'bear': {
      for (const s of [-1, 1]) {
        ctx.fillStyle = K.ear;
        C(ctx, s * 0.225, -0.83, 0.095);
        ctx.fillStyle = K.belly;
        C(ctx, s * 0.225, -0.825, 0.05);
      }
      head(ctx, K);
      ctx.fillStyle = K.belly;
      E(ctx, 0, -0.525, 0.13, 0.095);
      eyes(ctx, o, -0.655, 0.135);
      ctx.fillStyle = INK;
      E(ctx, 0, -0.575, 0.045, 0.03);
      mouth(ctx, o, -0.515, 0.9);
      break;
    }
  }
  if (o.acc) dress(ctx, kind, K.acc);
}

// A floppy nightcap; k = 0..1 pops it on. Sits on top of drawHead's head.
export function drawNightcap(ctx, color, k = 1) {
  if (k <= 0.01) return;
  ctx.save();
  ctx.translate(0.02, -0.8);
  ctx.rotate(0.1);
  ctx.scale(k, k);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-0.2, 0.01);
  ctx.quadraticCurveTo(-0.15, -0.24, 0.06, -0.26);
  ctx.quadraticCurveTo(0.27, -0.25, 0.36, 0);
  ctx.quadraticCurveTo(0.26, -0.09, 0.2, 0.01);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.5)';
  for (const [x, y] of [[-0.07, -0.1], [0.07, -0.17], [0.13, -0.06]]) C(ctx, x, y, 0.02);
  ctx.fillStyle = '#FFFBF2';
  C(ctx, 0.36, 0.02, 0.05);
  ctx.strokeStyle = '#FFFBF2';
  ctx.lineWidth = 0.075;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-0.19, 0.02); ctx.quadraticCurveTo(0, -0.05, 0.19, 0.02); ctx.stroke();
  ctx.restore();
}

function headPath(ctx) { ctx.beginPath(); ctx.ellipse(0, -0.62, 0.315, 0.265, 0, 0, TAU); }

function head(ctx, K) {
  ctx.fillStyle = K.shade;
  E(ctx, 0, -0.605, 0.315, 0.262);
  ctx.fillStyle = K.body;
  E(ctx, 0, -0.625, 0.31, 0.258);
}

function ear(ctx, s, k) {
  const cx = s * 0.2, cy = -0.83;
  const p = (x, y) => [cx + (s * x - cx) * k, cy + (y - cy) * k];
  ctx.beginPath();
  ctx.moveTo(...p(0.3, -0.68));
  ctx.quadraticCurveTo(...p(0.33, -0.95), ...p(0.265, -1.02));
  ctx.quadraticCurveTo(...p(0.16, -0.98), ...p(0.07, -0.84));
  ctx.closePath();
  ctx.fill();
}

function eyes(ctx, o, y, dx, leftInk = INK) {
  for (const s of [-1, 1]) {
    const x = s * dx;
    if (o.happy || o.blink) {
      ctx.strokeStyle = s < 0 ? leftInk : INK;
      ctx.lineWidth = 0.022;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (o.happy) ctx.arc(x, y + 0.022, 0.042, 1.12 * Math.PI, 1.88 * Math.PI);
      else ctx.arc(x, y - 0.012, 0.038, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
    } else {
      ctx.fillStyle = INK;
      C(ctx, x, y, 0.037);
      ctx.fillStyle = '#FFFFFF';
      C(ctx, x + 0.012, y - 0.014, 0.0135);
    }
    const a = ctx.globalAlpha;
    ctx.globalAlpha = a * 0.6;
    ctx.fillStyle = '#FF94A6';
    E(ctx, s * (dx + 0.065), y + 0.095, 0.042, 0.026);
    ctx.globalAlpha = a;
  }
}

function mouth(ctx, o, y, k = 1) {
  const m = o.mouth || 0;
  if (m > 0.08) {
    ctx.fillStyle = '#7A3340';
    E(ctx, 0, y + 0.02 + 0.018 * m, 0.05 * k, (0.018 + 0.04 * m) * k);
    ctx.fillStyle = '#FF8FA3';
    E(ctx, 0, y + 0.032 + 0.034 * m, 0.03 * k, 0.018 * m * k + 0.004);
    return;
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.017;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-0.055 * k, y);
  ctx.quadraticCurveTo(-0.028 * k, y + 0.035 * k, 0, y + 0.006);
  ctx.quadraticCurveTo(0.028 * k, y + 0.035 * k, 0.055 * k, y);
  ctx.stroke();
}

// A little something to wear once squeaky clean.
function dress(ctx, kind, color) {
  if (kind === 'dog') { // bandana
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-0.2, -0.385);
    ctx.quadraticCurveTo(0, -0.32, 0.2, -0.385);
    ctx.quadraticCurveTo(0.12, -0.23, 0, -0.18);
    ctx.quadraticCurveTo(-0.12, -0.23, -0.2, -0.385);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    for (const [x, y] of [[-0.08, -0.315], [0.08, -0.315], [0, -0.265]]) C(ctx, x, y, 0.016);
  } else if (kind === 'cat') { // bow tie with a bell
    bow(ctx, 0, -0.345, 1, color);
    ctx.fillStyle = '#FFD94A';
    C(ctx, 0, -0.335, 0.032);
  } else if (kind === 'pig' || kind === 'cow') {
    flower(ctx, kind === 'pig' ? 0.2 : 0.13, -0.87, kind === 'pig' ? '#FFFFFF' : color);
  } else bow(ctx, 0.14, -0.86, 0.9, color);
}

function bow(ctx, x, y, k, color) {
  ctx.fillStyle = color;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + s * 0.1 * k, y - 0.1 * k, x + s * 0.13 * k, y - 0.03 * k);
    ctx.quadraticCurveTo(x + s * 0.13 * k, y + 0.08 * k, x, y);
    ctx.fill();
  }
  C(ctx, x, y, 0.028 * k);
}

function flower(ctx, x, y, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; C(ctx, x + Math.cos(a) * 0.05, y + Math.sin(a) * 0.05, 0.034); }
  ctx.fillStyle = '#FFC53A';
  C(ctx, x, y, 0.034);
}

// A flat splat; k = how dirty (1 → 0)
const LOBES = [[0.1, 0.55, 0.52], [1.3, 0.85, 0.24], [2.2, 0.62, 0.44], [3.3, 0.9, 0.2], [4.1, 0.58, 0.48], [5.4, 0.85, 0.26]];
export function drawMud(ctx, i, k, size = 1) {
  const [x, y] = MUD[i];
  const r = 0.09 * (0.5 + 0.5 * k) * size;
  const a = ctx.globalAlpha;
  ctx.globalAlpha = a * Math.min(1, k * 2.2);
  ctx.fillStyle = '#A07B5A';
  C(ctx, x, y, r * 0.74);
  for (const [t, d, q] of LOBES) C(ctx, x + Math.cos(t + i * 1.7) * d * r, y + Math.sin(t + i * 1.7) * d * r * 0.9, q * r);
  ctx.globalAlpha = a;
}

// A clump of suds; k = size 0..1
const PUFFS = [[0, 0, 1], [-0.85, 0.2, 0.68], [0.85, 0.15, 0.72], [-0.4, -0.65, 0.62], [0.45, -0.6, 0.66]];
export function drawFoam(ctx, x, y, r, k, wob = 0) {
  if (k <= 0.01) return;
  const R = r * k;
  ctx.fillStyle = '#A9D8EC'; // blue all round, so suds also show on white fur
  for (const [dx, dy, s] of PUFFS) C(ctx, x + dx * R, y + dy * R + R * 0.08, R * (s + 0.05));
  ctx.fillStyle = '#FFFFFF';
  for (const [dx, dy, s] of PUFFS) C(ctx, x + dx * R, y + dy * R + Math.sin(wob + dx * 5) * R * 0.05, R * s * 0.95);
}

// A fat drop of water; r = radius of its round part
export function drawDrop(ctx, x, y, r) {
  ctx.fillStyle = '#6FC3E6';
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.75);
  ctx.bezierCurveTo(x + r * 0.3, y - r * 1.05, x + r, y - r * 0.6, x + r, y);
  ctx.arc(x, y, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.6, x - r * 0.3, y - r * 1.05, x, y - r * 1.75);
  ctx.fill();
  ctx.fillStyle = '#DDF3FB';
  E(ctx, x - r * 0.4, y - r * 0.1, r * 0.18, r * 0.36, 0.25);
}
