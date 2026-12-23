/**
 * 鴨鴨樂園 — gentle tap games for 3-year-olds.
 *
 * This file is the shell: game menu, input, parent panel, play-time limit and
 * the frame loop. Each game (duck.js, bath.js, town.js, band.js, train.js,
 * meal.js) is an object with
 *   resize(W, H, safe) update(dt) render() start() reset() goSleep()
 *   tap(x, y) drag(x, y) timeUp(overSec) extendTime() sleeping sleepText
 *
 * Single Canvas 2D stage, no images, no dependencies.
 */

import * as Art from './draw.js';
import { drawAnimal, drawFoam, drawNightcap, drawPaws } from './animals.js';
import { canvas, ctx, sound, settings, saveSettings } from './app.js';
import { duckGame } from './duck.js';
import { bathGame } from './bath.js';
import { townGame } from './town.js';
import { bandGame } from './band.js';
import { trainGame } from './train.js';
import { mealGame } from './meal.js';
import { drawFood } from './foods.js';
import { LIVERY, ENGINE_W, FLOOR, drawEngine, drawCar } from './trainart.js';

export const APP_VERSION = 'v20.0';

const $ = (id) => document.getElementById(id);

const GAMES = { duck: duckGame, bath: bathGame, town: townGame, band: bandGame, train: trainGame, meal: mealGame }; // by card

let game = duckGame; // the pond doubles as the menu's backdrop
let playing = false;
let playSec = 0;
let dpr = 1;
let paused = false;

/* ------------------------------------------------------------------ */
/* Switching games                                                     */
/* ------------------------------------------------------------------ */

function play(next) {
  sound.unlock();
  $('title').classList.add('hide');
  $('home').hidden = false;
  if (game !== next) { game.reset(); game = next; }
  playing = true;
  game.start();
}

function toMenu() {
  sound.hush();
  sound.pop(3);
  game.reset();
  duckGame.reset();
  game = duckGame;
  playing = false;
  $('home').hidden = true;
  $('title').classList.remove('hide');
  setTimeout(() => { if (!playing) sound.say('menu'); }, 450);
}

for (const [name, g] of Object.entries(GAMES)) $(`card-${name}`).addEventListener('click', () => { if (!playing) play(g); });
$('home').addEventListener('click', () => { if (playing) toMenu(); });

/* ------------------------------------------------------------------ */
/* Menu pictures                                                       */
/* ------------------------------------------------------------------ */

function picture(id, draw) {
  const cv = $(id);
  const w = 480, h = 300;
  cv.width = w;
  cv.height = h;
  draw(cv.getContext('2d'), w, h);
}

picture('pic-duck', (c, w, h) => {
  const P = Art.PALETTES[0];
  const L = { W: w, H: h, S: h, horizonY: h * 0.36, waterTop: h * 0.41, laneY: h * 0.9, sunR: h * 0.1 };
  Art.drawBackground(c, L, P, 0, Art.makeScenery(L), { t: 9 });
  const duck = (x, y, d, o) => {
    Art.drawDuck(c, x, y, d, { body: P.duck, shade: P.duckShade, beak: P.beak, eye: P.eye, cheek: P.cheek, tuft: true, facing: 1, ...o });
    Art.drawWaterline(c, x, y, d, P, 0, 0);
  };
  duck(w * 0.3, h * 0.72, h * 0.36, { facing: -1 });
  c.save();
  c.translate(w * 0.38, h * 0.86);
  c.scale(h * 0.66, h * 0.66);
  Art.drawCover(c, { type: 'reeds', shape: Art.makeShape('reeds', 5), open: 0.1 }, P, 0);
  c.restore();
  duck(w * 0.75, h * 0.88, h * 0.56, { body: P.mom, shade: P.momShade, tuft: false, mom: true, ribbon: P.ribbon });
});

