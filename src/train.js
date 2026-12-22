/**
 * 小火車接朋友 — a little train that takes friends on outings.
 *
 * Three taps to learn: tap a waiting friend and they hop aboard, tap the engine
 * and it sets off, tap a passenger and they get off to play. Who is still on the
 * platform (or still in the train) is what is left to do; empty cushions are the
 * places waiting for them. Every ride goes through a tunnel, and the world on the
 * other side is a different one. Trips carry 3, 4, then 5 friends.
 */

import * as Art from './draw.js';
import { TAU, clamp, lerp, rand, pick, shuffle, easeInOutSine, easeOutBack } from './util.js';
import { drawAnimal, drawNightcap, TOWNSFOLK } from './animals.js';
import { LIVERY, PLACES, ENGINE_W, CHIMNEY, FLOOR, DECK, drawEngine, drawCar, drawSeat, drawPlace, drawFront, drawTrack, drawTunnel, drawCave, drawPortal, drawWall, drawToy } from './trainart.js';
import { Particles, Timers } from './fx.js';
import { ctx, sound, buzz } from './app.js';

const FRIENDS = TOWNSFOLK.filter((k) => k !== 'duck'); // the duckling drives
const TRIPS = [3, 4, 5];
const HOMES = ['meadow', 'autumn', 'spring'];
const OUTINGS = [['park', 'r_park'], ['sea', 'r_sea'], ['snow', 'r_snow']];
const CAPS = ['#7FA8E0', '#F08FA0', '#8CC79A', '#B79AE0', '#F2B65E'];
const TINTS = ['#FF7E8B', '#FFD25E', '#5FA9D6', '#7CC66B', '#B38BE0'];
// Distances are in screen widths, so a ride survives turning the phone.
const OUT = { v: 0.62, in: 1.5, out: 3.6, len: 5.3 };
const BACK = { v: 0.95, in: 1.15, out: 2.75, len: 4.1 };

const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

