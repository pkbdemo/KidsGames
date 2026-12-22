/**
 * 晚安小鎮 — putting a little town to bed.
 *
 * One rule: tap a lit window and its light goes out. The animal inside pulls
 * on a nightcap and falls asleep, and its light floats up to become a star.
 * Lit windows are what is left to do; stars in the sky are what is done.
 * Three streets (3, 4, 5 windows), each darker than the last, and every light
 * plays the next bit of a lullaby. Unlike the other games it ends: once the
 * whole town sleeps nothing starts again by itself, so it suits bedtime.
 * Tapping the moon plays another night.
 */

import { TAU, clamp, lerp, rand, pick, shuffle, mulberry32, easeOutBack, easeOutCubic, easeInOutSine } from './util.js';
import * as Art from './draw.js';
import { TOWNSFOLK, drawAnimal, drawPaws, drawNightcap } from './animals.js';
import { Particles, Timers } from './fx.js';
import { ctx, sound, buzz } from './app.js';

const SKY = [
  { top: '#4A4B8C', bot: '#F2B39B', far: '#8A7CB0', near: '#655F97', grass: '#5C7F78', grassDark: '#4C6D6B', road: '#A898A8', stone: '#B9AAB6' },
  { top: '#263068', bot: '#7E7DBB', far: '#4F5792', near: '#3D467E', grass: '#3F6569', grassDark: '#34555C', road: '#7F7C9C', stone: '#8E8BAA' },
  { top: '#151C46', bot: '#46558F', far: '#303C72', near: '#263163', grass: '#2C4F5B', grassDark: '#24434F', road: '#5C6189', stone: '#6A7098' },
];
const WALLS = ['#F3CDB4', '#BCD0EA', '#F0BCC4', '#C3E0CB', '#F0DDA8', '#D3C3E8'];
const ROOFS = ['#C9706C', '#5E80B5', '#8E6CAA', '#5B9C88', '#D28E50', '#B8637F'];
const CAPS = ['#7FA8E0', '#F08FA0', '#8CC79A', '#B79AE0', '#F2B65E'];
const SHAPES = ['gable', 'round', 'barn', 'mushroom'];
const WINDOWS = [3, 4, 5];
const TOTAL = 12;
// Floors per house, left to right. Tall phones stack two floors.
const PLAN = { tall: { 3: [2, 1], 4: [2, 2], 5: [2, 1, 2] }, wide: { 3: [1, 1, 1], 4: [1, 1, 1, 1], 5: [1, 1, 1, 1, 1] } };
// Where finished stars rest, as fractions of the sky.
const REST = [[0.06, 0.26], [0.94, 0.4], [0.26, 0.05], [0.74, 0.03], [0.05, 0.6], [0.88, 0.14], [0.16, 0.42]];
const PAN = 2.6; // seconds to stroll to the next street

const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

const N = {
  state: 'idle', // idle | arrive | lights | done | asleep | sleep
  t: 0,
  street: -1,
  streets: [], // { windows: [...], looks: [...] }
  pan: 1, // 0..1 while strolling from the previous street
  stars: [], // one per light: { k 0 empty .. 1 lit, rest 0..1 }
  orbs: [],
  shots: [], // shooting stars
  out: 0, // lights put out tonight
  dark: 0,
  sky: 0, // 0..2, eased towards the street number
  P: SKY[0],
  idleT: 0,
  stepT: 0,
  hitAt: -1,
  nags: 0,
  moon: { t: 9, nod: 0 },
  hushed: -9,
  saidAt: -9,
  sleepPending: false,
  sleeping: false,
  zzzT: 0,
};

let L = null;

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const ROOF = 0.62; // roof height and
const BASE = 0.4; // doorstep height, in floors

function computeLayout(W, H, safe) {
  const S = Math.min(W, H);
  const tall = H >= W * 0.95;
  const groundY = H - safe.bottom - H * (tall ? 0.105 : 0.085);
  const skyTop = safe.top + (tall ? 62 : 8);
  const starR = clamp(S * 0.05, 15, 34);
  const moonR = tall ? clamp(S * 0.115, 34, 84) : clamp(S * 0.085, 28, 66);
  const moon = tall ? { x: W / 2, y: skyTop + moonR * 1.05, r: moonR } : { x: safe.left + 66 + moonR * 1.5, y: safe.top + moonR * 1.45, r: moonR };
  const rowY = tall ? moon.y + moonR + starR * 1.9 : safe.top + 14 + starR * 1.25;
  const streetTop = rowY + starR * (tall ? 2.1 : 1.7); // roofs stay below this
  return { W, H, S, safe, tall, groundY, skyTop, starR, moon, rowY, streetTop };
}

