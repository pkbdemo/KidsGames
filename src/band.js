/**
 * 動物音樂會 — an animal choir led by a three-year-old.
 *
 * One rule: tap an animal and it sings the next note. The tune is always right,
 * whoever sings; grey notes at the top are what is left, and every note sung
 * shows the face of its singer. Once all are lit the choir performs the song in
 * rhythm, each note by the animal the child chose. Shows go 3, 4, 5 animals,
 * each with another nursery song (all traditional tunes).
 */

import * as Art from './draw.js';
import { TAU, clamp, lerp, rand, pick, shuffle, easeOutBack, easeOutCubic, easeInOutSine } from './util.js';
import { drawAnimal, drawHead, drawNightcap } from './animals.js';
import { Particles, Timers } from './fx.js';
import { canvas, ctx, sound, buzz } from './app.js';

// notes: [semitones above do, beats]; bass: one root every two beats; row: notes in the first line
const SONGS = [
  { say: 'm_star', beat: 0.46, row: 7, bass: [0, 0, 5, 0, 5, 0, 7, 0],
    notes: [[0, 1], [0, 1], [7, 1], [7, 1], [9, 1], [9, 1], [7, 2], [5, 1], [5, 1], [4, 1], [4, 1], [2, 1], [2, 1], [0, 2]] },
  { say: 'm_tiger', beat: 0.42, row: 8, bass: [0, 0, 0, 0, 0, 7, 0, 7],
    notes: [[0, 1], [2, 1], [4, 1], [0, 1], [0, 1], [2, 1], [4, 1], [0, 1], [4, 1], [5, 1], [7, 2], [4, 1], [5, 1], [7, 2]] },
  { say: 'm_bee', beat: 0.42, row: 6, bass: [0, 0, 7, 7, 0, 0, 0, 0],
    notes: [[7, 1], [4, 1], [4, 2], [5, 1], [2, 1], [2, 2], [0, 1], [2, 1], [4, 1], [5, 1], [7, 1], [7, 1], [7, 2]] },
  { say: 'm_farm', beat: 0.42, row: 7, bass: [0, 0, 5, 0, 0, 7, 0, 0],
    notes: [[0, 1], [0, 1], [0, 1], [-5, 1], [-3, 1], [-3, 1], [-5, 2], [4, 1], [4, 1], [2, 1], [2, 1], [0, 4]] },
];
const CHOIR = ['cat', 'cow', 'sheep', 'dog', 'duck', 'pig'];
const VOICES = [3, 4, 5];
const COLOR = { cat: '#8E9AB8', cow: '#D9896B', sheep: '#6DB95E', dog: '#4E9BCB', duck: '#EDA92B', pig: '#F0708A' };
const CAPS = ['#7FA8E0', '#F08FA0', '#8CC79A', '#B79AE0', '#F2B65E'];
const HALLS = [
  { wall: '#FFE7BF', low: '#FFD09C', stripe: '#FFDDAA', drape: '#E8746A', fold: '#CF5B55', trim: '#FFD25E', wood: '#E3B07C', plank: '#CD9562', beam: '#FFFDF0' },
  { wall: '#D5F0E2', low: '#AEDCC9', stripe: '#C3E7D7', drape: '#4AA695', fold: '#388B7E', trim: '#FFE08A', wood: '#E0B686', plank: '#C99A68', beam: '#FFFFF4' },
  { wall: '#D3E3FA', low: '#AFC8F0', stripe: '#C2D6F6', drape: '#5F7FCB', fold: '#4A67AE', trim: '#FFD96E', wood: '#DDB083', plank: '#C49465', beam: '#FFFFF4' },
  { wall: '#EADDF7', low: '#CFB8EA', stripe: '#DDCBF1', drape: '#9A6CC0', fold: '#8055A6', trim: '#FFDC7A', wood: '#E2B486', plank: '#CB9869', beam: '#FFFDF6' },
];

const timers = new Timers();
const fx = new Particles();
const after = (sec, fn) => timers.after(sec, fn);