const T = {
  state: 'idle', // idle | ride | board | ready | off | fun | sleep
  t: 0,
  trip: -1,
  n: 3, // seats
  livery: LIVERY[0],
  friends: [], // { kind, at: 'wait'|'hop'|'seat'|'leave'|'play', stop, spot, seat, ... }
  stop: 0, // where the platform is, in screens
  s: 0, // where the train is
  ride: null, // { from, in, out, end, v, then }: tunnel from `in` to `out`
  here: 'meadow', // the place on this side of the tunnel
  there: 'meadow',
  v: 0,
  roll: 0, // seats rolled, turns the wheels
  chug: 0,
  puffs: [],
  toys: [], // balloons, birds and butterflies set free by tapping
  grow: 9,
  toot: 9,
  blinkAt: 3,
  blinkT: 9,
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

function resize(W, H, safe) {
  const S = Math.min(W, H);
  const tall = H > W * 1.05;
  const rail = Math.round(tall ? H * 0.47 : H * 0.555);
  L = { W, H, S, tall, safe, rail };
  // q0: how big the train is on average; the track and the tufts go by it
  L.q0 = geometry(4).q;
  L.gy = rail - L.q0 * 0.3;
  L.padY = rail + L.q0 * 0.2;
  L.lampY = Math.max(safe.top + 40, rail - L.q0 * (tall ? 3.6 : 1.9));
}

// The train for n friends: carriages behind the engine on wide screens, a
// double-decker on tall ones, so that faces stay big.
function geometry(n) {
  const { W, H, tall, safe, rail } = L;
  const down = Math.ceil(n / 2);
  const cars = tall ? [{ down, up: n - down }] : n > 3 ? [{ down, up: 0 }, { down: n - down, up: 0 }] : [{ down: n, up: 0 }];
  let units = 0;
  for (const c of cars) { c.w = c.down + 0.3; c.x = units; units += c.w + 0.14; }
  const engineX = units;
  units += ENGINE_W;
  const room = tall ? W * 0.95 : (W - safe.left - safe.right) * 0.94;
  const q = Math.min(room / units, (rail - safe.top - (tall ? 70 : Math.min(58, H * 0.12))) / (tall ? 2.75 : 1.56), 175);
  const x0 = safe.left + (W - safe.left - safe.right) / 2 - (units * q) / 2;
  const seats = [];
  for (const c of cars) for (let d = 0; d < (c.up ? 2 : 1); d++) {
    const k = d ? c.up : c.down;
    for (let i = 0; i < k; i++) seats.push({ x: x0 + (c.x + c.w / 2 + (i - (k - 1) / 2)) * q, y: rail - (FLOOR + d * DECK) * q, car: c, deck: d, a: q * 1.24 });
  }
  return { q, x0, cars, engineX, seats, w: units * q, top: rail - q * (tall ? 2.7 : 1.6) };
}

// Where friends stand on the platform: one row, or two on tall phones.
function spots(n) {
  const { W, H, S, tall, safe, padY } = L;
  const front = H - safe.bottom - S * 0.03;
  const room = front - padY;
  if (!tall) {
    const w = W - safe.left - safe.right;
    const a = Math.min(room * 1.02, (w * 0.88) / n / 0.78, 360);
    const gap = Math.min((w * 0.88) / n, a * 1.15);
    return Array.from({ length: n }, (_, i) => ({ x: safe.left + w / 2 + (i - (n - 1) / 2) * gap, y: front - (i % 2) * a * 0.03, a }));
  }
  const f = n > 4 ? 3 : 2, b = n - f;
  const a = Math.min((W * 0.92) / f / 0.78, room * 0.47);
  const y = front - Math.max(0, room - a * 2) * 0.4;
  const line = (count, yy, size) => Array.from({ length: count }, (_, i) => ({ x: W / 2 + (i - (count - 1) / 2) * Math.min((W * 0.92) / count, size * 1.02), y: yy, a: size }));
  return [...line(b, y - a * 0.98, a * 0.94), ...line(f, y, a)];
}

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

function reset() {
  timers.clear();
  fx.clear();
  Object.assign(T, { state: 'idle', trip: -1, n: 3, livery: LIVERY[0], friends: [], stop: 0, s: 0, ride: null, here: 'meadow', there: 'meadow', v: 0, chug: 0, puffs: [], toys: [], grow: 9, toot: 9, dark: 0, sleeping: false, sleepPending: false });
}

function start() {
  reset();
  Object.assign(T, { state: 'ride', s: 0, ride: { v: 0.95, in: null, out: null, end: 1.7, then: arriveHome } });
  nextTrip(1.7);
  T.n = TRIPS[0];
  T.v = 0.95;
  sound.say('r_start');
  sound.whistle(0.35);
  sound.loadCalls(['dog', 'cat', 'pig', 'cow', 'sheep']);
  sound.preload(['r_tap', 'r_go', ...T.friends.map((f) => `r_${f.kind}`)]);
}

// Friends for the coming trip wait at the platform `stop` screens down the line.
function nextTrip(stop) {
  T.trip += 1;
  const n = TRIPS[Math.min(T.trip, TRIPS.length - 1)];
  const last = T.friends.map((f) => f.kind);
  const kinds = [...shuffle(FRIENDS.filter((k) => !last.includes(k))), ...shuffle(last)].slice(0, n);
  T.friends.push(...shuffle(kinds).map((kind, spot) => ({
    kind, spot, stop, of: n, at: 'wait', seat: -1, u: 0, hop: 9, mouthT: 9, mouthD: 0.4, toy: 0, nap: 0,
    cap: CAPS[spot % CAPS.length], ph: rand(0, TAU), blinkAt: T.t + rand(1, 4), blinkT: 9,
  })));
  T.stop = stop;
}

const now = (at) => T.friends.filter((f) => f.stop === T.stop && f.at === at);
const outing = () => OUTINGS[T.trip % OUTINGS.length];

function step(state) {
  Object.assign(T, { state, stepT: 0, idleT: 0, nags: 0 });
}

function arriveHome() {
  T.friends = T.friends.filter((f) => f.stop === T.stop);
  sound.steam();
  sound.bell();
  step('board');
  if (T.trip === 0) after(0.5, () => { if (T.state === 'board' && !now('seat').length && !now('hop').length) sound.say('r_tap'); });
  after(0.3, () => now('wait').forEach((f, i) => after(i * 0.12, () => { f.hop = 0; })));
}

function board(f) {
  const taken = T.friends.filter((g) => g.at === 'hop' || g.at === 'seat').length;
  Object.assign(f, { at: 'hop', seat: taken, u: 0 });
  T.idleT = 0;
  sound.found(taken);
  sound.say(`r_${f.kind}`);
  buzz(12);
  open(f, 0.6);
  if (now('wait').length) return;
  after(0.75, () => step('ready'));
  after(1.6, () => { if (T.state === 'ready') sound.say('r_go'); });
}

function depart() {
  const [place, line] = outing();
  T.there = place;
  sound.whistle(0.6);
  sound.steam();
  puff(5);
  T.toot = 0;
  now('seat').forEach((f, i) => after(i * 0.07, () => { f.hop = 0; open(f, 0.5); }));
  sound.preload([line, 'r_off', 'r_tunnel', 'r_fun1', 'r_fun2', 'r_next', 'r_last']);
  roll(OUT, () => { step('off'); sound.steam(); sound.bell(); after(1.1, () => { if (T.state === 'off') sound.say('r_off'); }); });
  T.ride.say = line;
  // the passengers' own platform is now the one they are heading for
  T.stop = T.ride.end;
  for (const f of T.friends) f.stop = T.stop;
}

function roll(r, then) {
  step('ride');
  T.ride = { v: r.v, from: T.s, in: T.s + r.in, out: T.s + r.out, end: T.s + r.len, then };
}

function alight(f) {
  Object.assign(f, { at: 'leave', u: 0 });
  T.idleT = 0;
  const i = T.n - now('seat').length;
  sound.found(i - 1);
  if (sound.calls.get(f.kind)) sound.call(f.kind, { vol: 0.8 }); else sound.squeak();
  buzz(12);
  open(f, 0.6);
  if (!now('seat').length) after(0.9, celebrate);
}

function celebrate() {
  step('fun');
  sound.fanfare();
  T.friends.forEach((f, i) => { for (let k = 0; k < 5; k++) after(k * 0.62 + (i % 2) * 0.2, () => { f.hop = 0; if (k % 2 === 0) open(f, 0.5); }); });
  for (let i = 0; i < 24; i++) after(i * 0.07, () => {
    fx.add({ type: 'leaf', x: rand(0.04, 0.96) * L.W, y: rand(0.05, 0.5) * L.H, vx: rand(-40, 40), vy: rand(10, 60), g: 130, size: L.S * rand(0.012, 0.02), rot: rand(0, TAU), vr: rand(-6, 6), life: rand(1.8, 2.8), color: pick(TINTS) });
  });
  after(0.8, () => sound.say('r_fun1'));
  after(2.7, () => sound.say('r_fun2'));
  after(4.4, () => {
    if (T.sleepPending) { goSleep(); return; }
    sound.say('r_next');
    sound.whistle(0.4);
    T.toot = 0;
    puff(4);
    after(0.7, () => {
      T.there = HOMES[(T.trip + 1) % HOMES.length];
      const seen = T.n;
      roll(BACK, arriveHome);
      nextTrip(T.ride.end);
      T.ride.seats = T.friends.filter((f) => f.stop === T.stop).length;
      T.ride.grows = T.ride.seats !== seen;
      sound.preload(['r_go', ...T.friends.filter((f) => f.stop === T.stop).map((f) => `r_${f.kind}`)]);
    });
  });
}

function goSleep() {
  if (T.state === 'sleep') return;
  timers.clear();
  T.sleepPending = false;
  step('sleep');
  after(1.4, () => {
    T.sleeping = true;
    sound.lullaby();
    sound.say('r_night');
  });
}

const open = (f, dur) => { f.mouthT = 0; f.mouthD = dur; };

function puff(n = 1) {
  const g = geometry(T.n);
  for (let i = 0; i < n; i++) T.puffs.push({ x: g.x0 + (g.engineX + CHIMNEY.x) * g.q + rand(-0.04, 0.04) * g.q, y: L.rail + CHIMNEY.y * g.q, vx: rand(-0.1, 0.12) * g.q, vy: -g.q * rand(0.5, 0.95), r: g.q * rand(0.1, 0.17), age: -i * 0.06, life: rand(1.1, 1.7) });
  if (T.puffs.length > 40) T.puffs.splice(0, T.puffs.length - 40);
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

// Screen place, size and pose of a friend.
function whereIs(f, g = geometry(T.n)) {
  const ps = spots(f.of);
  const p = ps[f.spot];
  const x = p.x + (f.stop - T.s) * L.W;
  if (f.at === 'wait' || f.at === 'play') return { x, y: p.y, a: p.a };
  const s = g.seats[Math.min(f.seat, g.seats.length - 1)];
  if (f.at === 'seat') return s;
  const on = f.at === 'hop' ? f.u : 1 - f.u;
  const k = easeInOutSine(on);
  const top = Math.min(s.y - s.a * 0.75, p.y - p.a) - g.q * 0.15;
  const y = (1 - on) * (1 - on) * p.y + 2 * on * (1 - on) * (2 * top - (p.y + s.y) / 2) + on * on * s.y;
  return { x: lerp(x, s.x, k), y, a: lerp(p.a, s.a, k) };
}

function nearest(list, x, y) {
  let best = null, bestD = Infinity;
  const g = geometry(T.n);
  for (const f of list) {
    const p = whereIs(f, g);
    const d = Math.hypot((x - p.x) / p.a, (y - (p.y - p.a * 0.5)) / (p.a * 1.1));
    if (d < bestD) { best = f; bestD = d; }
  }
  return { f: best, d: bestD };
}

const onTrain = (x, y, g) => y > g.top - g.q * 0.3 && y < L.padY + g.q * 0.12 && x > g.x0 - g.q * 0.5 && x < g.x0 + g.w + g.q * 0.5;

function toot() {
  T.toot = 0;
  sound.whistle(0.22, 0.8);
  puff(3);
}

function tap(x, y) {
  if (T.sleeping || T.state === 'sleep') { fx.sparkles(x, y, 3, L.S * 0.05, L.S); return; }
  const g = geometry(T.n);
  if (T.state === 'ready' && onTrain(x, y, g)) { depart(); return; }
  if (T.state === 'off') {
    const { f, d } = nearest(now('seat'), x, y);
    if (f && (onTrain(x, y, g) || d < 1)) { alight(f); return; }
  }
  if (T.state === 'board' && y > L.padY) {
    const { f } = nearest(now('wait'), x, y);
    if (f) { board(f); return; }
  }
  // everybody else says hello
  const { f, d } = nearest(T.friends.filter((q) => q.at !== 'hop' && q.at !== 'leave'), x, y);
  if (f && d < 0.55) {
    f.hop = 0;
    open(f, 0.5);
    if (sound.calls.get(f.kind)) sound.call(f.kind); else sound.squeak();
    return;
  }
  if (onTrain(x, y, g)) { toot(); return; }
  if (T.toys.length > 14) T.toys.shift();
  if (y < L.rail) {
    if (Math.random() < 0.6) { T.toys.push({ type: 'balloon', x, y, t: 0, c: pick(TINTS) }); sound.pop(T.toys.length); } else { T.toys.push({ type: 'bird', x, y, t: 0, c: pick(['#5FA9D6', '#FF9FB2', '#FFB84D']) }); sound.peep(1.1, 0.7); }
  } else {
    T.toys.push({ type: 'butterfly', x, y, t: 0 });
    sound.butterfly();
  }
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function drive(dt) {
  const r = T.ride;
  const left = r.end - T.s;
  const want = Math.min(r.v, Math.sqrt(2 * 0.42 * Math.max(0, left)) + 0.012);
  T.v = want < T.v ? want : Math.min(want, T.v + dt * 0.5);
  const d = Math.min(left, T.v * dt);
  T.s += d;
  const g = geometry(T.n);
  T.roll += (d * L.W) / g.q;
  const before = Math.floor(T.chug);
  T.chug += dt * lerp(1.6, 4.4, clamp(T.v / r.v, 0, 1)) * (r.v > 0.8 ? 1.1 : 1);
  if (Math.floor(T.chug) !== before) {
    sound.chug(Math.floor(T.chug), 0.55 + 0.45 * clamp(T.v / r.v, 0, 1));
    puff();
  }
  if (r.in != null) {
    if (!r.told && r.in - T.s < 0.75) { r.told = true; if (r.say) sound.say('r_tunnel'); sound.whistle(0.3, 0.6); T.toot = 0; }
    if (!r.magic && T.s > (r.in + r.out) / 2 - 0.2) { // out of sight of the sky, the train changes
      r.magic = true;
      if (r.grows) {
        T.n = r.seats;
        T.grow = 0;
        T.livery = LIVERY[T.trip % LIVERY.length];
        const h = geometry(T.n);
        for (let i = 0; i < 16; i++) fx.sparkles(rand(h.x0, h.x0 + h.w), rand(h.top, L.rail), 2, L.S * 0.12, L.S);
        sound.sparkle();
      } else if (r.seats) T.livery = LIVERY[T.trip % LIVERY.length];
    }
    if (r.say && !r.said && left < 0.75) { r.said = true; sound.say(r.say); }
  }
  if (left > 0.002) return;
  T.s = r.end;
  T.v = 0;
  if (r.in != null) T.here = T.there;
  T.ride = null;
  r.then();
}

function update(dt) {
  T.t += dt;
  T.stepT += dt;
  T.grow += dt;
  T.toot += dt;
  T.blinkT += dt;
  if (T.t > T.blinkAt) { T.blinkT = 0; T.blinkAt = T.t + rand(2, 5); }
  timers.update(dt);
  if (T.state === 'ride') drive(dt);
  else if (T.state !== 'sleep' && Math.random() < dt * 0.9) puff();
  T.dark += ((T.state === 'sleep' ? 1 : 0) - T.dark) * (1 - Math.exp(-1.6 * dt));

  for (const f of T.friends) {
    f.hop += dt; f.mouthT += dt; f.blinkT += dt;
    if (T.t > f.blinkAt) { f.blinkT = 0; f.blinkAt = T.t + rand(2, 5); }
    f.nap += ((T.state === 'sleep' ? 1 : 0) - f.nap) * (1 - Math.exp(-1.8 * dt));
    if (f.at === 'play') f.toy = Math.min(1, f.toy + dt * 2.5);
    if (f.at !== 'hop' && f.at !== 'leave') continue;
    f.u += dt / 0.65;
    if (f.u < 1) continue;
    f.u = 0;
    if (f.at === 'hop') { f.at = 'seat'; sound.knock(); } else { f.at = 'play'; f.hop = 0; sound.pop(3); const p = whereIs(f); fx.sparkles(p.x, p.y - p.a * 0.5, 6, p.a * 0.5, L.S); }
  }
  const drift = T.v * L.W;
  for (const p of T.puffs) {
    p.age += dt;
    if (p.age < 0) continue;
    p.x += (p.vx - drift * 0.55) * dt;
    p.y += p.vy * dt;
    p.vy *= 1 - dt * 0.9;
  }
  T.puffs = T.puffs.filter((p) => p.age < p.life);
  for (const y of T.toys) {
    y.t += dt;
    y.x -= drift * 0.4 * dt;
    if (y.type === 'balloon') y.y -= L.S * 0.16 * dt;
    if (y.type === 'bird') { y.x += L.S * 0.42 * dt; y.y -= L.S * 0.12 * dt; }
    if (y.type === 'butterfly') { y.x += Math.sin(y.t * 3) * L.S * 0.1 * dt; y.y -= L.S * 0.11 * dt; }
  }
  T.toys = T.toys.filter((y) => y.t < 6 && y.y > -L.S * 0.2);
  fx.update(dt);

  if (T.state === 'board' || T.state === 'ready' || T.state === 'off') {
    T.idleT += dt;
    if (T.idleT > 8) {
      T.idleT = 3; // the hand stays
      T.nags += 1;
      const left = T.state === 'board' ? now('wait') : now('seat');
      if (T.state === 'ready') toot(); else if (left[0]) { left[0].hop = 0; sound.peep(0.8, 0.6); }
      if (T.nags <= 3) {
        const line = T.state === 'ready' ? 'r_go' : left.length === 1 ? 'r_last' : T.state === 'board' ? 'r_tap' : 'r_off';
        const st = T.state;
        after(0.7, () => { if (T.state === st && T.idleT > 3) sound.say(line); });
      }
    }
  }
  if (T.sleeping && Math.random() < dt * 0.7 && T.friends.length) {
    const p = whereIs(pick(T.friends));
    fx.add({ type: 'z', x: p.x + p.a * 0.28, y: p.y - p.a * 0.95, vy: -L.S * 0.05, size: Math.max(16, p.a * 0.13), life: 2.4 });
  }
  sound.tickAmbience(dt, T.state === 'sleep');
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

function drawFriend(f, p, inside) {
  const { a } = p;
  const k = f.hop < 0.45 ? Math.sin((f.hop / 0.45) * Math.PI) : 0;
  const m = f.mouthT < f.mouthD ? Math.min(1, Math.sin((f.mouthT / f.mouthD) * Math.PI) * 1.5) : 0;
  const air = f.at === 'hop' || f.at === 'leave';
  const sway = Math.sin(T.t * 2.2 + f.ph) * (T.state === 'sleep' ? 0.01 : 0.03);
  const jig = inside && T.v > 0.05 ? Math.sin(T.t * 13 + f.ph) * 0.012 : 0;
  if (!inside && !air) {
    ctx.fillStyle = 'rgba(70,50,30,.15)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y, a * 0.3 * (1 - k * 0.2), a * 0.045, 0, 0, TAU); ctx.fill();
  }
  ctx.save();
  ctx.translate(p.x, p.y - k * a * (inside ? 0.06 : 0.12) + jig * a);
  if (air) ctx.rotate(Math.sin(f.u * Math.PI) * 0.16 * (f.at === 'hop' ? 1 : -1));
  ctx.scale(a, a * (1 + Math.sin(T.t * 2 + f.ph) * 0.008 + m * 0.02));
  const land = PLACES[T.here].land;
  if (f.toy > 0) drawToy(ctx, land, f.spot, easeOutBack(f.toy), T.t, 'back');
  drawAnimal(ctx, f.kind, {
    acc: f.nap < 0.4 && !(f.toy > 0 && land === 'cabin'), inTub: inside, mouth: m, tilt: sway + f.nap * 0.1,
    happy: f.nap < 0.4 && (air || T.state === 'fun' || (inside && T.v > 0.3 && Math.sin(T.t * 0.7 + f.ph) > 0.2)),
    blink: f.blinkT < 0.13 || f.nap > 0.5,
  });
  if (f.toy > 0) drawToy(ctx, land, f.spot, easeOutBack(f.toy), T.t, 'front');
  if (f.nap > 0.4) {
    ctx.translate(0, -0.38); ctx.rotate(sway + f.nap * 0.1); ctx.translate(0, 0.38);
    drawNightcap(ctx, f.cap, easeOutBack(clamp((f.nap - 0.4) / 0.4, 0, 1)));
  }
  ctx.restore();
}

function drawTrain(g) {
  const { rail } = L;
  const { q, x0 } = g;
  const moving = clamp(T.v / 0.5, 0, 1);
  const pop = T.grow < 0.5 ? 0.86 + 0.14 * easeOutBack(T.grow / 0.5) : 1;
  const ready = T.state === 'ready' ? Math.max(0, Math.sin(T.stepT * 5)) * 0.02 : 0;
  ctx.fillStyle = 'rgba(50,40,60,.16)';
  ctx.beginPath(); ctx.ellipse(x0 + g.w / 2, rail + q * 0.05, g.w * 0.5, q * 0.07, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(x0 + g.w / 2, rail);
  ctx.scale(pop, pop);
  ctx.translate(-g.w / 2, 0);
  ctx.scale(q, q);
  const hopping = T.friends.filter((f) => (f.at === 'hop' && f.u > 0.62) || (f.at === 'leave' && f.u < 0.38));
  g.cars.forEach((car, i) => {
    ctx.save();
    ctx.translate(car.x, -Math.abs(Math.sin(T.chug * Math.PI * 0.5 + i)) * 0.018 * moving);
    drawCar(ctx, T.livery, car, T.roll, (deck) => {
      const wx = x0 + car.x * q; // friends are placed on the screen, so undo the train's own frame
      g.seats.forEach((s, k) => {
        if (s.car !== car || s.deck !== deck) return;
        const f = T.friends.find((h) => h.at !== 'play' && h.at !== 'wait' && h.seat === k);
        const u = (s.x - wx) / q, y = (s.y - rail) / q;
        if ((!f || f.at !== 'seat') && T.state === 'board') { ctx.save(); ctx.translate(u, y); drawSeat(ctx, T.livery, T.state === 'board' ? 0.5 + 0.5 * Math.sin(T.t * 3 + k) : 0); ctx.restore(); }
        if (!f || (f.at !== 'seat' && !hopping.includes(f))) return;
        const p = whereIs(f, g);
        drawFriend(f, { x: (p.x - wx) / q, y: (p.y - rail) / q, a: p.a / q }, true);
      });
    });
    ctx.restore();
  });
  ctx.translate(g.engineX, -Math.abs(Math.sin(T.chug * Math.PI * 0.5 + 0.8)) * 0.022 * moving);
  ctx.scale(1 + ready, 1 + ready * 2);
  drawEngine(ctx, T.livery, {
    turn: T.roll, blink: T.blinkT < 0.13, asleep: T.state === 'sleep', happy: T.state === 'fun' || T.toot < 0.7,
    mouth: T.toot < 0.5 ? Math.sin((T.toot / 0.5) * Math.PI) : 0, lamp: inTunnel(),
  });
  ctx.restore();
}

const edge = (at) => L.W / 2 + (at - T.s) * L.W; // screen x of a point on the line
function inTunnel() {
  const r = T.ride;
  return r && r.in != null ? clamp(Math.min(T.s - r.in, r.out - T.s) * 3 + 0.6, 0, 1) : 0;
}

function clipped(x0, x1, fn) {
  const a = Math.max(0, x0), b = Math.min(L.W, x1);
  if (b - a < 0.5) return;
  ctx.save();
  ctx.beginPath(); ctx.rect(a, 0, b - a, L.H); ctx.clip();
  fn(a, b);
  ctx.restore();
}

function drawPuffs() {
  for (const p of T.puffs) {
    if (p.age < 0) continue;
    const k = p.age / p.life;
    ctx.globalAlpha = (1 - k) * 0.85;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + k * 1.7), 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawToys() {
  const s = L.S;
  for (const y of T.toys) {
    const k = easeOutBack(Math.min(1, y.t * 4));
    ctx.save();
    ctx.translate(y.x + Math.sin(y.t * 2) * s * 0.015, y.y);
    ctx.globalAlpha = clamp((6 - y.t) / 0.8, 0, 1);
    if (y.type === 'balloon') {
      ctx.strokeStyle = '#8A8798'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, s * 0.055 * k); ctx.quadraticCurveTo(s * 0.012, s * 0.09, 0, s * 0.13); ctx.stroke();
      ctx.fillStyle = y.c;
      ctx.beginPath(); ctx.ellipse(0, 0, s * 0.045 * k, s * 0.055 * k, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath(); ctx.ellipse(-s * 0.016, -s * 0.02, s * 0.008, s * 0.014, 0.4, 0, TAU); ctx.fill();
    } else if (y.type === 'bird') {
      const w = Math.sin(y.t * 16), z = s * 0.036 * k;
      ctx.fillStyle = y.c;
      ctx.beginPath(); ctx.ellipse(0, 0, z * 1.15, z * 0.85, -0.2, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-z * 0.8, 0); ctx.lineTo(-z * 1.9, -z * 0.3); ctx.lineTo(-z * 1.7, z * 0.4); ctx.fill();
      ctx.fillStyle = '#FFB23E';
      ctx.beginPath(); ctx.moveTo(z, -z * 0.4); ctx.lineTo(z * 1.6, -z * 0.15); ctx.lineTo(z, z * 0.1); ctx.fill();
      ctx.fillStyle = '#2E2A3A';
      ctx.beginPath(); ctx.arc(z * 0.6, -z * 0.3, z * 0.13, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.6)';
      ctx.beginPath(); ctx.ellipse(-z * 0.2, -z * 0.35 * w, z * 0.55, z * (0.25 + 0.35 * Math.abs(w)), 0.3, 0, TAU); ctx.fill();
    } else {
      ctx.scale(s * 0.07 * k, s * 0.07 * k);
      Art.drawButterfly(ctx, Math.sin(y.t * 14));
    }
    ctx.restore();
  }
}

function drawSnow(x0, x1, k) {
  ctx.fillStyle = '#FFFFFF';
  ctx.globalAlpha = 0.85;
  const n = Math.round(L.W / 14);
  for (let i = 0; i < n; i++) {
    const x = (((i * 97.3 + Math.sin(T.t + i) * 12 - T.s * L.W * k) % L.W) + L.W) % L.W;
    if (x < x0 || x > x1) continue;
    const y = ((i * 61.7 + T.t * (28 + (i % 5) * 9)) % (L.H * 1.04));
    ctx.beginPath(); ctx.arc(x, y, 1.6 + (i % 4) * 0.8, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawHand(g) {
  const st = T.state;
  if (st !== 'board' && st !== 'ready' && st !== 'off') return;
  const eager = st === 'ready' || (T.trip === 0 && now(st === 'board' ? 'wait' : 'seat').length === T.n);
  const show = clamp((Math.min(T.idleT, T.stepT) - (eager ? 0.4 : 2.5)) / 0.35, 0, 1);
  if (show <= 0) return;
  let x, y, size;
  if (st === 'ready') {
    x = g.x0 + (g.engineX + 0.95) * g.q; y = L.rail - g.q * 0.62; size = clamp(g.q * 1.9, 150, 280);
  } else {
    const f = now(st === 'board' ? 'wait' : 'seat')[0];
    if (!f) return;
    const p = whereIs(f, g);
    x = p.x + p.a * 0.06; y = p.y - p.a * (st === 'board' ? 0.3 : 0.42); size = clamp(p.a * 1.1, 150, 290);
  }
  Art.drawPointer(ctx, Math.min(x, L.W - size * 0.34), y, size, T.stepT, show);
}

function render() {
  const { W } = L;
  const r = T.ride;
  const scroll = T.s * W;
  const g = geometry(T.n);
  const a = r && r.in != null ? edge(r.in) : W * 9; // into the tunnel
  const b = r && r.in != null ? edge(r.out) : W * 9; // and out again
  const homeStop = r && r.in != null ? r.from : T.stop;
  const sides = [[0, a, T.here, homeStop], [b, W, T.there, T.stop]];
  for (const [x0, x1, place, stop] of sides) clipped(x0, x1, (p, q) => {
    drawPlace(ctx, L, place, p, q, scroll, (stop - T.s) * W, T.t);
    drawTrack(ctx, L, p, q, scroll, false);
  });
  if (a > 0 && a < W * 1.7) clipped(0, a, () => drawPortal(ctx, L, T.here, a, -1));
  if (b > -W * 0.7 && b < W) clipped(b, W, () => drawPortal(ctx, L, T.there, b, 1));
  clipped(a, b, (p, q) => { drawTunnel(ctx, L, p, q, scroll, T.t); drawTrack(ctx, L, p, q, scroll, true); });
  const walls = [a, b].filter((x) => x > -60 && x < W + 60);
  for (const x of walls) drawWall(ctx, L, x, 0, L.rail - L.q0 * 0.03);

  drawPuffs();
  drawTrain(g);
  clipped(a, b, (p, q) => {
    ctx.fillStyle = 'rgba(34,28,74,.3)';
    ctx.fillRect(p, 0, q - p, L.H);
  });
  const lamp = inTunnel();
  if (lamp > 0) {
    const x = g.x0 + (g.engineX + 1.27) * g.q, y = L.rail - 1.13 * g.q;
    ctx.fillStyle = `rgba(255,244,180,${0.3 * lamp})`;
    ctx.beginPath(); ctx.moveTo(x, y - g.q * 0.05); ctx.lineTo(x + g.q * 3.4, y - g.q * 0.75); ctx.lineTo(x + g.q * 3.4, y + g.q * 1.1); ctx.lineTo(x, y + g.q * 0.05); ctx.fill();
  }
  for (const [x0, x1, place, stop] of sides) clipped(x0, x1, (p, q) => drawFront(ctx, L, place, p, q, scroll, (stop - T.s) * W, T.t));
  clipped(a, b, (p, q) => { drawCave(ctx, L, p, q, scroll, T.t); });
  for (const x of walls) drawWall(ctx, L, x, L.padY, L.H);

  const out = T.friends.filter((f) => f.at === 'wait' || f.at === 'play');
  for (const f of out) { const p = whereIs(f, g); if (p.x > -p.a && p.x < W + p.a && !(r && p.x > a && p.x < b)) drawFriend(f, p, false); }
  for (const f of T.friends) if ((f.at === 'hop' && f.u <= 0.62) || (f.at === 'leave' && f.u >= 0.38)) drawFriend(f, whereIs(f, g), false);
  for (const [x0, x1, place] of sides) if (place === 'snow') clipped(x0, x1, (p, q) => drawSnow(p, q, 0.9));
  drawToys();
  if (T.dark > 0.01) { ctx.fillStyle = `rgba(24,22,64,${T.dark * 0.64})`; ctx.fillRect(0, 0, W, L.H); }
  fx.draw(ctx, 'air', L.S, '#FFFFFF');
  drawHand(g);
}

export const trainGame = {
  T,
  get L() { return L; },
  get sleeping() { return T.sleeping; },
  sleepText: '小火車休息囉，明天再去接朋友 🌙',
  where: () => T.friends.filter((f) => f.stop === T.stop).map((f) => ({ kind: f.kind, at: f.at, ...whereIs(f) })), // for tests
  engine: () => { const g = geometry(T.n); return { x: g.x0 + (g.engineX + 0.8) * g.q, y: L.rail - g.q * 0.7, q: g.q, x0: g.x0, w: g.w, top: g.top }; },
  resize, update, render, start, reset, goSleep, tap,
  drag() {},
  // Play time is up: finish this outing first, or stop anyway after two more minutes.
  timeUp(over) {
    T.sleepPending = true;
    if (over > 120 && (T.state === 'board' || T.state === 'ready' || T.state === 'off')) goSleep();
  },
  extendTime() { T.sleepPending = false; },
};
