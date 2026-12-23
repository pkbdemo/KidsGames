// Sound effects are synthesised live with Web Audio (no files). The only recordings are
// six short animal calls for the concert (./sounds/, see tools/build_animals.py).
// The spoken lines are short pre-rendered neural-voice MP3 clips in ./voice/
// (see tools/build_voice.py). They are decoded on demand through a
// single-threaded queue into a small LRU cache, never all at once, to keep
// memory low on phones. If a clip can't load, the system speech engine
// reads the same line instead.

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

export const VOICE_LINES = {
  n1: '一隻小鴨！', n2: '兩隻小鴨！', n3: '三隻小鴨！', n4: '四隻小鴨！', n5: '五隻小鴨！',
  start: '一起來找小鴨吧！',
  hide: '小鴨躲起來了，點一點小尾巴！', tail: '點一點小尾巴！', last: '還有一隻小鴨！',
  seek2: '小鴨在哪裡呢？',
  done1: '全部找到了！好棒！', done2: '哇！小鴨都回來了！', done3: '找到全部的小鴨了！',
  night: '晚安，小鴨要睡覺囉。',
  // 動物洗澎澎
  b_start: '一起來幫動物洗澎澎！',
  b_dog: '小狗來洗澎澎囉！', b_cat: '小貓來洗澎澎囉！', b_pig: '小豬來洗澎澎囉！',
  b_cow: '小牛來洗澎澎囉！', b_sheep: '小羊來洗澎澎囉！',
  b_scrub: '點一點泥巴，搓搓搓！', b_tickle: '哈哈，好癢喔！',
  b_rinse: '點一點泡泡，沖沖水！', b_dry: '點一點水珠，擦一擦！',
  b_last: '還有一個！',
  b_clean1: '洗乾淨了，香噴噴！', b_clean2: '哇！好乾淨喔！',
  b_all: '大家都洗乾淨了，好棒！',
  b_night: '晚安，小動物要睡覺囉。',
  s_dog: '小狗，汪汪汪！', s_cat: '小貓，喵喵喵！', s_pig: '小豬，齁齁齁！',
  s_cow: '小牛，哞哞哞！', s_sheep: '小羊，咩——咩——！',
  // 晚安小鎮
  t_start: '天黑了，要睡覺囉。', t_tap: '點一點窗戶，關燈囉。', t_last: '還有一盞燈。',
  t_dog: '小狗，晚安。', t_cat: '小貓，晚安。', t_pig: '小豬，晚安。', t_cow: '小牛，晚安。',
  t_sheep: '小羊，晚安。', t_duck: '小鴨，晚安。', t_rabbit: '小兔，晚安。', t_bear: '小熊，晚安。',
  t_shh: '噓，睡著了。', t_done: '大家都睡著了。', t_next: '還有朋友沒睡喔。',
  t_all: '整個小鎮都睡著了，晚安。',
  // 動物音樂會
  m_start: '動物音樂會，開始囉！', m_tap: '點一點小動物，一起唱歌！', m_last: '還有一個音符！',
  m_star: '來唱，小星星！', m_tiger: '來唱，兩隻老虎！', m_farm: '來唱，王老先生有塊地！', m_bee: '來唱，小蜜蜂！',
  m_all: '大家一起唱！', m_done1: '唱得真好聽！', m_done2: '好棒喔，拍拍手！', m_next: '再唱一首吧！',
  m_night: '音樂會結束囉，晚安。',
  // 小火車接朋友
  r_start: '小火車來囉！', r_tap: '點一點小動物，請牠上車！', r_last: '還有一位朋友！',
  r_go: '大家坐好囉，點火車出發！', r_tunnel: '過山洞囉！', r_park: '遊樂園到囉！',
  r_sea: '海邊到囉！', r_snow: '雪山到囉！', r_off: '點一點小動物，請牠下車！',
  r_fun1: '大家玩得好開心！', r_fun2: '謝謝你，小火車！', r_next: '再去接朋友吧！',
  r_night: '小火車休息囉，晚安。', r_dog: '小狗上車！', r_cat: '小貓上車！',
  r_pig: '小豬上車！', r_cow: '小牛上車！', r_sheep: '小羊上車！',
  r_rabbit: '小兔上車！', r_bear: '小熊上車！',
  // 動物肚子餓
  h_start: '肚子咕嚕咕嚕，要吃飯囉！', h_morning: '早餐時間到囉！', h_noon: '午餐時間到囉！',
  h_evening: '晚餐時間到囉！', h_tap: '點一點食物，送給小動物吃！', h_last: '還有一位喔！',
  h_wipe: '吃飽飽，幫大家擦擦嘴！', h_wtap: '點一點小動物，擦擦嘴！', h_full1: '好飽，好滿足！',
  h_full2: '謝謝你，真好吃！', h_night: '大家吃飽飽，晚安。', h_dog1: '小狗吃骨頭！',
  h_dog2: '小狗吃香腸！', h_cat1: '小貓吃小魚！', h_cat2: '小貓吃蝦子！',
  h_pig1: '小豬吃玉米！', h_pig2: '小豬吃地瓜！', h_cow1: '小牛吃青草！',
  h_cow2: '小牛吃南瓜！', h_sheep1: '小羊吃青菜！', h_sheep2: '小羊吃蘋果！',
  h_duck1: '小鴨吃豌豆！', h_duck2: '小鴨吃西瓜！', h_rabbit1: '小兔吃紅蘿蔔！',
  h_rabbit2: '小兔吃草莓！', h_bear1: '小熊吃蜂蜜！', h_bear2: '小熊吃藍莓！',
  menu: '想玩哪一個呢？',
};
const VOICE_CACHE_MAX = 12;

