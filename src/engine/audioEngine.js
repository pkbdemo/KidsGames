/**
 * KidsGames v13.0 — Mobile-Safe Anime Audio & Voiceover Engine (AGENTS.md compliant!)
 *
 * - ZERO parallel bulk `decodeAudioData()`! Uses on-demand single-thread queue + LRU cache (max 12).
 * - Warm Japanese anime Web Audio API foley synthesizer (water splashes, soap pops, sparkle chimes,
 *   hinoki wood clacks, gentle wind-chime arpeggios, lullaby music box).
 */

const MAX_CACHE = 12;

export class AnimeAudioEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.voiceEnabled = true;
    this.lru = new Map(); // key -> AudioBuffer
    this.decodeQueue = Promise.resolve();
    this.activeVoiceSource = null;
    this.analyser = null;
    this._analyserData = null;
    this.lullabyTimer = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      try {
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 256;
        this._analyserData = new Uint8Array(this.analyser.frequencyBinCount);
      } catch {}
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  getVoiceLevel() {
    if (!this.activeVoiceSource || !this.analyser || !this._analyserData) return 0;
    this.analyser.getByteTimeDomainData(this._analyserData);
    let sum = 0;
    for (let i = 0; i < this._analyserData.length; i++) {
      const v = (this._analyserData[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / this._analyserData.length);
    return Math.min(1, rms * 4.5);
  }

  unlock() {
    this.ensureContext();
  }

  setSfxEnabled(v) {
    this.sfxEnabled = !!v;
  }

  setVoiceEnabled(v) {
    this.voiceEnabled = !!v;
    if (!this.voiceEnabled) this.stopVoice();
  }

  stopVoice() {
    if (this.activeVoiceSource) {
      try {
        this.activeVoiceSource.stop();
        this.activeVoiceSource.disconnect();
      } catch {}
      this.activeVoiceSource = null;
    }
  }

  playVoice(key) {
    if (!this.voiceEnabled || !key) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const url = `./audio/voice/${key}.mp3`;
    // Single-threaded serialized decode queue + 12-entry LRU cache (AGENTS.md §4!)
    this.decodeQueue = this.decodeQueue.then(async () => {
      try {
        let buf = this.lru.get(key);
        if (buf) {
          // Refresh LRU order
          this.lru.delete(key);
          this.lru.set(key, buf);
        } else {
          const res = await fetch(url);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          buf = await ctx.decodeAudioData(arr);
          this.lru.set(key, buf);
          while (this.lru.size > MAX_CACHE) {
            const oldestKey = this.lru.keys().next().value;
            this.lru.delete(oldestKey);
          }
        }
        if (!this.voiceEnabled) return;
        this.stopVoice();
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const gain = ctx.createGain();
        gain.gain.value = 0.95;
        src.connect(gain);
        if (this.analyser) {
          gain.connect(this.analyser);
          this.analyser.connect(ctx.destination);
        } else {
          gain.connect(ctx.destination);
        }
        src.start(0);
        this.activeVoiceSource = src;
        src.onended = () => {
          if (this.activeVoiceSource === src) this.activeVoiceSource = null;
        };
      } catch {
        // Ignore offline/interrupted audio gracefully
      }
    });
  }

  // ── Synthesized Japanese Anime Foley SFX ──

  _tone(freq, dur, type = "sine", vol = 0.14, delay = 0, freqEnd = null) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  playTap() {
    this._tone(520, 0.09, "triangle", 0.12, 0, 680);
  }

  playPop(pitch = 1.0) {
    this._tone(340 * pitch, 0.11, "sine", 0.15, 0, 740 * pitch);
  }

  playWater() {
    // Sparkling anime droplet cascade
    const notes = [660, 784, 880, 1046];
    notes.forEach((f, i) => this._tone(f, 0.12, "sine", 0.09, i * 0.045, f * 1.15));
  }

  playBloom() {
    // Radiant Japanese wind-chime / harp blooming chord (C-E-G-B-D-G!)
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    chord.forEach((f, i) => this._tone(f, 0.36, "triangle", 0.11, i * 0.055));
  }

  playBubbles() {
    const base = 420 + Math.random() * 260;
    this._tone(base, 0.12, "sine", 0.12, 0, base * 1.55);
    this._tone(base * 1.3, 0.10, "sine", 0.08, 0.05, base * 1.85);
  }

  playBreeze() {
    // Soft warm hairdryer / sakura breeze shimmer
    [587, 659, 784, 880].forEach((f, i) => this._tone(f, 0.22, "sine", 0.07, i * 0.06, f * 1.08));
  }

  playWoodClack() {
    // Crisp Japanese hinoki wooden bridge clack
    this._tone(310, 0.07, "triangle", 0.18, 0, 175);
    this._tone(620, 0.05, "sine", 0.08, 0.01, 410);
  }

  playBoing(pitch = 1.0) {
    this._tone(240 * pitch, 0.20, "sine", 0.14, 0, 520 * pitch);
  }

  playFanfare() {
    // Joyful anime victory jingle (G-C-E-G-E-G-C!)
    const seq = [
      [523.25, 0.00, 0.14],
      [659.25, 0.10, 0.14],
      [783.99, 0.20, 0.14],
      [1046.5, 0.30, 0.36],
      [1318.5, 0.42, 0.42],
    ];
    seq.forEach(([f, d, dur]) => this._tone(f, dur, "triangle", 0.14, d));
  }

  startLullaby() {
    this.stopLullaby();
    if (!this.sfxEnabled) return;
    // Twinkle Twinkle gentle celesta music-box loop
    const melody = [523.25, 523.25, 783.99, 783.99, 880, 880, 783.99, 0, 698.46, 698.46, 659.25, 659.25, 587.33, 587.33, 523.25, 0];
    let step = 0;
    const playStep = () => {
      const f = melody[step % melody.length];
      if (f > 0) this._tone(f, 0.55, "sine", 0.07);
      step += 1;
    };
    playStep();
    this.lullabyTimer = window.setInterval(playStep, 680);
  }

  stopLullaby() {
    if (this.lullabyTimer) {
      clearInterval(this.lullabyTimer);
      this.lullabyTimer = null;
    }
  }
}
