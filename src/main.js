/**
 * 鴨鴨躲貓貓 — a gentle hide-and-seek game for 3-year-olds.
 *
 * Mama duck's ducklings hide behind reeds, taro leaves, rocks and bushes.
 * Tap to find them; every tap does something nice, nothing ever "fails".
 * Each round adds one more duckling (3 → 4 → 5) and moves the clock on:
 * morning → noon → sunset → firefly night → morning …
 *
 * Single Canvas 2D stage, no images, no audio files, no dependencies.
 */

import { TAU, clamp, lerp, rand, pick, shuffle, easeOutBack, easeOutCubic, easeInOutSine } from './util.js';
import * as Art from './draw.js';
import { Sound } from './audio.js';

export const APP_VERSION = 'v15.1';

const $ = (id) => document.getElementById(id);
const canvas = $('stage');
const ctx = canvas.getContext('2d');
const sound = new Sound();

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

const SETTINGS_KEY = 'duckhide.settings.v1';
const settings = { sfx: true, amb: true, voice: true, limit: 0 };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); } catch { /* ignore */ }
const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ } };
sound.setSfx(settings.sfx);
sound.setAmb(settings.amb);
sound.setVoice(settings.voice);

/* ------------------------------------------------------------------ */
/* World state                                                         */
/* ------------------------------------------------------------------ */

const DUCKS_PER_ROUND = [3, 4, 5];

const G = {
  state: 'title', // title | intro | seek | celebrate | transition | sleep
  t: 0,
  round: -1,
  tod: 0,
  todT: 1,
  todDur: 2,
  palFrom: Art.PALETTES[0],
  P: Art.PALETTES[0],
  mom: null,
  ducklings: [],
  line: [], // ducklings currently swimming behind mom, in order
  spots: [],
  particles: [],
  timers: [],
  need: 0,
  found: 0,
  slotPop: [],
  seekIdle: 0,
  sunFx: { t: 9 },
  danceT: -1,
  playSec: 0,
  sleepPending: false,
  sleeping: false,
  zzzT: 0,
};

let L = null;
let scenery = null;
let dpr = 1;
let paused = false;

function after(sec, fn) { G.timers.push({ at: G.t + sec, fn }); }

function runTimers() {
  if (!G.timers.length) return;
  const due = [];
  G.timers = G.timers.filter((tm) => (tm.at <= G.t ? (due.push(tm), false) : true));
  due.sort((a, b) => a.at - b.at).forEach((tm) => tm.fn());
}

function setTod(i, dur = 2.4) {
  G.palFrom = Art.PALETTES[G.tod];
  G.tod = i;
  G.todT = 0;
  G.todDur = dur;
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

function readSafe() {
  const cs = getComputedStyle($('safe-probe'));
  return {
    top: parseFloat(cs.paddingTop) || 0,
    right: parseFloat(cs.paddingRight) || 0,
    bottom: parseFloat(cs.paddingBottom) || 0,
    left: parseFloat(cs.paddingLeft) || 0,
  };
}

function computeLayout(W, H) {
  const S = Math.min(W, H);
  const portrait = H >= W;
  const safe = readSafe();
  const slot = clamp(S * 0.075, 26, 44);
  const counterBottom = safe.top + 10 + slot * 1.3;
  const horizonY = Math.max(H * (portrait ? 0.27 : 0.3), counterBottom + S * 0.1);
  const bankH = S * 0.045;
  const waterTop = horizonY + bankH;
  const d = clamp(S * 0.095, 34, 76);
  const momD = d * 1.75;
  const laneY = H - safe.bottom - momD * 0.16 - S * 0.025;
  const sunR = clamp(S * 0.06, 24, 56);
  const depthAt = (y) => clamp(lerp(0.72, 1, (y - waterTop) / Math.max(1, laneY - waterTop)), 0.6, 1);

  // Hiding-spot grid between the far bank and mama duck's lane.
  const ax0 = Math.max(safe.left + 6, W * 0.04);
  const ax1 = W - Math.max(safe.right + 6, W * 0.04);
  const areaW = ax1 - ax0;
  const areaTop = waterTop + S * 0.01;
  const areaBottom = laneY - momD * 0.8;
  const areaH = Math.max(60, areaBottom - areaTop);
  const c = clamp(S * 0.4, 120, 250);
  const cols = clamp(Math.floor(areaW / (c * 0.95)), 2, 5);
  const rows = clamp(Math.floor(areaH / (c * 0.78)), 1, 4);
  const cw = areaW / cols;
  const ch = areaH / rows;
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const stag = rows > 1 ? (r % 2 ? 0.14 : -0.14) * cw : 0;
      const x = clamp(ax0 + cw * (col + 0.5) + stag, ax0 + cw * 0.42, ax1 - cw * 0.42);
      const y = areaTop + ch * (r + 0.9);
      const dep = depthAt(y);
      const size = Math.min(cw * 0.84, ch * 1.08, 240) * lerp(0.86, 1, (dep - 0.72) / 0.28);
      cells.push({ x, y, size, depth: dep, shore: false });
    }
  }
  // A row of spots up on the far bank (smaller: they are further away).
  const scols = clamp(Math.floor(areaW / (c * 0.78)), 2, 6);
  const sy = horizonY + bankH * 0.55;
  const ssize = Math.max(40, Math.min((areaW / scols) * 0.78, c * 0.62, (sy - counterBottom - 6) / 0.98));
  for (let i = 0; i < scols; i++) {
    cells.push({ x: ax0 + (areaW / scols) * (i + 0.5), y: sy, size: ssize, depth: 0.62, shore: true });
  }

  return { W, H, S, portrait, safe, slot, horizonY, bankH, waterTop, d, momD, laneY, sunR, cells };
}