// Houses and window cells of one street, x measured from the screen's left.
function layStreet(st) {
  const { W, S, safe, tall, groundY, streetTop } = L;
  const n = st.windows.length;
  const plan = PLAN[tall ? 'tall' : 'wide'][n];
  const side = Math.max(S * 0.025, 8);
  const room = W - safe.left - safe.right - side * 2;
  const most = Math.max(...plan);
  const lift = tall ? 0 : 0.22; // wide streets: neighbours differ in height
  const fh = Math.min((groundY - streetTop) / (most + ROOF + BASE + lift), (room / plan.length) * 1.24);
  const cw = Math.min(room / plan.length, fh * 1.5);
  let x = safe.left + side + (room - cw * plan.length) / 2;
  let k = 0;
  st.houses = plan.map((floors, i) => {
    const base = fh * (BASE + lift * [0.4, 1, 0, 0.8, 0.2][i % 5]);
    const w = cw * 0.92;
    const h = { x: x + cw * 0.04, w, floors, fh, base, top: groundY - base - floors * fh, look: st.looks[i] };
    const s = Math.min(w * 0.76, fh * 0.84);
    for (let f = 0; f < floors; f++) {
      st.windows[k].box = { x: x + cw / 2, y: groundY - base - (f + 0.5) * fh, s, cw, fh };
      k += 1;
    }
    x += cw;
    return h;
  });
}

function resize(W, H, safe) {
  L = computeLayout(W, H, safe);
  fx.clear();
  N.streets.forEach(layStreet);
}

// Places of the big stars for the current street, a gentle garland.
function slot(i, n) {
  const { W, starR, rowY, moon, tall, safe } = L;
  if (tall) {
    const gap = Math.min(starR * 3.2, (W - starR * 3) / n);
    const u = i - (n - 1) / 2;
    return { x: W / 2 + u * gap, y: rowY - (u * u - 1) * starR * 0.22 };
  }
  const from = moon.x + moon.r * 1.6, to = W - safe.right - 66;
  const gap = Math.min(starR * 3, (to - from) / n);
  const u = i - (n - 1) / 2;
  return { x: (from + to) / 2 + u * gap, y: rowY + (1 - Math.abs(u) / n) * starR * 0.5 };
}

// Big in the garland while its street is on, small up in the sky afterwards.
function starPlace(st, i) {
  const a = slot(st.i, WINDOWS[st.street]);
  const r = REST[i % REST.length];
  const b = { x: L.W * r[0], y: L.skyTop + (L.streetTop - L.skyTop) * r[1] };
  if (!L.tall) { // three to the left of the garland, four to the right
    const j = i % REST.length, left = j < 3;
    const from = L.moon.x + L.moon.r * 1.7, to = L.W - L.safe.right - 88, mid = (from + to) / 2, w = L.starR * 8;
    b.x = left ? lerp(from, mid - w, j / 2) : lerp(mid + w, to, (j - 3) / 3);
    b.y = L.rowY + L.starR * (j % 2 ? 0.75 : -0.45);
  }
  const k = easeInOutSine(st.rest);
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), r: L.starR * lerp(1, 0.5, k) };
}

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

function reset() {
  timers.clear();
  fx.clear();
  Object.assign(N, { state: 'idle', street: -1, streets: [], stars: [], orbs: [], shots: [], out: 0, dark: 0, sky: 0, P: SKY[0], pan: 1, sleeping: false, sleepPending: false });
  N.moon.nod = 0;
}

function start() {
  reset();
  // Everyone lives here once before anybody shows up twice.
  const first = shuffle(TOWNSFOLK);
  const more = shuffle(first.slice(0, 7)).slice(0, 4);
  const kinds = [...first.slice(0, 7), first[7], ...more];
  const looks = shuffle([0, 1, 2, 3, 4, 5]);
  let k = 0;
  N.streets = WINDOWS.map((n, s) => ({
    windows: Array.from({ length: n }, () => ({ kind: kinds[k++], lit: true, glow: 1, nap: 0, hop: 9, cap: pick(CAPS), blinkAt: rand(1, 4), blinkT: 9, yawnAt: rand(2, 9), yawnT: 9, ph: rand(0, TAU) })),
    looks: Array.from({ length: 5 }, (_, i) => ({ wall: WALLS[looks[(i + s * 2) % 6]], roof: ROOFS[looks[(i + s * 2 + 1) % 6]], shape: SHAPES[(i + s) % 4], door: ROOFS[looks[(i + s * 2 + 3) % 6]] })),
  }));
  if (L) N.streets.forEach(layStreet);
  sound.say('t_start');
  sound.preload(['t_tap']);
  goStreet(0);
}

function goStreet(i) {
  N.street = i;
  N.state = 'arrive';
  N.pan = 0;
  N.streets[i].windows.forEach((_, j) => N.stars.push({ street: i, i: j, k: 0, rest: 0, ph: rand(0, TAU), hop: 9 }));
  sound.preload([...new Set(N.streets[i].windows.map((w) => `t_${w.kind}`))]);
  after(PAN, () => {
    N.state = 'lights';
    N.stepT = 0;
    N.idleT = 0;
    N.nags = 0;
    N.hitAt = -1;
    if (i === 0) after(0.15, () => { if (N.state === 'lights' && N.hitAt < 0) sound.say('t_tap'); });
  });
}

