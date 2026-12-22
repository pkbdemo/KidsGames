// Drawings for 小火車接朋友: the train, the places it visits, the tunnel.
// The train is authored in units of one seat (q): origin = on the rail, y up is negative.

import { TAU, lerp, mulberry32 } from './util.js';
import { roundRect, drawSparkle } from './draw.js';
import { drawHead } from './animals.js';

const INK = '#2E2A3A';

export const LIVERY = [
  { main: '#EF6F62', dark: '#D45750', trim: '#FFD25E', roof: '#5C7FC4', seat: '#FFF1D8' },
  { main: '#5B9BD9', dark: '#447FBE', trim: '#FFD25E', roof: '#EF6F62', seat: '#EAF4FF' },
  { main: '#62B981', dark: '#4A9E6B', trim: '#FFE08A', roof: '#F0924F', seat: '#F1FAE8' },
  { main: '#A483D6', dark: '#8A69BF', trim: '#FFD96E', roof: '#4FA8A0', seat: '#F6EFFF' },
];

const C = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const E = (ctx, x, y, rx, ry, rot = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const R = (ctx, x, y, w, h, r) => { roundRect(ctx, x, y, w, h, r); ctx.fill(); };

function wheel(ctx, x, r, turn, color) {
  ctx.fillStyle = '#4A4458';
  C(ctx, x, -r, r);
  ctx.fillStyle = color;
  C(ctx, x, -r, r * 0.72);
  ctx.strokeStyle = '#4A4458';
  ctx.lineWidth = r * 0.16;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const a = turn / r + (i * Math.PI) / 3;
    ctx.moveTo(x + Math.cos(a) * r * 0.66, -r + Math.sin(a) * r * 0.66);
    ctx.lineTo(x - Math.cos(a) * r * 0.66, -r - Math.sin(a) * r * 0.66);
  }
  ctx.stroke();
  ctx.fillStyle = '#4A4458';
  C(ctx, x, -r, r * 0.2);
}

export const ENGINE_W = 1.62;
export const CHIMNEY = { x: 0.96, y: -1.5 };

