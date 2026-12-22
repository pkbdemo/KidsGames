/**
 * 動物洗澎澎 — bath time for five muddy animals.
 *
 * Three steps, one rule: tap a thing on the animal and it is gone. Mud turns
 * into suds, suds are rinsed off, water drops are towelled away. What is left
 * to do is exactly what can be seen, a hand points at the next one, and the
 * badges on the tub show the steps. Then the animal hops out, says its name
 * and joins its friends. Any tap near the animal helps, sliding a finger works
 * too but is never needed, and nothing can go wrong.
 * Outside the window the day goes from morning to starry night.
 */

import { TAU, clamp, lerp, rand, pick, shuffle, easeOutBack, easeOutCubic, easeInOutSine } from './util.js';
import * as Art from './draw.js';
import { KINDS, MUD, drawAnimal, drawHead, drawPaws, drawMud, drawFoam, drawDrop } from './animals.js';
import { Particles, Timers } from './fx.js';
import { ctx, sound, buzz } from './app.js';

const ROOM = [
  { wall: '#FFF1DC', wallDot: '#FBE2C2', tile: '#BFE4DD', tileLine: '#DDF3EE', trim: '#FFFBF2', floor: '#E9BE91', floorLine: '#D8A878', shade: '#7A5A41', dim: 0 },
  { wall: '#FFF5E4', wallDot: '#FCE6C9', tile: '#C4E9E4', tileLine: '#E3F7F3', trim: '#FFFFFF', floor: '#EDC59A', floorLine: '#DCAF82', shade: '#7A5A41', dim: 0 },
  { wall: '#FFE2CB', wallDot: '#F9CFB2', tile: '#C5D2CF', tileLine: '#DFE6E1', trim: '#FFF3E6', floor: '#DDA983', floorLine: '#C9936F', shade: '#6E4A40', dim: 0 },
  { wall: '#C9BEDA', wallDot: '#BBAFD0', tile: '#8FA8BF', tileLine: '#A5BBCF', trim: '#E4DFEE', floor: '#A98A92', floorLine: '#967883', shade: '#3A3350', dim: 1 },
];
const DAY = [0, 1, 1, 2, 3]; // time of day for each bath
const VOICE_PRELOAD = ['b_start', 'b_scrub', 'b_rinse', 'b_dry'];
const DROPS = [[-0.17, -0.8], [0.23, -0.5], [-0.02, -0.33]];
const STEPS = ['scrub', 'rinse', 'dry'];
const LINE = { scrub: 'b_scrub', rinse: 'b_rinse', dry: 'b_dry' };
const TUB = { body: '#F58F7C', shade: '#E0766A', hi: '#FFB3A2', rim: '#FFF6EA', rimShade: '#EBD9C6', foot: '#EDBE5A' };
const WATER = '#A9DDEC';

const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

const B = {
  state: 'idle', // idle | arrive | scrub | rinse | dry | done | party | change | sleep
  t: 0,
  order: [],
  n: -1, // how many animals have had their turn
  star: null, // the animal being washed
  friends: [], // clean ones, in the order they were washed
  slotPop: [],
  bubbles: [],
  sponge: { x: 0, y: 0, rub: 9, tx: 0, ty: 0 },
  shower: { on: 0, wob: 9 },
  towel: { wob: 9 },
  ducky: { hop: 9 },
  tubWob: 9,
  idle: 0,
  stepT: 0, // seconds since this step began
  nags: 0,
  badge: [0, 0, 0], // how full each step's ring is drawn
  tod: 0,
  todT: 1,
  palFrom: Art.PALETTES[0],
  roomFrom: ROOM[0],
  P: Art.PALETTES[0],
  R: ROOM[0],
  sunFx: { t: 9 },
  sleepPending: false,
  sleeping: false,
  zzzT: 0,
};

let L = null;
let view = null; // scenery seen through the window

