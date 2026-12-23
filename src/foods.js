// Drawings of the sixteen dishes in 動物肚子餓. Unit = one dish: everything fits in ±0.5
// around the origin.

import { TAU } from './util.js';
import { roundRect } from './draw.js';

const C = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const E = (ctx, x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const R = (ctx, x, y, w, h, r) => { roundRect(ctx, x, y, w, h, r); ctx.fill(); };
const line = (ctx, color, w, ...pts) => {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.stroke();
};
const shine = (ctx, x, y, rx, ry, rot = 0) => { ctx.fillStyle = 'rgba(255,255,255,.55)'; E(ctx, x, y, rx, ry, rot); };

// name: [crumb colour, painter]
const FOOD = {
  bone: ['#E9D3B0', (c) => {
    c.rotate(-0.5);
    for (const [col, d] of [['#E3CBA6', 0.02], ['#FFF6E4', 0]]) {
      c.fillStyle = col;
      R(c, -0.27, -0.085 + d, 0.54, 0.17, 0.05);
      for (const s of [-1, 1]) { C(c, s * 0.31, -0.09 + d, 0.115); C(c, s * 0.31, 0.09 + d, 0.115); }
    }
  }],
  sausage: ['#C96A4A', (c) => {
    c.rotate(-0.45);
    line(c, '#B4553B', 0.27, -0.25, 0.05, -0.08, 0.1, 0.1, 0.1, 0.25, 0.04);
    line(c, '#DB7A56', 0.21, -0.25, 0.03, -0.08, 0.08, 0.1, 0.08, 0.25, 0.02);
    for (const x of [-0.17, 0, 0.17]) line(c, '#A84B33', 0.03, x - 0.035, 0.12, x + 0.035, 0.0);
  }],
  fish: ['#7FB6DC', (c) => {
    c.fillStyle = '#4F8FC0';
    c.beginPath(); c.moveTo(0.2, 0); c.lineTo(0.47, -0.2); c.quadraticCurveTo(0.39, 0, 0.47, 0.2); c.fill();
    c.beginPath(); c.moveTo(-0.1, -0.17); c.quadraticCurveTo(0.05, -0.36, 0.16, -0.14); c.fill();
    c.fillStyle = '#7FB6DC';
    E(c, -0.08, 0, 0.36, 0.215);
    c.fillStyle = '#D9EEFA';
    E(c, -0.09, 0.08, 0.27, 0.11);
    c.strokeStyle = '#5E9BCB'; c.lineWidth = 0.025; c.lineCap = 'round';
    c.beginPath(); for (const x of [-0.02, 0.09]) { c.moveTo(x - 0.03, -0.1); c.quadraticCurveTo(x + 0.05, 0, x - 0.03, 0.1); } c.stroke();
    c.fillStyle = '#2E2A3A';
    C(c, -0.27, -0.05, 0.035);
  }],
  shrimp: ['#F58E6C', (c) => {
    c.strokeStyle = '#F07C5A'; c.lineCap = 'round';
    c.lineWidth = 0.025;
    c.beginPath(); c.moveTo(0.2, -0.24); c.quadraticCurveTo(0.42, -0.4, 0.46, -0.16); c.moveTo(0.2, -0.24); c.quadraticCurveTo(0.34, -0.44, 0.2, -0.46); c.stroke();
    for (const [col, w] of [['#EE7B5B', 0.26], ['#FFA283', 0.19]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.arc(0.02, 0.02, 0.24, -1.05, 2.6); c.stroke(); }
    c.fillStyle = '#EE7B5B';
    E(c, -0.29, 0.13, 0.13, 0.055, 0.9); E(c, -0.2, 0.05, 0.12, 0.05, 0.2);
    c.strokeStyle = '#E56F4E'; c.lineWidth = 0.025;
    c.beginPath(); for (const a of [-0.4, 0.2, 0.8, 1.4]) { c.moveTo(0.02 + Math.cos(a) * 0.15, 0.02 + Math.sin(a) * 0.15); c.lineTo(0.02 + Math.cos(a) * 0.34, 0.02 + Math.sin(a) * 0.34); } c.stroke();
    c.fillStyle = '#2E2A3A';
    C(c, 0.17, -0.21, 0.032);
  }],
  corn: ['#FFD24A', (c) => {
    c.rotate(0.35);
    c.fillStyle = '#F0B52E';
    E(c, 0, -0.06, 0.19, 0.4);
    c.fillStyle = '#FFDB5C';
    for (let y = -4; y <= 4; y++) for (let x = -1; x <= 1; x++) if (Math.abs(y) < 4 || x === 0) E(c, x * 0.105 * (1 - Math.abs(y + 0.4) * 0.07), -0.06 + y * 0.082, 0.052, 0.044);
    c.fillStyle = '#5FA85A';
    c.beginPath(); c.moveTo(0, 0.46); c.quadraticCurveTo(-0.32, 0.26, -0.25, -0.12); c.quadraticCurveTo(-0.08, 0.1, 0, 0.46); c.fill();
    c.fillStyle = '#7CC36B';
    c.beginPath(); c.moveTo(0, 0.46); c.quadraticCurveTo(0.32, 0.26, 0.25, -0.08); c.quadraticCurveTo(0.06, 0.1, 0, 0.46); c.fill();
  }],
  yam: ['#F2A65A', (c) => {
    c.rotate(-0.35);
    c.fillStyle = '#9A4C68';
    c.beginPath(); c.moveTo(-0.47, 0.03); c.bezierCurveTo(-0.3, -0.33, 0.2, -0.33, 0.33, -0.06); c.bezierCurveTo(0.36, 0.26, -0.22, 0.32, -0.47, 0.03); c.fill();
    c.fillStyle = '#B45E7C';
    c.beginPath(); c.moveTo(-0.43, 0.01); c.bezierCurveTo(-0.28, -0.29, 0.18, -0.29, 0.31, -0.07); c.bezierCurveTo(0.28, 0.16, -0.24, 0.22, -0.43, 0.01); c.fill();
    c.fillStyle = '#FFD08A';
    E(c, 0.27, 0.01, 0.12, 0.2, -0.12);
    c.fillStyle = '#FFBE66';
    E(c, 0.27, 0.01, 0.075, 0.13, -0.12);
    line(c, '#8A415B', 0.025, -0.24, -0.06, -0.17, -0.07); line(c, '#8A415B', 0.025, -0.08, 0.1, 0, 0.09);
  }],
  grass: ['#7CC36B', (c) => {
    for (const [x, y, a, col] of [[-0.02, 0.3, -0.62, '#5FA85A'], [0.02, 0.3, 0.62, '#5FA85A'], [-0.02, 0.3, -0.34, '#7CC36B'], [0.02, 0.3, 0.34, '#7CC36B'], [0, 0.32, -0.12, '#93D47F'], [0, 0.32, 0.13, '#6DB863']]) {
      c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col;
      c.beginPath(); c.moveTo(-0.05, 0.1); c.quadraticCurveTo(-0.09, -0.4, 0, -0.76); c.quadraticCurveTo(0.09, -0.4, 0.05, 0.1); c.fill(); c.restore();
    }
    c.fillStyle = '#F27C74';
    R(c, -0.15, 0.17, 0.3, 0.1, 0.05);
    c.beginPath(); c.moveTo(0, 0.22); c.lineTo(-0.16, 0.38); c.lineTo(-0.04, 0.36); c.lineTo(0, 0.26); c.lineTo(0.04, 0.36); c.lineTo(0.16, 0.38); c.fill();
  }],
  pumpkin: ['#F5A04A', (c) => {
    c.fillStyle = '#6B9A55';
    R(c, -0.045, -0.42, 0.1, 0.2, 0.04);
    c.fillStyle = '#E07F2F';
    E(c, -0.25, 0.07, 0.21, 0.29); E(c, 0.25, 0.07, 0.21, 0.29);
    c.fillStyle = '#F29440';
    E(c, -0.13, 0.07, 0.19, 0.32); E(c, 0.13, 0.07, 0.19, 0.32);
    c.fillStyle = '#FFAF5C';
    E(c, 0, 0.07, 0.14, 0.325);
    shine(c, -0.24, -0.06, 0.03, 0.08, 0.2);
  }],
  greens: ['#8ED07C', (c) => {
    c.fillStyle = '#4F9E57';
    C(c, -0.24, -0.1, 0.2); C(c, 0.24, -0.1, 0.2); C(c, 0, -0.24, 0.22);
    c.fillStyle = '#74C06B';
    C(c, -0.13, -0.05, 0.21); C(c, 0.13, -0.05, 0.21);
    c.fillStyle = '#F4FBE8';
    c.beginPath(); c.moveTo(-0.17, 0.02); c.quadraticCurveTo(-0.23, 0.42, 0, 0.45); c.quadraticCurveTo(0.23, 0.42, 0.17, 0.02); c.quadraticCurveTo(0, 0.12, -0.17, 0.02); c.fill();
    line(c, '#DDEFCB', 0.035, 0, 0.12, 0, 0.38);
    c.strokeStyle = '#E4F6D8'; c.lineWidth = 0.032;
    c.beginPath(); c.moveTo(-0.05, 0.05); c.quadraticCurveTo(-0.08, -0.12, -0.17, -0.19); c.moveTo(0.05, 0.05); c.quadraticCurveTo(0.08, -0.12, 0.17, -0.19); c.moveTo(0, 0.05); c.lineTo(0, -0.28); c.stroke();
  }],
  apple: ['#FFF3D0', (c) => {
    line(c, '#8A5A3C', 0.05, 0, -0.2, 0.03, -0.38);
    c.fillStyle = '#7CC36B';
    E(c, 0.16, -0.34, 0.13, 0.06, -0.4);
    c.fillStyle = '#D9473F';
    C(c, -0.13, 0.05, 0.27); C(c, 0.13, 0.05, 0.27); E(c, 0, 0.18, 0.24, 0.22);
    c.fillStyle = '#EF5F55';
    C(c, -0.12, 0.03, 0.235); C(c, 0.12, 0.03, 0.235); E(c, 0, 0.14, 0.2, 0.2);
    c.fillStyle = '#C23C36';
    E(c, 0, -0.18, 0.09, 0.035);
    shine(c, -0.21, -0.04, 0.045, 0.085, 0.4);
  }],
  peas: ['#8FD06F', (c) => {
    c.rotate(-0.4);
    c.fillStyle = '#4F9E4F';
    c.beginPath(); c.moveTo(-0.48, -0.04); c.quadraticCurveTo(0, -0.34, 0.48, -0.04); c.quadraticCurveTo(0, 0.44, -0.48, -0.04); c.fill();
    c.fillStyle = '#3F8743';
    c.beginPath(); c.moveTo(-0.42, -0.03); c.quadraticCurveTo(0, -0.24, 0.42, -0.03); c.quadraticCurveTo(0, 0.2, -0.42, -0.03); c.fill();
    for (const [x, r] of [[-0.24, 0.085], [-0.08, 0.105], [0.1, 0.105], [0.26, 0.085]]) { c.fillStyle = '#9ADB74'; C(c, x, -0.02, r); shine(c, x - 0.03, -0.055, 0.025, 0.02); }
    c.fillStyle = '#7CC36B';
    c.beginPath(); c.moveTo(-0.48, -0.04); c.quadraticCurveTo(0, 0.12, 0.48, -0.04); c.quadraticCurveTo(0, 0.44, -0.48, -0.04); c.fill();
  }],
  melon: ['#F2635F', (c) => {
    c.rotate(-0.12);
    for (const [r, col] of [[0.48, '#4E9E57'], [0.425, '#E9F7D6'], [0.385, '#F2635F']]) { c.fillStyle = col; c.beginPath(); c.moveTo(-r, -0.2); c.arc(0, -0.2, r, Math.PI, 0, true); c.fill(); }
    c.fillStyle = '#4A3040';
    for (const [x, y] of [[-0.2, -0.1], [0, -0.09], [0.2, -0.1], [-0.11, 0.03], [0.11, 0.03]]) E(c, x, y, 0.022, 0.035);
  }],
  carrot: ['#F79443', (c) => {
    c.rotate(0.6);
    c.fillStyle = '#6DB863';
    for (const a of [-0.5, 0.5, 0]) { c.save(); c.translate(0, -0.24); c.rotate(a); E(c, 0, -0.13, 0.055, 0.15); c.restore(); }
    c.fillStyle = '#EC7F2C';
    c.beginPath(); c.moveTo(-0.17, -0.2); c.quadraticCurveTo(0, -0.33, 0.17, -0.2); c.quadraticCurveTo(0.14, 0.2, 0, 0.48); c.quadraticCurveTo(-0.14, 0.2, -0.17, -0.2); c.fill();
    c.fillStyle = '#FF9F4C';
    c.beginPath(); c.moveTo(-0.15, -0.19); c.quadraticCurveTo(-0.02, -0.3, 0.1, -0.2); c.quadraticCurveTo(0.07, 0.15, -0.01, 0.4); c.quadraticCurveTo(-0.12, 0.15, -0.15, -0.19); c.fill();
    line(c, '#DD7324', 0.025, -0.13, -0.06, -0.03, -0.05); line(c, '#DD7324', 0.025, 0.12, 0.04, 0.03, 0.05); line(c, '#DD7324', 0.025, -0.08, 0.16, -0.01, 0.17);
  }],
  berry: ['#F0505F', (c) => {
    c.fillStyle = '#D63C50';
    c.beginPath(); c.moveTo(0, 0.46); c.bezierCurveTo(-0.3, 0.32, -0.46, -0.04, -0.27, -0.2); c.quadraticCurveTo(0, -0.33, 0.27, -0.2); c.bezierCurveTo(0.46, -0.04, 0.3, 0.32, 0, 0.46); c.fill();
    c.fillStyle = '#F25A68';
    c.beginPath(); c.moveTo(-0.02, 0.4); c.bezierCurveTo(-0.27, 0.27, -0.41, -0.04, -0.25, -0.17); c.quadraticCurveTo(0, -0.28, 0.2, -0.17); c.bezierCurveTo(0.34, -0.02, 0.2, 0.26, -0.02, 0.4); c.fill();
    c.fillStyle = '#FFE38A';
    for (const [x, y] of [[-0.18, -0.02], [0, -0.05], [0.18, -0.02], [-0.1, 0.11], [0.09, 0.11], [0, 0.25]]) E(c, x, y, 0.017, 0.028);
    c.fillStyle = '#5FA85A';
    for (const a of [-1.15, -0.55, 0, 0.55, 1.15]) { c.save(); c.translate(0, -0.23); c.rotate(a); E(c, 0, -0.1, 0.05, 0.13); c.restore(); }
    c.save(); c.translate(0, -0.22); for (const a of [-2, 2, -1.6, 1.6]) { c.save(); c.rotate(a); E(c, 0, -0.1, 0.045, 0.12); c.restore(); } c.restore();
  }],
  honey: ['#FFC53D', (c) => {
    c.fillStyle = '#C98544';
    R(c, -0.32, -0.2, 0.64, 0.62, 0.22);
    c.fillStyle = '#E0A05A';
    R(c, -0.32, -0.2, 0.58, 0.57, 0.22);
    c.fillStyle = '#FFC53D';
    R(c, -0.28, -0.35, 0.56, 0.2, 0.09);
    R(c, -0.23, -0.27, 0.13, 0.32, 0.065); R(c, -0.03, -0.27, 0.11, 0.21, 0.055); R(c, 0.13, -0.27, 0.11, 0.28, 0.055);
    c.fillStyle = '#FFDC7E';
    R(c, -0.24, -0.33, 0.42, 0.06, 0.03);
    c.fillStyle = '#FFF6E0';
    E(c, -0.01, 0.23, 0.17, 0.1);
    c.fillStyle = '#F2A72E';
    C(c, -0.05, 0.22, 0.045); C(c, 0.04, 0.24, 0.045);
  }],
  blueberry: ['#5C74C9', (c) => {
    c.fillStyle = '#6DB863';
    E(c, 0.2, -0.32, 0.17, 0.075, -0.4);
    for (const [x, y, r] of [[-0.17, -0.09, 0.2], [0.18, -0.06, 0.2], [0, 0.2, 0.22]]) {
      c.fillStyle = '#4559A8'; C(c, x, y + 0.02, r);
      c.fillStyle = '#6B83D6'; C(c, x - 0.01, y, r * 0.92);
      c.fillStyle = '#3B4C95';
      for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - Math.PI / 2; E(c, x + Math.cos(a) * r * 0.24, y - r * 0.2 + Math.sin(a) * r * 0.18, r * 0.15, r * 0.12); }
      shine(c, x - r * 0.52, y - r * 0.4, r * 0.12, r * 0.2, 0.6);
    }
  }],
};

export const crumbs = (name) => FOOD[name][0];

export function drawFood(ctx, name, x, y, size) {
  if (size < 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  FOOD[name][1](ctx);
  ctx.restore();
}

// A gingham napkin, held at its middle.
export function drawNapkin(ctx, x, y, size, color, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size, size);
  ctx.fillStyle = '#FFFFFF';
  R(ctx, -0.4, -0.36, 0.8, 0.74, 0.1);
  ctx.fillStyle = color;
  ctx.globalAlpha *= 0.45;
  for (const d of [-0.26, 0, 0.26]) { ctx.fillRect(d - 0.065, -0.36, 0.13, 0.74); ctx.fillRect(-0.4, d - 0.05, 0.8, 0.13); }
  ctx.restore();
}