const M = {
  state: 'idle', // idle | open | play | ready | chorus | bow | sleep
  t: 0,
  show: -1,
  song: SONGS[0],
  hall: HALLS[0],
  order: CHOIR, // the first few are on stage
  cast: [], // { kind, hop, mouth, sang, ... }
  sung: [], // { who, t } per note
  flying: [], // notes on their way to the top
  notesIn: 0, // how many places are showing
  curtain: 1, // 1 closed .. 0 open
  curtainTo: 1,
  stepT: 0,
  idleT: 0,
  nags: 0,
  tapAt: -9,
  now: -1, // the note being performed
  beatT: 0, // seconds into the performance
  next: 0,
  nextBeat: 0,
  sync: null,
  dark: 0,
  fans: [],
  sleepPending: false,
  sleeping: false,
};
let L = null;

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const layer = document.createElement('canvas');
let painted = null;

function resize(W, H, safe) {
  const S = Math.min(W, H);
  const tall = H > W * 1.05;
  const x0 = tall ? W * 0.04 : safe.left + 66;
  const x1 = tall ? W * 0.96 : W - safe.right - 66;
  const across = tall ? 8 : 14;
  const r = Math.min(((x1 - x0) / (across + 0.6)) * 0.42, tall ? 40 : H * 0.052, 34);
  const step = Math.min((x1 - x0) / (across + 0.6), r * 2.9);
  const rowH = r * 3.5;
  const top = safe.top + (tall ? 66 : 8);
  const barH = rowH * (tall ? 2 : 1) + r * 0.5;
  const fanR = clamp(S * 0.075, 24, 58);
  const front = H - safe.bottom - fanR * 1.55;
  L = { W, H, S, tall, safe, r, step, rowH, top, barH, x0, x1, stageTop: top + barH, front, fanR };
  const n = Math.max(3, Math.round(W / (fanR * 3)));
  M.fans = Array.from({ length: n }, (_, i) => ({ x: ((i + 0.5) / n) * W, hop: 9, ph: i * 1.7, s: 0.9 + ((i * 37) % 10) / 45 }));
  painted = null;
}

// Where each singer stands, by number of singers: one row, or two on tall phones.
function places(n) {
  const { W, tall, stageTop, front, safe } = L;
  const room = front - stageTop;
  if (!tall) {
    const w = W - safe.left - safe.right;
    const a = Math.min(room * 0.86, (w * 0.88) / n / 0.78, 420);
    const gap = Math.min((w * 0.88) / n, a * 1.05);
    return Array.from({ length: n }, (_, i) => {
      const u = i - (n - 1) / 2;
      return { x: safe.left + w / 2 + u * gap, y: front - (n > 3 && Math.abs(u) < n / 4 ? a * 0.05 : 0) - a * 0.02, a };
    });
  }
  const f = n > 4 ? 3 : 2, b = n - f;
  const a = Math.min((W * 0.9) / f / 0.78, room * 0.42);
  const y = front - Math.max(0, room - a * 2.15) * 0.45;
  const row = (k, count, yy, size) => Array.from({ length: count }, (_, i) => ({ x: W / 2 + (i - (count - 1) / 2) * Math.min((W * 0.9) / count, size * 0.98), y: yy, a: size }));
  return [...row(0, b, y - a * 1.03, a * 0.94), ...row(1, f, y, a)];
}

// Place of note i on the sheet; higher notes sit higher.
function notePos(i) {
  const { W, tall, r, step, rowH, top } = L;
  const s = M.song, n = s.notes.length;
  const line = tall && i >= s.row ? 1 : 0;
  const from = line ? s.row : 0, count = tall ? (line ? n - s.row : s.row) : n;
  return { x: W / 2 + (i - from - (count - 1) / 2) * step, y: top + r * 0.25 + rowH * (line + 0.5) - ((s.notes[i][0] - 3) / 6) * r * 0.62 };
}

/* ------------------------------------------------------------------ */
/* Flow                                                                */
/* ------------------------------------------------------------------ */

function singer(kind) {
  return { kind, hop: 9, mouthT: 9, mouthD: 0.4, sang: 0, blinkAt: M.t + rand(1, 4), blinkT: 9, ph: rand(0, TAU), nap: 0, cap: pick(CAPS), bow: 9 };
}

function reset() {
  timers.clear();
  fx.clear();
  Object.assign(M, { state: 'idle', show: -1, song: SONGS[0], hall: HALLS[0], cast: [], sung: [], flying: [], notesIn: 0, curtain: 1, curtainTo: 1, now: -1, dark: 0, sleeping: false, sleepPending: false });
}