const here = () => (N.street >= 0 ? N.streets[N.street] : null);
const litOnes = () => (here() ? here().windows.filter((w) => w.lit) : []);

// One tap, one light. Always.
function lightsOut(w) {
  const st = here();
  const left = litOnes().length - 1;
  w.lit = false;
  w.hop = 0;
  N.hitAt = N.stepT;
  N.idleT = 0;
  buzz(12);
  sound.click();
  sound.musicBox(N.out, 0.25);
  sound.say(`t_${w.kind}`);
  const star = N.stars.findIndex((s) => s.street === N.street && s.k === 0 && !s.due);
  N.stars[star].due = true;
  N.orbs.push({ x: w.box.x, y: w.box.y, t: 0, star });
  N.out += 1;
  if (left === 1) after(2.4, () => { if (N.state === 'lights' && litOnes().length === 1 && N.idleT > 2.2) sound.say('t_last'); });
  if (left > 0) return;
  N.state = 'done';
  after(2.2, () => {
    N.stars.forEach((s) => { if (s.street === N.street) after(s.i * 0.14, () => { s.hop = 0; sound.chime(s.i + 2); }); });
  });
  const last = N.street === WINDOWS.length - 1;
  after(3.1, () => { if (last || N.sleepPending) nightFalls(); else sound.say('t_done'); });
  if (!last) after(5.6, () => { if (N.state !== 'done') return; sound.say('t_next'); goStreet(N.streets.indexOf(st) + 1); });
}

// The whole town is asleep.
function nightFalls() {
  N.state = 'asleep';
  N.stepT = 0;
  sound.say('t_all');
  after(3.4, () => sound.lullaby());
  if (N.sleepPending) after(1.2, () => { N.sleeping = true; N.sleepPending = false; });
}

