/**
 * 鴨鴨躲貓貓 — a gentle hide-and-seek game for 3-year-olds.
 *
 * Mama duck's ducklings hide behind reeds, taro leaves, rocks and bushes, but
 * their yellow tails stick out: one wagging tail is one duckling left to find.
 * A found duckling's cover goes away; behind the others lives a frog, turtle,
 * fish or butterfly that stays in sight once met, so nothing looks unsearched
 * twice. Empty places behind mama show who is still missing, and a hand points
 * at a tail when a child pauses. Nothing ever "fails".
 * Each round adds one more duckling (3 → 4 → 5) and moves the clock on:
 * morning → noon → sunset → firefly night → morning …
 *
 * Its idle pond (state 'title') is also the backdrop of the game menu.
 */

import { TAU, clamp, lerp, rand, pick, shuffle, easeOutBack, easeOutCubic, easeInOutSine } from './util.js';
import * as Art from './draw.js';
import { Particles, Timers } from './fx.js';
import { ctx, sound, buzz } from './app.js';

const VOICE_PRELOAD = ['start', 'hide', 'tail', 'last', 'n1', 'n2', 'n3', 'n4', 'n5'];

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
  need: 0,
  found: 0,
  slotPop: [],
  seekIdle: 0, // seconds since the last tap on a hiding spot
  stepT: 0, // seconds since this search began
  nags: 0,
  sunFx: { t: 9 },
  danceT: -1,
  sleepPending: false,
  sleeping: false,
  zzzT: 0,
};

let L = null;
let scenery = null;
const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