function start() {
  reset();
  M.order = shuffle(CHOIR);
  sound.say('m_start');
  sound.loadCalls(M.order);
  sound.preload(['m_star', 'm_tap', 'm_all']);
  after(0.5, openShow);
}

// Behind the closed curtain: next song, next hall, one more singer.
function openShow() {
  M.show += 1;
  const n = VOICES[Math.min(M.show, VOICES.length - 1)];
  if (M.show >= VOICES.length) M.order = [...M.order.slice(1), M.order[0]]; // whoever sat out comes in
  Object.assign(M, { state: 'open', song: SONGS[M.show % SONGS.length], hall: HALLS[M.show % HALLS.length], cast: M.order.slice(0, n).map(singer), sung: [], flying: [], notesIn: 0, now: -1 });
  painted = null;
  sound.preload([M.song.say, 'm_all', 'm_done1', 'm_done2', 'm_next']);
  after(0.3, () => { M.curtainTo = 0; sound.towel(); });
  const from = M.show === 0 ? 1.7 : 1.1;
  M.cast.forEach((c, i) => after(from + i * 0.72, () => { hello(c); }));
  const ready = from + n * 0.72 + 0.35;
  M.song.notes.forEach((_, i) => after(from + i * 0.07, () => { M.notesIn = i + 1; }));
  after(ready, () => sound.say(M.song.say));
  after(ready + 1.5, () => {
    M.state = 'play';
    M.stepT = 0;
    M.idleT = 0;
    M.nags = 0;
    if (M.show === 0) after(0.5, () => { if (M.state === 'play' && !M.sung.length) sound.say('m_tap'); });
  });
}

function hello(c) {
  c.hop = 0;
  open(c, c.kind === 'cow' ? 0.9 : 0.5);
  sound.call(c.kind);
}

const open = (c, dur) => { c.mouthT = 0; c.mouthD = dur; };

// One tap, one note. Whoever is tapped sings it.
function sing(c) {
  const i = M.sung.length;
  const [semi] = M.song.notes[i];
  M.sung.push({ who: c, t: M.t });
  M.idleT = 0;
  M.tapAt = M.t;
  c.sang += 1;
  c.hop = 0;
  open(c, c.kind === 'cow' ? 0.8 : 0.42);
  sound.call(c.kind, { semi });
  sound.tune(semi);
  buzz(12);
  const p = placeOf(c);
  M.flying.push({ i, t: 0, x: p.x, y: p.y - p.a * 0.95, color: COLOR[c.kind] });
  const left = M.song.notes.length - i - 1;
  if (left === 1) after(2.4, () => { if (M.state === 'play' && M.song.notes.length - M.sung.length === 1 && M.idleT > 2.2) sound.say('m_last'); });
  if (left > 0) return;
  M.state = 'ready';
  after(1.1, () => sound.say('m_all'));
  after(2.5, perform);
}

function perform() {
  Object.assign(M, { state: 'chorus', beatT: -0.2, next: 0, nextBeat: 0, now: -1, sync: null, stepT: 0 });
  let b = 0;
  M.starts = M.song.notes.map(([, len]) => { const at = b; b += len; return at; });
  M.beats = b;
}