function resize() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (!W || !H) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  const old = L;
  L = computeLayout(W, H);
  scenery = Art.makeScenery(L);
  if (old) {
    const sx = W / old.W;
    for (const dk of [G.mom, ...G.ducklings]) {
      dk.x *= sx;
      if (dk.state === 'line') dk.y = L.laneY;
      if (dk.hop) { dk.hop.x0 *= sx; dk.hop.y0 = lerp(L.waterTop, L.laneY, (dk.hop.y0 - old.waterTop) / (old.laneY - old.waterTop)); }
    }
    G.mom.y = L.laneY;
    G.particles = [];
    relayoutSpots(old);
  }
  if (paused) render();
}

/* ------------------------------------------------------------------ */
/* Ducks                                                               */
/* ------------------------------------------------------------------ */

function makeDuck(kind, x, y) {
  return {
    kind, x, y, depth: 1, state: 'line', facing: 1, ph: Math.random() * TAU,
    blinkAt: rand(1, 4), blinkT: 9, hopT: 9, mouthT: 9, revealT: 0, hop: null,
  };
}

const spacing = () => L.d * 1.02;

function momHomeX() {
  const n = Math.max(G.ducklings.length, 3);
  const left = L.momD * 0.52 + L.d * 0.62 + (n - 1) * spacing() + L.d * 0.5;
  const right = L.momD * 0.64;
  return clamp(L.W / 2 + (left - right) / 2, left + 4, L.W - right - 4);
}

function slotPos(i) {
  return { x: G.mom.x - (L.momD * 0.52 + L.d * 0.62 + i * spacing()), y: L.laneY, depth: 1 };
}

function revealLift(dk) {
  return easeOutBack(clamp(dk.revealT / 0.3, 0, 1)) * L.d * duckScale(dk.depth) * 0.3;
}

function hopTo(dk, target, dur, onLand, into = null) {
  dk.state = 'hop';
  dk.hop = {
    t: 0, dur, x0: dk.x, y0: dk.y - (dk.kind === 'duckling' && dk.revealT > 0 ? revealLift(dk) : 0), d0: dk.depth,
    target, onLand, into, attached: false, h: 0,
  };
  const tg = target();
  dk.hop.h = Math.max(L.d * 1.3, Math.hypot(tg.x - dk.x, tg.y - dk.y) * 0.32);
  dk.revealT = 0;
}