// o: turn (distance rolled, in seats), blink, happy, asleep, mouth 0..1, lamp 0..1
export function drawEngine(ctx, P, o = {}) {
  ctx.lineCap = 'round';
  ctx.fillStyle = '#4A4458';
  R(ctx, -0.12, -0.36, 0.3, 0.09, 0.04); // coupling
  // cow catcher
  ctx.fillStyle = P.trim;
  ctx.beginPath(); ctx.moveTo(1.3, -0.4); ctx.lineTo(1.62, -0.06); ctx.lineTo(1.2, -0.06); ctx.fill();
  // cab, with the duckling driving
  ctx.fillStyle = P.dark;
  R(ctx, 0.04, -1.42, 0.62, 1.1, 0.07);
  ctx.fillStyle = P.main;
  R(ctx, 0.04, -1.42, 0.62, 1.05, 0.07);
  ctx.save();
  roundRect(ctx, 0.12, -1.3, 0.46, 0.5, 0.1);
  ctx.fillStyle = '#FFF6DF';
  ctx.fill();
  ctx.clip();
  ctx.translate(0.35, -0.5);
  ctx.scale(0.66, 0.66);
  drawHead(ctx, 'duck', { blink: o.blink || o.asleep, happy: o.happy, mouth: o.mouth || 0 });
  ctx.fillStyle = '#4470B8'; // driver's cap
  ctx.beginPath(); ctx.ellipse(0, -0.83, 0.23, 0.13, 0, Math.PI, TAU); ctx.fill();
  R(ctx, -0.24, -0.86, 0.54, 0.055, 0.027);
  ctx.restore();
  ctx.strokeStyle = P.trim;
  ctx.lineWidth = 0.035;
  roundRect(ctx, 0.12, -1.3, 0.46, 0.5, 0.1); ctx.stroke();
  ctx.fillStyle = P.roof;
  R(ctx, -0.05, -1.53, 0.8, 0.14, 0.07);
  // chimney, dome, boiler
  ctx.fillStyle = '#4A4458';
  ctx.beginPath(); ctx.moveTo(0.88, -0.95); ctx.lineTo(0.85, -1.36); ctx.lineTo(1.07, -1.36); ctx.lineTo(1.04, -0.95); ctx.fill();
  ctx.fillStyle = P.trim;
  R(ctx, 0.81, -1.44, 0.3, 0.1, 0.045);
  E(ctx, 0.75, -1.02, 0.08, 0.1);
  ctx.fillStyle = P.dark;
  R(ctx, 0.6, -1.02, 0.72, 0.68, 0.1);
  ctx.fillStyle = P.main;
  R(ctx, 0.6, -1.02, 0.72, 0.6, 0.1);
  ctx.fillStyle = P.trim;
  ctx.fillRect(0.72, -1.02, 0.045, 0.68);
  ctx.fillStyle = '#5A5468';
  R(ctx, 0.02, -0.4, 1.36, 0.12, 0.05);
  // the face
  ctx.fillStyle = P.dark;
  C(ctx, 1.18, -0.7, 0.41);
  ctx.fillStyle = '#FFF3DC';
  C(ctx, 1.19, -0.7, 0.345);
  const shut = o.blink || o.asleep;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.035;
  for (const s of [-1, 1]) {
    const x = 1.21 + s * 0.13;
    ctx.fillStyle = '#FFB3B0';
    E(ctx, x + s * 0.08, -0.6, 0.055, 0.035);
    if (shut || o.happy) {
      ctx.beginPath();
      if (o.happy && !shut) ctx.arc(x, -0.74, 0.05, Math.PI, TAU); else ctx.arc(x, -0.78, 0.05, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else {
      ctx.fillStyle = INK;
      E(ctx, x, -0.76, 0.045, 0.06);
      ctx.fillStyle = '#FFFFFF';
      C(ctx, x + 0.015, -0.785, 0.018);
    }
  }
  if (o.mouth > 0.1) { ctx.fillStyle = '#A9423F'; E(ctx, 1.21, -0.55, 0.055, 0.035 + o.mouth * 0.05); } else { ctx.beginPath(); ctx.arc(1.21, -0.61, 0.075, 0.35, Math.PI - 0.35); ctx.stroke(); }
  // headlamp
  ctx.fillStyle = P.trim;
  C(ctx, 1.24, -1.13, 0.085);
  ctx.fillStyle = o.lamp > 0.3 ? '#FFFDE0' : '#FFF3C4';
  C(ctx, 1.25, -1.13, 0.055);
  // wheels and rod
  const t = o.turn || 0;
  wheel(ctx, 0.3, 0.23, t, P.trim);
  wheel(ctx, 0.84, 0.23, t, P.trim);
  wheel(ctx, 1.24, 0.15, t, P.trim);
  const a = t / 0.23;
  ctx.strokeStyle = '#C9CDD8';
  ctx.lineWidth = 0.055;
  ctx.beginPath(); ctx.moveTo(0.3 + Math.cos(a) * 0.12, -0.23 + Math.sin(a) * 0.12); ctx.lineTo(0.84 + Math.cos(a) * 0.12, -0.23 + Math.sin(a) * 0.12); ctx.stroke();
}

export const PANEL = 0.46; // height of a carriage's side
export const FLOOR = 0.28; // of the lower deck, above the rail
export const DECK = 1.24; // from one deck to the next

// One carriage. `inside(deck)` draws whoever sits there, between back wall and side panel.
export function drawCar(ctx, P, car, turn, inside) {
  const w = car.w;
  ctx.fillStyle = '#4A4458';
  R(ctx, w - 0.08, -0.36, 0.3, 0.09, 0.04);
  if (car.up) {
    ctx.fillStyle = P.seat;
    ctx.fillRect(0.08, -FLOOR - DECK, w - 0.16, DECK);
    ctx.fillStyle = P.trim;
    for (const x of [0.06, w - 0.13]) ctx.fillRect(x, -FLOOR - DECK, 0.07, DECK);
  }
  for (let d = 0; d <= (car.up ? 1 : 0); d++) {
    const y = -FLOOR - d * DECK;
    inside(d);
    ctx.fillStyle = P.dark;
    R(ctx, 0, y - PANEL, w, PANEL, 0.12);
    ctx.fillStyle = P.main;
    R(ctx, 0, y - PANEL, w, PANEL - 0.06, 0.12);
    ctx.fillStyle = P.trim;
    R(ctx, -0.03, y - PANEL - 0.04, w + 0.06, 0.09, 0.045);
    ctx.fillStyle = '#FFFBF2';
    const n = d ? car.up : car.down;
    for (let i = 0; i < n; i++) drawSparkle(ctx, w / 2 + (i - (n - 1) / 2), y - PANEL * 0.46, 0.11);
  }
  ctx.fillStyle = '#5A5468';
  R(ctx, 0.06, -FLOOR - 0.02, w - 0.12, 0.09, 0.04);
  wheel(ctx, 0.36, 0.16, turn, P.trim);
  wheel(ctx, w - 0.36, 0.16, turn, P.trim);
}

// An empty place: a cushion with a dashed outline that says "somebody goes here".
export function drawSeat(ctx, P, glow) {
  ctx.fillStyle = glow > 0 ? '#FFF4C4' : '#FFFBF2';
  ctx.strokeStyle = P.dark;
  ctx.lineWidth = 0.035;
  ctx.setLineDash([0.09, 0.075]);
  ctx.beginPath(); ctx.arc(0, -0.72, 0.33 + glow * 0.02, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.setLineDash([]);
}

/* ------------------------------------------------------------------ */
/* Places                                                              */
/* ------------------------------------------------------------------ */

export const PLACES = {
  meadow: { sky: ['#9BDAF3', '#E6F6E6'], far: '#B9DFB0', mid: '#93CD8C', ground: '#8CCB7D', near: '#76BC6C', pave: '#F2E3C6', line: '#DCC7A0', rock: '#86B983', tree: '#64AE6B', tree2: '#7DC07A', land: 'house' },
  autumn: { sky: ['#A9DBF0', '#FFF0D2'], far: '#F0D49A', mid: '#E9BB74', ground: '#D9C274', near: '#C9AE5C', pave: '#F3DFC4', line: '#DDC09C', rock: '#C99A62', tree: '#E98F4B', tree2: '#F2B04F', land: 'barn' },
  spring: { sky: ['#B4DCF7', '#FBE9F3'], far: '#CFE3B8', mid: '#AFD69A', ground: '#A2D28E', near: '#8CC47B', pave: '#F1E4D6', line: '#DAC6B2', rock: '#95BC8C', tree: '#F6A9C2', tree2: '#FBC3D4', land: 'mill' },
  park: { sky: ['#8FD3F4', '#FFF3D6'], far: '#C7E5BE', mid: '#A3D69B', ground: '#F4DDB2', near: '#E9CB95', pave: '#F9E7C6', line: '#EACF9E', rock: '#86B983', tree: '#5FB07A', tree2: '#79C48C', land: 'wheel' },
  sea: { sky: ['#7FCDF2', '#E2F7FA'], far: '#59BBD8', mid: '#7ACFE2', ground: '#FBE6B4', near: '#F1D596', pave: '#FBEAC4', line: '#EFD49A', rock: '#C9B07E', tree: '#58B27C', tree2: '#6FC28B', land: 'light' },
  snow: { sky: ['#A8CFF0', '#EFF6FF'], far: '#CBDCF2', mid: '#E2ECFA', ground: '#F6FAFF', near: '#E3ECF8', pave: '#EDF3FC', line: '#CFDDEF', rock: '#B9CBE4', tree: '#5E9C8C', tree2: '#74AE9C', land: 'cabin' },
};

const jitter = Array.from({ length: 64 }, ((r) => () => r())(mulberry32(77)));
const J = (i, k = 0) => jitter[(((i * 7 + k * 13) % 64) + 64) % 64];

// Calls draw(x, i) for every item of an endless row that is on screen between x0 and x1.
function row(x0, x1, scroll, gap, half, draw) {
  for (let i = Math.floor((x0 - half + scroll) / gap); i * gap - scroll < x1 + half; i++) draw(i * gap - scroll, i);
}

function tree(ctx, P, kind, x, y, h, i) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(h, h);
  const c = J(i, 1) > 0.5 ? P.tree : P.tree2;
  if (kind === 'light') { // palm
    ctx.strokeStyle = '#C08D5C';
    ctx.lineWidth = 0.07;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(0.02, -0.45, 0.12, -0.78); ctx.stroke();
    ctx.fillStyle = c;
    for (const a of [-2.75, -2.1, -1.45, -0.8, -0.2, 0.35]) E(ctx, 0.12 + Math.cos(a) * 0.2, -0.78 + Math.sin(a) * 0.12 + Math.abs(Math.cos(a)) * 0.05, 0.24, 0.065, Math.cos(a) > 0 ? a * 0.6 + 0.35 : (a + Math.PI) * 0.6 - 0.35);
    ctx.fillStyle = '#9A6B42';
    C(ctx, 0.08, -0.72, 0.04); C(ctx, 0.17, -0.71, 0.04);
  } else if (kind === 'cabin') { // snowy pine
    ctx.fillStyle = '#A57B5A';
    ctx.fillRect(-0.05, -0.16, 0.1, 0.16);
    for (const [yy, w, hh] of [[-0.12, 0.34, 0.42], [-0.38, 0.27, 0.36], [-0.62, 0.19, 0.34]]) {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(-w, yy); ctx.quadraticCurveTo(0, yy + 0.07, w, yy); ctx.lineTo(0, yy - hh); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(-w * 0.45, yy - hh * 0.55); ctx.quadraticCurveTo(0, yy - hh * 0.36, w * 0.45, yy - hh * 0.55); ctx.lineTo(0, yy - hh); ctx.fill();
    }
  } else {
    ctx.fillStyle = '#A97F5B';
    ctx.fillRect(-0.045, -0.4, 0.09, 0.4);
    ctx.fillStyle = c;
    C(ctx, 0, -0.68, 0.27); C(ctx, -0.17, -0.52, 0.19); C(ctx, 0.17, -0.52, 0.19);
    if (kind === 'barn') { ctx.fillStyle = '#E4574E'; for (const [a, b] of [[-0.14, -0.6], [0.1, -0.74], [0.16, -0.5]]) C(ctx, a, b, 0.04); }
  }
  ctx.restore();
}

// The one big thing that tells you where you are. Unit = its height, standing at (0, 0).
function landmark(ctx, P, t) {
  switch (P.land) {
    case 'wheel': {
      const cy = -0.56, r = 0.42;
      ctx.strokeStyle = '#8E8AC0';
      ctx.lineWidth = 0.03;
      ctx.beginPath(); ctx.moveTo(-0.22, 0); ctx.lineTo(0, cy); ctx.lineTo(0.22, 0); ctx.stroke();
      ctx.strokeStyle = '#FFFBF2';
      ctx.lineWidth = 0.026;
      ctx.beginPath(); ctx.arc(0, cy, r, 0, TAU);
      for (let i = 0; i < 4; i++) { const a = t * 0.35 + (i * Math.PI) / 4; ctx.moveTo(Math.cos(a) * r, cy + Math.sin(a) * r); ctx.lineTo(-Math.cos(a) * r, cy - Math.sin(a) * r); }
      ctx.stroke();
      const cs = ['#FF7E8B', '#FFD25E', '#5FA9D6', '#7CC66B'];
      for (let i = 0; i < 8; i++) {
        const a = t * 0.35 + (i * Math.PI) / 4, x = Math.cos(a) * r, y = cy + Math.sin(a) * r;
        ctx.fillStyle = cs[i % 4];
        ctx.beginPath(); ctx.arc(x, y + 0.03, 0.065, 0, Math.PI); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x - 0.07, y); ctx.quadraticCurveTo(x, y - 0.11, x + 0.07, y); ctx.fill();
      }
      ctx.fillStyle = '#FFD25E';
      C(ctx, 0, cy, 0.05);
      // big top next door
      ctx.translate(0.78, 0);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 ? '#FFFBF2' : '#F27C74';
        const a = -0.36 + i * 0.12;
        ctx.beginPath(); ctx.moveTo(0, -0.56); ctx.lineTo(a, -0.3); ctx.lineTo(a, 0); ctx.lineTo(a + 0.12, 0); ctx.lineTo(a + 0.12, -0.3); ctx.fill();
      }
      ctx.fillStyle = '#FFD25E';
      ctx.beginPath(); ctx.moveTo(0, -0.68); ctx.lineTo(0.12, -0.63); ctx.lineTo(0, -0.58); ctx.fill();
      ctx.fillRect(-0.008, -0.68, 0.016, 0.13);
      break;
    }
    case 'light':
      ctx.fillStyle = '#B7A07A';
      E(ctx, 0, 0, 0.36, 0.1);
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i % 2 ? '#FFFBF2' : '#EF6F62';
        const a = 0.16 - i * 0.018, b = 0.16 - (i + 1) * 0.018, y = -i * 0.17;
        ctx.beginPath(); ctx.moveTo(-a, y); ctx.lineTo(a, y); ctx.lineTo(b, y - 0.172); ctx.lineTo(-b, y - 0.172); ctx.fill();
      }
      ctx.fillStyle = '#FFF0A8';
      ctx.fillRect(-0.065, -0.81, 0.13, 0.13);
      ctx.fillStyle = '#5C7FC4';
      R(ctx, -0.12, -0.7, 0.24, 0.035, 0.015);
      ctx.beginPath(); ctx.moveTo(-0.1, -0.8); ctx.lineTo(0, -0.95); ctx.lineTo(0.1, -0.8); ctx.fill();
      break;
    case 'cabin':
      ctx.fillStyle = '#B98560';
      ctx.fillRect(-0.36, -0.42, 0.72, 0.42);
      ctx.fillStyle = '#A5734F';
      for (const y of [-0.34, -0.24, -0.14, -0.04]) ctx.fillRect(-0.36, y, 0.72, 0.018);
      ctx.fillStyle = '#8C5F42';
      ctx.fillRect(0.16, -0.86, 0.1, 0.3);
      ctx.fillStyle = '#FFFFFF';
      R(ctx, 0.14, -0.9, 0.14, 0.07, 0.03);
      ctx.beginPath(); ctx.moveTo(-0.5, -0.38); ctx.quadraticCurveTo(-0.46, -0.44, 0, -0.84); ctx.quadraticCurveTo(0.46, -0.44, 0.5, -0.38); ctx.quadraticCurveTo(0, -0.47, -0.5, -0.38); ctx.fill();
      ctx.strokeStyle = '#A9BEDC'; ctx.lineWidth = 0.014; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.fillStyle = '#FFE08A';
      R(ctx, -0.26, -0.32, 0.18, 0.18, 0.03);
      ctx.fillStyle = '#8C5F42';
      R(ctx, 0.05, -0.32, 0.19, 0.32, 0.05);
      break;
    case 'mill': {
      ctx.fillStyle = '#FFF6E8';
      ctx.beginPath(); ctx.moveTo(-0.2, 0); ctx.lineTo(0.2, 0); ctx.lineTo(0.13, -0.6); ctx.lineTo(-0.13, -0.6); ctx.fill();
      ctx.fillStyle = '#EF8A8F';
      ctx.beginPath(); ctx.moveTo(-0.17, -0.59); ctx.quadraticCurveTo(0, -0.86, 0.17, -0.59); ctx.fill();
      ctx.fillStyle = '#B98560';
      R(ctx, -0.06, -0.2, 0.12, 0.2, 0.05);
      for (let i = 0; i < 4; i++) {
        ctx.save(); ctx.translate(0, -0.6); ctx.rotate(t * 0.7 + (i * Math.PI) / 2);
        ctx.fillStyle = '#8FB4E0'; R(ctx, 0.05, -0.015, 0.36, 0.1, 0.02);
        ctx.fillStyle = '#A5734F'; ctx.fillRect(0, -0.015, 0.42, 0.028);
        ctx.restore();
      }
      break;
    }
    default: { // house or barn
      const barn = P.land === 'barn';
      ctx.fillStyle = barn ? '#D9635A' : '#FFF3DC';
      ctx.fillRect(-0.34, -0.45, 0.68, 0.45);
      if (barn) { ctx.beginPath(); ctx.moveTo(-0.34, -0.44); ctx.lineTo(-0.2, -0.7); ctx.lineTo(0, -0.82); ctx.lineTo(0.2, -0.7); ctx.lineTo(0.34, -0.44); ctx.fill(); }
      ctx.fillStyle = barn ? '#8E5145' : '#EF8068';
      if (barn) {
        ctx.beginPath(); ctx.moveTo(-0.4, -0.42); ctx.lineTo(-0.23, -0.74); ctx.lineTo(0, -0.88); ctx.lineTo(0.23, -0.74); ctx.lineTo(0.4, -0.42); ctx.lineTo(0.33, -0.42); ctx.lineTo(0.18, -0.68); ctx.lineTo(0, -0.79); ctx.lineTo(-0.18, -0.68); ctx.lineTo(-0.33, -0.42); ctx.fill();
        ctx.fillStyle = '#FFF3DC';
        ctx.fillRect(-0.15, -0.32, 0.3, 0.32);
        ctx.fillStyle = '#D9635A';
        ctx.fillRect(-0.12, -0.29, 0.24, 0.29);
        ctx.fillStyle = '#FFF3DC';
        C(ctx, 0, -0.58, 0.07);
      } else {
        ctx.beginPath(); ctx.moveTo(-0.46, -0.43); ctx.lineTo(-0.28, -0.76); ctx.lineTo(0.28, -0.76); ctx.lineTo(0.46, -0.43); ctx.fill();
        ctx.fillStyle = '#9ACBE4';
        R(ctx, -0.25, -0.33, 0.17, 0.17, 0.03); R(ctx, 0.08, -0.33, 0.17, 0.17, 0.03);
        ctx.fillStyle = '#B98560';
        R(ctx, -0.055, -0.27, 0.11, 0.27, 0.03);
      }
    }
  }
}