// The performance runs on game time; sounds are booked a moment ahead on the
// audio clock, so a slow frame never makes the choir stumble.
function conduct(dt) {
  M.beatT += dt;
  const { beat, notes, bass } = M.song;
  if (sound.ctx) {
    const raw = sound.now - M.beatT;
    M.sync = M.sync == null || Math.abs(raw - M.sync) > 0.08 ? raw : lerp(M.sync, raw, 0.05);
  }
  const at = (b) => (M.sync || 0) + b * beat;
  const horizon = (M.beatT + 0.14) / beat;
  while (M.next < notes.length && M.starts[M.next] <= horizon) {
    const semi = notes[M.next][0];
    const t = at(M.starts[M.next]);
    sound.call(M.sung[M.next].who.kind, { semi, at: t, vol: 0.85 });
    sound.tune(semi, t, 0.32);
    sound.tune(semi - 12, t, 0.1);
    M.next += 1;
  }
  while (M.nextBeat < M.beats && M.nextBeat <= horizon) {
    const b = M.nextBeat;
    if (b % 2 === 0) sound.bass(bass[(b / 2) % bass.length], at(b));
    else sound.clap(at(b), 0.09);
    sound.shaker(at(b), 0.035);
    sound.shaker(at(b + 0.5), 0.022);
    M.nextBeat += 1;
  }
  const nowBeat = M.beatT / beat;
  while (M.now + 1 < notes.length && M.starts[M.now + 1] <= nowBeat) {
    M.now += 1;
    const c = M.sung[M.now].who;
    c.hop = 0;
    open(c, Math.min(0.8, notes[M.now][1] * beat * 0.85));
    const p = notePos(M.now);
    fx.sparkles(p.x, p.y, 3, L.r * 1.6, L.S);
    if (Math.floor(M.starts[M.now]) % 2 === 0) M.fans.forEach((f, k) => { if (k % 2 === (M.now % 4 < 2 ? 0 : 1)) f.hop = 0; });
  }
  if (nowBeat >= M.beats + 0.3) finale();
}

function finale() {
  M.state = 'bow';
  M.stepT = 0;
  [0, 4, 7, 12].forEach((s) => sound.tune(s, 0, 0.16));
  sound.bass(0);
  M.cast.forEach((c, i) => after(i * 0.09, () => { c.hop = 0; open(c, 0.8); sound.call(c.kind, { semi: [0, 4, 7, 0, 4][i], vol: 0.5 }); }));
  after(0.5, () => { sound.applause(); M.fans.forEach((f, i) => after((i % 3) * 0.12, () => { f.hop = 0; })); });
  after(0.9, () => sound.say(pick(['m_done1', 'm_done2'])));
  after(1.2, () => M.cast.forEach((c) => { c.bow = 0; }));
  for (let i = 0; i < 26; i++) after(0.2 + i * 0.06, () => confetti(rand(0.05, 0.95) * L.W, L.stageTop * rand(0.2, 0.9)));
  after(3.4, () => {
    if (M.sleepPending) { goSleep(); return; }
    sound.say('m_next');
    M.curtainTo = 1;
    sound.towel();
  });
  after(4.6, () => { if (M.state === 'bow') openShow(); });
}