function updateDucks(dt) {
  const m = G.mom;
  const drift = Math.sin(G.t * 0.32) * Math.min(L.W * 0.035, 22);
  m.x += (momHomeX() + drift - m.x) * (1 - Math.exp(-2.5 * dt));
  m.y = L.laneY;
  for (const dk of [m, ...G.ducklings]) {
    dk.hopT += dt;
    dk.mouthT += dt;
    dk.blinkT += dt;
    if (G.t > dk.blinkAt) { dk.blinkT = 0; dk.blinkAt = G.t + rand(2, 5); }
  }

  G.line.forEach((dk, i) => {
    if (dk.state !== 'line') return;
    const p = slotPos(i);
    const k = 1 - Math.exp(-(3.4 - Math.min(i, 5) * 0.3) * dt);
    const maxStep = L.S * 0.5 * dt; // newcomers swim in rather than teleport
    dk.x += clamp((p.x - dk.x) * k, -maxStep, maxStep);
    dk.y += (p.y - dk.y) * k;
    dk.depth += (1 - dk.depth) * k;
    dk.facing = 1;
  });

  for (const dk of G.ducklings) {
    if (dk.state === 'hop') {
      const h = dk.hop;
      h.t += dt;
      const p = clamp(h.t / h.dur, 0, 1);
      const tg = h.target();
      dk.x = lerp(h.x0, tg.x, p);
      dk.y = lerp(h.y0, tg.y, p) - Math.sin(p * Math.PI) * h.h;
      dk.depth = lerp(h.d0, tg.depth, p);
      dk.facing = tg.x >= h.x0 ? 1 : -1;
      if (h.into && !h.attached && p > 0.62) {
        h.attached = true;
        h.into.duck = dk;
        h.into.openTarget = 0.35;
      }
      if (p >= 1) {
        dk.hop = null;
        dk.y = tg.y;
        h.onLand(dk);
      }
    } else if (dk.state === 'reveal') {
      dk.revealT += dt;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Hiding spots                                                        */
/* ------------------------------------------------------------------ */

const FRIENDS = {
  bush: ['butterfly', 'frog'],
  reeds: ['frog', 'fish', 'butterfly'],
  leaf: ['frog', 'turtle', 'fish'],
  rockWater: ['turtle', 'fish', 'frog'],
  rockShore: ['frog', 'turtle', 'butterfly'],
};
const FRIEND_TIMING = { // [cover open amount, close at, finished at]
  frog: [1, 1.25, 1.6],
  turtle: [1, 1.4, 1.75],
  fish: [0.6, 0.5, 1.2],
  butterfly: [0.7, 0.5, 1.9],
};

function boxOverlap(a, b) {
  const ax0 = a.x - a.size * 0.45, ax1 = a.x + a.size * 0.45, ay0 = a.y - a.size * 0.95, ay1 = a.y;
  const bx0 = b.x - b.size * 0.45, bx1 = b.x + b.size * 0.45, by0 = b.y - b.size * 0.95, by1 = b.y;
  const ix = Math.max(0, Math.min(ax1, bx1) - Math.max(ax0, bx0));
  const iy = Math.max(0, Math.min(ay1, by1) - Math.max(ay0, by0));
  const minA = Math.min((ax1 - ax0) * (ay1 - ay0), (bx1 - bx0) * (by1 - by0));
  return (ix * iy) / minA;
}

function makeSpot(cell, type, content, delay) {
  const c = L.cells[cell];
  return {
    cell, type, content, x: c.x, y: c.y, size: c.size, depth: c.depth, shore: c.shore,
    shape: Art.makeShape(type, Math.floor(Math.random() * 1e9)),
    open: 0, openV: 0, openTarget: 0,
    wobT: 9, appearT: -delay, exitT: -1,
    busy: false, duck: null, creature: null, creatureT: -1, dir: Math.random() < 0.5 ? -1 : 1,
  };
}

function buildSpots(n, nDucks) {
  const cells = L.cells;
  const order = shuffle(cells.map((_, i) => i));
  const chosen = [];
  const maxShore = Math.ceil(n / 3);
  for (let pass = 0; pass < 2 && chosen.length < n; pass++) {
    for (const i of order) {
      if (chosen.length >= n) break;
      if (chosen.includes(i)) continue;
      const c = cells[i];
      if (pass === 0) {
        if (c.shore && chosen.filter((j) => cells[j].shore).length >= maxShore) continue;
        if (chosen.some((j) => boxOverlap(cells[j], c) > 0.12)) continue;
      }
      chosen.push(i);
    }
  }
  const waterTypes = shuffle(['reeds', 'leaf', 'rock', 'reeds', 'leaf', 'rock', 'leaf', 'reeds']);
  const shoreTypes = shuffle(['bush', 'bush', 'rock', 'bush']);
  const duckIdx = new Set(shuffle(chosen.map((_, k) => k)).slice(0, nDucks));
  let wi = 0, si = 0;
  G.spots = chosen.map((ci, k) => {
    const shore = cells[ci].shore;
    const type = shore ? shoreTypes[si++ % shoreTypes.length] : waterTypes[wi++ % waterTypes.length];
    return makeSpot(ci, type, duckIdx.has(k) ? 'duckling' : 'friend', k * 0.08);
  });
}

function relayoutSpots(old) {
  const used = new Set();
  for (const s of G.spots) {
    const c = L.cells[s.cell];
    if (c && c.shore === s.shore && !used.has(s.cell)) used.add(s.cell);
    else s.cell = -1;
  }
  for (const s of G.spots) {
    if (s.cell >= 0) continue;
    let i = L.cells.findIndex((c, k) => !used.has(k) && c.shore === s.shore);
    if (i < 0) i = L.cells.findIndex((c, k) => !used.has(k));
    s.cell = i;
    if (i >= 0) used.add(i);
  }
  for (const s of G.spots) {
    const c = L.cells[s.cell];
    if (!c) { // no room left: keep it roughly where it was
      s.x *= L.W / old.W;
      s.y = lerp(L.waterTop, L.laneY, (s.y - old.waterTop) / (old.laneY - old.waterTop));
      continue;
    }
    if (c.shore !== s.shore) {
      s.shore = c.shore;
      if (s.shore && (s.type === 'reeds' || s.type === 'leaf')) { s.type = 'bush'; s.shape = Art.makeShape('bush', 7); }
      if (!s.shore && s.type === 'bush') { s.type = 'reeds'; s.shape = Art.makeShape('reeds', 7); }
    }
    Object.assign(s, { x: c.x, y: c.y, size: c.size, depth: c.depth });
  }
}

function friendFor(s) {
  const key = s.type === 'rock' ? (s.shore ? 'rockShore' : 'rockWater') : s.type;
  let f = pick(FRIENDS[key]);
  if (f === s.creature) f = pick(FRIENDS[key]);
  return f;
}

function updateSpots(dt) {
  for (const s of G.spots) {
    s.appearT += dt;
    s.wobT += dt;
    if (s.exitT >= 0) s.exitT += dt;
    if (s.creatureT >= 0) s.creatureT += dt;
    const h = dt / 2;
    for (let i = 0; i < 2; i++) {
      s.openV += (170 * (s.openTarget - s.open) - 15 * s.openV) * h;
      s.open += s.openV * h;
    }
    if (s.open < -0.08) { s.open = -0.08; s.openV = 0; }
    if (s.duck && (s.duck.state === 'hidden' || s.duck.state === 'reveal')) {
      s.duck.x = s.x;
      s.duck.y = s.y;
      s.duck.depth = s.depth;
    }
  }
  G.spots = G.spots.filter((s) => !(s.exitT > 0.5));
}

function spotAt(x, y) {
  let best = null;
  for (const s of G.spots) {
    if (s.exitT >= 0 || s.appearT < 0.15) continue;
    const hw = Math.max(s.size * 0.55, 36);
    if (x > s.x - hw && x < s.x + hw && y > s.y - s.size * 1.02 && y < s.y + s.size * 0.14) {
      if (!best || s.y > best.y) best = s;
    }
  }
  return best;
}

function tapSpot(s) {
  G.seekIdle = 0;
  s.wobT = 0;
  if (s.type === 'rock') sound.knock();
  else {
    sound.rustle();
    leafBurst(s, 3);
  }
  if (s.busy || G.state !== 'seek') return;
  s.busy = true;
  after(0.14, () => {
    if (s.duck && s.duck.state === 'hidden') revealDuckling(s);
    else revealFriend(s);
  });
}

function revealDuckling(s) {
  const dk = s.duck;
  s.openTarget = 1;
  dk.state = 'reveal';
  dk.revealT = 0;
  dk.facing = G.mom.x >= s.x ? 1 : -1;
  G.found += 1;
  G.slotPop[G.found - 1] = G.t;
  const n = G.found;
  sound.peep(1.05);
  sound.found(n);
  after(0.25, () => sound.count(n));
  if (settings.sfx && navigator.vibrate) { try { navigator.vibrate(18); } catch { /* ignore */ } }
  sparkleBurst(s.x, s.y - s.size * 0.45, 7, s.size * 0.5);
  const last = G.found >= G.need;
  after(0.6, () => {
    s.duck = null;
    G.line.push(dk);
    hopTo(dk, () => slotPos(Math.max(0, G.line.indexOf(dk))), 0.8, (d) => {
      d.state = 'line';
      d.hopT = 0;
      ripple(d.x, d.y, L.d * 0.4, L.d * 1.1, 0.8);
      sound.plop(3 + G.line.indexOf(d), 0.7);
    });
    after(0.3, () => { s.openTarget = 0; });
    after(0.65, () => { s.busy = false; s.content = 'friend'; });
    if (last) after(1.1, celebrate);
  });
}

function revealFriend(s) {
  const f = friendFor(s);
  const [openAmt, closeAt, endAt] = FRIEND_TIMING[f];
  s.creature = f;
  s.creatureT = 0;
  s.dir = Math.random() < 0.5 ? -1 : 1;
  s.openTarget = openAmt;
  if (f === 'frog') sound.ribbit();
  else if (f === 'turtle') sound.turtle();
  else if (f === 'butterfly') sound.butterfly();
  else {
    sound.splash(0.8);
    splash(s.x - s.dir * s.size * 0.4, s.y, 6, s.size);
    after(0.95, () => { sound.splash(0.6); splash(s.x + s.dir * s.size * 0.4, s.y, 6, s.size); });
  }
  after(closeAt, () => { s.openTarget = 0; });
  after(endAt, () => { s.creatureT = -1; s.busy = false; });
}

/* ------------------------------------------------------------------ */
/* Game flow                                                           */
/* ------------------------------------------------------------------ */

function startRound() {
  G.round += 1;
  G.state = 'intro';
  G.need = G.ducklings.length;
  G.found = 0;
  G.slotPop = [];
  G.seekIdle = 0;
  const spotCount = Math.min(G.need + 2, L.cells.length);
  buildSpots(spotCount, G.need);
  G.spots.forEach((s, k) => after(k * 0.08 + 0.05, () => sound.pop(k)));

  const duckSpots = shuffle(G.spots.filter((s) => s.content === 'duckling'));
  const leaving = G.line.slice().reverse(); // the last in line hides first
  leaving.forEach((dk, i) => {
    const s = duckSpots[i];
    after(0.9 + i * 0.5, () => {
      const idx = G.line.indexOf(dk);
      if (idx >= 0) G.line.splice(idx, 1);
      ripple(dk.x, dk.y, L.d * 0.3, L.d, 0.7);
      sound.peep(1.12, 0.7);
      hopTo(dk, () => ({ x: s.x, y: s.y, depth: s.depth }), 0.7, (d) => {
        d.state = 'hidden';
        s.duck = d;
        s.openTarget = 0;
        s.wobT = 0;
        if (s.type === 'rock') sound.knock(); else sound.rustle();
      }, s);
    });
  });
  after(0.9 + leaving.length * 0.5 + 0.55, () => {
    G.state = 'seek';
    G.seekIdle = 0;
    sound.say(G.round === 0 ? 'hide' : pick(['seek1', 'seek2']));
  });
}

function celebrate() {
  if (G.state !== 'seek') return;
  G.state = 'celebrate';
  G.danceT = 0;
  G.mom.mouthT = 0;
  sound.fanfare();
  after(0.9, () => sound.quack(2));
  after(0.4, () => sound.say(pick(['done1', 'done2', 'done3'])));
  for (let i = 0; i < 12; i++) {
    after(i * 0.14, () => {
      const dk = pick([G.mom, ...G.line]);
      heart(dk.x + rand(-L.d, L.d) * 0.4, dk.y - L.d * rand(0.9, 1.3));
    });
  }
  G.spots.forEach((s, k) => after(0.7 + k * 0.06, () => { s.exitT = 0; }));
  after(3.1, nextRound);
}

function nextRound() {
  G.danceT = -1;
  if (G.sleepPending) { goSleep(); return; }
  G.state = 'transition';
  setTod((G.tod + 1) % 4, 2.6);
  const want = DUCKS_PER_ROUND[Math.min(G.round + 1, DUCKS_PER_ROUND.length - 1)];
  if (G.ducklings.length < want) {
    after(0.5, () => {
      const dk = makeDuck('duckling', -L.d * 1.5, L.laneY);
      G.ducklings.push(dk);
      G.line.push(dk);
      sound.peep(1.25);
      after(1.2, () => { dk.hopT = 0; sound.peep(1.3, 0.8); });
    });
  }
  after(2.9, startRound);
}

function goSleep() {
  if (G.state === 'sleep') return;
  G.state = 'sleep';
  G.sleepPending = false;
  G.danceT = -1;
  setTod(3, 3);
  for (const s of G.spots) {
    const dk = s.duck;
    if (dk && dk.state === 'hidden') {
      s.duck = null;
      s.openTarget = 1;
      G.line.push(dk);
      hopTo(dk, () => slotPos(Math.max(0, G.line.indexOf(dk))), 0.9, (d) => { d.state = 'line'; });
    }
  }
  after(1.0, () => G.spots.forEach((s) => { s.exitT = 0; }));
  after(3.4, () => {
    G.sleeping = true;
    sound.lullaby();
    sound.say('night');
    $('sleep-note').classList.add('show');
  });
}

function restart() {
  G.timers = [];
  G.spots = [];
  G.particles = [];
  G.sleeping = false;
  G.sleepPending = false;
  G.playSec = 0;
  G.danceT = -1;
  G.round = -1;
  G.need = 0;
  $('sleep-note').classList.remove('show');
  G.ducklings = G.ducklings.slice(0, 3);
  G.line = G.ducklings.slice();
  G.line.forEach((dk, i) => {
    dk.state = 'line';
    dk.hop = null;
    dk.depth = 1;
    dk.revealT = 0;
    const p = slotPos(i);
    dk.x = p.x;
    dk.y = p.y;
  });
  setTod(0, 1.6);
  G.state = 'transition';
  after(1.4, startRound);
}

function startGame() {
  sound.unlock();
  sound.say('start');
  $('title').classList.add('hide');
  G.mom.mouthT = 0;
  after(0.3, () => sound.quack(2));
  G.state = 'transition';
  after(1.2, startRound);
}

/* ------------------------------------------------------------------ */
/* Particles                                                           */
/* ------------------------------------------------------------------ */

function addP(p) {
  if (G.particles.length > 220) G.particles.shift();
  G.particles.push({ age: 0, vx: 0, vy: 0, g: 0, rot: 0, vr: 0, ...p });
}
function ripple(x, y, r0, r1, life = 0.9) { addP({ type: 'ripple', x, y, r0, r1, life }); }
function heart(x, y) { addP({ type: 'heart', x, y, vy: -L.S * 0.12, vx: rand(-10, 10), size: L.d * rand(0.35, 0.5), life: 1.6 }); }
function sparkleBurst(x, y, n, spread) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU);
    addP({ type: 'sparkle', x: x + Math.cos(a) * spread * 0.2, y: y + Math.sin(a) * spread * 0.2, vx: Math.cos(a) * spread * 1.2, vy: Math.sin(a) * spread * 1.2, size: L.S * rand(0.012, 0.022), life: rand(0.5, 0.8), color: pick(['#FFFFFF', '#FFE27A', '#FFC2D6']) });
  }
}
function splash(x, y, n, size) {
  ripple(x, y, size * 0.1, size * 0.45, 0.8);
  for (let i = 0; i < n; i++) {
    addP({ type: 'drop', x, y, vx: rand(-1, 1) * size * 0.8, vy: -rand(0.8, 1.6) * size * 1.2, g: size * 5, size: size * rand(0.02, 0.035), life: 0.6 });
  }
}
function leafBurst(s, n) {
  const color = s.type === 'bush' ? G.P.bush : s.type === 'leaf' ? G.P.leaf : G.P.reed;
  for (let i = 0; i < n; i++) {
    addP({ type: 'leaf', x: s.x + rand(-0.3, 0.3) * s.size, y: s.y - s.size * rand(0.5, 0.85), vx: rand(-40, 40), vy: rand(-60, -20), g: 160, size: s.size * 0.07, rot: rand(0, TAU), vr: rand(-6, 6), life: 0.9, color });
  }
}