function boat(ctx, x, y, s, color) {
  ctx.fillStyle = '#FFFBF2';
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.95); ctx.lineTo(x + s * 0.5, y - s * 0.22); ctx.lineTo(x, y - s * 0.22); ctx.fill();
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x - s * 0.06, y - s * 0.8); ctx.lineTo(x - s * 0.38, y - s * 0.22); ctx.lineTo(x - s * 0.06, y - s * 0.22); ctx.fill();
  ctx.fillStyle = '#C07A52';
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y - s * 0.16); ctx.lineTo(x + s * 0.55, y - s * 0.16); ctx.lineTo(x + s * 0.35, y + s * 0.08); ctx.lineTo(x - s * 0.32, y + s * 0.08); ctx.fill();
}

// Everything behind the track, between screen x0 and x1. scroll = px travelled,
// away = how far (px) the station is from its place in the middle of the screen.
export function drawPlace(ctx, L, name, x0, x1, scroll, away, t) {
  const P = PLACES[name];
  const { W, S, gy, q0 } = L;
  const g = ctx.createLinearGradient(0, 0, 0, gy);
  g.addColorStop(0, P.sky[0]);
  g.addColorStop(1, P.sky[1]);
  ctx.fillStyle = g;
  ctx.fillRect(x0, 0, x1 - x0, gy + 2);
  // sun and clouds
  const sx = W * (L.tall ? 0.36 : 0.86), sy = L.safe.top + (L.tall ? 84 : S * 0.13), sr = S * 0.075;
  ctx.fillStyle = 'rgba(255,243,190,.55)';
  C(ctx, sx, sy, sr * 1.55);
  ctx.fillStyle = '#FFE07A';
  C(ctx, sx, sy, sr);
  ctx.fillStyle = '#FFFFFF';
  ctx.globalAlpha = 0.9;
  row(x0, x1, scroll * 0.06 + t * 5, S * 0.85, S * 0.2, (x, i) => {
    const y = L.safe.top + S * (0.1 + J(i) * (L.tall ? 0.32 : 0.14)), s = S * (0.045 + J(i, 2) * 0.025);
    C(ctx, x, y, s); C(ctx, x - s * 1.1, y + s * 0.3, s * 0.7); C(ctx, x + s * 1.15, y + s * 0.25, s * 0.78);
    R(ctx, x - s * 1.7, y + s * 0.2, s * 3.5, s * 0.8, s * 0.4);
  });
  ctx.globalAlpha = 1;
  if (name === 'sea') {
    const top = gy - S * 0.2;
    ctx.fillStyle = P.far;
    ctx.fillRect(x0, top, x1 - x0, gy - top);
    ctx.fillStyle = P.mid;
    ctx.fillRect(x0, top + S * 0.11, x1 - x0, gy - top - S * 0.11);
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = Math.max(1.5, S * 0.005);
    ctx.lineCap = 'round';
    ctx.beginPath();
    row(x0, x1, scroll * 0.25, S * 0.17, S * 0.1, (x, i) => { const y = top + S * (0.025 + J(i) * 0.14), w = S * (0.03 + J(i, 1) * 0.03), d = Math.sin(t * 1.2 + i) * S * 0.01; ctx.moveTo(x - w + d, y); ctx.quadraticCurveTo(x + d, y - S * 0.008, x + w + d, y); });
    ctx.stroke();
    row(x0, x1, scroll * 0.2, S * 0.8, S * 0.1, (x, i) => boat(ctx, x + S * 0.2, top + S * 0.05 + Math.sin(t + i) * S * 0.006, S * 0.13, ['#FF7E8B', '#FFD25E', '#7CC66B'][((i % 3) + 3) % 3]));
  } else if (name === 'snow') {
    row(x0, x1, scroll * 0.12, S * 0.62, S * 0.6, (x, i) => {
      const h = S * (0.42 + J(i) * 0.2), w = S * 0.5;
      ctx.fillStyle = P.far;
      ctx.beginPath(); ctx.moveTo(x - w, gy); ctx.lineTo(x, gy - h); ctx.lineTo(x + w, gy); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      const u = 0.36;
      ctx.beginPath(); ctx.moveTo(x, gy - h); ctx.lineTo(x + w * u, gy - h * (1 - u)); ctx.lineTo(x + w * u * 0.4, gy - h * (1 - u * 0.75)); ctx.lineTo(x, gy - h * (1 - u * 1.15)); ctx.lineTo(x - w * u * 0.45, gy - h * (1 - u * 0.75)); ctx.lineTo(x - w * u, gy - h * (1 - u)); ctx.fill();
    });
  } else {
    ctx.fillStyle = P.far;
    row(x0, x1, scroll * 0.12, S * 0.7, S * 0.7, (x, i) => E(ctx, x, gy + S * 0.04, S * 0.62, S * (0.24 + J(i) * 0.13)));
  }
  if (name !== 'sea') {
    ctx.fillStyle = P.mid;
    row(x0, x1, scroll * 0.3, S * 0.6, S * 0.6, (x, i) => E(ctx, x + S * 0.2, gy + S * 0.05, S * 0.5, S * (0.13 + J(i, 3) * 0.07)));
  }
  // landmark: stands beside the station, in the gap the train leaves
  const lx = W * (L.tall ? 0.76 : 0.15) + away * 0.55, lh = Math.min(S * 0.66, (gy - L.safe.top) * 0.96);
  row(x0, x1, scroll * 0.55, S * 0.4, S * 0.2, (x, i) => {
    const xx = x + J(i) * S * 0.16;
    if (Math.abs(xx - lx) > lh * 0.4) tree(ctx, P, P.land, xx, gy + S * 0.02, S * (0.22 + J(i, 2) * 0.1), i);
  });
  if (lx > x0 - lh * 1.3 && lx < x1 + lh) {
    ctx.save();
    ctx.translate(lx, gy + S * 0.02);
    ctx.scale(lh, lh);
    landmark(ctx, P, t);
    ctx.restore();
  }
  ctx.fillStyle = P.ground;
  ctx.fillRect(x0, gy, x1 - x0, L.H - gy);
  // tufts by the track
  ctx.fillStyle = P.near;
  row(x0, x1, scroll, S * 0.23, S * 0.1, (x, i) => E(ctx, x + J(i) * S * 0.1, gy + q0 * 0.06, S * 0.05, S * 0.018));
}