function goSleep() {
  if (M.state === 'sleep') return;
  timers.clear();
  M.state = 'sleep';
  M.sleepPending = false;
  M.flying = [];
  M.now = -1;
  M.curtainTo = 0;
  if (!M.cast.length) M.cast = M.order.slice(0, 3).map(singer);
  after(1.2, () => {
    M.sleeping = true;
    sound.lullaby();
    sound.say('m_night');
  });
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

const placeOf = (c) => places(M.cast.length)[M.cast.indexOf(c)];

function nearest(x, y) {
  const ps = places(M.cast.length);
  let best = null, bestD = Infinity;
  M.cast.forEach((c, i) => {
    const p = ps[i];
    const d = Math.hypot((x - p.x) / p.a, (y - (p.y - p.a * 0.5)) / (p.a * 1.15));
    if (d < bestD) { best = c; bestD = d; }
  });
  return { c: best, d: bestD };
}

// Whose turn the hand suggests: the one who has sung least.
const suggested = () => M.cast.slice().sort((a, b) => a.sang - b.sang)[0];

function tap(x, y) {
  if (M.sleeping || M.state === 'sleep') { fx.sparkles(x, y, 3, L.S * 0.05, L.S); return; }
  if (y > L.H - L.safe.bottom - L.fanR * 1.9) { // the audience, unless a singer's feet are nearer
    const f = M.fans.slice().sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    const n = nearest(x, y);
    if (f && (y > L.H - L.safe.bottom - L.fanR * 1.3 || n.d > 0.5)) { f.hop = 0; sound.peep(1 + f.ph * 0.02, 0.7); return; }
  }
  if (M.curtain > 0.5 || !M.cast.length) { sound.rustle(); fx.sparkles(x, y, 5, L.S * 0.08, L.S); return; }
  if (y < L.stageTop) {
    const at = M.song.notes.map((_, i) => notePos(i)).findIndex((p) => Math.hypot(x - p.x, y - p.y) < Math.max(L.r * 1.25, 22));
    if (M.state !== 'chorus' && at >= 0 && at < M.sung.length) { // hear it again
      const c = M.sung[at].who;
      M.sung[at].t = M.t - 0.4;
      c.hop = 0;
      open(c, 0.4);
      sound.call(c.kind, { semi: M.song.notes[at][0] });
      sound.tune(M.song.notes[at][0]);
      return;
    }
    if (M.state === 'play') { singOnce(suggested()); return; }
    fx.sparkles(x, y, 5, L.S * 0.06, L.S);
    if (M.state !== 'chorus') sound.sparkle();
    return;
  }
  const { c } = nearest(x, y);
  if (M.state === 'play') { singOnce(c); return; }
  c.hop = 0;
  const p = placeOf(c);
  if (M.state === 'chorus') { // clap along
    sound.clap();
    fx.add({ type: 'heart', x: p.x + rand(-0.2, 0.2) * p.a, y: p.y - p.a, vy: -L.S * 0.14, size: L.S * rand(0.04, 0.06), life: 1.2 });
  } else hello(c);
}

// Several fingers landing together are one tap.
function singOnce(c) {
  if (M.t - M.tapAt > 0.07) sing(c);
}

function confetti(x, y) {
  fx.add({ type: 'leaf', x, y, vx: rand(-40, 40), vy: rand(10, 60), g: 130, size: L.S * rand(0.012, 0.02), rot: rand(0, TAU), vr: rand(-6, 6), life: rand(1.8, 2.8), color: pick(Object.values(COLOR)) });
}

/* ------------------------------------------------------------------ */
/* Update                                                              */
/* ------------------------------------------------------------------ */

function update(dt) {
  M.t += dt;
  M.stepT += dt;
  timers.update(dt);
  if (M.state === 'chorus') conduct(dt);
  M.curtain += clamp(M.curtainTo - M.curtain, -dt / 0.9, dt / 0.9);
  M.dark += ((M.state === 'sleep' ? 1 : M.state === 'chorus' ? 0.28 : 0) - M.dark) * (1 - Math.exp(-2 * dt));
  for (const c of M.cast) {
    c.hop += dt; c.mouthT += dt; c.blinkT += dt; c.bow += dt;
    c.nap += ((M.state === 'sleep' ? 1 : 0) - c.nap) * (1 - Math.exp(-1.8 * dt));
    if (M.t > c.blinkAt) { c.blinkT = 0; c.blinkAt = M.t + rand(2, 5); }
  }
  for (const f of M.fans) f.hop += dt;
  for (const n of M.flying) {
    n.t += dt / 0.42;
    if (n.t >= 1 && M.sung[n.i]) { const p = notePos(n.i); fx.sparkles(p.x, p.y, 4, L.r * 1.8, L.S); }
  }
  M.flying = M.flying.filter((n) => n.t < 1);
  fx.update(dt);

  if (M.state === 'play') {
    M.idleT += dt;
    if (M.idleT > 8) {
      M.idleT = 3; // the hand stays
      M.nags += 1;
      hello(suggested());
      if (M.nags <= 3) after(0.7, () => { if (M.state === 'play' && M.idleT > 3) sound.say('m_tap'); });
    }
  }
  if (M.sleeping && Math.random() < dt * 0.7) {
    const c = pick(M.cast), p = placeOf(c);
    fx.add({ type: 'z', x: p.x + p.a * 0.28, y: p.y - p.a * 0.95, vy: -L.S * 0.05, size: Math.max(16, p.a * 0.13), life: 2.4 });
  }
  if (M.state === 'sleep') sound.tickAmbience(dt, true);
}

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */

// The hall itself never moves, so it is painted once per show.
function paintHall() {
  layer.width = canvas.width;
  layer.height = canvas.height;
  const c = layer.getContext('2d');
  const { W, H, S, front } = L;
  const P = M.hall;
  c.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, H * 0.8);
  g.addColorStop(0, P.wall);
  g.addColorStop(1, P.low);
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = P.stripe;
  const sw = S * 0.11;
  c.globalAlpha = 0.6;
  for (let x = (W / 2) % (sw * 2) - sw * 2.5; x < W; x += sw * 2) c.fillRect(x, 0, sw, H);
  c.globalAlpha = 1;
  // bunting under the sheet
  const flags = Math.round(W / (S * 0.105)), by = L.stageTop + S * 0.03, sag = S * (L.tall ? 0.1 : 0.03);
  const dip = (u) => by + sag * (1 - Math.abs(((u * 2) % 1) * 2 - 1) ** 2);
  c.strokeStyle = P.fold;
  c.lineWidth = Math.max(1.5, S * 0.005);
  c.beginPath();
  for (let i = 0; i <= 60; i++) c.lineTo((i / 60) * W, dip(i / 60));
  c.stroke();
  for (let i = 0; i < flags; i++) {
    const u = (i + 0.5) / flags, x = u * W, y = dip(u), q = S * 0.032;
    c.fillStyle = [P.drape, P.trim, '#FFFBF2'][i % 3];
    c.beginPath(); c.moveTo(x - q, y - 1); c.lineTo(x + q, y - 1); c.lineTo(x, y + q * 1.7); c.fill();
  }
  const ps = places(M.cast.length || 3);
  const floor = Math.min(...ps.map((p) => p.y - p.a * 0.2));
  c.fillStyle = P.wood;
  c.fillRect(0, floor, W, H);
  c.strokeStyle = P.plank;
  c.globalAlpha = 0.4;
  c.lineWidth = Math.max(1.5, S * 0.004);
  c.beginPath();
  for (let i = -9; i <= 9; i++) { c.moveTo(W / 2 + i * W * 0.085, floor); c.lineTo(W / 2 + i * W * 0.17, H); }
  c.stroke();
  c.globalAlpha = 1;
  c.fillStyle = P.plank;
  c.fillRect(0, floor, W, Math.max(3, S * 0.012));
  c.fillStyle = P.fold; // the stage's edge, in front of the audience
  c.fillRect(0, front + L.fanR * 0.32, W, H);
  c.fillStyle = P.trim;
  c.fillRect(0, front + L.fanR * 0.32, W, Math.max(4, S * 0.014));
  painted = `${M.show}|${W}|${H}`;
}

