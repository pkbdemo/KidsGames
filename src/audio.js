// Every sound is synthesised live with Web Audio: no audio files to download
// or decode (keeps memory tiny on phones). Voice uses the system's
// Mandarin speech engine when one is available.

const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
const NUM_WORDS = ['一', '二', '三', '四', '五', '六'];

export class Sound {
  constructor() {
    this.ctx = null;
    this.sfxOn = true;
    this.ambOn = true;
    this.voiceOn = true;
    this.voices = [];
    this.voice = null;
    this.nextAmb = 3;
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
      this.sfx.connect(this.master);
      this.amb.connect(this.master);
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
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
    this.stopSpeech();
  }

  resume() {
    if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  setSfx(on) { this.sfxOn = on; if (this.sfx) this.sfx.gain.value = on ? 1 : 0; }
  setAmb(on) { this.ambOn = on; if (this.amb) this.amb.gain.value = on ? 1 : 0; }
  setVoice(on) { this.voiceOn = on; if (!on) this.stopSpeech(); }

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

  /* ---------- speech (zh-TW) ---------- */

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

  count(n) {
    this.speak(NUM_WORDS[n - 1] || String(n));
  }

  stopSpeech() {
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}