picture('pic-bath', (c, w, h) => {
  c.fillStyle = '#C4E9E4';
  c.fillRect(0, 0, w, h);
  c.strokeStyle = '#E3F7F3';
  c.lineWidth = 4;
  c.beginPath();
  for (let x = 0; x <= w; x += 60) { c.moveTo(x, 0); c.lineTo(x, h); }
  for (let y = 30; y <= h; y += 60) { c.moveTo(0, y); c.lineTo(w, y); }
  c.stroke();
  const a = h * 0.92, x = w / 2, y = h * 0.98;
  c.save();
  c.translate(x, y);
  c.scale(a, a);
  drawAnimal(c, 'pig', { happy: true, mouth: 0.6 });
  drawFoam(c, 0, -0.93, 0.13, 1);
  drawFoam(c, 0.27, -0.7, 0.07, 1);
  c.restore();
  c.fillStyle = '#F58F7C';
  c.beginPath();
  c.moveTo(w * 0.12, h * 0.72);
  c.quadraticCurveTo(w * 0.15, h * 1.02, w * 0.3, h * 1.1);
  c.lineTo(w * 0.7, h * 1.1);
  c.quadraticCurveTo(w * 0.85, h * 1.02, w * 0.88, h * 0.72);
  c.fill();
  c.strokeStyle = '#FFF6EA';
  c.lineCap = 'round';
  c.lineWidth = h * 0.06;
  c.beginPath(); c.moveTo(w * 0.11, h * 0.73); c.lineTo(w * 0.89, h * 0.73); c.stroke();
  c.save();
  c.translate(x, y);
  c.scale(a, a);
  drawPaws(c, 'pig', -0.27);
  c.restore();
  for (const [u, v, r] of [[0.13, 0.32, 0.085], [0.24, 0.13, 0.05], [0.86, 0.24, 0.075], [0.76, 0.1, 0.045], [0.92, 0.52, 0.045]]) {
    c.globalAlpha = 0.4; c.fillStyle = '#FFFFFF';
    c.beginPath(); c.arc(u * w, v * h, r * h * 1.5, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 1; c.strokeStyle = '#FFFFFF'; c.lineWidth = 4; c.stroke();
  }
});

picture('pic-town', (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#2A3470');
  sky.addColorStop(1, '#8583C2');
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  const dot = (x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  c.globalAlpha = 0.18; dot(w * 0.84, h * 0.24, h * 0.23, '#FFF3C9'); c.globalAlpha = 1;
  dot(w * 0.84, h * 0.24, h * 0.15, '#FFF1C2');
  c.fillStyle = '#FFE58A';
  for (const [x, y, s] of [[0.09, 0.2, 0.05], [0.66, 0.12, 0.04], [0.93, 0.55, 0.035], [0.06, 0.52, 0.03]]) Art.drawSparkle(c, w * x, h * y, h * s * 1.6);
  // one big window, somebody fast asleep in it
  c.fillStyle = '#C9706C';
  c.beginPath(); c.moveTo(w * 0.13, h * 0.42); c.quadraticCurveTo(w * 0.42, -h * 0.16, w * 0.71, h * 0.42); c.fill();
  c.fillStyle = '#F3CDB4';
  c.fillRect(w * 0.18, h * 0.38, w * 0.48, h * 0.7);
  const x = w * 0.42, y = h * 0.6, s = h * 0.66;
  c.fillStyle = '#FFE08A';
  Art.roundRect(c, x - s / 2, y - s / 2, s, s, s * 0.3); c.fill();
  c.save();
  Art.roundRect(c, x - s / 2, y - s / 2, s, s, s * 0.3); c.clip();
  c.translate(x, y + s * 0.62);
  c.scale(s * 0.98, s * 0.98);
  drawAnimal(c, 'bear', { blink: true, inTub: true });
  drawNightcap(c, '#7FA8E0');
  c.restore();
  c.strokeStyle = '#FFFBF2';
  c.lineWidth = 12;
  Art.roundRect(c, x - s / 2, y - s / 2, s, s, s * 0.3); c.stroke();
  c.fillStyle = '#FFFFFF';
  c.font = `800 ${h * 0.17}px system-ui, sans-serif`;
  c.fillText('z', w * 0.72, h * 0.62);
  c.font = `800 ${h * 0.12}px system-ui, sans-serif`;
  c.fillText('z', w * 0.8, h * 0.5);
});

picture('pic-band', (c, w, h) => {
  c.fillStyle = '#FFE0B0';
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#FFF1D2';
  c.beginPath(); c.moveTo(w * 0.36, -h * 0.1); c.lineTo(w * 0.64, -h * 0.1); c.lineTo(w * 0.95, h); c.lineTo(w * 0.05, h); c.fill();
  c.fillStyle = '#E0A872';
  c.fillRect(0, h * 0.84, w, h);
  for (const [kind, x, y, a, o] of [['cat', 0.27, 0.99, 0.72, { mouth: 0.9, happy: true, tilt: -0.1 }], ['duck', 0.75, 0.99, 0.68, { mouth: 1, happy: true, tilt: 0.1 }], ['cow', 0.51, 1.07, 0.86, { mouth: 1 }]]) {
    c.save();
    c.translate(w * x, h * y);
    c.scale(h * a, h * a);
    drawAnimal(c, kind, { acc: true, ...o });
    c.restore();
  }
  c.fillStyle = '#E8746A';
  for (const s of [0, 1]) {
    c.save();
    if (s) { c.translate(w, 0); c.scale(-1, 1); }
    c.beginPath(); c.moveTo(0, 0); c.lineTo(w * 0.17, 0); c.quadraticCurveTo(w * 0.14, h * 0.6, w * 0.02, h * 0.8); c.lineTo(0, h * 0.8); c.fill();
    c.restore();
  }
  for (const [x, y, s, color] of [[0.24, 0.2, 0.1, '#5FA9D6'], [0.77, 0.22, 0.11, '#7CC66B'], [0.62, 0.1, 0.075, '#FF7E8B']]) Art.drawNote(c, w * x, h * y, h * s, color);
});

picture('pic-train', (c, w, h) => {
  const sky = c.createLinearGradient(0, 0, 0, h * 0.7);
  sky.addColorStop(0, '#9BDAF3');
  sky.addColorStop(1, '#EAF7E6');
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  const blob = (x, y, rx, ry, color) => { c.fillStyle = color; c.beginPath(); c.ellipse(w * x, h * y, w * rx, h * ry, 0, 0, Math.PI * 2); c.fill(); };
  blob(0.2, 0.84, 0.42, 0.42, '#B9DFB0');
  blob(0.82, 0.86, 0.46, 0.34, '#A4D69C');
  c.fillStyle = '#8CCB7D';
  c.fillRect(0, h * 0.78, w, h);
  c.fillStyle = '#A67C5B';
  for (let x = 6; x < w; x += 36) c.fillRect(x, h * 0.9, 18, h * 0.05);
  c.fillStyle = '#8A8798';
  c.fillRect(0, h * 0.885, w, h * 0.022);
  for (const [x, y, r] of [[0.75, 0.2, 0.05], [0.66, 0.12, 0.065], [0.55, 0.08, 0.075]]) blob(x, y, r, r * 1.5, '#FFFFFF');
  const q = w / 3.75;
  c.save();
  c.translate(w * 0.015, h * 0.89);
  c.scale(q, q);
  drawCar(c, LIVERY[0], { w: 1.98, down: 2, up: 0 }, 0, () => {
    for (const [kind, x] of [['rabbit', 0.52], ['dog', 1.46]]) {
      c.save();
      c.translate(x, -FLOOR);
      c.scale(1.24, 1.24);
      drawAnimal(c, kind, { acc: true, happy: true, inTub: true, mouth: 0.7 });
      c.restore();
    }
  });
  c.translate(3.66 - ENGINE_W, 0);
  drawEngine(c, LIVERY[0], {});
  c.restore();
});

picture('pic-meal', (c, w, h) => {
  c.fillStyle = '#FFEBC2';
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#FFE1A8';
  for (let x = 14; x < w; x += 56) c.fillRect(x, 0, 26, h);
  const at = (x, y, a, fn) => { c.save(); c.translate(w * x, h * y); c.scale(h * a, h * a); fn(); c.restore(); };
  at(0.3, 1.13, 0.98, () => drawAnimal(c, 'rabbit', { acc: true, happy: true, mouth: 1, inTub: true }));
  at(0.72, 1.13, 0.98, () => drawAnimal(c, 'bear', { acc: true, happy: true, mouth: 1, inTub: true }));
  c.fillStyle = '#FFFBF2';
  c.fillRect(0, h * 0.8, w, h);
  c.fillStyle = '#EF7F75';
  for (let x = 0; x < w; x += 48) c.fillRect(x, h * 0.88, 24, h);
  drawFood(c, 'carrot', w * 0.3, h * 0.745, h * 0.36);
  drawFood(c, 'honey', w * 0.72, h * 0.755, h * 0.32);
  at(0.3, 1.13, 0.98, () => drawPaws(c, 'rabbit', -0.36));
  at(0.72, 1.13, 0.98, () => drawPaws(c, 'bear', -0.36));
});

/* ------------------------------------------------------------------ */
/* Stage size                                                          */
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

function resize() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (!W || !H) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  const safe = readSafe();
  for (const g of Object.values(GAMES)) g.resize(W, H, safe);
  if (paused) render();
}

let resizeQueued = false;
const queueResize = () => {
  if (resizeQueued) return;
  resizeQueued = true;
  requestAnimationFrame(() => { resizeQueued = false; resize(); });
};
window.addEventListener('resize', queueResize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

const at = (e, fn) => {
  const r = canvas.getBoundingClientRect();
  fn(e.clientX - r.left, e.clientY - r.top);
};
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  sound.unlock();
  if (!paused) at(e, (x, y) => game.tap(x, y));
});
canvas.addEventListener('pointermove', (e) => {
  if (!paused && e.buttons) at(e, (x, y) => game.drag(x, y));
});
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
// iOS only unlocks Web Audio on touchend / click
window.addEventListener('touchend', () => sound.unlock(), { passive: true });
window.addEventListener('click', () => sound.unlock());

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
  const left = settings.limit > 0 ? Math.max(0, Math.ceil(settings.limit - playSec / 60)) : null;
  $('limit-left').textContent = left == null ? '不限制' : `已玩 ${Math.floor(playSec / 60)} 分鐘，剩下約 ${left} 分鐘`;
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
  for (const g of Object.values(GAMES)) g.extendTime();
  saveSettings();
  syncPanel();
});
$('btn-restart').addEventListener('click', () => {
  closePanel();
  playSec = 0;
  play(game);
});
$('btn-close').addEventListener('click', closePanel);
panel.addEventListener('pointerdown', (e) => { if (e.target === panel) closePanel(); });