function drawDrapes() {
  const { W, H, S, front } = L;
  const P = M.hall;
  const k = easeInOutSine(M.curtain);
  const w = lerp(Math.min(S * 0.075, W * 0.05), W / 2 + 6, k);
  const bottom = lerp(front + L.fanR * 0.2, front + L.fanR * 0.32, k);
  const folds = 6;
  for (const s of [0, 1]) {
    ctx.save();
    if (s) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    ctx.fillStyle = P.drape;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.quadraticCurveTo(w * (1 + 0.02 * Math.sin(M.t * 1.3)), H * 0.5, w * lerp(0.75, 1, k), bottom);
    ctx.lineTo(0, bottom);
    ctx.fill();
    ctx.fillStyle = P.fold;
    ctx.globalAlpha = 0.55;
    for (let i = 0; i < folds; i++) {
      const x = (w * (i + 0.62)) / folds, fw = (w / folds) * 0.34, q = lerp(0.75, 1, k);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + fw, 0); ctx.lineTo((x + fw) * q, bottom); ctx.lineTo(x * q, bottom); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = P.trim;
    ctx.fillRect(0, bottom - Math.max(4, S * 0.014), w * lerp(0.75, 1, k), Math.max(4, S * 0.014));
    ctx.restore();
  }
}

function drawBeams(ps) {
  const lead = M.state === 'chorus' && M.now >= 0 ? M.sung[M.now].who : M.state === 'play' && M.idleT > 1.2 ? suggested() : null;
  M.cast.forEach((c, i) => {
    const p = ps[i];
    c.lit = (c.lit || 0) + ((c === lead || c.hop < 0.5 ? 1 : 0) - (c.lit || 0)) * 0.18;
    if (c.lit < 0.03 || M.state === 'sleep') return;
    ctx.globalAlpha = c.lit * (M.state === 'chorus' ? 0.34 : 0.42);
    ctx.fillStyle = M.hall.beam;
    const x0 = lerp(L.W / 2, p.x, 0.6);
    ctx.beginPath();
    ctx.moveTo(x0 - p.a * 0.06, 0); ctx.lineTo(x0 + p.a * 0.06, 0);
    ctx.lineTo(p.x + p.a * 0.44, p.y); ctx.ellipse(p.x, p.y, p.a * 0.44, p.a * 0.09, 0, 0, Math.PI); ctx.closePath();
    ctx.fill();
  });
  ctx.globalAlpha = 1;
}