function setTod(i) {
  B.palFrom = B.P;
  B.roomFrom = B.R;
  B.tod = i;
  B.todT = 0;
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

function computeLayout(W, H, safe) {
  const S = Math.min(W, H);
  const portrait = H >= W * 0.95;
  const slot = clamp(S * 0.075, 26, 44);
  const top = safe.top + 10 + slot * 1.3; // underside of the counter
  const bottom = H - safe.bottom - S * 0.03;
  const cx = W / 2;
  let A, tubW, tubH, tubBottom, f;
  const slots = [];
  if (portrait) {
    A = Math.min(W * 0.72, H * 0.4);
    tubW = Math.min(W * 0.92, A * 1.3);
    tubH = A * 0.44;
    f = Math.min((W - 16) / 5 / 0.8, H * 0.15);
    tubBottom = bottom - f * 1.12;
    for (let i = 0; i < 5; i++) slots.push({ x: 8 + ((W - 16) / 5) * (i + 0.5), y: bottom });
  } else {
    A = Math.min(H * 0.6, W * 0.32);
    tubW = A * 1.3;
    tubH = A * 0.44;
    tubBottom = bottom - A * 0.05;
    const side = cx - tubW / 2 - Math.max(safe.left, safe.right) - 8;
    f = Math.min(side / 3 / 0.82, H * 0.32);
    const w = side / 3;
    for (const k of [1, 4, 0, 5, 2]) { // fill both sides evenly, leave the towel corner for last
      slots.push({ x: k < 3 ? cx - tubW / 2 - w * (k + 0.55) : cx + tubW / 2 + w * (k - 3 + 0.55), y: bottom - (k % 3 === 1 ? 0 : S * 0.02) });
    }
  }
  const rimY = tubBottom - tubH;
  const sitY = rimY + A * 0.25;
  const floorY = tubBottom - A * 0.14;
  const headTop = sitY - A;
  const headR = A * 0.13;
  const shower = {
    x: Math.min(cx + A * 0.56, W - safe.right - headR * 1.25),
    y: Math.max(headTop - A * 0.06, safe.top + headR * 1.3 + (portrait ? 58 : 6)),
    r: headR,
  };
  const towelW = A * 0.27;
  const towel = { x: Math.max(cx - A * 0.62, safe.left + towelW * 0.62), y: headTop + A * 0.16, w: towelW, h: A * 0.42 };
  // Window: in the free wall space above (portrait) or to the left (landscape).
  let win, shelf;
  if (portrait) {
    const space = headTop - top;
    const wr = clamp(Math.min(W * 0.235, space * 0.42), 34, 130);
    win = { x: W * 0.29, y: top + Math.max(space * 0.46, wr + 8), r: wr };
    shelf = { x: W * 0.72, y: win.y + wr * 0.55, w: W * 0.32, s: clamp(wr * 0.95, 40, 100) };
  } else {
    const wr = clamp(Math.min(W * 0.1, H * 0.19), 34, 130);
    win = { x: safe.left + (cx - tubW / 2 - safe.left) * 0.42, y: safe.top + 64 + wr, r: wr };
    shelf = { x: W - safe.right - (cx - tubW / 2 - safe.right) * 0.46, y: H * 0.44, w: Math.min(W * 0.17, 240), s: clamp(wr * 0.9, 34, 100) };
  }
  const v = win.r * 2;
  const mini = { W: v, H: v, S: v, horizonY: v * 0.66, waterTop: v * 0.71, laneY: v * 0.95, sunR: v * 0.12 };
  return { W, H, S, safe, portrait, slot, A, f, cx, tubW, tubH, tubBottom, rimY, sitY, floorY, headTop, shower, towel, win, shelf, slots, mini };
}

function resize(W, H, safe) {
  const old = L;
  L = computeLayout(W, H, safe);
  view = Art.makeScenery(L.mini);
  fx.clear();
  if (old) for (const b of B.bubbles) { b.x *= W / old.W; b.y *= H / old.H; b.r *= L.S / old.S; }
  restSponge(true);
}

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

function makeStar(kind) {
  return {
    kind, in: 0, out: -1, call: 9, blinkAt: B.t + rand(1, 3), blinkT: 9, giggle: 9,
    mud: MUD.map(() => ({ on: true, k: 1, foam: 0, suds: true })),
    drops: DROPS.map(() => ({ on: true, k: 0 })),
    done: [0, 0, 0], // finished parts of each step, 0..1
    spray: 0, aim: MUD[0], rub: 9, poof: 9, clean: false,
  };
}

function reset() {
  timers.clear();
  fx.clear();
  B.state = 'idle';
  B.star = null;
  B.friends = [];
  B.slotPop = [];
  B.bubbles = [];
  B.n = -1;
  B.shower.on = 0;
  B.sleeping = false;
  B.sleepPending = false;
  layer.width = layer.height = 0; // free the layer while another game is on
  layerFor = null;
}

function start() {
  reset();
  B.order = shuffle(KINDS);
  setTod(0);
  B.state = 'change';
  sound.say('b_start');
  sound.preload(VOICE_PRELOAD);
  for (let i = 0; i < 7; i++) after(0.15 + i * 0.16, () => { blow(rand(0.12, 0.88) * L.W, L.rimY + rand(-0.1, 0.3) * L.A); sound.pop(i); });
  after(2.3, nextAnimal);
}

function nextAnimal() {
  B.n += 1;
  const kind = B.order[B.n];
  if (DAY[B.n] !== B.tod) setTod(DAY[B.n]);
  B.star = makeStar(kind);
  B.state = 'arrive';
  restSponge(false);
  sound.say(`b_${kind}`);
  sound.preload([`s_${kind}`, 'b_clean1', 'b_clean2', ...(B.order[B.n + 1] ? [`b_${B.order[B.n + 1]}`] : [])]);
  for (const t of [0.45, 0.9]) after(t, () => sound.plop(1, 0.6));
  after(1.55, () => {
    sound.splash(1);
    splash(L.cx, L.rimY, 14);
    B.tubWob = 0;
    startStep(0);
  });
}

const SLIDE_REACH = 0.15; // for sliding fingers, in animal heights

function startStep(i) {
  B.state = STEPS[i];
  B.idle = 0;
  B.stepT = 0;
  B.nags = 0;
  B.hitAt = -1;
  if (i === 1) B.shower.wob = 0;
  if (i === 2) { // the towel comes off its rail
    B.sponge.x = L.towel.x;
    B.sponge.y = L.towel.y + L.towel.h * 0.4;
    sound.towel();
  }
  restSponge(false);
  after(i ? 0.1 : 0.9, () => { if (B.state === STEPS[i]) sound.say(LINE[STEPS[i]]); });
}

// Everything still to be tapped in this step.
function targets() {
  const s = B.star;
  if (!s) return [];
  const spot = (at, i) => ({ i, x: L.cx + at[0] * L.A, y: L.sitY + at[1] * L.A });
  if (B.state === 'scrub') return MUD.map(spot).filter((t) => s.mud[t.i].on);
  if (B.state === 'rinse') return MUD.map(spot).filter((t) => s.mud[t.i].suds);
  if (B.state === 'dry') return DROPS.map(spot).filter((t) => s.drops[t.i].on);
  return [];
}

// One tap clears one target, always.
function clear(t, x, y) {
  if (B.stepT - B.hitAt < 0.16) { blow(x, y, 0.7); return; }
  const s = B.star;
  const step = STEPS.indexOf(B.state);
  const total = B.state === 'dry' ? DROPS.length : MUD.length;
  B.hitAt = B.stepT;
  B.idle = 0;
  buzz();
  if (step === 0) {
    s.mud[t.i].on = false;
    useTool(t);
    sound.scrub();
    for (let k = 0; k < 3; k++) after(0.1 + k * 0.1, () => blow(t.x + rand(-0.12, 0.12) * L.A, t.y - L.A * 0.05, rand(0.5, 1)));
  } else if (step === 1) {
    s.mud[t.i].suds = false;
    s.spray = 0.6;
    s.aim = MUD[t.i];
    sound.shower(0.6);
  } else {
    s.drops[t.i].on = false;
    useTool(t);
    sound.towel();
  }
  const left = targets().length;
  s.done[step] = 1 - left / total;
  after(0.2, () => { sound.chime(total - left + step); fx.sparkles(t.x, t.y, 6, L.A * 0.2, L.S); });
  if (step === 0 && left === 3) { s.giggle = 0; if (B.stepT > 2.6) sound.say('b_tickle'); }
  else if (left === 1 && B.stepT > 2.6) sound.say('b_last');
  if (left === 0) finishStep(step);
}

function finishStep(step) {
  const s = B.star;
  B.state = 'pause';
  s.giggle = 0;
  if (step === 2) after(0.35, () => { s.rub = 0; sound.towel(); }); // one big cuddle in the towel
  after(0.55, () => {
    const b = badgePos(step);
    sound.found(step * 2 + 1);
    fx.sparkles(b.x, b.y, 10, L.A * 0.3, L.S);
  });
  after(step === 2 ? 1.15 : 1.2, () => (step === 2 ? finish() : startStep(step + 1)));
}

function useTool(t) {
  B.sponge.tx = t.x;
  B.sponge.ty = t.y;
  B.sponge.rub = 0;
}

function finish() {
  const s = B.star;
  s.clean = true;
  s.poof = 0;
  B.state = 'done';
  sound.sparkle();
  sound.found(B.friends.length + 1);
  sound.say(pick(['b_clean1', 'b_clean2']));
  fx.sparkles(L.cx, L.sitY - L.A * 0.55, 18, L.A * 0.75, L.S);
  for (let i = 0; i < 5; i++) after(i * 0.16, () => heart(L.cx + rand(-0.4, 0.4) * L.A, L.sitY - L.A * rand(0.7, 0.95)));
  after(2.2, () => { s.call = 0; sound.say(`s_${s.kind}`); });
  after(4.3, () => { s.out = 0; sound.plop(5); splash(L.cx, L.rimY, 8); });
  after(5.15, () => {
    const i = B.friends.length;
    B.friends.push({ kind: s.kind, hop: 0, call: 9, blinkAt: B.t + rand(1, 4), blinkT: 9, exit: -1, enter: 0 });
    B.slotPop[i] = B.t;
    B.star = null;
    sound.plop(3 + i);
    if (B.friends.length === KINDS.length) after(0.7, party);
    else if (B.sleepPending) after(0.8, goSleep);
    else after(0.6, nextAnimal);
  });
}

// Everyone is clean: the animals take turns saying hello, bubbles everywhere.
function party() {
  B.state = 'party';
  sound.fanfare();
  after(0.4, () => sound.say('b_all'));
  for (let i = 0; i < 26; i++) after(i * 0.32, () => blow(rand(0.05, 0.95) * L.W, L.H * rand(0.6, 1), rand(0.8, 1.8)));
  B.friends.forEach((fr, i) => after(3.4 + i * 2.1, () => cheer(fr)));
  after(3.4 + B.friends.length * 2.1 + 0.6, () => {
    if (B.sleepPending) { goSleep(); return; }
    B.state = 'change';
    setTod(0);
    B.friends.forEach((fr, i) => after(i * 0.14, () => { fr.exit = 0; sound.pop(i); }));
    after(2.2, () => {
      B.friends = [];
      B.slotPop = [];
      B.order = shuffle(KINDS);
      B.n = -1;
      nextAnimal();
    });
  });
}

function cheer(fr) {
  fr.hop = 0;
  fr.call = 0;
  sound.say(`s_${fr.kind}`);
  const p = L.slots[B.friends.indexOf(fr)];
  if (p) heart(p.x, p.y - L.f * 1.05);
}

function goSleep() {
  if (B.state === 'sleep') return;
  timers.clear();
  B.state = 'sleep';
  B.sleepPending = false;
  if (B.star) { // mid-bath: the last of the mud melts away and it dozes off in the tub
    Object.assign(B.star, { spray: 0, rub: 9, out: -1, clean: true, done: [1, 1, 1] });
    B.star.mud.forEach((m) => { m.on = m.suds = false; });
    B.star.drops.forEach((d) => { d.on = false; });
  }
  restSponge(false);
  setTod(3);
  after(2.4, () => {
    B.sleeping = true;
    sound.lullaby();
    sound.say('b_night');
  });
}

/* ------------------------------------------------------------------ */
/* Little helpers                                                      */
/* ------------------------------------------------------------------ */

const badgePos = (i) => ({ x: L.cx + (i - 1) * L.A * 0.29, y: L.rimY + L.A * 0.265 });
const spongeHome = () => ({ x: L.cx + L.tubW * 0.36, y: L.rimY - L.A * 0.035 });

function restSponge(now) {
  const h = spongeHome();
  B.sponge.tx = h.x;
  B.sponge.ty = h.y;
  if (now) { B.sponge.x = h.x; B.sponge.y = h.y; }
}

function blow(x, y, k = 1) {
  if (B.bubbles.length > 26) B.bubbles.shift();
  B.bubbles.push({ x, y, r: L.S * rand(0.022, 0.045) * k, vy: -L.S * rand(0.07, 0.13), ph: rand(0, TAU), age: 0, life: rand(4, 7) });
}

function popBubble(b) {
  B.bubbles.splice(B.bubbles.indexOf(b), 1);
  sound.pop(Math.floor((b.x / L.W) * 5));
  fx.sparkles(b.x, b.y, 5, b.r * 2.4, L.S);
}

function heart(x, y) { fx.add({ type: 'heart', x, y, vy: -L.S * 0.12, vx: rand(-10, 10), size: L.S * rand(0.04, 0.06), life: 1.6 }); }

function splash(x, y, n, spread = 0.4) {
  for (let i = 0; i < n; i++) {
    fx.add({ type: 'drop', x: x + rand(-spread, spread) * L.A, y, vx: rand(-0.6, 0.6) * L.A, vy: -rand(0.8, 1.6) * L.A, g: L.A * 4.4, size: L.A * rand(0.013, 0.024), life: 0.75, color: WATER });
  }
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

const busyWith = (x, y) => Math.abs(x - L.cx) < L.A * 0.46 && y > L.headTop - L.A * 0.06 && y < L.rimY + L.A * 0.16;
const near = (x, y, o, r) => Math.hypot(x - o.x, y - o.y) < r;

function nearest(x, y, reach) {
  let best = null, bd = reach;
  for (const t of targets()) {
    const d = Math.hypot(x - t.x, y - t.y);
    if (d < bd) { bd = d; best = t; }
  }
  return best;
}

function tap(x, y) {
  if (B.sleeping) { blow(x, y, 0.8); return; }
  const sh = L.shower;
  const tw = L.towel;
  const onShower = near(x, y, sh, Math.max(sh.r * 1.5, 40));
  const onTowel = Math.abs(x - tw.x) < Math.max(tw.w * 0.65, 38) && y > tw.y - 12 && y < tw.y + tw.h + 12;
  const onStar = B.star && busyWith(x, y);

  const onBadge = Math.abs(x - L.cx) < L.A * 0.44 && Math.abs(y - badgePos(0).y) < L.A * 0.13;
  if (LINE[B.state] && (onStar || onBadge || (B.state === 'rinse' && onShower) || (B.state === 'dry' && onTowel))) {
    clear(nearest(x, y, Infinity), x, y);
    return;
  }

  const b = B.bubbles.find((q) => near(x, y, q, Math.max(q.r * 1.5, 30)));
  if (b) { popBubble(b); return; }
  if (near(x, y, duckyPos(), Math.max(L.A * 0.15, 34))) { B.ducky.hop = 0; sound.squeak(); return; }
  if (onShower) { B.shower.wob = 0; sound.plop(5, 0.7); splash(sh.x - sh.r * 0.5, sh.y + sh.r, 3); return; }
  if (onTowel) { B.towel.wob = 0; sound.rustle(); return; }
  if (onStar && B.state !== 'arrive') {
    B.star.giggle = 0;
    if (B.star.clean) heart(x, y - L.A * 0.1); else blow(x, y);
    sound.chime(4);
    return;
  }
  const i = B.friends.findIndex((fr, k) => fr.exit < 0 && Math.abs(x - L.slots[k].x) < Math.max(L.f * 0.42, 36) && y > L.slots[k].y - L.f * 1.1 && y < L.slots[k].y + 14);
  if (i >= 0) {
    if (B.state === 'party') { B.friends[i].hop = 0; sound.chime(i + 3); } else cheer(B.friends[i]);
    return;
  }
  if (near(x, y, L.win, L.win.r)) {
    B.sunFx.t = 0;
    sound.sparkle();
    fx.sparkles(x, y, 7, L.win.r, L.S);
    return;
  }
  if (Math.abs(x - L.cx) < L.tubW / 2 && y > L.rimY - 8 && y < L.tubBottom) {
    B.tubWob = 0;
    sound.splash(0.7);
    splash(x, L.rimY, 6);
    return;
  }
  blow(x, y);
  sound.pop(Math.floor((x / L.W) * 5));
}

// Sliding a finger over the targets clears them, over bubbles pops them.
function drag(x, y) {
  if (B.sleeping) return;
  if (LINE[B.state]) {
    const t = nearest(x, y, L.A * SLIDE_REACH);
    if (t) { if (B.stepT - B.hitAt >= 0.16) clear(t, x, y); return; }
  }
  const b = B.bubbles.find((q) => q.age > 0.35 && near(x, y, q, Math.max(q.r * 1.2, 20)));
  if (b) popBubble(b);
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

// The pointing hand is always there; after a while also say it again.
function remind() {
  B.nags += 1;
  if (B.state === 'rinse') B.shower.wob = 0;
  sound.plop(5, 0.5);
  if (B.nags <= 3) sound.say(LINE[B.state]);
}

function update(dt) {
  B.t += dt;
  timers.update(dt);
  if (B.todT < 1) {
    B.todT = Math.min(1, B.todT + dt / 2.6);
    const k = easeInOutSine(B.todT);
    B.P = Art.mixPalette(B.palFrom, Art.PALETTES[B.tod], k);
    B.R = Art.mixPalette(B.roomFrom, ROOM[B.tod], k);
  }
  B.sunFx.t += dt * 1.4;
  B.shower.wob += dt;
  B.towel.wob += dt;
  B.ducky.hop += dt;
  B.tubWob += dt;

  const sp = B.sponge;
  sp.rub += dt;
  const k = 1 - Math.exp(-16 * dt);
  sp.x += (sp.tx - sp.x) * k;
  sp.y += (sp.ty - sp.y) * k;
  if (sp.rub > 0.7) restSponge(false);

  const s = B.star;
  if (s) {
    if (s.in < 1) s.in = Math.min(1, s.in + dt / 1.55);
    if (s.out >= 0) s.out = Math.min(1, s.out + dt / 0.85);
    for (const key of ['call', 'giggle', 'rub', 'poof', 'blinkT']) s[key] += dt;
    if (B.t > s.blinkAt) { s.blinkT = 0; s.blinkAt = B.t + rand(2, 5); }
    if (s.spray > 0) {
      s.spray -= dt;
      if (Math.random() < dt * 40) splash(L.cx + (s.aim[0] + rand(-0.1, 0.1)) * L.A, L.sitY + s.aim[1] * L.A, 1, 0);
    }
    const ease = (from, to, v) => from + (to - from) * (1 - Math.exp(-v * dt));
    for (const m of s.mud) {
      m.k = ease(m.k, m.on ? 1 : 0, 9);
      m.foam = ease(m.foam, !m.on && m.suds ? 1 : 0, 8);
    }
    const wet = B.state === 'dry' || (B.state === 'pause' && s.done[1] === 1);
    for (const d of s.drops) d.k = ease(d.k, d.on && wet ? 1 : 0, 9);
  }
  for (let i = 0; i < 3; i++) B.badge[i] += ((s ? s.done[i] : 0) - B.badge[i]) * (1 - Math.exp(-9 * dt));

  B.friends.forEach((fr) => {
    fr.hop += dt; fr.call += dt; fr.blinkT += dt; fr.enter += dt;
    if (fr.exit >= 0) fr.exit += dt;
    if (B.t > fr.blinkAt) { fr.blinkT = 0; fr.blinkAt = B.t + rand(2, 5); }
  });

  for (const b of B.bubbles) {
    b.age += dt;
    b.y += b.vy * dt;
    b.x += Math.sin(b.age * 1.8 + b.ph) * L.S * 0.03 * dt;
  }
  B.bubbles = B.bubbles.filter((b) => b.age < b.life && b.y > -b.r);
  fx.update(dt);

  if (LINE[B.state]) {
    B.stepT += dt;
    B.idle += dt;
    if (B.idle > 8) { B.idle = 0.8; remind(); }
  }

  if (B.sleeping) {
    B.zzzT += dt;
    if (B.zzzT > 1.3) {
      B.zzzT = 0;
      const from = B.friends.map((_, i) => ({ x: L.slots[i].x, y: L.slots[i].y - L.f }));
      if (B.star) from.push({ x: L.cx + L.A * 0.2, y: L.headTop + L.A * 0.1 });
      if (from.length) { const p = pick(from); fx.add({ type: 'z', x: p.x + L.f * 0.2, y: p.y, vy: -L.S * 0.05, size: Math.max(18, L.f * 0.26), life: 2.6 }); }
    }
  }
  sound.tickAmbience(dt, B.tod === 3 && B.todT > 0.5);
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

const mouthOf = (call) => (call < 1.9 && call > 0.15 ? Math.abs(Math.sin(call * 7.4)) : 0);

function paintRoom(ctx) {
  const { W, H, S, floorY } = L;
  const R = B.R;
  ctx.fillStyle = R.wall;
  ctx.fillRect(0, 0, W, floorY);
  // soft dots on the upper wall
  const g = S * 0.15;
  ctx.fillStyle = R.wallDot;
  ctx.beginPath();
  for (let r = 0, y = g * 0.4; y < floorY; y += g * 0.75, r++) {
    for (let x = r % 2 ? g * 0.5 : 0; x < W + g; x += g) { ctx.moveTo(x + S * 0.009, y); ctx.arc(x, y, S * 0.009, 0, TAU); }
  }
  ctx.fill();
  // tiled lower wall
  const tileTop = floorY - (floorY - L.headTop) * 0.72;
  ctx.fillStyle = R.tile;
  ctx.fillRect(0, tileTop, W, floorY - tileTop);
  const tile = S * 0.105;
  ctx.strokeStyle = R.tileLine;
  ctx.lineWidth = Math.max(1.5, S * 0.006);
  ctx.beginPath();
  for (let y = tileTop + tile; y < floorY; y += tile) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  for (let x = (W / 2) % tile; x < W; x += tile) { ctx.moveTo(x, tileTop); ctx.lineTo(x, floorY); }
  ctx.stroke();
  ctx.fillStyle = R.trim;
  ctx.fillRect(0, tileTop - S * 0.012, W, S * 0.024);
  // wooden floor
  ctx.fillStyle = R.floor;
  ctx.fillRect(0, floorY, W, H - floorY);
  ctx.strokeStyle = R.floorLine;
  ctx.lineWidth = Math.max(1.5, S * 0.005);
  ctx.beginPath();
  for (let y = floorY + S * 0.05, r = 0; y < H; y += S * 0.07, r++) {
    ctx.moveTo(0, y); ctx.lineTo(W, y);
    for (let x = S * (r % 2 ? 0.18 : 0.42); x < W; x += S * 0.55) { ctx.moveTo(x, y); ctx.lineTo(x, y + S * 0.07); }
  }
  ctx.stroke();
  ctx.fillStyle = R.trim;
  ctx.fillRect(0, floorY - S * 0.022, W, S * 0.026);
}

function paintShelf(ctx) {
  const { x, y, w, s } = L.shelf;
  const R = B.R;
  const bottle = (bx, bw, bh, color, cap) => {
    ctx.fillStyle = color;
    Art.roundRect(ctx, bx - bw / 2, y - bh, bw, bh, bw * 0.28); ctx.fill();
    ctx.fillStyle = cap;
    Art.roundRect(ctx, bx - bw * 0.2, y - bh - s * 0.13, bw * 0.4, s * 0.16, s * 0.03); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.75;
    ctx.beginPath(); ctx.arc(bx, y - bh * 0.46, bw * 0.24, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
  };
  bottle(x - w * 0.3, s * 0.34, s * 0.7, '#F7A8B8', '#FFFFFF');
  bottle(x, s * 0.4, s * 0.52, '#8CC7E8', '#FFD94A');
  // little plant
  ctx.fillStyle = '#6FB07E';
  for (const [dx, dy, a] of [[-0.12, -0.42, -0.5], [0.12, -0.42, 0.5], [0, -0.52, 0]]) {
    ctx.beginPath(); ctx.ellipse(x + w * 0.31 + dx * s, y + dy * s, s * 0.08, s * 0.19, a, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#E9A75F';
  Art.roundRect(ctx, x + w * 0.31 - s * 0.16, y - s * 0.28, s * 0.32, s * 0.28, s * 0.06); ctx.fill();
  ctx.fillStyle = R.shade;
  ctx.globalAlpha = 0.14;
  ctx.fillRect(x - w / 2 + s * 0.05, y + s * 0.08, w - s * 0.1, s * 0.07);
  ctx.globalAlpha = 1;
  ctx.fillStyle = R.trim;
  Art.roundRect(ctx, x - w / 2, y, w, s * 0.1, s * 0.05); ctx.fill();
}

// Walls, floor and shelf never move, so they are painted once into a single
// reused layer and only repainted while the light changes or after a resize.
const layer = document.createElement('canvas');
const layerCtx = layer.getContext('2d');
let layerFor = null;
const pane = document.createElement('canvas'); // the view through the window
const paneCtx = pane.getContext('2d');
let paneT = 0;

function drawRoom() {
  if (B.todT < 1) { layerFor = null; paintRoom(ctx); paintShelf(ctx); return; }
  if (!layerFor || layerFor.L !== L || layerFor.R !== B.R) {
    const k = ctx.canvas.width / L.W;
    layer.width = ctx.canvas.width;
    layer.height = ctx.canvas.height;
    layerCtx.setTransform(k, 0, 0, k, 0, 0);
    paintRoom(layerCtx);
    paintShelf(layerCtx);
    layerFor = { L, R: B.R };
  }
  ctx.drawImage(layer, 0, 0, L.W, L.H);
}

function drawWindow() {
  const { x, y, r } = L.win;
  const R = B.R;
  ctx.fillStyle = R.shade;
  ctx.globalAlpha = 0.12;
  ctx.beginPath(); ctx.arc(x, y + r * 0.08, r * 1.14, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = R.trim;
  ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.fill();
  // The view drifts slowly, so 15 pictures a second are plenty.
  const px = Math.round(((r * 2) * ctx.canvas.width) / L.W);
  if (pane.width !== px || B.t - paneT > 1 / 15 || B.t < paneT) {
    paneT = B.t;
    if (pane.width !== px) pane.width = pane.height = px;
    paneCtx.setTransform(px / (r * 2), 0, 0, px / (r * 2), 0, 0);
    paneCtx.clearRect(0, 0, r * 2, r * 2);
    paneCtx.save();
    paneCtx.beginPath(); paneCtx.arc(r, r, r, 0, TAU); paneCtx.clip();
    Art.drawBackground(paneCtx, L.mini, B.P, B.t, view, B.sunFx);
    paneCtx.restore();
  }
  ctx.drawImage(pane, x - r, y - r, r * 2, r * 2);
  ctx.strokeStyle = R.trim;
  ctx.lineCap = 'butt';
  ctx.lineWidth = r * 0.07;
  ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.42); ctx.lineTo(x + r, y + r * 0.42); ctx.stroke();
}

function drawTowel() {
  const { x, y, w, h } = L.towel;
  const inUse = B.state === 'dry' || (B.star && B.star.rub < 0.6) || (B.state === 'pause' && B.star && B.star.done[2] === 1);
  ctx.strokeStyle = TUB.foot;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(3, w * 0.08);
  ctx.beginPath(); ctx.moveTo(x - w * 0.62, y); ctx.lineTo(x + w * 0.62, y); ctx.stroke();
  if (inUse) return;
  ctx.save();
  ctx.translate(x, y);
  const wob = B.towel.wob < 1 ? Math.sin(B.towel.wob * 22) * Math.exp(-B.towel.wob * 4) * 0.22 : 0;
  ctx.rotate(wob);
  towelCloth(w, h);
  ctx.restore();
}

function towelCloth(w, h) {
  ctx.fillStyle = '#8CC7E8';
  Art.roundRect(ctx, -w / 2, -w * 0.06, w, h, w * 0.1); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-w / 2, h * 0.62, w, h * 0.07);
  ctx.fillRect(-w / 2, h * 0.75, w, h * 0.07);
}

function drawShower() {
  const { x, y, r } = L.shower;
  const { A } = L;
  const px = Math.min(x + r * 0.9, L.W - 4);
  ctx.strokeStyle = TUB.foot;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(4, A * 0.028);
  ctx.beginPath();
  ctx.moveTo(px, L.floorY);
  ctx.lineTo(px, y - r * 0.6);
  ctx.quadraticCurveTo(px, y - r * 1.5, x + r * 0.1, y - r * 0.7);
  ctx.stroke();
  const active = B.state === 'rinse';
  const wob = B.shower.wob < 1 ? Math.sin(B.shower.wob * 22) * Math.exp(-B.shower.wob * 4) * 0.3 : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.62 + wob + (active ? Math.sin(B.t * 4) * 0.08 : 0)); // the flower faces the animal
  const k = active ? 1.06 + 0.06 * Math.sin(B.t * 4) : 1;
  ctx.scale(r * k, r * k);
  flowerHead();
  ctx.restore();
}

function flowerHead() {
  ctx.fillStyle = '#FFD94A';
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * TAU;
    ctx.beginPath(); ctx.ellipse(Math.cos(a) * 0.78, Math.sin(a) * 0.62, 0.27, 0.2, a, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = '#D9934A';
  ctx.beginPath(); ctx.ellipse(0, 0, 0.62, 0.48, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#FFF1C9';
  for (const [dx, dy] of [[0, 0], [-0.3, 0], [0.3, 0], [-0.15, -0.22], [0.15, -0.22], [-0.15, 0.22], [0.15, 0.22]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 0.06, 0, TAU); ctx.fill();
  }
}

function drawWater() {
  const s = B.star;
  if (!s || s.spray <= 0) return;
  const { x, y, r } = L.shower;
  const { A } = L;
  const k = Math.min(1, (0.6 - s.spray) / 0.08) * Math.min(1, s.spray / 0.12);
  ctx.strokeStyle = WATER;
  ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(3, A * 0.02);
  ctx.setLineDash([A * 0.075, A * 0.055]);
  ctx.globalAlpha = 0.8 * k;
  for (let i = 0; i < 6; i++) {
    const u = i / 5;
    const sx = x - r * lerp(0.6, 0.05, u);
    const sy = y + r * lerp(0.1, 0.62, u);
    const tx = L.cx + A * (s.aim[0] + lerp(-0.09, 0.09, u));
    const ty = L.sitY + A * (s.aim[1] + lerp(-0.05, 0.05, u));
    ctx.lineDashOffset = -B.t * A * 2.2 + i * A * 0.047;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(lerp(sx, tx, 0.7), sy - A * 0.02, tx, ty);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

function duckyPos() {
  const bob = Math.sin(B.t * 2) * L.A * 0.008;
  const hop = B.ducky.hop < 0.4 ? Math.sin((B.ducky.hop / 0.4) * Math.PI) * L.A * 0.12 : 0;
  return { x: L.cx - L.tubW * 0.37, y: L.rimY + bob - hop };
}

function drawTubBack() {
  const { cx, rimY, tubW, A } = L;
  ctx.fillStyle = TUB.rimShade;
  ctx.beginPath(); ctx.ellipse(cx, rimY, tubW / 2, A * 0.07, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = WATER;
  ctx.beginPath(); ctx.ellipse(cx, rimY + A * 0.012, tubW * 0.465, A * 0.05, 0, 0, TAU); ctx.fill();
}

function drawTubFront() {
  const { cx, rimY, tubW, tubH, tubBottom, A } = L;
  const sq = B.tubWob < 0.6 ? Math.sin(B.tubWob * 24) * Math.exp(-B.tubWob * 6) * 0.025 : 0;
  // contact shadow and feet
  ctx.fillStyle = B.R.shade;
  ctx.globalAlpha = 0.18;
  ctx.beginPath(); ctx.ellipse(cx, tubBottom, tubW * 0.44, A * 0.045, 0, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = TUB.foot;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + s * tubW * 0.3, tubBottom - A * 0.02, A * 0.06, A * 0.045, 0, 0, TAU); ctx.fill(); }
  ctx.save();
  ctx.translate(cx, tubBottom);
  ctx.scale(1 + sq, 1 - sq);
  const w = tubW / 2;
  const h = tubH;
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(-w * 0.96, -h);
    ctx.bezierCurveTo(-w * 0.94, -h * 0.35, -w * 0.78, -A * 0.03, -w * 0.5, -A * 0.03);
    ctx.lineTo(w * 0.5, -A * 0.03);
    ctx.bezierCurveTo(w * 0.78, -A * 0.03, w * 0.94, -h * 0.35, w * 0.96, -h);
    ctx.quadraticCurveTo(0, -h + A * 0.1, -w * 0.96, -h);
    ctx.closePath();
  };
  body();
  ctx.fillStyle = TUB.body;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = TUB.shade;
  ctx.beginPath(); ctx.ellipse(0, 0, w * 1.05, h * 0.36, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = TUB.hi;
  ctx.beginPath(); ctx.ellipse(-w * 0.72, -h * 0.58, w * 0.055, h * 0.2, 0.16, 0, TAU); ctx.fill();
  ctx.restore();
  if (!B.star) { ctx.fillStyle = TUB.hi; Art.drawHeart(ctx, 0, -h * 0.42, A * 0.13); }
  // rolled rim
  ctx.strokeStyle = TUB.rimShade;
  ctx.lineCap = 'round';
  ctx.lineWidth = A * 0.062;
  ctx.beginPath(); ctx.moveTo(-w * 0.98, -h + A * 0.008); ctx.quadraticCurveTo(0, -h + A * 0.118, w * 0.98, -h + A * 0.008); ctx.stroke();
  ctx.strokeStyle = TUB.rim;
  ctx.lineWidth = A * 0.05;
  ctx.beginPath(); ctx.moveTo(-w * 0.98, -h); ctx.quadraticCurveTo(0, -h + A * 0.11, w * 0.98, -h); ctx.stroke();
  ctx.restore();
}

// Sponge, shower, towel: the current step is big and its ring fills up with
// every tap; finished steps get a tick.
function drawBadges() {
  const s = B.star;
  if (!s || B.state === 'sleep') return;
  const { A } = L;
  const now = STEPS.indexOf(B.state);
  for (let i = 0; i < 3; i++) {
    const p = badgePos(i);
    const active = i === now;
    const ticked = B.badge[i] > 0.985;
    let k = active ? 1.22 : 0.92;
    if (active) k += B.stepT < 0.7 ? Math.sin((B.stepT / 0.7) * Math.PI) * 0.4 : Math.sin(B.t * 4.5) * 0.03;
    const r = A * 0.09 * k;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = active || ticked ? '#FFFDF7' : '#FFD3C8';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.lineWidth = r * 0.24;
    ctx.strokeStyle = active || ticked ? '#F3E3CF' : '#F9BCAE';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    if (B.badge[i] > 0.01) {
      ctx.strokeStyle = '#5DB37A';
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(1, B.badge[i])); ctx.stroke();
    }
    ctx.globalAlpha = active || ticked ? 1 : 0.55;
    ctx.save();
    ctx.scale(r, r);
    drawStepIcon(i);
    ctx.restore();
    ctx.globalAlpha = 1;
    if (ticked) {
      ctx.translate(r * 0.72, -r * 0.72);
      ctx.fillStyle = '#5DB37A';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.42, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = r * 0.13;
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-r * 0.18, 0.01 * r); ctx.lineTo(-r * 0.04, r * 0.15); ctx.lineTo(r * 0.2, -r * 0.14); ctx.stroke();
    }
    ctx.restore();
  }
}

function drawStepIcon(i) {
  if (i === 0) { ctx.rotate(-0.15); spongeShape(1.12, 0.72); return; }
  if (i === 1) {
    ctx.save();
    ctx.translate(0, -0.2);
    ctx.scale(0.42, 0.42);
    flowerHead();
    ctx.restore();
    for (const [x, y] of [[-0.3, 0.38], [0, 0.5], [0.3, 0.38]]) drawDrop(ctx, x, y, 0.15);
    return;
  }
  ctx.translate(0, -0.42);
  towelCloth(0.82, 0.88);
}

// A white glove tapping the next target.
function drawHand() {
  if (!LINE[B.state] || B.stepT < 0.35) return;
  const sinceTap = B.hitAt < 0 ? 9 : B.stepT - B.hitAt;
  const show = clamp((sinceTap - 1.1) / 0.3, 0, 1) * clamp((B.stepT - 0.35) / 0.25, 0, 1);
  // rightmost first, so the hand rests beside the face rather than over it
  const t = targets().sort((a, b) => b.x - a.x)[0];
  if (show <= 0 || !t) return;
  const cycle = (B.stepT * 1.15) % 1;
  const press = Math.max(0, Math.sin(cycle * TAU)); // down, then up again
  const { A } = L;
  const ring = clamp((cycle - 0.2) / 0.7, 0, 1);
  ctx.strokeStyle = '#FFD94A';
  ctx.globalAlpha = show * (1 - ring);
  ctx.lineWidth = A * 0.022;
  ctx.beginPath(); ctx.arc(t.x, t.y, A * lerp(0.07, 0.2, ring), 0, TAU); ctx.stroke();
  ctx.globalAlpha = show;
  ctx.save();
  const up = A * 0.075 * (1 - press);
  ctx.translate(t.x + up * 0.7 + A * 0.015, t.y + up + A * 0.015);
  ctx.rotate(-0.42);
  ctx.scale(A * 0.27, A * 0.27);
  const parts = [[-0.12, 0, 0.24, 0.66, 0.12], [-0.12, 0.38, 0.62, 0.48, 0.2], [0.07, 0.3, 0.2, 0.3, 0.1], [0.24, 0.34, 0.18, 0.3, 0.09]];
  const thumb = () => { ctx.beginPath(); ctx.ellipse(-0.16, 0.58, 0.1, 0.2, -0.5, 0, TAU); };
  ctx.strokeStyle = '#4A5666';
  ctx.lineWidth = 0.09;
  ctx.lineJoin = 'round';
  for (const q of parts) { Art.roundRect(ctx, ...q); ctx.stroke(); }
  thumb(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  for (const q of parts) { Art.roundRect(ctx, ...q); ctx.fill(); }
  thumb(); ctx.fill();
  ctx.fillStyle = '#FF9E8C'; // cuff
  Art.roundRect(ctx, -0.08, 0.84, 0.54, 0.17, 0.07); ctx.stroke(); ctx.fill();
  ctx.lineWidth = 0.035;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0.13, 0.42); ctx.lineTo(0.13, 0.56); ctx.moveTo(0.29, 0.44); ctx.lineTo(0.29, 0.56); ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;
}

function starPose() {
  const s = B.star;
  const { A, f, cx, sitY, floorY } = L;
  if (s.in < 1) { // three hops from the left, the last one high into the tub
    const p = s.in;
    const x = lerp(-A * 0.5, cx, p);
    const third = p * 3;
    const u = third % 1;
    const high = third >= 2;
    const base = high ? lerp(floorY, sitY, u) : floorY;
    return { x, y: base - Math.sin(u * Math.PI) * A * (high ? 0.5 : 0.16), a: A };
  }
  if (s.out >= 0) {
    const t = L.slots[B.friends.length];
    const p = s.out;
    return { x: lerp(cx, t.x, p), y: lerp(sitY, t.y, p) - Math.sin(p * Math.PI) * A * 0.45, a: lerp(A, f, p) };
  }
  return { x: cx, y: sitY, a: A };
}

function drawStar() {
  const s = B.star;
  const p = starPose();
  const sleepy = B.state === 'sleep' && B.todT > 0.7;
  const wetting = s.spray > 0;
  const rubbing = s.rub < 0.6;
  let k = 1;
  if (s.poof < 0.5) k = 1 + Math.sin((s.poof / 0.5) * Math.PI) * 0.12;
  let tilt = Math.sin(B.t * 1.7) * 0.025;
  if (s.giggle < 0.8) tilt = Math.sin(s.giggle * 26) * 0.07 * (1 - s.giggle / 0.8);
  if (rubbing) tilt = Math.sin(s.rub * 24) * 0.09;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(p.a * k, p.a * k);
  drawAnimal(ctx, s.kind, {
    blink: sleepy || s.blinkT < 0.13,
    happy: !sleepy && (wetting || rubbing || s.giggle < 0.9 || s.poof < 1.2 || s.out >= 0),
    mouth: s.giggle < 0.8 ? 0.5 : mouthOf(s.call),
    tilt, acc: s.clean, inTub: s.in >= 1 && s.out < 0,
  });
  ctx.rotate(tilt * 0.6);
  // whatever can be tapped breathes a little
  const breathe = (on, i) => (on ? 1 + 0.07 * Math.sin(B.t * 4.5 + i * 0.9) : 1);
  s.mud.forEach((m, i) => { if (m.k > 0.02) drawMud(ctx, i, m.k, breathe(B.state === 'scrub' && m.on, i)); });
  s.mud.forEach((m, i) => drawFoam(ctx, MUD[i][0], MUD[i][1], 0.082 * breathe(B.state === 'rinse' && m.suds, i), m.foam, B.t * 2 + i));
  s.drops.forEach((d, i) => { if (d.k > 0.02) drawDrop(ctx, DROPS[i][0], DROPS[i][1], 0.085 * d.k * breathe(B.state === 'dry', i)); });
  if (rubbing) { // towel over the head
    ctx.translate(Math.sin(s.rub * 24) * 0.05, -0.99);
    ctx.fillStyle = '#8CC7E8';
    ctx.beginPath();
    ctx.moveTo(-0.38, 0.42);
    ctx.quadraticCurveTo(-0.42, 0, 0, -0.02);
    ctx.quadraticCurveTo(0.42, 0, 0.38, 0.42);
    ctx.quadraticCurveTo(0.3, 0.46, 0.25, 0.4);
    ctx.quadraticCurveTo(0.24, 0.2, 0, 0.19);
    ctx.quadraticCurveTo(-0.24, 0.2, -0.25, 0.4);
    ctx.quadraticCurveTo(-0.3, 0.46, -0.38, 0.42);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 0.022;
    ctx.beginPath(); ctx.moveTo(-0.385, 0.33); ctx.lineTo(-0.255, 0.33); ctx.moveTo(0.385, 0.33); ctx.lineTo(0.255, 0.33); ctx.stroke();
  }
  ctx.restore();
}

function drawFriend(fr, i) {
  const p = L.slots[i];
  const f = L.f;
  const sleepy = B.state === 'sleep' && B.todT > 0.7;
  let y = p.y, x = p.x;
  if (fr.hop < 0.5) y -= Math.sin((fr.hop / 0.5) * Math.PI) * f * 0.25;
  if (B.state === 'party') y -= Math.abs(Math.sin(B.t * 5 + i * 0.8)) * f * 0.07;
  if (fr.exit >= 0) { // hop away to the right
    x += easeInOutSine(clamp(fr.exit / 1.5, 0, 1)) * (L.W + f - p.x);
    y -= Math.abs(Math.sin(fr.exit * 9)) * f * 0.2;
  }
  ctx.fillStyle = B.R.shade;
  ctx.globalAlpha = 0.18;
  ctx.beginPath(); ctx.ellipse(x, p.y, f * 0.27, f * 0.045, 0, 0, TAU); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(f, f);
  drawAnimal(ctx, fr.kind, {
    acc: true,
    blink: sleepy || fr.blinkT < 0.13,
    happy: !sleepy && (fr.call < 2 || fr.exit >= 0 || B.state === 'party'),
    mouth: mouthOf(fr.call),
    tilt: Math.sin(B.t * 1.6 + i * 1.3) * (sleepy ? 0.05 : 0.03),
  });
  ctx.restore();
}

function spongeShape(w, h) {
  ctx.fillStyle = '#F2BE3A';
  Art.roundRect(ctx, -w / 2, -h / 2 + h * 0.12, w, h, h * 0.35); ctx.fill();
  ctx.fillStyle = '#FFD94A';
  Art.roundRect(ctx, -w / 2, -h / 2, w, h * 0.95, h * 0.35); ctx.fill();
  ctx.fillStyle = '#EDB52F';
  for (const [dx, dy, r] of [[-0.28, -0.12, 0.05], [0.02, 0.14, 0.04], [0.27, -0.1, 0.055], [-0.08, -0.2, 0.03], [-0.25, 0.2, 0.03]]) {
    ctx.beginPath(); ctx.arc(dx * w, dy * h, r * w, 0, TAU); ctx.fill();
  }
}

// The tool in hand: sponge, or the folded towel while drying.
function drawSponge() {
  const { A } = L;
  const sp = B.sponge;
  const rub = sp.rub < 0.55 ? Math.sin(sp.rub * 30) * A * 0.05 : 0;
  ctx.save();
  ctx.translate(sp.x + rub, sp.y);
  ctx.rotate(-0.12 + rub * 0.004);
  if (B.state === 'dry') { ctx.translate(0, -A * 0.09); towelCloth(A * 0.2, A * 0.17); } else spongeShape(A * 0.17, A * 0.105);
  ctx.restore();
}

function drawBubbles() {
  for (const b of B.bubbles) {
    const grow = easeOutBack(clamp(b.age / 0.35, 0, 1));
    const fade = clamp((b.life - b.age) / 0.4, 0, 1);
    const r = b.r * grow;
    if (r <= 0) continue;
    ctx.globalAlpha = 0.3 * fade;
    ctx.fillStyle = '#CDEFFA';
    ctx.beginPath(); ctx.arc(b.x, b.y, r, 0, TAU); ctx.fill();
    ctx.globalAlpha = 0.9 * fade;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(1.5, r * 0.1);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(b.x - r * 0.38, b.y - r * 0.4, r * 0.2, r * 0.12, -0.7, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawCounter() {
  if (B.state === 'idle' || B.sleeping) return;
  const n = KINDS.length;
  const { slot } = L;
  const gap = slot * 0.3;
  const padX = slot * 0.45;
  const w = n * slot + (n - 1) * gap + padX * 2;
  const h = slot * 1.3;
  const x = (L.W - w) / 2;
  const y = L.safe.top + 10;
  ctx.fillStyle = B.P.ui;
  ctx.globalAlpha = 0.92;
  Art.roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  for (let i = 0; i < n; i++) {
    const done = i < B.friends.length;
    const kind = done ? B.friends[i].kind : B.order[i];
    let sc = slot * 1.32;
    if (done && B.t - B.slotPop[i] < 0.8) sc *= 1 + Math.sin(((B.t - B.slotPop[i]) / 0.8) * Math.PI) * 0.4;
    ctx.save();
    ctx.globalAlpha = done ? 1 : 0.26;
    ctx.translate(x + padX + i * (slot + gap) + slot / 2, y + h * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(0, 0.64);
    drawHead(ctx, kind, { happy: done });
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function render() {
  drawRoom();
  drawWindow();
  drawTowel();
  drawShower();
  drawTubBack();
  const dk = duckyPos();
  const P = Art.PALETTES[0];
  Art.drawDuck(ctx, dk.x, dk.y, L.A * 0.17, { body: P.duck, shade: P.duckShade, beak: P.beak, eye: P.eye, cheek: P.cheek, facing: 1, blink: B.sleeping });
  const s = B.star;
  if (s && s.out < 0) drawStar();
  drawTubFront();
  drawBadges();
  if (s && s.in >= 1 && s.out < 0) {
    ctx.save();
    ctx.translate(L.cx, L.sitY);
    ctx.scale(L.A, L.A);
    drawPaws(ctx, s.kind, -0.19);
    ctx.restore();
  }
  drawWater();
  if (B.R.dim > 0.01) { // evening light, only over the room
    ctx.fillStyle = '#232A5C';
    ctx.globalAlpha = 0.14 * B.R.dim;
    ctx.fillRect(0, 0, L.W, L.H);
    ctx.globalAlpha = 1;
  }
  B.friends.forEach(drawFriend);
  if (s && s.out >= 0) drawStar();
  drawSponge();
  drawBubbles();
  drawHand();
  fx.draw(ctx, 'air', L.S, '#FFFFFF');
  drawCounter();
}

/* ------------------------------------------------------------------ */

export const bathGame = {
  B,
  get L() { return L; },
  get sleeping() { return B.sleeping; },
  sleepText: '小動物睡覺囉，明天再一起洗澎澎 🌙',
  resize, update, render, start, reset, goSleep, tap, drag,
  timeUp(over) {
    B.sleepPending = true;
    if (over > 120 && LINE[B.state]) goSleep();
  },
  extendTime() { B.sleepPending = false; },
};