// What lies in front of the track.
export function drawFront(ctx, L, name, x0, x1, scroll, away, t) {
  const P = PLACES[name];
  const { W, H, S, padY } = L;
  ctx.fillStyle = P.ground;
  ctx.fillRect(x0, padY, x1 - x0, H - padY);
  row(x0, x1, scroll, S * 0.3, S * 0.1, (x, i) => {
    const y = padY + (H - padY) * (0.12 + J(i) * 0.8), xx = x + J(i, 1) * S * 0.2;
    if (Math.abs(xx - W / 2 - away) < W * 0.56) return;
    ctx.fillStyle = P.near;
    E(ctx, xx, y, S * 0.05, S * 0.016);
    if (name === 'snow' || name === 'sea') return;
    ctx.fillStyle = ['#FFFFFF', '#FFD25E', '#FF9FB2'][((i % 3) + 3) % 3];
    for (let k = 0; k < 3; k++) C(ctx, xx + (k - 1) * S * 0.024, y - S * (0.02 + (k % 2) * 0.012), S * 0.009);
  });
  // the platform
  const px = W / 2 + away - W * 0.54, pw = W * 1.08;
  if (px > x1 || px + pw < x0) return;
  ctx.fillStyle = P.pave;
  ctx.fillRect(px, padY, pw, H - padY);
  ctx.strokeStyle = P.line;
  ctx.lineWidth = Math.max(1.5, S * 0.004);
  const natural = P.land === 'light' || P.land === 'cabin';
  ctx.beginPath();
  if (!natural) {
    for (let k = 1; k < 5; k++) { const y = padY + (H - padY) * (k / 5) ** 1.3; ctx.moveTo(px, y); ctx.lineTo(px + pw, y); }
    for (let k = -6; k <= 6; k++) { ctx.moveTo(W / 2 + away + k * W * 0.1, padY); ctx.lineTo(W / 2 + away + k * W * 0.15, H); }
  } else {
    for (let k = 0; k < 12; k++) { const x = px + pw * J(k, 4), y = padY + (H - padY) * (0.15 + 0.8 * J(k, 5)), w = S * 0.05; ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y - w * 0.35, x + w, y); }
  }
  ctx.stroke();
  if (P.land === 'light') { // starfish and a sandcastle
    ctx.fillStyle = '#F0C67C';
    const cx = W * 0.5 + away, cy = H - L.safe.bottom - S * 0.015, s = S * 0.1;
    if (L.tall) { ctx.fillRect(cx - s, cy - s * 0.7, s * 2, s * 0.7); for (const k of [-0.85, 0, 0.85]) { ctx.fillRect(cx + k * s - s * 0.25, cy - s * 1.2, s * 0.5, s); ctx.beginPath(); ctx.moveTo(cx + k * s - s * 0.33, cy - s * 1.2); ctx.lineTo(cx + k * s, cy - s * 1.7); ctx.lineTo(cx + k * s + s * 0.33, cy - s * 1.2); ctx.fill(); } }
  }
  ctx.fillStyle = '#FFD25E'; // yellow line along the edge
  ctx.fillRect(px, padY, pw, Math.max(4, S * 0.014));
}