/* ------------------------------------------------------------------ */
/* Lifecycle                                                           */
/* ------------------------------------------------------------------ */

function tickPlayTime(dt) {
  if (!playing) return;
  $('sleep-note').classList.toggle('show', game.sleeping);
  $('home').hidden = game.sleeping; // only a grown-up can start again
  if (game.sleeping) { $('sleep-text').textContent = game.sleepText; return; }
  playSec += dt;
  const over = playSec - settings.limit * 60;
  if (settings.limit > 0 && over >= 0) game.timeUp(over);
}

let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  if (paused) { last = now; return; }
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
  last = now;
  game.update(dt);
  tickPlayTime(dt);
  render();
}

function render() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  game.render();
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

resize();
requestAnimationFrame(frame);
if (window.__DUCK_TEST__) {
  window.__duck = {
    G: duckGame.G, B: bathGame.B, N: townGame.N, M: bandGame.M, T: trainGame.T, F: mealGame.F, sound, play, toMenu, duckGame, bathGame, townGame, bandGame, trainGame, mealGame,
    goSleep: () => game.goSleep(), setPlaySec: (s) => { playSec = s; },
    get L() { return game.L; },
  };
}

if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => { try { reg.update(); } catch { /* ignore */ } }).catch(() => {});
  });
}