function drawSinger(c, p) {
  const { a } = p;
  const k = c.hop < 0.45 ? Math.sin((c.hop / 0.45) * Math.PI) : 0;
  const swing = M.state === 'chorus' ? Math.sin((M.beatT / M.song.beat) * Math.PI + c.ph * 0.2) * 0.07 : 0;
  const bow = c.bow < 1.3 ? Math.sin((c.bow / 1.3) * Math.PI) : 0;
  const m = c.mouthT < c.mouthD ? Math.min(1, Math.sin((c.mouthT / c.mouthD) * Math.PI) * 1.5) : 0;
  const breathe = Math.sin(M.t * 2 + c.ph) * 0.008;
  ctx.fillStyle = 'rgba(70,40,20,.16)';
  ctx.beginPath(); ctx.ellipse(p.x, p.y, a * 0.3 * (1 - k * 0.2), a * 0.045, 0, 0, TAU); ctx.fill();
  ctx.save();
  ctx.translate(p.x, p.y - k * a * 0.1);
  ctx.rotate(swing * 0.6);
  ctx.scale(a * (1 + m * 0.02), a * (1 + breathe + m * 0.03 - bow * 0.16));
  drawAnimal(ctx, c.kind, {
    acc: c.nap < 0.4, mouth: m, tilt: swing + bow * 0.12 + c.nap * 0.1,
    happy: c.nap < 0.4 && (M.state === 'bow' || (M.state === 'chorus' && m > 0)),
    blink: c.blinkT < 0.13 || c.nap > 0.5,
  });
  if (c.nap > 0.4) {
    ctx.translate(0, -0.38); ctx.rotate(swing + c.nap * 0.1); ctx.translate(0, 0.38);
    drawNightcap(ctx, c.cap, easeOutBack(clamp((c.nap - 0.4) / 0.4, 0, 1)));
  }
  ctx.restore();
}

