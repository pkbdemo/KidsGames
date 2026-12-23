/**
 * 動物肚子餓 — feeding hungry animals.
 *
 * Every animal at the table dreams of one dish, and exactly those dishes wait on
 * the kitchen counter. Tap a dish (or an animal) and it flies to whoever wants
 * it, so there is no wrong choice; the pairing is there to be noticed. When all
 * plates are empty the faces are messy: tap to wipe them. What is still on the
 * counter is what is left to do. Breakfast, lunch, dinner seat 3, 4, 5 animals.
 */

import * as Art from './draw.js';
import { TAU, clamp, lerp, rand, pick, shuffle, easeInOutSine, easeOutBack } from './util.js';
import { drawAnimal, drawNightcap, drawPaws, TOWNSFOLK } from './animals.js';
import { drawFood, drawNapkin, crumbs } from './foods.js';
import { Particles, Timers } from './fx.js';
import { canvas, ctx, sound, buzz } from './app.js';

const MENU = { // the first helping, and the one for the next visit
  dog: ['bone', 'sausage'], cat: ['fish', 'shrimp'], pig: ['corn', 'yam'], cow: ['grass', 'pumpkin'],
  sheep: ['greens', 'apple'], duck: ['peas', 'melon'], rabbit: ['carrot', 'berry'], bear: ['honey', 'blueberry'],
};
const SEATS = [3, 4, 5];
const CAPS = ['#7FA8E0', '#F08FA0', '#8CC79A', '#B79AE0', '#F2B65E'];
const NAPKINS = ['#F27C8C', '#5FA9D6', '#7CC66B', '#F2B03E', '#A483D6'];
const ROOMS = [
  { say: 'h_morning', sky: ['#9BDAF3', '#FFF3D6'], hill: '#B5DEA6', wall: '#FFF0CF', low: '#FFE3B3', stripe: '#FFE9C2', wood: '#D9A06B', floor: '#EBC79A', tile: '#E5BF90', cloth: '#EF7F75', drape: '#F7A08F', lamp: '#EF7F75' },
  { say: 'h_noon', sky: ['#7CC9F2', '#DDF3FB'], hill: '#96D08C', wall: '#DDF3E4', low: '#C4E6D0', stripe: '#D0ECDA', wood: '#D3A071', floor: '#E8CDA2', tile: '#E1C497', cloth: '#5BB3A0', drape: '#7CC9B4', lamp: '#F2B84E' },
  { say: 'h_evening', sky: ['#39407F', '#9A86C4'], hill: '#5F6BA3', wall: '#EBDDF0', low: '#D8C4E3', stripe: '#E1D0E9', wood: '#BB8866', floor: '#D3B093', tile: '#CBA78A', cloth: '#7E86CE', drape: '#A78BCB', lamp: '#FFCB5C', night: true },
];
const SMEARS = [[-0.12, -0.475, 0.034], [0.125, -0.485, 0.03], [-0.06, -0.425, 0.027], [0.055, -0.42, 0.032], [0.165, -0.525, 0.018], [-0.165, -0.53, 0.02]];

const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

const F = {
  state: 'idle', // idle | set | feed | wait | wipe | full | sleep
  t: 0,
  meal: -1,
  room: ROOMS[0],
  cast: [], // { kind, food, helping, at: 'hungry'|'coming'|'eating'|'messy'|'wiping'|'clean', slot, u, ... }
  helpings: {}, // how often each animal has been here
  fade: 0, // 1 = still showing the room before
  stepT: 0,
  idleT: 0,
  nags: 0,
  dark: 0,
  sleepPending: false,
  sleeping: false,
};
let L = null;

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const layer = document.createElement('canvas');
const older = document.createElement('canvas');
let painted = null;

function resize(W, H, safe) {
  const S = Math.min(W, H);
  const tall = H > W * 1.05;
  const counter = (tall ? Math.min(W * 0.46, H * 0.23) : H * 0.25) + safe.bottom;
  L = { W, H, S, tall, safe, counterY: H - counter, top: safe.top + (tall ? 58 : 8), win: null };
  painted = null;
}