function setTod(i, dur = 2.4) {
  G.palFrom = Art.PALETTES[G.tod];
  G.tod = i;
  G.todT = 0;
  G.todDur = dur;
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

function computeLayout(W, H, safe) {
  const S = Math.min(W, H);
  const portrait = H >= W;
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

function resize(W, H, safe) {
  const old = L;
  L = computeLayout(W, H, safe);
  scenery = Art.makeScenery(L);
  if (!G.mom) makeFamily();
  else if (old) {
    const sx = W / old.W;
    for (const dk of [G.mom, ...G.ducklings]) {
      dk.x *= sx;
      if (dk.state === 'line') dk.y = L.laneY;
      if (dk.hop) { dk.hop.x0 *= sx; dk.hop.y0 = lerp(L.waterTop, L.laneY, (dk.hop.y0 - old.waterTop) / (old.laneY - old.waterTop)); }
    }
    G.mom.y = L.laneY;
    fx.clear();
    relayoutSpots(old);
  }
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
const FRIEND_TIMING = { // [cover open amount, how far it stays open, ready for another tap at]
  frog: [1, 0.8, 1.3],
  turtle: [1, 0.8, 1.3],
  fish: [0.6, 0, 1.2],
  butterfly: [0.7, 0, 1.6],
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
    wobT: 9, appearT: -delay, exitT: -1, tail: 0, tailDir: 1,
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
  assignTails();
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
  assignTails();
}

function friendFor(s) {
  if (s.creature) return s.creature; // whoever lives here, lives here
  return pick(FRIENDS[s.type === 'rock' ? (s.shore ? 'rockShore' : 'rockWater') : s.type]);
}

function updateSpots(dt) {
  for (const s of G.spots) {
    s.appearT += dt;
    s.wobT += dt;
    if (s.exitT >= 0) s.exitT += dt;
    if (s.creatureT >= 0) s.creatureT += dt;
    const hiding = s.duck && s.duck.state === 'hidden' && G.state !== 'sleep';
    s.tail += ((hiding ? 1 : 0) - s.tail) * (1 - Math.exp(-(hiding ? 6 : 16) * dt));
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

// Where the tail pokes out, on side `dir`, never off the screen.
const TAIL_OUT = { reeds: 0.46, rock: 0.47, leaf: 0.6, bush: 0.55 };
function tailPos(s, dir = s.tailDir) {
  const m = s.size * 0.2;
  return { dir, x: clamp(s.x + dir * s.size * TAIL_OUT[s.type], m, L.W - m), y: s.y - s.size * 0.2 };
}

// Chooses every tail's side together, so that no two share a gap (they would
// look like one) and none is lost behind a neighbour or squeezed at the edge.
function assignTails() {
  const own = G.spots.filter((s) => s.content === 'duckling');
  const alone = (s, dir) => {
    const p = tailPos(s, dir);
    let c = Math.abs(p.x - (s.x + dir * s.size * TAIL_OUT[s.type])) / s.size * 12 + (dir === s.dir ? 0 : 0.05);
    for (const o of G.spots) {
      if (o === s) continue;
      const gap = Math.hypot((p.x - o.x) / (o.size * 0.5), (p.y - (o.y - o.size * 0.45)) / (o.size * 0.55));
      c += Math.max(0, 1.5 - gap) * 2;
    }
    return c;
  };
  let best = Infinity;
  for (let bits = 0; bits < 1 << own.length; bits++) {
    const dirs = own.map((_, k) => (bits >> k & 1 ? 1 : -1));
    const at = own.map((s, k) => tailPos(s, dirs[k]));
    let cost = 0;
    own.forEach((s, k) => {
      cost += alone(s, dirs[k]);
      for (let q = 0; q < k; q++) {
        cost += Math.max(0, 1 - Math.hypot(at[k].x - at[q].x, at[k].y - at[q].y) / (s.size * 0.5)) * 8;
      }
    });
    if (cost < best) { best = cost; own.forEach((s, k) => { s.tailDir = dirs[k]; }); }
  }
}

const hidden = () => G.spots.filter((s) => s.duck && s.duck.state === 'hidden' && !s.busy);

// The hidden duckling whose tail is nearest, within `reach` spot sizes.
function tailAt(x, y, reach, least) {
  let best = null, bestD = Infinity;
  for (const s of hidden()) {
    const p = tailPos(s);
    const d = Math.hypot(x - p.x, y - p.y);
    if (d < Math.max(s.size * reach, least) && d < bestD) { best = s; bestD = d; }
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
  buzz();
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
    after(0.25, () => { s.exitT = 0; }); // searched and done: the cover goes away
    if (last) after(1.1, celebrate);
    else if (G.need - n === 1) after(1.9, () => { if (G.state === 'seek' && G.found === n && G.seekIdle > 2) sound.say('last'); });
  });
}

function revealFriend(s) {
  const f = friendFor(s);
  const [openAmt, restAmt, endAt] = FRIEND_TIMING[f];
  s.creature = f;
  s.creatureT = 0;
  s.openTarget = openAmt;
  if (f === 'frog') sound.ribbit();
  else if (f === 'turtle') sound.turtle();
  else if (f === 'butterfly') sound.butterfly();
  else {
    sound.splash(0.8);
    splash(s.x - s.dir * s.size * 0.4, s.y, 6, s.size);
    after(0.95, () => { sound.splash(0.6); splash(s.x + s.dir * s.size * 0.4, s.y, 6, s.size); });
  }
  after(0.6, () => { s.openTarget = restAmt; });
  after(endAt, () => { s.busy = false; });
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
    G.stepT = 0;
    G.nags = 0;
    sound.say(G.round === 0 ? 'hide' : pick(['tail', 'seek2']));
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
  });
}

// Back to the quiet morning pond with three ducklings.
function reset() {
  timers.clear();
  fx.clear();
  G.spots = [];
  G.sleeping = false;
  G.sleepPending = false;
  G.danceT = -1;
  G.round = -1;
  G.need = 0;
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
  G.state = 'title';
}

function start() {
  reset();
  sound.say('start');
  sound.preload(VOICE_PRELOAD);
  G.mom.mouthT = 0;
  after(0.3, () => sound.quack(2));
  G.state = 'transition';
  after(1.2, startRound);
}

/* ------------------------------------------------------------------ */
/* Particles                                                           */
/* ------------------------------------------------------------------ */

const addP = (p) => fx.add(p);
function ripple(x, y, r0, r1, life = 0.9) { addP({ type: 'ripple', x, y, r0, r1, life }); }
function heart(x, y) { addP({ type: 'heart', x, y, vy: -L.S * 0.12, vx: rand(-10, 10), size: L.d * rand(0.35, 0.5), life: 1.6 }); }
const sparkleBurst = (x, y, n, spread) => fx.sparkles(x, y, n, spread, L.S);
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

const drawParticles = (layer) => fx.draw(ctx, layer, L.S, G.P.waterHi);

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function update(dt) {
  G.t += dt;
  timers.update(dt);

  if (G.todT < 1) {
    G.todT = Math.min(1, G.todT + dt / G.todDur);
    G.P = Art.mixPalette(G.palFrom, Art.PALETTES[G.tod], easeInOutSine(G.todT));
  }
  G.sunFx.t += dt * 1.4;
  if (G.danceT >= 0) G.danceT += dt;

  updateDucks(dt);
  updateSpots(dt);
  fx.update(dt);

  if (G.state === 'seek') {
    G.stepT += dt;
    G.seekIdle += dt;
    if (G.seekIdle > 8) {
      G.seekIdle = 3; // the hand stays; peep again every ~5 s
      const s = handTarget();
      if (s) {
        G.nags += 1;
        if (G.nags <= 3) sound.say('tail');
        s.wobT = 0;
        s.openTarget = 0.24;
        sound.peep(1.25, 0.5);
        sparkleBurst(s.x, s.y - s.size * 0.95, 3, s.size * 0.3);
        after(0.7, () => { if (!s.busy) s.openTarget = 0; });
      }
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

  if (s.tail > 0.02) {
    const p = tailPos(s);
    ctx.save();
    ctx.translate(p.x - p.dir * size * 0.16 * (1 - s.tail), p.y);
    ctx.scale(p.dir * size * s.tail, size * s.tail);
    const wag = Math.sin(G.t * 9 + s.cell) * (0.5 + 0.5 * Math.sin(G.t * 1.7 + s.cell * 2));
    Art.drawTail(ctx, P, wag);
    ctx.restore();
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
      Art.drawFrog(ctx, { mouth: ct < 0.45 ? Math.abs(Math.sin(ct * Math.PI * 4.5)) : 0, blink: ct % 3.1 > 0.9 && ct % 3.1 < 1.02 });
    } else {
      const head = clamp((ct - 0.2) / 0.3, 0, 1);
      ctx.translate(s.x, s.y);
      ctx.scale(s.dir * cs, cs);
      Art.drawTurtle(ctx, { head, bob: ct * 6 * Math.min(1, 1.5 / Math.max(ct, 1.5)), blink: ct % 3.4 > 0.75 && ct % 3.4 < 0.87 });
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
    } else if (p >= 1) { // then looks out of the water beside the cover
      const up = easeOutBack(clamp((ct - 1.1) / 0.4, 0, 1));
      const fx0 = s.x + s.dir * s.size * 0.3, wl = s.y + s.size * 0.05;
      ctx.save();
      ctx.beginPath();
      ctx.rect(fx0 - s.size, wl - s.size * 2, s.size * 2, s.size * 2);
      ctx.clip();
      ctx.translate(fx0, wl + cs * (0.75 - 0.84 * up) * sc + Math.sin(G.t * 2 + s.cell) * s.size * 0.012);
      ctx.scale(s.dir, 1);
      ctx.rotate(-0.95);
      ctx.scale(cs * 0.9, cs * 0.9);
      Art.drawFish(ctx);
      ctx.restore();
    }
  }
  if (ct >= 0 && s.creature === 'butterfly') {
    // flutters up in a loop, then settles on top
    const u = clamp(ct / 1.7, 0, 1);
    const loop = Math.sin(u * Math.PI);
    const x = s.x + Math.sin(u * TAU) * s.size * 0.32 * s.dir;
    const y = s.y - s.size * lerp(0.45, 0.78, u) - loop * s.size * 0.32;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(cs * 0.75, cs * 0.75);
    Art.drawButterfly(ctx, u < 1 ? ct * 16 : ct * 3);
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

// Places behind mama that are still empty.
function drawMissing() {
  if (G.state !== 'seek') return;
  const show = clamp(G.stepT / 0.5, 0, 1);
  const pulse = 0.3 + 0.07 * Math.sin(G.t * 2.4);
  for (let i = G.found; i < G.need; i++) {
    const p = slotPos(i);
    Art.drawDuck(ctx, p.x, p.y, L.d, { body: G.P.waterHi, shade: G.P.waterHi, beak: G.P.waterHi, flat: true, alpha: pulse * show });
  }
}

// The nearest tail, preferring one where the whole hand fits on the screen.
const handSize = (s) => clamp(s.size * 1.5, 150, 290);
const handFits = (s) => tailPos(s).x < L.W - handSize(s) * 0.34;
const handTarget = () => hidden().sort((a, b) => handFits(b) - handFits(a) || b.y - a.y || b.x - a.x)[0];

// At once on the very first search, later only when nothing was found for a bit.
function drawHand() {
  if (G.state !== 'seek') return;
  const wait = G.round === 0 && G.found === 0 ? 0.4 : 2.5;
  const show = clamp((Math.min(G.seekIdle, G.stepT) - wait) / 0.35, 0, 1);
  const s = show > 0 && handTarget();
  if (!s) return;
  const p = tailPos(s);
  const size = handSize(s);
  Art.drawPointer(ctx, Math.min(p.x + p.dir * s.size * 0.06, L.W - size * 0.34), p.y, size, G.stepT, show);
}

function render() {
  Art.drawBackground(ctx, L, G.P, G.t, scenery, G.sunFx);
  drawParticles('water');
  const spots = G.spots.slice().sort((a, b) => a.y - b.y);
  for (const s of spots) drawSpot(s);
  Art.drawFireflies(ctx, L, G.P, G.t, scenery);
  drawMissing();
  for (let i = G.line.length - 1; i >= 0; i--) {
    if (G.line[i].state === 'line') drawDuckling(G.line[i]);
  }
  drawMom();
  for (const dk of G.ducklings) {
    if (dk.state === 'hop' && !(dk.hop.into && dk.hop.attached)) drawDuckling(dk);
  }
  drawParticles('air');
  drawHand();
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
    // A tail first (it may stick out over a neighbour), then a cover, then near a tail.
    const seek = G.state === 'seek';
    const s = (seek && tailAt(x, y, 0.2, 24)) || spotAt(x, y) || (seek && tailAt(x, y, 0.42, 48));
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

/* ------------------------------------------------------------------ */
/* Wiring                                                              */
/* ------------------------------------------------------------------ */

function makeFamily() {
  G.mom = makeDuck('mom', L.W * 0.6, L.laneY);
  G.mom.x = momHomeX();
  for (let i = 0; i < 3; i++) {
    const dk = makeDuck('duckling', 0, L.laneY);
    G.ducklings.push(dk);
    G.line.push(dk);
    dk.x = slotPos(i).x;
  }
}

export const duckGame = {
  G,
  get L() { return L; },
  get sleeping() { return G.sleeping; },
  sleepText: '小鴨睡覺囉，明天再一起玩 🌙',
  resize, update, render, start, reset, goSleep,
  tap: handleTap,
  drag() {},
  // Play time is up: finish this round first, or stop anyway after two more minutes.
  timeUp(over) {
    G.sleepPending = true;
    if (over > 120 && G.state === 'seek') goSleep();
  },
  extendTime() { G.sleepPending = false; },
};