export function drawTrack(ctx, L, x0, x1, scroll, dark) {
  const { rail, padY, q0 } = L;
  ctx.fillStyle = dark ? '#4A4370' : '#CDBBA2';
  ctx.fillRect(x0, rail - q0 * 0.03, x1 - x0, padY - rail + q0 * 0.03 + 1);
  ctx.fillStyle = dark ? '#3A3460' : '#A67C5B';
  row(x0, x1, scroll, q0 * 0.42, q0 * 0.2, (x) => R(ctx, x, rail + q0 * 0.02, q0 * 0.2, q0 * 0.12, q0 * 0.03));
  ctx.fillStyle = dark ? '#8F8BB5' : '#8A8798';
  ctx.fillRect(x0, rail - q0 * 0.015, x1 - x0, Math.max(3, q0 * 0.055));
}

// Cut-away view of the inside of a mountain, with lamps and glow-worms going by.
export function drawTunnel(ctx, L, x0, x1, scroll, t) {
  const { S, H, gy, rail } = L;
  const g = ctx.createLinearGradient(0, 0, 0, gy);
  g.addColorStop(0, '#2C2752');
  g.addColorStop(1, '#4B4379');
  ctx.fillStyle = g;
  ctx.fillRect(x0, 0, x1 - x0, H);
  ctx.fillStyle = '#383264';
  row(x0, x1, scroll * 0.8, S * 0.21, S * 0.2, (x, i) => { const y = rail * J(i, 1); R(ctx, x, y, S * 0.13, S * 0.045, S * 0.015); });
  row(x0, x1, scroll * 0.5, S * 0.09, S * 0.05, (x, i) => {
    ctx.fillStyle = ['#FFF0A8', '#A8F0D8', '#FFC2E0'][((i % 3) + 3) % 3];
    ctx.globalAlpha = 0.35 + 0.5 * Math.sin(t * 2 + i * 1.7) ** 2;
    C(ctx, x, rail * (0.08 + J(i) * 0.5), S * (0.004 + J(i, 2) * 0.006));
  });
  ctx.globalAlpha = 1;
  row(x0, x1, scroll, S * 0.95, S * 0.3, (x) => {
    const y = L.lampY;
    ctx.fillStyle = 'rgba(255,214,120,.16)';
    C(ctx, x, y, S * 0.2);
    C(ctx, x, y, S * 0.11);
    ctx.fillStyle = '#FFE59A';
    C(ctx, x, y, S * 0.028);
  });
}