// Seats at the table: one long table, or two behind each other on tall screens.
function seats(n) {
  const { W, tall, safe, counterY, top } = L;
  const w = W - safe.left - safe.right, cx = safe.left + w / 2;
  const rows = tall ? [n - (n > 4 ? 3 : 2), n > 4 ? 3 : 2] : [n];
  const rh = (counterY - top) / rows.length;
  const base = Math.min((w * 0.94) / Math.max(...rows) / 0.8, rh / 1.24, 380);
  const out = [];
  rows.forEach((count, r) => {
    const a = Math.min((w * 0.94) / count / 0.8, rh / 1.24, base * 1.18);
    const table = top + rh * r + (rh - a * 1.24) * (r ? 0.75 : 0.6) + a * 0.94; // the table's far edge
    const gap = Math.min((w * 0.94) / count, a * (tall ? 0.86 : 1.02));
    for (let i = 0; i < count; i++) out.push({ x: cx + (i - (count - 1) / 2) * gap, y: table + a * 0.32, a, table, row: r, span: gap * count });
  });
  return out;
}

// Places on the counter, in one row, or two when that keeps the dishes bigger.
function dishes(n) {
  const { W, H, safe, counterY } = L;
  const w = (W - safe.left - safe.right) * 0.95, cx = safe.left + (W - safe.left - safe.right) / 2;
  const h = H - safe.bottom - counterY;
  const one = Math.min(w / n, h * 0.86), two = Math.min(w / Math.ceil(n / 2), h * 0.47);
  const rows = two > one * 1.08 ? [Math.floor(n / 2), Math.ceil(n / 2)] : [n];
  const q = Math.min(rows.length > 1 ? two : one, 190);
  const gap = (count) => Math.min(w / count, q * 1.35);
  return rows.flatMap((count, r) => Array.from({ length: count }, (_, i) => ({
    x: cx + (i - (count - 1) / 2) * gap(count), y: counterY + h * (rows.length > 1 ? 0.29 + r * 0.46 : 0.53), q,
  })));
}

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

function reset() {
  timers.clear();
  fx.clear();
  Object.assign(F, { state: 'idle', meal: -1, room: ROOMS[0], cast: [], helpings: {}, fade: 0, dark: 0, sleeping: false, sleepPending: false });
}

function start() {
  reset();
  sound.say('h_start');
  after(0.35, () => sound.rumble());
  nextMeal();
}

const step = (state) => Object.assign(F, { state, stepT: 0, idleT: 0, nags: 0 });
const are = (at) => F.cast.filter((c) => c.at === at);

function nextMeal() {
  F.meal += 1;
  const n = SEATS[Math.min(F.meal, SEATS.length - 1)];
  const last = F.cast.map((c) => c.kind);
  const been = (k) => F.helpings[k] || 0;
  const kinds = shuffle(shuffle(TOWNSFOLK).sort((a, b) => been(a) + last.includes(a) * 9 - been(b) - last.includes(b) * 9).slice(0, n));
  const slots = shuffle(kinds.map((_, i) => i));
  F.cast = kinds.map((kind, i) => {
    const helping = been(kind) % 2;
    F.helpings[kind] = been(kind) + 1;
    return {
      kind, helping, food: MENU[kind][helping], slot: slots[i], at: 'hungry', u: 0, show: 0, showing: false, bubble: 0, dish: 0, left: 1, chewT: 9,
      hop: 9, mouthT: 9, mouthD: 0.4, happyT: 9, smear: 0, nap: 0, cap: CAPS[i % CAPS.length], ph: rand(0, TAU), blinkAt: F.t + rand(1, 4), blinkT: 9,
    };
  });
  step('set');
  if (F.meal > 0) { F.fade = 1; [older.width, older.height] = [layer.width, layer.height]; if (layer.width) older.getContext('2d').drawImage(layer, 0, 0); }
  F.room = ROOMS[F.meal % ROOMS.length];
  painted = null;
  sound.preload([F.room.say, 'h_tap', ...F.cast.map((c) => `h_${c.kind}${c.helping + 1}`), 'h_wipe']);
  const wait = F.meal === 0 ? 1.5 : 0.7;
  F.cast.forEach((c, i) => after(wait + i * 0.22, () => { c.showing = true; sound.pop(i); }));
  after(F.meal === 0 ? 2.5 : 0.9, () => sound.say(F.room.say));
  const ready = wait + n * 0.22 + 0.6;
  F.cast.forEach((c, i) => after(ready + i * 0.12, () => { c.bubble = 0.01; c.dish = 0.01; sound.chime(i); }));
  after(ready + n * 0.12 + (F.meal === 0 ? 0.7 : 0.3), () => {
    step('feed');
    if (F.meal === 0) after(1.0, () => { if (F.state === 'feed' && are('hungry').length === n) sound.say('h_tap'); });
  });
}