// Play time is over: whatever is still lit goes out by itself.
function goSleep() {
  if (N.state === 'sleep' || N.sleeping) return;
  if (N.state === 'asleep') { N.sleeping = true; N.sleepPending = false; return; }
  timers.clear();
  N.orbs = [];
  N.stars.forEach((s) => { if (s.due) s.k = 1; });
  N.state = 'sleep';
  N.sleepPending = false;
  const lit = litOnes();
  lit.forEach((w, i) => after(0.3 + i * 0.35, () => { w.lit = false; sound.click(); }));
  after(1 + lit.length * 0.35, () => {
    N.sleeping = true;
    sound.lullaby();
    sound.say('t_all');
  });
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

const nightOver = () => N.state === 'asleep' || N.state === 'sleep';

function shootingStar(x, y) {
  if (N.shots.length > 3) N.shots.shift();
  N.shots.push({ x, y, t: 0, dir: x > L.W / 2 ? -1 : 1 });
  sound.butterfly();
}

function fireflies(x, y) {
  for (let i = 0; i < 4; i++) fx.add({ type: 'drop', x: x + rand(-20, 20), y: y + rand(-12, 6), vx: rand(-18, 18), vy: -rand(14, 40), size: L.S * rand(0.006, 0.01), life: rand(1.2, 2.2), color: '#FFF0A0' });
  sound.chime(Math.floor((x / L.W) * 5));
}

function hush(w) {
  w.hop = 0;
  zzz(w);
  sound.chime(1);
  if (N.t - N.hushed > 2.5 && N.t - N.saidAt > 2) { N.hushed = N.t; sound.say('t_shh'); }
}

function zzz(w) {
  const b = w.box;
  fx.add({ type: 'z', x: b.x + b.s * 0.3, y: b.y - b.s * 0.35, vy: -L.S * 0.05, size: Math.max(16, b.s * 0.2), life: 2.4 });
}

function tap(x, y) {
  const { moon } = L;
  if (Math.hypot(x - moon.x, y - moon.y) < Math.max(moon.r * 1.25, 44)) {
    N.moon.t = 0;
    sound.sparkle();
    fx.sparkles(moon.x, moon.y, 8, moon.r * 1.4, L.S);
    if (N.state === 'asleep' && !N.sleeping && N.stepT > 3) after(0.8, start);
    return;
  }
  const st = here();
  if (st && N.state !== 'arrive') {
    const inCell = (w) => Math.abs(x - w.box.x) < w.box.cw / 2 && Math.abs(y - w.box.y) < w.box.fh / 2;
    let w = st.windows.find(inCell);
    if (!w && N.state === 'lights') { // near misses count: a wall, a roof, a door
      const reach = (q) => Math.hypot(x - q.box.x, y - q.box.y);
      const near = litOnes().sort((a, b) => reach(a) - reach(b))[0];
      if (near && reach(near) < near.box.fh * 1.05) w = near;
    }
    if (w && w.lit) {
      if (N.state === 'lights') { N.saidAt = N.t; lightsOut(w); }
      return;
    }
    if (w) { hush(w); return; }
  }
  const star = N.stars.find((s, i) => { if (s.k < 1) return false; const p = starPlace(s, i); return Math.hypot(x - p.x, y - p.y) < Math.max(p.r * 1.3, 24); });
  if (star) { star.hop = 0; sound.chime(star.i + 3); return; }
  if (y < L.streetTop) shootingStar(x, y);
  else fireflies(x, y);
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function update(dt) {
  N.t += dt;
  timers.update(dt);
  const ease = (from, to, v) => from + (to - from) * (1 - Math.exp(-v * dt));
  if (N.pan < 1) N.pan = Math.min(1, N.pan + dt / PAN);
  N.sky = ease(N.sky, Math.max(0, N.street), 1.1);
  const i = Math.min(1, Math.floor(N.sky));
  N.P = Art.mixPalette(SKY[i], SKY[i + 1], clamp(N.sky - i, 0, 1));
  N.dark = ease(N.dark, nightOver() ? 1 : (N.out / TOTAL) * 0.7, 0.9);
  N.moon.t += dt;
  N.moon.nod = ease(N.moon.nod, nightOver() ? 1 : 0, 1.5);
  N.stepT += dt;

  for (const st of N.streets) for (const w of st.windows) {
    w.glow = ease(w.glow, w.lit ? 1 : 0, 3.2);
    w.nap = ease(w.nap, w.lit ? 0 : 1, 2);
    w.hop += dt; w.blinkT += dt; w.yawnT += dt;
    if (N.t > w.blinkAt) { w.blinkT = 0; w.blinkAt = N.t + rand(2, 5); }
    if (N.t > w.yawnAt) { w.yawnT = 0; w.yawnAt = N.t + rand(6, 12); }
  }
  for (const s of N.stars) {
    s.hop += dt;
    s.rest = ease(s.rest, N.street > s.street ? 1 : 0, 1.6);
  }
  for (const o of N.orbs) {
    o.t += dt / 1.7;
    if (o.t >= 1) {
      const s = N.stars[o.star];
      s.k = 1;
      s.hop = 0;
      const p = starPlace(s, o.star);
      sound.chime(5 + s.i);
      fx.sparkles(p.x, p.y, 7, p.r * 2.4, L.S);
    } else if (Math.random() < dt * 16) {
      const p = orbPos(o);
      fx.add({ type: 'sparkle', x: p.x + rand(-6, 6), y: p.y + rand(-6, 6), vy: 14, size: L.S * rand(0.006, 0.012), life: 0.7, color: '#FFE9A8' });
    }
  }
  N.orbs = N.orbs.filter((o) => o.t < 1);
  for (const q of N.shots) q.t += dt / 1.1;
  N.shots = N.shots.filter((q) => q.t < 1);
  fx.update(dt);

  if (N.state === 'lights') {
    N.idleT += dt;
    if (N.idleT > 8) {
      N.idleT = 0;
      N.nags += 1;
      sound.plop(5, 0.4);
      if (N.nags <= 3) sound.say('t_tap');
    }
  }
  N.zzzT += dt;
  if (N.zzzT > 1.5 && here()) {
    N.zzzT = 0;
    const naps = here().windows.filter((w) => !w.lit && w.hop > 2);
    if (naps.length && N.state !== 'arrive') zzz(pick(naps));
  }
  sound.tickAmbience(dt, true);
}

function orbPos(o) {
  const p = starPlace(N.stars[o.star], o.star);
  const k = easeInOutSine(o.t);
  return { x: lerp(o.x, p.x, k) + Math.sin(k * Math.PI) * L.S * 0.09 * (p.x > o.x ? -1 : 1), y: lerp(o.y, p.y, k) };
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

const speck = (() => {
  const r = mulberry32(77);
  return Array.from({ length: 44 }, () => ({ u: r(), v: r() * 0.95, s: 0.6 + r() * 1.1, ph: r() * TAU }));
})();

function drawSky(shift) {
  const { W, S, groundY } = L;
  const P = N.P;
  const g = ctx.createLinearGradient(0, 0, 0, groundY);
  g.addColorStop(0, P.top);
  g.addColorStop(1, P.bot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, groundY + 2);
  ctx.fillStyle = '#FFF8DC';
  const seen = clamp(0.35 + N.sky * 0.35, 0, 1);
  for (const q of speck) {
    ctx.globalAlpha = seen * (0.35 + 0.3 * Math.sin(N.t * 1.2 + q.ph));
    ctx.beginPath(); ctx.arc(q.u * W, q.v * groundY * 0.75, q.s * (S / 500 + 0.35), 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // two rows of hills drift by at their own pace
  for (const [color, y, amp, wave, par] of [[P.far, 0.3, 0.05, 0.9, 0.25], [P.near, 0.15, 0.035, 1.5, 0.5]]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, groundY + 2);
    for (let i = 0; i <= 24; i++) {
      const x = (W * i) / 24;
      const a = ((x + shift * par) / S) * wave;
      ctx.lineTo(x, groundY - S * (y + Math.sin(a * 3.1 + y * 40) * amp + Math.sin(a * 6.7) * amp * 0.35));
    }
    ctx.lineTo(W, groundY + 2);
    ctx.fill();
  }
}

function drawMoon() {
  const { x, y, r } = L.moon;
  const nod = N.moon.nod;
  const again = N.state === 'asleep' && !N.sleeping && N.stepT > 14; // softly offers another night
  const k = 1 + (N.moon.t < 0.7 ? Math.sin((N.moon.t / 0.7) * Math.PI) * 0.12 : 0) + (again ? 0.04 * Math.sin(N.t * 2.2) : 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(r * k, r * k);
  ctx.rotate(0.16 * nod + Math.sin(N.t * 0.8) * 0.03);
  ctx.fillStyle = '#FFF3C9';
  for (const [q, a] of [[1.75, 0.09], [1.38, 0.13]]) {
    ctx.globalAlpha = a + (again ? 0.06 + 0.06 * Math.sin(N.t * 2.2) : 0);
    ctx.beginPath(); ctx.arc(0, 0, q, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#FFF1C2';
  ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F3DFA4';
  for (const [a, b, c] of [[-0.55, -0.42, 0.14], [0.62, 0.4, 0.17], [0.42, -0.66, 0.09]]) { ctx.beginPath(); ctx.arc(a, b, c, 0, TAU); ctx.fill(); }
  // face
  ctx.strokeStyle = '#5B4A63';
  ctx.fillStyle = '#5B4A63';
  ctx.lineWidth = 0.07;
  ctx.lineCap = 'round';
  const shut = nod > 0.5 || N.moon.t < 0.6 || (N.t % 5) < 0.14;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    if (shut) { ctx.arc(s * 0.32, -0.04, 0.12, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); } else { ctx.arc(s * 0.32, 0, 0.085, 0, TAU); ctx.fill(); }
  }
  ctx.beginPath(); ctx.arc(0, 0.17, 0.15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#FFB3A8';
  ctx.globalAlpha = 0.75;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 0.54, 0.2, 0.13, 0.08, 0, 0, TAU); ctx.fill(); }
  ctx.globalAlpha = 1;
  ctx.scale(3.1, 3.1); // the cap is drawn for heads 0.31 wide
  ctx.translate(0, 0.63);
  drawNightcap(ctx, '#7F93DD', nod);
  ctx.restore();
}

function starPath(r) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i / 5) * TAU;
    const b = a + TAU / 10;
    const px = Math.cos(b) * r * 0.62, py = Math.sin(b) * r * 0.62;
    if (i === 0) ctx.moveTo(Math.cos(a - TAU / 10) * r * 0.62, Math.sin(a - TAU / 10) * r * 0.62);
    ctx.quadraticCurveTo(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.35, px, py);
  }
}

function drawStars() {
  N.stars.forEach((s, i) => {
    const p = starPlace(s, i);
    ctx.save();
    ctx.translate(p.x, p.y);
    if (s.k < 1) { // an empty place waiting for its light
      if (N.state === 'sleep') { ctx.restore(); return; }
      ctx.globalAlpha = s.street === N.street ? 0.2 * clamp(N.pan * 2 - 1, 0, 1) : 0;
      ctx.fillStyle = '#FFFFFF';
      starPath(p.r * 0.86);
      ctx.fill();
      ctx.restore();
      return;
    }
    const k = s.hop < 0.8 ? 0.5 + 0.5 * easeOutBack(Math.min(1, s.hop / 0.5), 3) : 1;
    ctx.scale(k, k);
    ctx.rotate(Math.sin(N.t * 1.1 + s.ph) * 0.1);
    ctx.fillStyle = '#FFE9A0';
    ctx.globalAlpha = 0.16 + 0.05 * Math.sin(N.t * 1.6 + s.ph);
    ctx.beginPath(); ctx.arc(0, 0, p.r * 1.7, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FFDF75';
    starPath(p.r);
    ctx.fill();
    ctx.strokeStyle = '#8A6A3C';
    ctx.lineWidth = p.r * 0.085;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (const e of [-1, 1]) { const ex = e * p.r * 0.24; ctx.moveTo(ex - p.r * 0.1, -p.r * 0.02); ctx.quadraticCurveTo(ex, p.r * 0.1, ex + p.r * 0.1, -p.r * 0.02); }
    ctx.moveTo(-p.r * 0.09, p.r * 0.2); ctx.quadraticCurveTo(0, p.r * 0.29, p.r * 0.09, p.r * 0.2);
    ctx.stroke();
    ctx.restore();
  });
}

function drawGround(shift) {
  const { W, H, S, groundY } = L;
  const P = N.P;
  ctx.fillStyle = P.grass;
  ctx.fillRect(0, groundY - S * 0.012, W, H - groundY + S * 0.02);
  const y = groundY + (H - groundY) * 0.32;
  ctx.fillStyle = P.road;
  ctx.fillRect(0, y, W, H - y);
  ctx.fillStyle = P.stone;
  const w = S * 0.13;
  const rows = Math.max(2, Math.ceil((H - y) / (w * 0.42)));
  for (let r = 0; r < rows; r++) {
    const off = (((shift + (r % 2) * w * 0.5) % w) + w) % w;
    for (let x = -off; x < W + w; x += w) { ctx.beginPath(); ctx.ellipse(x, y + w * (0.24 + r * 0.42), w * 0.36, w * 0.13, 0, 0, TAU); ctx.fill(); }
  }
  ctx.fillStyle = P.grassDark;
  ctx.fillRect(0, y - S * 0.008, W, S * 0.014);
}

function drawBush(x, y, s, seed) {
  ctx.fillStyle = N.P.grassDark;
  for (const [dx, dy, r] of [[-0.5, -0.2, 0.36], [0, -0.42, 0.48], [0.5, -0.22, 0.38]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }
  ctx.fillStyle = seed % 2 ? '#E7A6BE' : '#E8D79A';
  for (const [dx, dy] of [[-0.45, -0.3], [0.1, -0.6], [0.45, -0.25], [-0.08, -0.2]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, s * 0.07, 0, TAU); ctx.fill(); }
}

function drawHouse(h) {
  const { groundY } = L;
  const { x, w, fh, top, base, look } = h;
  const cx = x + w / 2;
  const rh = fh * ROOF;
  const over = w * 0.045;
  // chimney
  const chx = x + w * (look.shape === 'round' ? 0.72 : 0.76);
  if (look.shape !== 'mushroom') {
    ctx.fillStyle = '#A98C96';
    ctx.fillRect(chx, top - rh * 0.86, w * 0.11, rh * 0.7);
    ctx.fillStyle = '#8F7480';
    Art.roundRect(ctx, chx - w * 0.015, top - rh * 0.92, w * 0.14, rh * 0.13, rh * 0.04); ctx.fill();
  }
  // walls
  ctx.fillStyle = look.wall;
  Art.roundRect(ctx, x, top - fh * 0.05, w, groundY - top + fh * 0.05, w * 0.05); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,90,.1)';
  ctx.fillRect(x + w * 0.86, top, w * 0.14, groundY - top);
  ctx.fillRect(x, top, w, fh * 0.07); // eaves shade
  for (let f = 1; f < h.floors; f++) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x, top + f * fh - fh * 0.02, w, fh * 0.035); }
  // roof
  ctx.fillStyle = look.roof;
  ctx.beginPath();
  if (look.shape === 'gable') {
    ctx.moveTo(x - over, top + fh * 0.02);
    ctx.quadraticCurveTo(cx - w * 0.08, top - rh * 0.98, cx, top - rh);
    ctx.quadraticCurveTo(cx + w * 0.08, top - rh * 0.98, x + w + over, top + fh * 0.02);
  } else if (look.shape === 'barn') {
    ctx.moveTo(x - over, top + fh * 0.02);
    ctx.lineTo(x + w * 0.12, top - rh * 0.62);
    ctx.quadraticCurveTo(cx, top - rh * 1.12, x + w * 0.88, top - rh * 0.62);
    ctx.lineTo(x + w + over, top + fh * 0.02);
  } else {
    const o = look.shape === 'mushroom' ? over * 1.4 : over;
    ctx.moveTo(x - o, top + fh * 0.02);
    ctx.bezierCurveTo(x - o, top - rh * 1.25, x + w + o, top - rh * 1.25, x + w + o, top + fh * 0.02);
  }
  ctx.closePath();
  ctx.fill();
  if (look.shape === 'mushroom') {
    ctx.fillStyle = 'rgba(255,251,242,.8)';
    for (const [u, v, r] of [[0.22, 0.3, 0.055], [0.5, 0.62, 0.075], [0.78, 0.34, 0.06], [0.42, 0.18, 0.04]]) { ctx.beginPath(); ctx.ellipse(x + w * u, top - rh * v, w * r, w * r * 0.8, 0, 0, TAU); ctx.fill(); }
  } else { // scalloped tiles along the edge
    ctx.fillStyle = 'rgba(255,255,255,.2)';
    const n = 6;
    for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(x + (w * (i + 0.5)) / n, top - fh * 0.02, w / n / 2.3, 0, Math.PI); ctx.fill(); }
  }
  // doorstep
  const dh = base * 0.8, dw = Math.min(w * 0.2, dh * 0.72), dx = x + w * 0.2;
  ctx.fillStyle = look.door;
  Art.roundRect(ctx, dx, groundY - dh, dw, dh, dw * 0.45); ctx.fill();
  ctx.fillRect(dx, groundY - dh * 0.4, dw, dh * 0.4);
  ctx.fillStyle = '#FFE9B0';
  ctx.beginPath(); ctx.arc(dx + dw * 0.76, groundY - dh * 0.42, dw * 0.08, 0, TAU); ctx.fill();
  drawBush(x + w * 0.74, groundY + 2, Math.min(w * 0.2, base * 0.8), Math.round(look.wall.charCodeAt(2)));
}