function drawSheet() {
  const { W, r, top, barH, step, tall } = L;
  const n = M.song.notes.length;
  if (M.state === 'sleep' || !M.notesIn) return;
  const count = tall ? Math.max(M.song.row, n - M.song.row) : n;
  const w = Math.min(step * count + r * 1.4, L.x1 - L.x0 + r);
  ctx.globalAlpha = 0.94;
  ctx.fillStyle = '#FFFBF2';
  Art.roundRect(ctx, W / 2 - w / 2, top, w, barH, Math.min(barH * 0.3, r * 1.6));
  ctx.fill();
  ctx.globalAlpha = 1;
  const flying = new Set(M.flying.map((f) => f.i));
  for (let i = 0; i < Math.min(n, M.notesIn); i++) {
    const p = notePos(i);
    const got = M.sung[i];
    if (!got || flying.has(i)) {
      const isNext = M.state === 'play' && i === M.sung.length;
      const beat = isNext ? 0.5 + 0.5 * Math.sin(M.t * 5) : 0;
      ctx.fillStyle = isNext ? '#FFE9AE' : '#EDE6DA';
      ctx.beginPath(); ctx.arc(p.x, p.y, r * (0.92 + beat * 0.12), 0, TAU); ctx.fill();
      Art.drawNote(ctx, p.x, p.y, r * 0.8, isNext ? '#E0A018' : '#BDB3A4');
      continue;
    }
    const age = M.t - got.t - 0.4;
    const on = M.state === 'chorus' && i === M.now;
    const sc = r * (1 + (age < 0.35 ? Math.sin(clamp(age / 0.35, 0, 1) * Math.PI) * 0.3 : 0) + (on ? 0.32 : 0));
    ctx.fillStyle = COLOR[got.who.kind];
    ctx.globalAlpha = M.state === 'chorus' && i > M.now ? 0.55 : 1;
    ctx.beginPath(); ctx.arc(p.x, p.y, sc, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(p.x, p.y + sc * 1.36);
    ctx.scale(sc * 2.15, sc * 2.15);
    drawHead(ctx, got.who.kind, { mouth: on ? 1 : 0, happy: M.state === 'bow' });
    ctx.restore();
  }
}

function drawFlying() {
  for (const f of M.flying) {
    const p = notePos(f.i), k = easeOutCubic(f.t);
    Art.drawNote(ctx, lerp(f.x, p.x, k), lerp(f.y, p.y, k) - Math.sin(k * Math.PI) * L.r, L.r * lerp(1.7, 1, k), f.color);
  }
}

// Ducklings watching, seen from behind.
function drawFans() {
  const { H, safe, fanR } = L;
  for (const f of M.fans) {
    const R = fanR * f.s;
    const jump = f.hop < 0.4 ? Math.sin((f.hop / 0.4) * Math.PI) * R * 0.45 : 0;
    const y = H - safe.bottom * 0.6 - R * 0.82 - jump + Math.sin(M.t * 1.6 + f.ph) * R * 0.03;
    ctx.fillStyle = '#F0B93C';
    const flap = jump / R;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(f.x + s * R * (0.82 + flap * 0.2), y + R * (1.02 - flap * 0.5), R * 0.2, R * 0.42, -s * (0.35 + flap * 1.4), 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(f.x, y + R * 1.2, R * 0.86, R * 0.72, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FF9A45'; // the beak, just showing on the side they look to
    const look = Math.sin(M.t * 0.5 + f.ph * 2) > 0 ? 1 : -1;
    ctx.beginPath(); ctx.ellipse(f.x + look * R * 0.68, y + R * 0.08, R * 0.2, R * 0.1, look * 0.15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFD94A';
    ctx.beginPath(); ctx.ellipse(f.x, y + R * 1.12, R * 0.8, R * 0.66, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#F0B93C';
    ctx.beginPath(); ctx.arc(f.x, y + R * 0.06, R * 0.66, 0, TAU); ctx.fill();
    ctx.fillStyle = '#FFE06A';
    ctx.beginPath(); ctx.arc(f.x, y, R * 0.66, 0, TAU); ctx.fill();
    for (const q of [-0.6, 0, 0.6]) { ctx.beginPath(); ctx.ellipse(f.x + q * R * 0.16, y - R * 0.7, R * 0.055, R * 0.17, q, 0, TAU); ctx.fill(); }
  }
}

function drawHand(ps) {
  if (M.state !== 'play') return;
  const wait = M.show === 0 && !M.sung.length ? 0.2 : 2.5;
  const show = clamp((Math.min(M.idleT, M.stepT) - wait) / 0.35, 0, 1);
  if (show <= 0) return;
  const p = ps[M.cast.indexOf(suggested())];
  const size = clamp(p.a * 1.1, 150, 290);
  Art.drawPointer(ctx, Math.min(p.x + p.a * 0.06, L.W - size * 0.34), p.y - p.a * 0.3, size, M.stepT, show);
}

function render() {
  if (painted !== `${M.show}|${L.W}|${L.H}`) paintHall();
  ctx.drawImage(layer, 0, 0, L.W, L.H);
  const ps = places(M.cast.length || 3);
  if (M.curtain < 1) {
    drawBeams(ps);
    if (M.dark > 0.01) { ctx.fillStyle = `rgba(30,26,70,${M.dark * 0.45})`; ctx.fillRect(0, 0, L.W, L.H); }
    M.cast.forEach((c, i) => drawSinger(c, ps[i]));
  }
  drawDrapes();
  if (M.state === 'sleep') { ctx.fillStyle = `rgba(24,22,64,${M.dark * 0.35})`; ctx.fillRect(0, 0, L.W, L.H); }
  drawFans();
  drawSheet();
  drawFlying();
  fx.draw(ctx, 'air', L.S, '#FFFFFF');
  drawHand(ps);
}

export const bandGame = {
  M,
  get L() { return L; },
  get sleeping() { return M.sleeping; },
  sleepText: '音樂會結束囉，小動物睡覺了，明天再來唱歌 🌙',
  places: () => places(M.cast.length), // for tests
  resize, update, render, start, reset, goSleep, tap,
  drag() {},
  // Play time is up: finish this song first, or stop anyway after two more minutes.
  timeUp(over) {
    M.sleepPending = true;
    if (over > 120 && M.state === 'play') goSleep();
  },
  extendTime() { M.sleepPending = false; },
};