function serve(c) {
  const done = F.cast.length - are('hungry').length;
  Object.assign(c, { at: 'coming', u: 0 });
  F.idleT = 0;
  c.hop = 0;
  open(c, 0.75);
  sound.found(done);
  sound.say(`h_${c.kind}${c.helping + 1}`);
  buzz(12);
}

function eat(c) {
  c.at = 'eating';
  for (let i = 0; i < 4; i++) after(0.15 + i * 0.42, () => {
    c.left = [0.8, 0.58, 0.34, 0][i];
    c.chewT = 0;
    sound.munch(i);
    c.smear = (i + 1) / 4;
    const p = seats(F.cast.length)[F.cast.indexOf(c)];
    for (let k = 0; k < 5; k++) fx.add({ type: 'drop', x: p.x + rand(-0.1, 0.1) * p.a, y: p.y - p.a * 0.42, vx: rand(-0.4, 0.4) * p.a, vy: -rand(0.2, 0.7) * p.a, g: p.a * 2.6, size: p.a * rand(0.012, 0.022), life: rand(0.4, 0.6), color: crumbs(c.food) });
  });
  after(1.95, () => {
    c.at = 'messy';
    c.happyT = 0;
    c.hop = 0;
    love(c);
    sound.sparkle();
    if (are('messy').length < F.cast.length) return;
    step('wait');
    after(0.9, () => {
      F.cast.forEach((q, i) => { q.slot = i; q.dish = 0.01; });
      sound.say('h_wipe');
      sound.preload(['h_wtap', 'h_last', 'h_full1', 'h_full2', ROOMS[(F.meal + 1) % ROOMS.length].say]);
      step('wipe');
    });
  });
}

function wipe(c) {
  Object.assign(c, { at: 'wiping', u: 0 });
  F.idleT = 0;
  sound.found(F.cast.length - are('messy').length - 1);
  after(0.45, () => sound.towel());
  buzz(12);
}

function wiped(c) {
  c.at = 'clean';
  c.smear = 0;
  c.hop = 0;
  c.happyT = 0;
  const p = seats(F.cast.length)[F.cast.indexOf(c)];
  fx.sparkles(p.x, p.y - p.a * 0.5, 8, p.a * 0.5, L.S);
  sound.sparkle();
  if (are('clean').length < F.cast.length) return;
  step('full');
  after(0.5, () => {
    sound.fanfare();
    F.cast.forEach((q, i) => { for (let k = 0; k < 4; k++) after(k * 0.6 + (i % 2) * 0.2, () => { q.hop = 0; q.happyT = 0; if (k % 2 === 0) { open(q, 0.5); love(q); } }); });
  });
  after(1.2, () => sound.say('h_full1'));
  after(2.9, () => sound.say('h_full2'));
  after(4.5, () => {
    if (F.sleepPending) { goSleep(); return; }
    F.cast.forEach((q) => { q.showing = false; });
    after(0.45, nextMeal);
  });
}

function goSleep() {
  if (F.state === 'sleep') return;
  timers.clear();
  F.sleepPending = false;
  for (const c of F.cast) { c.showing = true; if (c.at === 'coming' || c.at === 'eating') { c.at = 'messy'; c.left = 0; } if (c.at === 'wiping') { c.at = 'clean'; c.smear = 0; } }
  step('sleep');
  after(1.4, () => {
    F.sleeping = true;
    sound.lullaby();
    sound.say('h_night');
  });
}

const open = (c, dur) => { c.mouthT = 0; c.mouthD = dur; };