function windowPath(s) { // arched top, origin in the middle
  const a = s / 2;
  ctx.beginPath();
  ctx.moveTo(-a, a);
  ctx.lineTo(-a, -a * 0.35);
  ctx.bezierCurveTo(-a, -a * 1.22, a, -a * 1.22, a, -a * 0.35);
  ctx.lineTo(a, a);
  ctx.closePath();
}

function drawWindow(w) {
  const { x, y, s } = w.box;
  const lit = w.glow;
  ctx.save();
  ctx.translate(x, y);
  if (lit > 0.02) { // light spilling onto the wall, breathing so it asks to be tapped
    const r = s * (0.98 + 0.05 * Math.sin(N.t * 2.2 + w.ph * 0.4));
    const g = ctx.createRadialGradient(0, 0, s * 0.35, 0, 0, r);
    g.addColorStop(0, 'rgba(255,222,130,.75)');
    g.addColorStop(1, 'rgba(255,222,130,0)');
    ctx.globalAlpha = lit;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.save();
  windowPath(s);
  ctx.clip();
  ctx.fillStyle = '#34406F';
  ctx.fillRect(-s, -s, s * 2, s * 2);
  ctx.globalAlpha = lit;
  ctx.fillStyle = '#FFE08A';
  ctx.fillRect(-s, -s, s * 2, s * 2);
  ctx.fillStyle = '#FFF2C0';
  ctx.beginPath(); ctx.arc(0, -s * 0.36, s * 0.42, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  // ceiling lamp
  ctx.strokeStyle = '#8B6F63';
  ctx.lineWidth = s * 0.018;
  ctx.beginPath(); ctx.moveTo(0, -s * 0.6); ctx.lineTo(0, -s * 0.4); ctx.stroke();
  ctx.fillStyle = lit > 0.5 ? '#FFFFFF' : '#8088AE';
  ctx.beginPath(); ctx.arc(0, -s * 0.325, s * 0.045, 0, TAU); ctx.fill();
  ctx.fillStyle = lit > 0.5 ? '#F08A6C' : '#6B638C';
  ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.33); ctx.quadraticCurveTo(-s * 0.08, -s * 0.42, 0, -s * 0.42); ctx.quadraticCurveTo(s * 0.08, -s * 0.42, s * 0.1, -s * 0.33); ctx.closePath(); ctx.fill();
  // the animal
  const nap = w.nap;
  const a = s * 0.86;
  const bounce = w.lit ? Math.abs(Math.sin(N.t * 1.5 + w.ph)) * 0.015 : Math.sin(N.t * 1.3 + w.ph) * 0.008;
  const nudge = w.hop < 0.6 ? Math.sin((w.hop / 0.6) * Math.PI) * 0.03 : 0;
  ctx.save();
  ctx.translate(0, s * (0.63 + 0.04 * nap - bounce - nudge));
  ctx.scale(a, a);
  const yawn = !w.lit && w.hop < 1.3 ? Math.sin((w.hop / 1.3) * Math.PI) : w.lit && w.yawnT < 1.5 ? Math.sin((w.yawnT / 1.5) * Math.PI) : 0;
  const tilt = lerp(Math.sin(N.t * 1.1 + w.ph) * 0.05, 0.13, nap);
  drawAnimal(ctx, w.kind, { blink: yawn > 0.25 || !w.lit || w.blinkT < 0.14, mouth: yawn, tilt, inTub: true });
  if (nap > 0.05) {
    ctx.translate(0, -0.38);
    ctx.rotate(tilt);
    ctx.translate(0, 0.38);
    drawNightcap(ctx, w.cap, easeOutBack(clamp(nap * 1.3 - 0.2, 0, 1)));
  }
  ctx.restore();
  // night inside the room
  ctx.globalAlpha = 0.34 * (1 - lit);
  ctx.fillStyle = '#28305F';
  ctx.fillRect(-s, -s, s * 2, s * 2);
  ctx.globalAlpha = 1;
  // curtains, half drawn at night
  const c = s * lerp(0.1, 0.17, nap);
  ctx.fillStyle = lit > 0.5 ? '#FF9FA6' : '#8E7BB2';
  for (const q of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(q * s * 0.52, -s * 0.6);
    ctx.lineTo(q * (s * 0.5 - c * 1.7), -s * 0.6);
    ctx.quadraticCurveTo(q * (s * 0.5 - c * 1.1), -s * 0.05, q * (s * 0.5 - c * 0.7), s * 0.5);
    ctx.lineTo(q * s * 0.52, s * 0.5);
    ctx.fill();
  }
  ctx.restore();
  // frame and sill
  ctx.strokeStyle = lit > 0.5 ? '#FFFBF2' : '#C5C3DC';
  ctx.lineWidth = s * 0.055;
  ctx.lineJoin = 'round';
  windowPath(s);
  ctx.stroke();
  ctx.fillStyle = lit > 0.5 ? '#FFFBF2' : '#C5C3DC';
  Art.roundRect(ctx, -s * 0.58, s * 0.46, s * 1.16, s * 0.1, s * 0.04); ctx.fill();
  if (w.lit) { // paws on the sill while awake
    ctx.save();
    ctx.translate(0, s * 0.63);
    ctx.scale(a, a);
    drawPaws(ctx, w.kind, -0.2);
    ctx.restore();
  }
  ctx.restore();
}

// Houses first, then dusk settles over them, then the windows on top of it,
// so whatever is still lit stays bright.
function drawTown(k) {
  const all = [[here(), (1 - k) * L.W * 1.1]];
  if (N.pan < 1 && N.street > 0) all.push([N.streets[N.street - 1], -k * L.W * 1.1]);
  const each = (fn) => all.forEach(([st, dx]) => { if (st) { ctx.save(); ctx.translate(dx, 0); fn(st); ctx.restore(); } });
  each((st) => st.houses.forEach(drawHouse));
  ctx.fillStyle = '#1C2356';
  ctx.globalAlpha = 0.1 + 0.1 * N.sky + 0.18 * N.dark;
  ctx.fillRect(0, 0, L.W, L.H);
  ctx.globalAlpha = 1;
  each((st) => st.windows.forEach(drawWindow));
}

function drawOrbs() {
  for (const o of N.orbs) {
    const p = orbPos(o);
    const r = L.starR * (0.55 + 0.12 * Math.sin(o.t * 20));
    ctx.fillStyle = '#FFE48C';
    ctx.globalAlpha = 0.28;
    ctx.beginPath(); ctx.arc(p.x, p.y, r * 2, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FFF6D2';
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU); ctx.fill();
  }
  ctx.lineCap = 'round';
  for (const q of N.shots) {
    const k = easeOutCubic(q.t);
    const len = L.S * 0.16;
    const x = q.x + q.dir * k * L.S * 0.4, y = q.y + k * L.S * 0.16;
    ctx.globalAlpha = Math.sin(q.t * Math.PI);
    ctx.strokeStyle = '#FFF6D2';
    ctx.lineWidth = Math.max(2, L.S * 0.006);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - q.dir * len * (1 - q.t * 0.6), y - len * 0.4 * (1 - q.t * 0.6)); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    Art.drawSparkle(ctx, x, y, L.S * 0.03);
  }
  ctx.globalAlpha = 1;
}