// The cave floor in front of the track: glowing mushrooms and crystals.
export function drawCave(ctx, L, x0, x1, scroll, t) {
  const { S, H, padY } = L;
  ctx.fillStyle = '#332D5C';
  ctx.fillRect(x0, padY, x1 - x0, H - padY);
  ctx.fillStyle = '#453E72';
  ctx.fillRect(x0, padY, x1 - x0, S * 0.014);
  row(x0, x1, scroll, S * 0.24, S * 0.16, (x, i) => {
    const y = padY + (H - padY) * (0.2 + J(i) * 0.7), s = S * (0.05 + J(i, 1) * 0.035), c = ['#7FE3D0', '#FF9FCB', '#FFD978'][((i % 3) + 3) % 3];
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.1 + 0.05 * Math.sin(t * 2 + i);
    C(ctx, x, y - s * 0.7, s * 1.7);
    ctx.globalAlpha = 1;
    if (J(i, 2) > 0.45) {
      ctx.fillStyle = '#EFE8FF';
      R(ctx, x - s * 0.16, y - s * 0.75, s * 0.32, s * 0.75, s * 0.12);
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(x, y - s * 0.7, s * 0.62, s * 0.55, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      C(ctx, x - s * 0.26, y - s * 0.92, s * 0.09); C(ctx, x + s * 0.12, y - s * 1.04, s * 0.11);
    } else {
      for (const [d, h, r] of [[-0.35, 0.8, -0.3], [0.3, 0.95, 0.28], [0, 1.35, 0]]) {
        ctx.save(); ctx.translate(x + d * s, y); ctx.rotate(r);
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.moveTo(-s * 0.2, 0); ctx.lineTo(-s * 0.2, -h * s * 0.7); ctx.lineTo(0, -h * s); ctx.lineTo(s * 0.2, -h * s * 0.7); ctx.lineTo(s * 0.2, 0); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.beginPath(); ctx.moveTo(-s * 0.2, 0); ctx.lineTo(-s * 0.2, -h * s * 0.7); ctx.lineTo(0, -h * s); ctx.lineTo(-s * 0.04, 0); ctx.fill();
        ctx.restore();
      }
    }
  });
}

// The mountain's edge at x; side -1 = we go in here, 1 = we come out here.
export function drawPortal(ctx, L, name, x, side) {
  const { gy, W } = L;
  ctx.fillStyle = PLACES[name].rock;
  ctx.beginPath();
  ctx.moveTo(x, -2);
  ctx.bezierCurveTo(x + side * W * 0.12, gy * 0.12, x + side * W * 0.3, gy * 0.8, x + side * W * 0.62, gy + 2);
  ctx.lineTo(x, gy + 2);
  ctx.fill();
}

// The stone wall at the tunnel's mouth, from y0 down to y1.
export function drawWall(ctx, L, x, y0, y1) {
  const w = L.S * 0.075;
  ctx.fillStyle = '#9A93B8';
  ctx.fillRect(x - w / 2, y0, w, y1 - y0);
  ctx.fillStyle = '#B7B0D0';
  for (let y = y0 + w * 0.06, i = 0; y + w * 0.4 < y1; y += w * 0.8, i++) R(ctx, x - w / 2 + (i % 2) * w * 0.06, y, w * 0.94, Math.min(w * 0.7, y1 - y), w * 0.14);
}

function ring(ctx, c, k, from) {
  ctx.lineCap = 'butt';
  ctx.lineWidth = 0.115 * k;
  for (let j = 0; j < 5; j++) {
    ctx.strokeStyle = j % 2 ? '#FFFFFF' : c;
    ctx.beginPath(); ctx.ellipse(0, -0.2, 0.265, 0.1, 0, from + (j / 5) * Math.PI - 0.02, from + ((j + 1) / 5) * Math.PI + 0.02); ctx.stroke();
  }
}

// What a friend wears once we have arrived (units of the animal's height).
export function drawToy(ctx, land, i, k, t, part) {
  const c = ['#FF7E8B', '#FFD25E', '#5FA9D6', '#7CC66B', '#B38BE0'][i % 5];
  if (part === 'back') {
    if (land === 'light') ring(ctx, c, k, Math.PI);
    if (land !== 'wheel') return;
    const y = lerp(-0.3, -1.22, k), x = 0.32 + Math.sin(t * 1.4 + i) * 0.03;
    ctx.strokeStyle = '#8A8798';
    ctx.lineWidth = 0.012;
    ctx.beginPath(); ctx.moveTo(0.22, -0.26); ctx.quadraticCurveTo(0.26, y / 2 - 0.2, x, y + 0.16); ctx.stroke();
    ctx.fillStyle = c;
    E(ctx, x, y, 0.13 * k, 0.16 * k);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    E(ctx, x - 0.045, y - 0.05, 0.025 * k, 0.045 * k, 0.4);
  } else if (land === 'light') { // swimming ring, the near half
    ring(ctx, c, k, 0);
  } else if (land === 'cabin') { // scarf
    ctx.strokeStyle = c;
    ctx.lineCap = 'round';
    ctx.lineWidth = 0.085 * k;
    ctx.beginPath(); ctx.moveTo(-0.19, -0.4); ctx.quadraticCurveTo(0, -0.31, 0.19, -0.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.1, -0.36); ctx.lineTo(0.14, -0.19); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.7)';
    ctx.lineWidth = 0.02 * k;
    ctx.beginPath(); ctx.moveTo(0.1, -0.24); ctx.lineTo(0.17, -0.25); ctx.stroke();
  }
}