function love(c) {
  const p = seats(F.cast.length)[F.cast.indexOf(c)];
  if (p) fx.add({ type: 'heart', x: p.x + rand(-0.15, 0.15) * p.a, y: p.y - p.a * 0.95, vy: -p.a * 0.3, size: p.a * rand(0.1, 0.14), life: 1.2 });
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

function nearest(list, x, y, spot) {
  let best = null, bestD = Infinity;
  for (const c of list) {
    const p = spot(c), d = Math.hypot(x - p.x, y - p.y) / p.r;
    if (d < bestD) { best = c; bestD = d; }
  }
  return { c: best, d: bestD };
}
const seatOf = (c) => { const p = seats(F.cast.length)[F.cast.indexOf(c)]; return { x: p.x, y: p.y - p.a * 0.6, r: p.a * 0.5 }; };
const dishOf = (c) => { const p = dishes(F.cast.length)[c.slot]; return { x: p.x, y: p.y, r: p.q * 0.5 }; };

function tap(x, y) {
  if (F.sleeping || F.state === 'sleep') { fx.sparkles(x, y, 3, L.S * 0.05, L.S); return; }
  const act = F.state === 'feed' ? serve : F.state === 'wipe' ? wipe : null;
  const todo = F.state === 'feed' ? are('hungry') : F.state === 'wipe' ? are('messy') : [];
  if (y > L.counterY - L.S * 0.02) {
    const { c } = nearest(todo, x, y, dishOf);
    if (c) { act(c); return; }
    sound.knock();
    fx.sparkles(x, y, 4, L.S * 0.06, L.S);
    return;
  }
  const { c, d } = nearest(F.cast.filter((q) => q.showing), x, y, seatOf);
  if (c && d < 1.25) {
    if (todo.includes(c)) { act(c); return; }
    c.hop = 0;
    c.happyT = 0;
    if (c.at === 'hungry') sound.rumble(); else { love(c); sound.squeak(); }
    return;
  }
  const w = L.win;
  if (w && x > w.x && x < w.x + w.w && y > w.y && y < w.y + w.h) { if (F.room.night) sound.sparkle(); else sound.peep(1.1, 0.7); fx.sparkles(x, y, 7, L.S * 0.1, L.S); return; }
  sound.chime(Math.floor((x / L.W) * 7));
  fx.sparkles(x, y, 5, L.S * 0.07, L.S);
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function update(dt) {
  F.t += dt;
  F.stepT += dt;
  timers.update(dt);
  F.fade = Math.max(0, F.fade - dt / 0.6);
  F.dark += ((F.state === 'sleep' ? 1 : 0) - F.dark) * (1 - Math.exp(-1.6 * dt));
  for (const c of [...F.cast]) {
    c.hop += dt; c.mouthT += dt; c.blinkT += dt; c.chewT += dt; c.happyT += dt;
    c.show = clamp(c.show + (c.showing ? dt : -dt) / 0.4, 0, 1);
    if (c.bubble > 0) c.bubble = Math.min(1, c.bubble + dt / 0.35);
    if (c.dish > 0) c.dish = Math.min(1, c.dish + dt / 0.35);
    c.nap += ((F.state === 'sleep' ? 1 : 0) - c.nap) * (1 - Math.exp(-1.8 * dt));
    if (F.t > c.blinkAt) { c.blinkT = 0; c.blinkAt = F.t + rand(2, 5); }
    if (c.at === 'coming') { c.u += dt / 0.6; if (c.u >= 1) eat(c); } else if (c.at === 'wiping') { c.u += dt / 1.15; if (c.u >= 1) wiped(c); }
  }
  fx.update(dt);

  if (F.state === 'feed' || F.state === 'wipe') {
    const todo = are(F.state === 'feed' ? 'hungry' : 'messy');
    F.idleT += dt;
    if (F.idleT > 8 && todo.length) {
      F.idleT = 3; // the hand stays
      F.nags += 1;
      todo[0].hop = 0;
      if (F.state === 'feed') sound.rumble(); else sound.peep(0.8, 0.6);
      if (F.nags <= 3) {
        const st = F.state, line = todo.length === 1 ? 'h_last' : st === 'feed' ? 'h_tap' : 'h_wtap';
        after(0.8, () => { if (F.state === st && F.idleT > 3) sound.say(line); });
      }
    }
  }
  if (F.sleeping && F.cast.length && Math.random() < dt * 0.7) {
    const p = seats(F.cast.length)[Math.floor(Math.random() * F.cast.length)];
    fx.add({ type: 'z', x: p.x + p.a * 0.28, y: p.y - p.a * 0.95, vy: -L.S * 0.05, size: Math.max(16, p.a * 0.13), life: 2.4 });
  }
  sound.tickAmbience(dt, F.state === 'sleep' || !!F.room.night);
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

// The room does not move, so it is painted once per meal.
function paintRoom() {
  [layer.width, layer.height] = [canvas.width, canvas.height];
  const c = layer.getContext('2d');
  const { W, H, S, tall, safe, counterY, top } = L;
  const P = F.room;
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  const ps = seats(F.cast.length || 3);
  const floor = ps[0].table + ps[0].a * 0.26;
  const g = c.createLinearGradient(0, 0, 0, floor);
  g.addColorStop(0, P.wall);
  g.addColorStop(1, P.low);
  c.fillStyle = g;
  c.fillRect(0, 0, W, floor);
  c.fillStyle = P.stripe;
  for (let x = (W / 2) % (S * 0.16) - S * 0.16; x < W; x += S * 0.16) c.fillRect(x, 0, S * 0.07, floor);
  c.fillStyle = P.floor;
  c.fillRect(0, floor, W, H);
  c.fillStyle = P.tile;
  const q = S * 0.13;
  for (let j = 0; floor + j * q * 0.6 < H; j++) for (let x = (j % 2) * q - q; x < W; x += q * 2) c.fillRect(x + ((W / 2) % (q * 2)), floor + j * q * 0.6, q, q * 0.6);
  c.fillStyle = P.wood;
  c.fillRect(0, floor - S * 0.016, W, S * 0.022);

  // window, with the hour of the day in it
  const ww = Math.min(W * (tall ? 0.74 : 0.5), S * 1.15), wx = W / 2 - ww / 2, wy = tall ? top - 6 : safe.top + S * 0.05, wh = Math.min(floor - wy - S * 0.1, ww * 0.62);
  L.win = { x: wx, y: wy, w: ww, h: wh };
  c.save();
  Art.roundRect(c, wx, wy, ww, wh, S * 0.05); c.clip();
  const sky = c.createLinearGradient(0, wy, 0, wy + wh);
  sky.addColorStop(0, P.sky[0]);
  sky.addColorStop(1, P.sky[1]);
  c.fillStyle = sky;
  c.fillRect(wx, wy, ww, wh);
  const sx = wx + ww * (P.night ? 0.76 : P.say === 'h_noon' ? 0.5 : 0.24), sy = wy + wh * (P.say === 'h_noon' ? 0.2 : 0.27), sr = S * 0.055;
  c.fillStyle = P.night ? 'rgba(255,243,201,.2)' : 'rgba(255,240,180,.6)';
  c.beginPath(); c.arc(sx, sy, sr * 1.7, 0, TAU); c.fill();
  c.fillStyle = P.night ? '#FFF1C2' : '#FFDF72';
  c.beginPath(); c.arc(sx, sy, sr, 0, TAU); c.fill();
  if (P.night) {
    c.fillStyle = '#FFE9A8';
    for (const [u, v, s] of [[0.12, 0.2, 0.016], [0.3, 0.12, 0.011], [0.36, 0.34, 0.013], [0.62, 0.14, 0.012], [0.92, 0.38, 0.013]]) Art.drawSparkle(c, wx + ww * u, wy + wh * v, S * s);
  } else {
    c.fillStyle = 'rgba(255,255,255,.9)';
    for (const [u, v, s] of [[0.66, 0.24, 0.032], [0.12, 0.52, 0.024], [0.86, 0.44, 0.022]]) { const x = wx + ww * u, y = wy + wh * v, r = S * s; for (const [d, e, m] of [[0, 0, 1], [-1.1, 0.3, 0.7], [1.1, 0.25, 0.75]]) { c.beginPath(); c.arc(x + d * r, y + e * r, r * m, 0, TAU); c.fill(); } }
  }
  c.fillStyle = P.hill;
  c.beginPath(); c.ellipse(wx + ww * 0.2, wy + wh * 1.08, ww * 0.5, wh * 0.36, 0, 0, TAU); c.fill();
  c.beginPath(); c.ellipse(wx + ww * 0.85, wy + wh * 1.1, ww * 0.46, wh * 0.44, 0, 0, TAU); c.fill();
  c.restore();
  c.strokeStyle = '#FFFBF2';
  c.lineWidth = S * 0.024;
  Art.roundRect(c, wx, wy, ww, wh, S * 0.05); c.stroke();
  c.beginPath(); c.moveTo(W / 2, wy); c.lineTo(W / 2, wy + wh); c.stroke();
  c.fillStyle = P.drape;
  for (const s of [-1, 1]) {
    const x = W / 2 + s * (ww / 2 + S * 0.03), d = -s * ww * 0.17;
    c.beginPath(); c.moveTo(x, wy - S * 0.02); c.lineTo(x + d, wy - S * 0.02); c.quadraticCurveTo(x + d * 0.9, wy + wh * 0.5, x + d * 0.12, wy + wh * 0.72); c.lineTo(x, wy + wh * 0.74); c.fill();
  }
  c.fillStyle = P.wood;
  Art.roundRect(c, wx - S * 0.055, wy - S * 0.038, ww + S * 0.11, S * 0.024, S * 0.012); c.fill();

  // kitchen counter
  c.fillStyle = P.wood;
  c.fillRect(0, counterY, W, H - counterY);
  c.fillStyle = 'rgba(255,255,255,.28)';
  c.fillRect(0, counterY + S * 0.02, W, H - counterY);
  c.fillStyle = '#FFF8EA';
  c.fillRect(0, counterY - S * 0.012, W, S * 0.034);
  c.strokeStyle = 'rgba(120,80,50,.13)';
  c.lineWidth = Math.max(1.5, S * 0.004);
  c.beginPath();
  for (let k = 1; k < 5; k++) { const y = counterY + (H - counterY) * (k / 5 + 0.06); c.moveTo(0, y); c.bezierCurveTo(W * 0.3, y - S * 0.012, W * 0.6, y + S * 0.014, W, y); }
  c.stroke();
  painted = `${F.meal}|${W}|${H}`;
}

function drawTable(ps) {
  const { S } = L;
  const { a, table, span } = ps[0];
  const x0 = Math.max(-S * 0.1, Math.min(...ps.map((p) => p.x)) - span / ps.length / 2 - a * 0.12), x1 = L.W - x0;
  const w = x1 - x0, h1 = a * 0.17, h2 = a * 0.17;
  ctx.fillStyle = 'rgba(90,60,40,.14)';
  ctx.beginPath(); ctx.ellipse(x0 + w / 2, table + h1 + h2, w * 0.5, a * 0.05, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFBF2';
  Art.roundRect(ctx, x0, table, w, h1 + a * 0.05, a * 0.05); ctx.fill();
  ctx.save();
  Art.roundRect(ctx, x0 - a * 0.02, table + h1, w + a * 0.04, h2, a * 0.05); ctx.clip();
  ctx.fillStyle = '#FFFBF2';
  ctx.fillRect(x0 - a, table + h1, w + a * 2, h2);
  ctx.fillStyle = F.room.cloth;
  const k = a * 0.1;
  ctx.globalAlpha = 0.85;
  for (let x = x0 - a * 0.02; x < x1 + a * 0.05; x += k * 2) ctx.fillRect(x, table + h1, k, h2);
  ctx.globalAlpha = 0.5;
  ctx.fillRect(x0 - a, table + h1 + h2 * 0.36, w + a * 2, h2 * 0.32);
  ctx.restore();
}

function drawEater(c, p) {
  const { a } = p;
  const k = c.hop < 0.45 ? Math.sin((c.hop / 0.45) * Math.PI) : 0;
  const chew = c.at === 'eating' && c.chewT < 0.36 ? Math.abs(Math.sin((c.chewT / 0.36) * TAU)) : 0;
  const m = Math.max(chew * 0.7, c.mouthT < c.mouthD ? Math.min(1, Math.sin((c.mouthT / c.mouthD) * Math.PI) * 1.6) : 0);
  const pose = (tilt, fn) => { ctx.save(); ctx.translate(0, -0.38); ctx.rotate(tilt); ctx.translate(0, 0.38); fn(); ctx.restore(); };
  ctx.save();
  ctx.beginPath(); ctx.rect(p.x - a * 0.7, p.table - a * 2.5, a * 1.4, a * 2.5 + a * 0.03); ctx.clip(); // they pop up from behind the table
  ctx.translate(p.x, p.y + (1 - easeOutBack(c.show, 1.2)) * a * 1.25 - k * a * 0.07);
  ctx.scale(a, a * (1 + Math.sin(F.t * 2 + c.ph) * 0.008));
  const tilt = Math.sin(F.t * 1.9 + c.ph) * (c.nap > 0.3 ? 0.01 : 0.03) + c.nap * 0.1 + (c.at === 'wiping' ? Math.sin(c.u * 22) * 0.05 : 0);
  drawAnimal(ctx, c.kind, { acc: c.nap < 0.4, inTub: true, mouth: m, tilt, happy: c.nap < 0.4 && (c.at === 'eating' || c.at === 'wiping' || c.happyT < 1.3 || F.state === 'full'), blink: c.blinkT < 0.13 || c.nap > 0.5 });
  if (c.smear > 0) pose(tilt, () => {
    const k2 = c.at === 'wiping' ? 1 - clamp((c.u - 0.45) / 0.45, 0, 1) : 1;
    SMEARS.forEach(([x, y, r], i) => {
      const s = clamp(c.smear * 6 - i * 0.8, 0, 1) * k2;
      if (s <= 0) return;
      ctx.fillStyle = 'rgba(110,60,40,.28)';
      ctx.beginPath(); ctx.ellipse(x, y + 0.004, r * s * 1.12, r * s * 0.95, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = crumbs(c.food);
      ctx.beginPath(); ctx.ellipse(x, y, r * s, r * s * 0.84, 0, 0, TAU); ctx.fill();
    });
  });
  if (c.nap > 0.4) pose(tilt, () => drawNightcap(ctx, c.cap, easeOutBack(clamp((c.nap - 0.4) / 0.4, 0, 1))));
  ctx.restore();
}

// On the table in front of each animal: plate, the meal while it lasts, paws.
function drawPlace(c, p) {
  const { a } = p;
  const y = p.table + a * 0.1;
  ctx.fillStyle = 'rgba(120,90,70,.16)';
  ctx.beginPath(); ctx.ellipse(p.x, y + a * 0.012, a * 0.21, a * 0.055, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.ellipse(p.x, y, a * 0.2, a * 0.05, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = F.room.cloth;
  ctx.lineWidth = a * 0.01;
  ctx.beginPath(); ctx.ellipse(p.x, y, a * 0.155, a * 0.034, 0, 0, TAU); ctx.stroke();
  const out = c.show > 0.85 && c.at !== 'coming';
  if (c.at === 'eating' && c.left > 0) {
    const up = c.chewT < 0.36 ? Math.sin((c.chewT / 0.36) * Math.PI) * 0.05 : 0;
    drawFood(ctx, c.food, p.x, p.y - a * (0.37 + up), a * 0.34 * (0.35 + c.left * 0.65));
  }
  if (!out) return;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(a, a);
  drawPaws(ctx, c.kind, -0.3 - (c.at === 'eating' ? 0.03 : 0));
  ctx.restore();
}

// What they are dreaming of.
function drawWish(c, p) {
  if (c.bubble <= 0 || c.at !== 'hungry' || F.state === 'sleep') return;
  const { a } = p;
  const k = easeOutBack(c.bubble), r = a * 0.2 * k;
  const edge = L.W - L.safe.right - Math.max(a * 0.245, L.tall ? 0 : 64 + a * 0.2); // clear of the parents' button
  const x = Math.min(p.x + a * 0.33, edge), y = Math.max(p.y - a * 1.03, L.top - a * 0.02 + r * 0.6) + Math.sin(F.t * 1.8 + c.ph) * a * 0.012;
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = 'rgba(80,90,120,.28)';
  ctx.lineWidth = a * 0.014;
  for (const [dx, dy, q] of [[-0.8, 1.02, 0.17], [-0.55, 0.86, 0.24]]) { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, q * r, 0, TAU); ctx.stroke(); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r, 0, 0, TAU); ctx.stroke(); ctx.fill();
  drawFood(ctx, c.food, x, y, r * 1.5);
}

function drawCounter() {
  const ds = dishes(F.cast.length || 3);
  const feeding = F.state === 'set' || F.state === 'feed' || F.state === 'sleep';
  for (const c of F.cast) {
    const p = ds[c.slot], waiting = feeding ? c.at === 'hungry' : F.state === 'wipe' && c.at === 'messy';
    if (!waiting || c.dish <= 0) continue;
    const k = easeOutBack(c.dish), bob = F.state === 'sleep' ? 0 : Math.max(0, Math.sin(F.t * 2.4 + c.slot * 1.3)) * p.q * 0.025;
    ctx.fillStyle = 'rgba(90,55,30,.2)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + p.q * 0.31, p.q * 0.47 * k, p.q * 0.15 * k, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + p.q * 0.27, p.q * 0.47 * k, p.q * 0.15 * k, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E9EFF5';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + p.q * 0.27, p.q * 0.34 * k, p.q * 0.095 * k, 0, 0, TAU); ctx.fill();
    if (feeding) drawFood(ctx, c.food, p.x, p.y - p.q * 0.04 - bob, p.q * 0.76 * k);
    else drawNapkin(ctx, p.x, p.y - p.q * 0.04 - bob, p.q * 0.72 * k, NAPKINS[c.slot % 5], Math.sin(c.slot * 2) * 0.12);
  }
}

function drawAir(ps) {
  const ds = dishes(F.cast.length);
  F.cast.forEach((c, i) => {
    const p = ps[i], d = ds[c.slot];
    if (c.at === 'coming') {
      const k = easeInOutSine(c.u);
      drawFood(ctx, c.food, lerp(d.x, p.x, k), lerp(d.y, p.y - p.a * 0.37, k) - Math.sin(k * Math.PI) * p.a * 0.4, lerp(d.q * 0.76, p.a * 0.34, k));
    } else if (c.at === 'wiping') {
      const fly = clamp(c.u / 0.36, 0, 1), k = easeInOutSine(fly), rub = c.u > 0.36 ? Math.sin((c.u - 0.36) * 30) : 0;
      ctx.globalAlpha = clamp((1 - c.u) / 0.08, 0, 1);
      drawNapkin(ctx, lerp(d.x, p.x, k) + rub * p.a * 0.14, lerp(d.y, p.y - p.a * 0.48, k) - Math.sin(k * Math.PI) * p.a * 0.35, lerp(d.q * 0.72, p.a * 0.36, k), NAPKINS[c.slot % 5], rub * 0.22);
      ctx.globalAlpha = 1;
    }
  });
}

function drawHand() {
  if (F.state !== 'feed' && F.state !== 'wipe') return;
  const todo = are(F.state === 'feed' ? 'hungry' : 'messy');
  if (!todo.length) return;
  const eager = F.meal === 0 && todo.length === F.cast.length;
  const show = clamp((Math.min(F.idleT, F.stepT) - (eager ? 0.4 : 2.5)) / 0.35, 0, 1);
  if (show <= 0) return;
  const c = todo[0], p = F.state === 'feed' ? dishOf(c) : seatOf(c);
  const size = F.state === 'feed' ? clamp(p.r * 2.3, 130, 240) : clamp(p.r * 2.2, 150, 280);
  const y = F.state === 'feed' ? Math.min(p.y, L.H - size * 0.3) : p.y + p.r * 0.2;
  Art.drawPointer(ctx, Math.min(p.x + p.r * 0.1, L.W - size * 0.34), y, size, F.stepT, show);
}

function render() {
  if (painted !== `${F.meal}|${L.W}|${L.H}`) paintRoom();
  ctx.drawImage(layer, 0, 0, L.W, L.H);
  if (F.fade > 0 && older.width) { ctx.globalAlpha = F.fade; ctx.drawImage(older, 0, 0, L.W, L.H); ctx.globalAlpha = 1; }
  const ps = seats(F.cast.length || 3);
  for (let r = 0; r <= ps[ps.length - 1].row; r++) {
    const row = ps.map((p, i) => [F.cast[i], p]).filter(([, p]) => p.row === r);
    for (const [c, p] of row) if (c) drawEater(c, p);
    drawTable(row.map(([, p]) => p));
    for (const [c, p] of row) if (c) drawPlace(c, p);
  }
  F.cast.forEach((c, i) => drawWish(c, ps[i]));
  if (F.dark > 0.01) { ctx.fillStyle = `rgba(24,22,64,${F.dark * 0.6})`; ctx.fillRect(0, 0, L.W, L.H); }
  drawCounter();
  drawAir(ps);
  fx.draw(ctx, 'air', L.S, '#FFFFFF');
  drawHand();
}

export const mealGame = {
  F,
  get L() { return L; },
  get sleeping() { return F.sleeping; },
  sleepText: '大家都吃飽飽，明天再來吃飯 🌙',
  seats: () => F.cast.map((c) => ({ kind: c.kind, at: c.at, ...seatOf(c) })), // for tests
  dishes: () => F.cast.map((c) => ({ at: c.at, ...dishOf(c) })),
  resize, update, render, start, reset, goSleep, tap,
  drag() {},
  // Play time is up: finish this meal first, or stop anyway after two more minutes.
  timeUp(over) {
    F.sleepPending = true;
    if (over > 120 && (F.state === 'feed' || F.state === 'wipe')) goSleep();
  },
  extendTime() { F.sleepPending = false; },
};