function drawHand() {
  if (N.state !== 'lights') return;
  const since = N.hitAt < 0 ? 9 : N.stepT - N.hitAt;
  const show = clamp((since - 2) / 0.4, 0, 1) * clamp((N.stepT - 0.3) / 0.3, 0, 1);
  const w = litOnes().sort((a, b) => b.box.y - a.box.y || b.box.x - a.box.x)[0];
  if (show <= 0 || !w) return;
  Art.drawPointer(ctx, w.box.x + w.box.s * 0.2, w.box.y + w.box.s * 0.16, clamp(w.box.s * 1.7, 150, 300), N.stepT * 0.75, show);
}

function render() {
  const k = easeInOutSine(N.pan);
  const shift = (Math.max(0, N.street) - 1 + k) * L.W;
  drawSky(shift);
  drawGround(shift);
  drawTown(k);
  drawMoon();
  drawStars();
  drawOrbs();
  fx.draw(ctx, 'air', L.S, '#FFFFFF');
  drawHand();
}

/* ------------------------------------------------------------------ */

export const townGame = {
  N,
  get L() { return L; },
  get sleeping() { return N.sleeping; },
  sleepText: '整個小鎮都睡著囉，明天再來玩 🌙',
  resize, update, render, start, reset, goSleep, tap,
  drag() {},
  timeUp(over) {
    N.sleepPending = true;
    if (N.state === 'asleep' || (over > 120 && N.state === 'lights')) goSleep();
  },
  extendTime() { N.sleepPending = false; },
};