function updateParticles(dt) {
  for (const p of G.particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += p.g * dt;
    p.rot += p.vr * dt;
    if (p.type === 'sparkle') { p.vx *= 0.9; p.vy *= 0.9; }
  }
  G.particles = G.particles.filter((p) => p.age < p.life);
}

function drawParticles(layer) {
  for (const p of G.particles) {
    const isRipple = p.type === 'ripple';
    if ((layer === 'water') !== isRipple) continue;
    const k = p.age / p.life;
    switch (p.type) {
      case 'ripple': {
        const r = lerp(p.r0, p.r1, easeOutCubic(k));
        ctx.strokeStyle = G.P.waterHi;
        ctx.globalAlpha = (1 - k) * 0.75;
        ctx.lineWidth = Math.max(1.5, L.S * 0.006 * (1 - k * 0.5));
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, r, r * 0.3, 0, 0, TAU);
        ctx.stroke();
        break;
      }
      case 'drop':
        ctx.fillStyle = G.P.waterHi;
        ctx.globalAlpha = 0.9 * (1 - k);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, TAU);
        ctx.fill();
        break;
      case 'leaf':
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 1 - k;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size, p.size * 0.45, p.rot, 0, TAU);
        ctx.fill();
        break;
      case 'heart':
        ctx.fillStyle = '#FF7E9B';
        ctx.globalAlpha = k < 0.75 ? 1 : (1 - k) / 0.25;
        Art.drawHeart(ctx, p.x + Math.sin(p.age * 4) * 6, p.y, p.size * (0.5 + 0.5 * easeOutBack(Math.min(1, k * 4))));
        break;
      case 'sparkle':
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 1 - k * 0.6;
        Art.drawSparkle(ctx, p.x, p.y, p.size * Math.sin(Math.min(1, k * 1.2) * Math.PI));
        break;
      case 'z':
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = Math.sin(k * Math.PI) * 0.85;
        ctx.font = `800 ${Math.round(p.size)}px system-ui, sans-serif`;
        ctx.fillText('z', p.x + Math.sin(p.age * 2) * 8, p.y);
        break;
    }
  }
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function update(dt) {
  G.t += dt;
  runTimers();

  if (G.todT < 1) {
    G.todT = Math.min(1, G.todT + dt / G.todDur);
    G.P = Art.mixPalette(G.palFrom, Art.PALETTES[G.tod], easeInOutSine(G.todT));
  }
  G.sunFx.t += dt * 1.4;
  if (G.danceT >= 0) G.danceT += dt;

  updateDucks(dt);
  updateSpots(dt);
  updateParticles(dt);

  if (G.state === 'seek') {
    G.seekIdle += dt;
    if (G.seekIdle > 7) {
      G.seekIdle = 3; // then again every ~4 s
      const cand = G.spots.filter((s) => s.duck && s.duck.state === 'hidden' && !s.busy);
      if (cand.length) {
        const s = pick(cand);
        s.wobT = 0;
        s.openTarget = 0.24;
        sound.peep(1.25, 0.5);
        sparkleBurst(s.x, s.y - s.size * 0.95, 3, s.size * 0.3);
        after(0.7, () => { if (!s.busy) s.openTarget = 0; });
      }
    }
  }

  if (G.state !== 'title' && G.state !== 'sleep') {
    G.playSec += dt;
    if (settings.limit > 0) {
      const lim = settings.limit * 60;
      if (G.playSec >= lim) G.sleepPending = true;
      if (G.playSec >= lim + 120 && G.state === 'seek') goSleep();
    }
  }

  if (G.sleeping) {
    G.zzzT += dt;
    if (G.zzzT > 1.3) {
      G.zzzT = 0;
      const dk = pick([G.mom, G.mom, ...G.line]);
      const d = dk === G.mom ? L.momD : L.d;
      addP({ type: 'z', x: dk.x + d * 0.3, y: dk.y - d * 0.95, vy: -L.S * 0.05, size: Math.max(18, d * 0.55), life: 2.6 });
    }
  }

  sound.tickAmbience(dt, G.tod === 3 && G.todT > 0.5);
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

function duckStyle(isMom) {
  const P = G.P;
  return isMom
    ? { body: P.mom, shade: P.momShade, beak: P.beak, eye: P.eye, cheek: P.cheek, mom: true, ribbon: P.ribbon }
    : { body: P.duck, shade: P.duckShade, beak: P.beak, eye: P.eye, cheek: P.cheek, tuft: true };
}

function danceLift(i, d) {
  if (G.danceT < 0) return 0;
  const local = G.danceT - (i + 1) * 0.1;
  if (local < 0 || local > 2.2) return 0;
  return Math.abs(Math.sin(local * Math.PI * 2)) * d * 0.42 * (1 - local / 2.4);
}

const duckScale = (depth) => 0.84 + 0.16 * clamp((depth - 0.6) / 0.4, 0, 1);

function drawDuckling(dk) {
  let d = L.d * duckScale(dk.depth);
  if (dk.state === 'reveal') d *= 1 + 0.28 * Math.sin(clamp(dk.revealT / 0.5, 0, 1) * Math.PI);
  let y = dk.y;
  let tilt = 0;
  let wing = 0;
  const onWater = dk.state === 'line' || dk.state === 'hidden' || dk.state === 'reveal';
  if (dk.state === 'line') {
    y += Math.sin(G.t * 2.2 + dk.ph) * d * 0.025;
    tilt = Math.sin(G.t * 2.2 + dk.ph + 1) * 0.04;
    y -= danceLift(G.line.indexOf(dk), d);
  }
  if (dk.state === 'hop') wing = 0.8 + Math.sin(G.t * 30) * 0.4;
  if (dk.state === 'reveal') { y -= revealLift(dk); wing = 0.5 + Math.sin(G.t * 26) * 0.4; }
  if (dk.state === 'hidden') {
    const s = G.spots.find((sp) => sp.duck === dk);
    if (s) y -= Math.max(0, s.open) * d * 0.25;
  }
  if (dk.hopT < 0.45) { y -= Math.sin((dk.hopT / 0.45) * Math.PI) * d * 0.5; wing = 0.7; }
  const sleepy = G.sleeping || (G.state === 'sleep' && G.todT > 0.8);
  Art.drawDuck(ctx, dk.x, y, d, {
    ...duckStyle(false), facing: dk.facing, tilt, wing,
    blink: sleepy || dk.blinkT < 0.13,
    mouth: dk.state === 'reveal' ? 0.6 : 0,
  });
  if (onWater && !(dk.state !== 'line' && G.spots.find((sp) => sp.duck === dk)?.shore)) {
    Art.drawWaterline(ctx, dk.x, dk.y, d, G.P, G.t, dk.ph);
  }
}

function drawMom() {
  const m = G.mom;
  const d = L.momD;
  let y = m.y + Math.sin(G.t * 1.8 + m.ph) * d * 0.02;
  if (m.hopT < 0.5) y -= Math.sin((m.hopT / 0.5) * Math.PI) * d * 0.3;
  y -= danceLift(-1, d) * 0.6;
  const mouth = m.mouthT < 0.6 ? Math.abs(Math.sin(m.mouthT * Math.PI * 4.4)) : 0;
  Art.drawDuck(ctx, m.x, y, d, {
    ...duckStyle(true), facing: 1, mouth,
    tilt: Math.sin(G.t * 1.8 + m.ph + 1) * 0.03,
    blink: G.sleeping || m.blinkT < 0.13,
  });
  Art.drawWaterline(ctx, m.x, m.y, d, G.P, G.t, m.ph);
}

function drawSpot(s) {
  const sc = s.exitT >= 0
    ? 1 - easeOutCubic(clamp(s.exitT / 0.45, 0, 1))
    : s.appearT <= 0 ? 0 : easeOutBack(clamp(s.appearT / 0.45, 0, 1));
  if (sc <= 0.001) return;
  const size = s.size * sc;
  const P = G.P;

  if (s.shore) {
    ctx.fillStyle = 'rgba(30,40,30,0.14)';
    ctx.beginPath();
    ctx.ellipse(s.x, s.y + size * 0.01, size * 0.44, size * 0.05, 0, 0, TAU);
    ctx.fill();
  }

  // Behind the cover: hidden duckling, frog, turtle
  if (s.duck && (s.open > 0.03 || s.duck.state === 'hop')) drawDuckling(s.duck);
  const cs = size * 0.56;
  const ct = s.creatureT;
  if (ct >= 0 && (s.creature === 'frog' || s.creature === 'turtle')) {
    ctx.save();
    if (s.creature === 'frog') {
      const hopP = clamp((ct - 0.15) / 1.0, 0, 1);
      const jy = -Math.abs(Math.sin(hopP * Math.PI * 2)) * s.size * 0.32;
      ctx.translate(s.x, s.y + jy);
      ctx.scale(cs, cs);
      Art.drawFrog(ctx, { mouth: ct < 0.45 ? Math.abs(Math.sin(ct * Math.PI * 4.5)) : 0, blink: ct > 0.9 && ct < 1.02 });
    } else {
      const head = ct < 1.1 ? clamp((ct - 0.2) / 0.3, 0, 1) : clamp(1 - (ct - 1.1) / 0.3, 0, 1);
      ctx.translate(s.x, s.y);
      ctx.scale(s.dir * cs, cs);
      Art.drawTurtle(ctx, { head, bob: ct * 6, blink: ct > 0.75 && ct < 0.87 });
    }
    ctx.restore();
  }

  // The cover itself
  ctx.save();
  ctx.translate(s.x, s.y);
  if (s.wobT < 0.9) ctx.rotate(Math.sin(s.wobT * 38) * Math.exp(-s.wobT * 5.5) * 0.1);
  ctx.scale(size, size);
  Art.drawCover(ctx, s, P, G.t);
  ctx.restore();

  if (!s.shore) {
    ctx.strokeStyle = P.waterHi;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(1.5, size * 0.012);
    ctx.beginPath();
    ctx.ellipse(s.x, s.y + size * 0.01, size * (0.46 + 0.02 * Math.sin(G.t * 1.6 + s.cell)), size * 0.055, 0, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // In front of the cover: jumping fish, butterfly
  if (ct >= 0 && s.creature === 'fish') {
    const p = clamp((ct - 0.05) / 0.9, 0, 1);
    if (p > 0 && p < 1) {
      const x = s.x + (p - 0.5) * s.size * 0.9 * s.dir;
      const y = s.y - Math.sin(p * Math.PI) * s.size * 0.95;
      const ang = Math.atan2(-Math.cos(p * Math.PI) * Math.PI * 0.95, 0.9);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s.dir, 1);
      ctx.rotate(ang);
      ctx.scale(cs * 0.8, cs * 0.8);
      Art.drawFish(ctx);
      ctx.restore();
    }
  }
  if (ct >= 0 && s.creature === 'butterfly') {
    const a = ct < 1.3 ? 1 : clamp(1 - (ct - 1.3) / 0.5, 0, 1);
    const x = s.x + Math.sin(ct * 4) * s.size * 0.15 + ct * s.size * 0.35 * s.dir;
    const y = s.y - s.size * 0.45 - ct * s.size * 0.6 + Math.sin(ct * 7) * s.size * 0.05;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(x, y);
    ctx.scale(cs * 0.75, cs * 0.75);
    Art.drawButterfly(ctx, ct * 16);
    ctx.restore();
  }
}

function drawCounter() {
  if (G.need <= 0 || G.state === 'title' || G.sleeping) return;
  const n = G.need;
  const slot = L.slot;
  const gap = slot * 0.3;
  const padX = slot * 0.45;
  const w = n * slot + (n - 1) * gap + padX * 2;
  const h = slot * 1.3;
  const x = (L.W - w) / 2;
  const y = L.safe.top + 10;
  ctx.fillStyle = G.P.ui;
  ctx.globalAlpha = 0.9;
  Art.roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  for (let i = 0; i < n; i++) {
    const cx = x + padX + i * (slot + gap) + slot * 0.45;
    const cy = y + h * 0.5 + slot * 0.38;
    const filled = i < G.found;
    let sc = 1;
    if (filled && G.slotPop[i] != null) {
      const k = G.t - G.slotPop[i];
      if (k < 0.8) sc = 1 + Math.sin(Math.min(1, k / 0.8) * Math.PI) * 0.45;
    }
    if (filled) {
      Art.drawDuck(ctx, cx, cy, slot * 0.92 * sc, { ...duckStyle(false), facing: 1 });
    } else {
      Art.drawDuck(ctx, cx, cy, slot * 0.92, { body: '#3A4660', shade: '#3A4660', beak: '#3A4660', flat: true, alpha: 0.16 });
    }
  }
}

function render() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  Art.drawBackground(ctx, L, G.P, G.t, scenery, G.sunFx);
  drawParticles('water');
  const spots = G.spots.slice().sort((a, b) => a.y - b.y);
  for (const s of spots) drawSpot(s);
  Art.drawFireflies(ctx, L, G.P, G.t, scenery);
  for (let i = G.line.length - 1; i >= 0; i--) {
    if (G.line[i].state === 'line') drawDuckling(G.line[i]);
  }
  drawMom();
  for (const dk of G.ducklings) {
    if (dk.state === 'hop' && !(dk.hop.into && dk.hop.attached)) drawDuckling(dk);
  }
  drawParticles('air');
  drawCounter();
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

function duckAt(x, y) {
  const hit = (dk, d) => {
    const hw = Math.max(d * 0.6, 26);
    return x > dk.x - hw && x < dk.x + hw && y > dk.y - Math.max(d * 1.0, 50) && y < dk.y + d * 0.2;
  };
  if (hit(G.mom, L.momD)) return G.mom;
  return G.line.find((dk) => dk.state === 'line' && hit(dk, L.d)) || null;
}

function handleTap(x, y) {
  if (G.sleeping) {
    if (y > L.waterTop) ripple(x, y, 4, L.d * 0.8, 1.2);
    return;
  }
  // Hiding spots win over everything else (the setting sun sits right above the far bank).
  if (G.state !== 'title') {
    const s = spotAt(x, y);
    if (s) { tapSpot(s); return; }
  }
  const sp = Art.sunPos(L, G.P);
  if (sp.y < L.horizonY * 0.7 && Math.hypot(x - sp.x, y - sp.y) < sp.r * 1.5) {
    G.sunFx.t = 0;
    sound.sparkle();
    sparkleBurst(sp.x, sp.y, 8, sp.r * 1.6);
    return;
  }
  const dk = duckAt(x, y);
  if (dk) {
    if (dk === G.mom) {
      sound.quack(1);
      dk.mouthT = 0;
      dk.hopT = 0;
      heart(dk.x + L.momD * 0.2, dk.y - L.momD);
    } else {
      sound.peep(1.1);
      dk.hopT = 0;
    }
    return;
  }
  if (y > L.waterTop) {
    ripple(x, y, 3, L.d * 0.9, 1.1);
    sound.plop(Math.floor((x / L.W) * 8));
  } else {
    sparkleBurst(x, y, 4, L.S * 0.05);
    sound.chime(4 + Math.floor((x / L.W) * 5));
  }
}

canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  sound.unlock();
  if (paused || !L) return;
  const r = canvas.getBoundingClientRect();
  handleTap(e.clientX - r.left, e.clientY - r.top);
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
// iOS only unlocks Web Audio on touchend / click
window.addEventListener('touchend', () => sound.unlock(), { passive: true });
window.addEventListener('click', () => sound.unlock());

$('play').addEventListener('click', (e) => {
  e.stopPropagation();
  if (G.state === 'title') startGame();
});

/* ------------------------------------------------------------------ */
/* Parent panel (long-press gate)                                      */
/* ------------------------------------------------------------------ */

const panel = $('panel');
const gear = $('gear');
const ring = $('gear-ring');
const RING = 151;
let holding = false;
let holdStart = 0;
let hintTimer = 0;

$('ver').textContent = APP_VERSION;

function syncPanel() {
  $('opt-sfx').checked = settings.sfx;
  $('opt-amb').checked = settings.amb;
  $('opt-voice').checked = settings.voice;
  for (const b of document.querySelectorAll('#opt-limit button')) {
    b.classList.toggle('on', Number(b.dataset.min) === settings.limit);
  }
  const left = settings.limit > 0 ? Math.max(0, Math.ceil(settings.limit - G.playSec / 60)) : null;
  $('limit-left').textContent = left == null ? '不限制' : `已玩 ${Math.floor(G.playSec / 60)} 分鐘，剩下約 ${left} 分鐘`;
}

function openPanel() {
  syncPanel();
  panel.classList.add('show');
}
function closePanel() { panel.classList.remove('show'); }

function endHold() {
  holding = false;
  ring.style.strokeDashoffset = String(RING);
}
function holdStep() {
  if (!holding) return;
  const p = Math.min(1, (performance.now() - holdStart) / 2000);
  ring.style.strokeDashoffset = String(RING * (1 - p));
  if (p >= 1) { endHold(); openPanel(); } else requestAnimationFrame(holdStep);
}
gear.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  e.stopPropagation();
  holding = true;
  holdStart = performance.now();
  requestAnimationFrame(holdStep);
});
const cancelHold = () => {
  if (!holding) return;
  const short = performance.now() - holdStart < 450;
  endHold();
  if (short) {
    $('gear-hint').classList.add('show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => $('gear-hint').classList.remove('show'), 1800);
  }
};
window.addEventListener('pointerup', cancelHold);
window.addEventListener('pointercancel', cancelHold);
gear.addEventListener('contextmenu', (e) => e.preventDefault());

$('opt-sfx').addEventListener('change', (e) => { settings.sfx = e.target.checked; sound.setSfx(settings.sfx); saveSettings(); });
$('opt-amb').addEventListener('change', (e) => { settings.amb = e.target.checked; sound.setAmb(settings.amb); saveSettings(); });
$('opt-voice').addEventListener('change', (e) => { settings.voice = e.target.checked; sound.setVoice(settings.voice); saveSettings(); });
$('opt-limit').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  settings.limit = Number(b.dataset.min);
  G.sleepPending = false;
  saveSettings();
  syncPanel();
});
$('btn-restart').addEventListener('click', () => {
  closePanel();
  sound.unlock();
  $('title').classList.add('hide');
  restart();
});
$('btn-close').addEventListener('click', closePanel);
panel.addEventListener('pointerdown', (e) => { if (e.target === panel) closePanel(); });