// How the concert's animals follow a tune ("do" = C, semitones). The cat and the
// cow have a clear pitch (hz) and hit every note, in whichever octave is nearest.
// Barks and quacks have none: they only lean along with the melody, because real
// calls stop sounding like the animal when they are bent too far.
const DO = 261.63;
const SINGERS = {
  cat: { hz: 563, vol: 0.4 },
  cow: { hz: 196, vol: 0.62 },
  sheep: { follow: 0.5, lean: -1, vol: 0.44 },
  dog: { follow: 0.5, lean: -1, vol: 0.5 },
  duck: { follow: 0.5, lean: 1, vol: 0.5 },
  pig: { follow: 0.3, lean: 4, vol: 0.52 },
};

// Network first, but lines load one after another, so a request that hangs would
// silence all the lines behind it: after 1.5 s use the copy saved for offline play.
async function fetchSaved(url) {
  const net = fetch(url);
  const saved = new Promise((ok) => setTimeout(ok, 1500)).then(() => caches.match(url)).catch(() => null);
  const first = await Promise.race([net, saved]);
  return first && first.ok ? first : net;
}

export class Sound {
  constructor() {
    this.ctx = null;
    this.sfxOn = true;
    this.ambOn = true;
    this.voiceOn = true;
    this.voices = [];
    this.voice = null;
    this.nextAmb = 3;
    this.clipCache = new Map(); // key -> AudioBuffer, insertion order = LRU order
    this.clipPending = new Map();
    this.clipQueue = Promise.resolve();
    this.calls = new Map(); // animal -> { buf, from }
    this.singing = new Map(); // animal -> gain of the call it is making
    this.clipSrc = null;
    this.sayToken = 0;
    if ('speechSynthesis' in window) {
      this._loadVoices();
      try { window.speechSynthesis.addEventListener('voiceschanged', () => this._loadVoices()); } catch { /* old Safari */ }
    }
  }

  /* ---------- lifecycle ---------- */

  unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!this.ctx) {
      const c = new AC();
      this.ctx = c;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 4;
      this.master = c.createGain();
      this.master.gain.value = 0.85;
      this.sfx = c.createGain();
      this.sfx.gain.value = this.sfxOn ? 1 : 0;
      this.amb = c.createGain();
      this.amb.gain.value = this.ambOn ? 1 : 0;
      // sfx + ambience go through a ducker that dips while the voice talks
      this.duck = c.createGain();
      this.voiceBus = c.createGain();
      this.voiceBus.gain.value = 1.1;
      this.sfx.connect(this.duck);
      this.amb.connect(this.duck);
      this.duck.connect(this.master);
      this.voiceBus.connect(this.master);
      this.master.connect(comp);
      comp.connect(c.destination);
      const len = Math.floor(c.sampleRate * 1.5);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
      this._startWaterBed();
    }
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  suspend() {
    this.hush();
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
  }

  resume() {
    if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  setSfx(on) { this.sfxOn = on; if (this.sfx) this.sfx.gain.value = on ? 1 : 0; }
  setAmb(on) { this.ambOn = on; if (this.amb) this.amb.gain.value = on ? 1 : 0; }
  setVoice(on) {
    this.voiceOn = on;
    if (!on) this.hush();
  }

  get _ready() { return this.ctx && this.ctx.state === 'running'; }
  get now() { return this.ctx.currentTime; }

  /* ---------- building blocks ---------- */

  _tone(freq, t, { type = 'sine', dur = 0.3, vol = 0.2, attack = 0.005, from = 0, glide = 0.05, dest = this.sfx, filter = null } = {}) {
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = type;
    if (from) {
      o.frequency.setValueAtTime(from, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + glide);
    } else {
      o.frequency.setValueAtTime(freq, t);
    }
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o;
    if (filter) {
      const f = c.createBiquadFilter();
      f.type = filter.type;
      f.frequency.value = filter.freq;
      f.Q.value = filter.q ?? 1;
      node.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }

  _noise(t, { dur = 0.2, vol = 0.2, type = 'bandpass', freq = 1500, to = 0, q = 1, attack = 0.005, dest = this.sfx } = {}) {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.05);
  }

  // Soft marimba-like note
  _pluck(freq, t, vol = 0.2, dur = 0.55, dest = this.sfx) {
    this._tone(freq, t, { vol, dur, attack: 0.004, dest });
    this._tone(freq * 4, t, { vol: vol * 0.18, dur: dur * 0.25, attack: 0.002, dest });
  }

  _startWaterBed() {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 420;
    const g = c.createGain();
    g.gain.value = 0.045;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.13;
    const lfoGain = c.createGain();
    lfoGain.gain.value = 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(g.gain);
    src.connect(f);
    f.connect(g);
    g.connect(this.amb);
    src.start();
    lfo.start();
  }

  /* ---------- game sounds ---------- */

  peep(pitch = 1, vol = 1) {
    if (!this._ready) return;
    const t = this.now;
    for (let k = 0; k < 2; k++) {
      const tt = t + k * 0.13;
      const o = this.ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(2300 * pitch, tt);
      o.frequency.linearRampToValueAtTime(3150 * pitch, tt + 0.05);
      o.frequency.linearRampToValueAtTime(2650 * pitch, tt + 0.1);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.exponentialRampToValueAtTime(0.16 * vol, tt + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.11);
      o.connect(g);
      g.connect(this.sfx);
      o.start(tt);
      o.stop(tt + 0.14);
    }
  }

  quack(times = 2) {
    if (!this._ready) return;
    const t = this.now;
    for (let k = 0; k < times; k++) {
      const tt = t + k * 0.22;
      for (const [type, mul, v] of [['sawtooth', 1, 0.22], ['square', 1.006, 0.1]]) {
        const o = this.ctx.createOscillator();
        o.type = type;
        o.frequency.setValueAtTime(300 * mul, tt);
        o.frequency.exponentialRampToValueAtTime(185 * mul, tt + 0.16);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1150;
        bp.Q.value = 2.5;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, tt);
        g.gain.exponentialRampToValueAtTime(v, tt + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.18);
        o.connect(bp);
        bp.connect(g);
        g.connect(this.sfx);
        o.start(tt);
        o.stop(tt + 0.2);
      }
    }
  }

  ribbit() {
    if (!this._ready) return;
    const t = this.now;
    for (const [start, f] of [[0, 140], [0.2, 175]]) {
      for (let j = 0; j < 4; j++) {
        this._tone(f, t + start + j * 0.032, { type: 'square', vol: 0.12, dur: 0.03, filter: { type: 'lowpass', freq: 850 } });
      }
    }
  }

  plop(note = 2, vol = 1) {
    if (!this._ready) return;
    const f = PENTA[Math.max(0, Math.min(PENTA.length - 1, note))] * 0.5;
    const t = this.now;
    this._tone(f, t, { from: f * 0.55, glide: 0.06, vol: 0.28 * vol, dur: 0.32 });
    this._tone(f * 2.01, t, { vol: 0.05 * vol, dur: 0.14 });
  }

  splash(vol = 1) {
    if (!this._ready) return;
    const t = this.now;
    this._noise(t, { freq: 2200, to: 500, q: 0.8, vol: 0.22 * vol, dur: 0.42 });
    this._tone(330, t, { from: 160, glide: 0.07, vol: 0.18 * vol, dur: 0.25 });
  }

  rustle() {
    if (!this._ready) return;
    const t = this.now;
    for (let i = 0; i < 3; i++) {
      this._noise(t + i * 0.055 + Math.random() * 0.02, { type: 'highpass', freq: 2600, vol: 0.09, dur: 0.07 });
    }
  }

  knock() {
    if (!this._ready) return;
    const t = this.now;
    this._tone(170, t, { from: 230, glide: 0.04, vol: 0.28, dur: 0.16 });
    this._noise(t, { freq: 900, vol: 0.08, dur: 0.05 });
  }

  pop(i = 0) {
    if (!this._ready) return;
    const f = PENTA[i % 5] * 0.75;
    this._tone(f, this.now, { from: f * 0.6, glide: 0.05, vol: 0.13, dur: 0.14 });
  }

  sparkle() {
    if (!this._ready) return;
    const t = this.now;
    [5, 7, 8, 9].forEach((n, i) => this._tone(PENTA[n], t + i * 0.05, { vol: 0.07, dur: 0.28 }));
  }

  found(count) {
    if (!this._ready) return;
    const t = this.now;
    const base = Math.min(count + 1, PENTA.length - 3);
    this._pluck(PENTA[base], t, 0.2);
    this._pluck(PENTA[base + 2], t + 0.09, 0.2);
  }

  chime(note) {
    if (!this._ready) return;
    this._pluck(PENTA[Math.max(0, Math.min(PENTA.length - 1, note))], this.now, 0.12, 0.6);
  }

  fanfare() {
    if (!this._ready) return;
    const t = this.now;
    const seq = [0, 2, 3, 5, 4, 5];
    seq.forEach((n, i) => this._pluck(PENTA[n], t + i * 0.12, 0.2));
    const end = t + seq.length * 0.12 + 0.05;
    [5, 7, 8].forEach((n) => this._pluck(PENTA[n], end, 0.14, 1.1));
  }

  butterfly() {
    if (!this._ready) return;
    const t = this.now;
    this._tone(2400, t, { from: 1200, glide: 0.4, vol: 0.05, dur: 0.45 });
    [6, 8, 9].forEach((n, i) => this._tone(PENTA[n], t + 0.1 + i * 0.07, { vol: 0.05, dur: 0.25 }));
  }

  turtle() {
    if (!this._ready) return;
    const t = this.now;
    this._tone(220, t, { from: 300, glide: 0.08, vol: 0.2, dur: 0.22 });
    this._tone(294, t + 0.24, { from: 380, glide: 0.08, vol: 0.18, dur: 0.22 });
  }

  scrub() {
    if (!this._ready) return;
    const t = this.now;
    for (let i = 0; i < 4; i++) {
      const up = i % 2 === 0;
      this._noise(t + i * 0.11, { freq: up ? 1500 : 2300, to: up ? 2300 : 1500, q: 1.6, vol: 0.13, dur: 0.1, attack: 0.02 });
    }
    this._tone(980, t + 0.08, { from: 640, glide: 0.09, vol: 0.05, dur: 0.12 });
    this._tone(1180, t + 0.3, { from: 760, glide: 0.09, vol: 0.05, dur: 0.12 });
  }

  shower(dur = 1.2) {
    if (!this._ready) return;
    const t = this.now;
    this._noise(t, { type: 'highpass', freq: 1800, vol: 0.09, dur, attack: 0.08 });
    this._noise(t, { freq: 700, q: 0.6, vol: 0.1, dur, attack: 0.08 });
    for (let i = 0; i < 9; i++) {
      const f = 500 + Math.random() * 900;
      this._tone(f, t + 0.1 + (i / 9) * dur, { from: f * 0.6, glide: 0.04, vol: 0.045, dur: 0.09 });
    }
  }

  towel() {
    if (!this._ready) return;
    const t = this.now;
    for (let i = 0; i < 4; i++) this._noise(t + i * 0.13, { freq: 750 + (i % 2) * 350, q: 0.7, vol: 0.16, dur: 0.14, attack: 0.04 });
  }

  // rubber duck
  squeak() {
    if (!this._ready) return;
    const t = this.now;
    this._tone(1500, t, { type: 'triangle', from: 880, glide: 0.07, vol: 0.16, dur: 0.14 });
    this._tone(1020, t + 0.15, { type: 'triangle', from: 1480, glide: 0.09, vol: 0.13, dur: 0.14 });
  }

  // light switch
  click() {
    if (!this._ready) return;
    const t = this.now;
    this._noise(t, { freq: 2400, q: 2, vol: 0.12, dur: 0.03 });
    this._tone(420, t, { from: 620, glide: 0.03, vol: 0.09, dur: 0.07 });
  }

  // The town's lullaby, a few music-box notes at a time (i = 0..11).
  musicBox(i, delay = 0) {
    if (!this._ready) return;
    const phrase = [[2, 3, 4], [3, 2, 0], [1, 2, 3], [2, 1, 1], [2, 3, 4], [5, 4, 3], [2, 3, 1], [0, 1, 0], [4, 5, 4], [3, 2, 3], [2, 1, 2], [1, 0, 0]][i % 12];
    const t = this.now + delay;
    phrase.forEach((n, k) => {
      this._tone(PENTA[n], t + k * 0.36, { vol: 0.09, dur: 1.3, attack: 0.006 });
      this._tone(PENTA[n] * 3, t + k * 0.36, { vol: 0.012, dur: 0.4, attack: 0.004 });
    });
  }

  lullaby() {
    if (!this._ready) return;
    const t = this.now + 0.1;
    // original gentle pentatonic phrase
    const mel = [4, 2, 4, 2, 1, 2, 0, -1, 2, 4, 5, 4, 2, 1, 0];
    mel.forEach((n, i) => {
      if (n < 0) return;
      this._tone(PENTA[n] * 0.5, t + i * 0.48, { vol: 0.13, dur: 1.2, attack: 0.01 });
      this._tone(PENTA[n] * 1.5, t + i * 0.48, { vol: 0.02, dur: 0.5, attack: 0.01 });
    });
  }

  /* ---------- mealtime ---------- */

  // One crunchy bite.
  munch(i = 0) {
    if (!this._ready) return;
    const t = this.now;
    for (let k = 0; k < 3; k++) this._noise(t + k * 0.035, { freq: 1500 + ((i + k) % 3) * 500, q: 1.2, vol: 0.13 - k * 0.03, dur: 0.05, attack: 0.003 });
    this._tone(230 + (i % 3) * 25, t, { from: 330, glide: 0.05, vol: 0.09, dur: 0.1 });
  }

  // An empty tummy: glug-glug-glug.
  rumble() {
    if (!this._ready) return;
    const t = this.now;
    [150, 190, 135, 175, 120].forEach((f, i) => this._tone(f, t + i * 0.1, { from: f * 0.6, glide: 0.07, vol: 0.2, dur: 0.12, attack: 0.015 }));
  }

  /* ---------- the little train ---------- */

  // Steam whistle: a soft chord held for `dur` seconds.
  whistle(dur = 0.5, vol = 1) {
    if (!this._ready) return;
    const t = this.now;
    [523, 659, 784].forEach((f, i) => {
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(f * 0.94, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
      o.frequency.setValueAtTime(f, t + dur);
      o.frequency.exponentialRampToValueAtTime(f * 0.95, t + dur + 0.12);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime([0.1, 0.075, 0.06][i] * vol, t + 0.05);
      g.gain.setValueAtTime([0.1, 0.075, 0.06][i] * vol, t + dur);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.14);
      o.connect(g);
      g.connect(this.sfx);
      o.start(t);
      o.stop(t + dur + 0.2);
    });
    this._noise(t, { freq: 2600, q: 0.8, vol: 0.03 * vol, dur: dur + 0.1, attack: 0.05 });
  }

  // One puff of the engine; every fourth is stronger, and a tune trots along.
  chug(i, vol = 1) {
    if (!this._ready) return;
    const t = this.now;
    const strong = i % 4 === 0;
    this._noise(t, { freq: strong ? 480 : 760, q: 0.8, vol: (strong ? 0.2 : 0.11) * vol, dur: 0.13, attack: 0.012 });
    if (strong) this._tone(98, t, { from: 130, glide: 0.05, vol: 0.13 * vol, dur: 0.14 });
    const n = [0, -1, 2, 3, 4, -1, 3, 2, 1, -1, 2, 1, 0, -1, 2, -1][i % 16];
    if (n >= 0) this._pluck(PENTA[n], t, 0.075 * vol, 0.4);
  }

  steam(dur = 0.7) {
    if (this._ready) this._noise(this.now, { type: 'highpass', freq: 3000, to: 1800, vol: 0.075, dur, attack: 0.04 });
  }

  bell() {
    if (!this._ready) return;
    const t = this.now;
    for (const k of [0, 0.22]) for (const [f, v] of [[1319, 0.09], [2637, 0.03], [3520, 0.015]]) this._tone(f, t + k, { vol: v, dur: 0.7, attack: 0.003 });
  }

  /* ---------- the animal concert ---------- */

  // Real calls, loaded one by one through the same queue as the spoken lines.
  loadCalls(kinds) {
    if (!this.ctx) return;
    for (const kind of kinds) {
      if (this.calls.has(kind)) continue;
      this.calls.set(kind, null);
      this.clipQueue = this.clipQueue.then(async () => {
        const buf = await this._decode(`./sounds/${kind}.mp3`);
        const d = buf.getChannelData(0);
        let i = 0; // MP3 adds a little silence up front, which would drag behind the beat
        while (i < d.length && Math.abs(d[i]) < 0.02) i++;
        this.calls.set(kind, { buf, from: Math.max(0, i / buf.sampleRate - 0.004) });
      }).catch(() => { this.calls.delete(kind); });
    }
  }

  // An animal calls, or sings the note `semi` semitones above "do".
  call(kind, { semi = null, at = 0, vol = 1 } = {}) {
    const c = this._ready && this.calls.get(kind);
    if (!c) return;
    const s = SINGERS[kind];
    let shift = s.lean || 0;
    if (semi != null && s.hz) {
      shift = 12 * Math.log2(DO / s.hz) + semi;
      shift -= 12 * Math.ceil((shift - 5.5) / 12); // -6.5 .. 5.5
    } else if (semi != null) shift += (semi - 2) * s.follow;
    const t = Math.max(this.now, at);
    const before = this.singing.get(kind);
    if (before) before.gain.setTargetAtTime(0, t, 0.025); // one throat, one sound
    const src = this.ctx.createBufferSource();
    src.buffer = c.buf;
    src.playbackRate.value = 2 ** (shift / 12);
    const g = this.ctx.createGain();
    g.gain.value = s.vol * vol;
    src.connect(g);
    g.connect(this.sfx);
    src.start(t, c.from);
    src.onended = () => { g.disconnect(); if (this.singing.get(kind) === g) this.singing.delete(kind); };
    this.singing.set(kind, g);
  }

  // The marimba that carries the tune.
  tune(semi, at = 0, vol = 0.28) {
    if (this._ready) this._pluck(DO * 2 * 2 ** (semi / 12), Math.max(this.now, at), vol, 0.7);
  }

  bass(semi, at = 0) {
    if (this._ready) this._tone((DO / 2) * 2 ** (semi / 12), Math.max(this.now, at), { type: 'triangle', vol: 0.2, dur: 0.42, attack: 0.008 });
  }

  shaker(at = 0, vol = 0.05) {
    if (this._ready) this._noise(Math.max(this.now, at), { type: 'highpass', freq: 5200, vol, dur: 0.06 });
  }

  clap(at = 0, vol = 0.16) {
    if (this._ready) this._noise(Math.max(this.now, at), { freq: 1000 + Math.random() * 900, q: 1.3, vol, dur: 0.07, attack: 0.002 });
  }

  applause(dur = 2.4) {
    if (!this._ready) return;
    const t = this.now;
    const n = Math.round(dur * 24);
    for (let i = 0; i < n; i++) {
      const u = (i + Math.random()) / n;
      this.clap(t + u * dur, 0.11 * Math.min(1, u * 8) * (1 - u) ** 0.7 + 0.002);
    }
  }

  /* ---------- ambience (birds by day, crickets at night) ---------- */

  tickAmbience(dt, night) {
    if (!this._ready || !this.ambOn) return;
    this.nextAmb -= dt;
    if (this.nextAmb > 0) return;
    const t = this.now;
    if (night) {
      this.nextAmb = 0.8 + Math.random() * 1.6;
      for (let i = 0; i < 3; i++) this._tone(4300, t + i * 0.06, { vol: 0.018, dur: 0.035, dest: this.amb });
    } else {
      this.nextAmb = 4 + Math.random() * 6;
      const n = 3 + Math.floor(Math.random() * 3);
      const base = 2600 + Math.random() * 1200;
      for (let i = 0; i < n; i++) {
        const f = base * (1 + (i % 2) * 0.18);
        this._tone(f, t + i * 0.09, { from: f * 0.8, glide: 0.04, vol: 0.035, dur: 0.07, dest: this.amb });
      }
    }
  }

  /* ---------- voice clips ---------- */

  async _decode(url) {
    const res = await fetchSaved(url);
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    const data = await res.arrayBuffer();
    // callback form works on old Safari too
    return new Promise((ok, fail) => this.ctx.decodeAudioData(data, ok, fail));
  }

  _clip(key) {
    const hit = this.clipCache.get(key);
    if (hit) { // refresh LRU position
      this.clipCache.delete(key);
      this.clipCache.set(key, hit);
      return Promise.resolve(hit);
    }
    if (this.clipPending.has(key)) return this.clipPending.get(key);
    const job = this.clipQueue.then(async () => {
      const buf = await this._decode(`./voice/${key}.mp3`);
      this.clipCache.set(key, buf);
      while (this.clipCache.size > VOICE_CACHE_MAX) this.clipCache.delete(this.clipCache.keys().next().value);
      return buf;
    });
    this.clipPending.set(key, job);
    const done = () => this.clipPending.delete(key);
    job.then(done, done);
    this.clipQueue = job.catch(() => {});
    return job;
  }

  // Decode a few lines ahead of time (still one by one).
  preload(keys) {
    if (this.ctx) keys.forEach((k) => this._clip(k).catch(() => {}));
  }

  // Stop talking, e.g. when leaving a game.
  hush() {
    this.sayToken += 1;
    if (this.ctx) this._stopClip();
    this.stopSpeech();
  }

  _stopClip() {
    const src = this.clipSrc;
    this.clipSrc = null;
    if (src) { try { src.stop(); } catch { /* already stopped */ } }
    if (this.duck) {
      const t = this.now;
      this.duck.gain.cancelScheduledValues(t);
      this.duck.gain.setTargetAtTime(1, t, 0.08);
    }
  }

  // Speak one of VOICE_LINES. A newer line interrupts an older one.
  say(key) {
    if (!this.voiceOn || !VOICE_LINES[key]) return;
    const token = ++this.sayToken;
    this._stopClip();
    this.stopSpeech();
    if (!this.ctx) { this.speak(VOICE_LINES[key]); return; }
    this._clip(key).then((buf) => {
      if (token !== this.sayToken || !this.voiceOn || document.hidden) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.connect(this.voiceBus);
      const t = this.now;
      this.duck.gain.cancelScheduledValues(t);
      this.duck.gain.setTargetAtTime(0.45, t, 0.04);
      this.duck.gain.setTargetAtTime(1, t + buf.duration, 0.15);
      src.onended = () => { if (this.clipSrc === src) this.clipSrc = null; };
      src.start(t);
      this.clipSrc = src;
    }).catch(() => {
      if (token === this.sayToken) this.speak(VOICE_LINES[key]);
    });
  }

  count(n) {
    this.say(`n${Math.max(1, Math.min(5, n))}`);
  }

  /* ---------- system speech fallback (zh-TW) ---------- */

  _loadVoices() {
    const vs = window.speechSynthesis.getVoices() || [];
    this.voices = vs;
    const lang = (v) => (v.lang || '').replace('_', '-').toLowerCase();
    this.voice =
      vs.find((v) => lang(v) === 'zh-tw') ||
      vs.find((v) => lang(v).startsWith('cmn')) ||
      vs.find((v) => lang(v) === 'zh-cn') ||
      vs.find((v) => lang(v).startsWith('zh') && !lang(v).includes('hk')) ||
      null;
  }

  speak(text) {
    if (!this.voiceOn || !('speechSynthesis' in window)) return;
    // If the device lists voices but none speaks Mandarin, stay silent rather
    // than have an English voice mangle the words.
    if (this.voices.length && !this.voice) return;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = this.voice ? this.voice.lang : 'zh-TW';
      if (this.voice) u.voice = this.voice;
      u.rate = 0.9;
      u.pitch = 1.25;
      synth.speak(u);
    } catch { /* speech is optional */ }
  }

  stopSpeech() {
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}