/* ------------------------------------------------------------------ */
/* Lifecycle                                                           */
/* ------------------------------------------------------------------ */

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (paused) { last = now; return; }
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  update(dt);
  render();
}

function setPaused(p) {
  if (p === paused) return;
  paused = p;
  if (p) sound.suspend();
  else { last = performance.now(); sound.resume(); }
}
document.addEventListener('visibilitychange', () => setPaused(document.hidden));
window.addEventListener('pagehide', () => setPaused(true));
window.addEventListener('pageshow', () => setPaused(document.hidden));

let resizeQueued = false;
const queueResize = () => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; resize(); });
};
window.addEventListener('resize', queueResize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

function boot() {
  resize();
  G.mom = makeDuck('mom', L.W * 0.6, L.laneY);
  G.mom.x = momHomeX();
  for (let i = 0; i < 3; i++) {
    const dk = makeDuck('duckling', 0, L.laneY);
    G.ducklings.push(dk);
    G.line.push(dk);
    dk.x = slotPos(i).x;
  }
  requestAnimationFrame(frame);
  if (window.__DUCK_TEST__) window.__duck = { G, sound, startGame, restart, goSleep, get L() { return L; } };
}

boot();

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => { try { reg.update(); } catch { /* ignore */ } }).catch(() => {});
  });
}
