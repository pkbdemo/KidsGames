/**
 * AudioEngine - Gentle, joyful Web Audio API synthesizer + zh-TW SpeechSynthesis
 * Designed for iPad Safari (automatic unlock on first touch, zero external audio assets needed)
 */
(function () {
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.sfxEnabled = true;
      this.voiceEnabled = true;
      this.lastSpokenAt = 0;
      this.preferredVoice = null;
      this.lullabyTimer = null;
      this._initVoices();
    }

    _initVoices() {
      if (!('speechSynthesis' in window)) return;
      const pickVoice = () => {
        const voices = window.speechSynthesis.getVoices() || [];
        // Prefer zh-TW female/natural voices on iPadOS (e.g. Mei-Jia)
        this.preferredVoice =
          voices.find((v) => v.lang === 'zh-TW' && /Mei-Jia|Meijia|Han|Ting|Google/i.test(v.name)) ||
          voices.find((v) => v.lang === 'zh-TW') ||
          voices.find((v) => v.lang.startsWith('zh-Hant')) ||
          voices.find((v) => v.lang.startsWith('zh')) ||
          null;
      };
      pickVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }
    }

    unlock() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      // Play a silent 1-sample buffer to reliably unlock iOS Safari audio
      try {
        const buffer = this.ctx.createBuffer(1, 1, 22050);
        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(this.ctx.destination);
        source.start(0);
      } catch (_) {}
    }

    _ready() {
      if (!this.sfxEnabled) return false;
      this.unlock();
      return !!this.ctx;
    }

    /** Crisp, cheerful bubble pop with pitch variation */
    playPop(step = 0) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const baseFreq = 320 + (step % 8) * 55;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 2.4, now + 0.09);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);

      // Gentle pentatonic sparkle chime right after pop
      this.playMarimba(PENTATONIC[step % PENTATONIC.length], 0.12, 0.28);
    }

    /** Soft tap ripple sound for background touches */
    playSoftTap() {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.11);
    }

    /** Warm wooden xylophone / marimba bar note */
    playMarimba(freq, volume = 0.28, duration = 0.65) {
      if (!this._ready()) return;
      const now = this.ctx.currentTime;

      // Fundamental warm sine
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      gain1.gain.setValueAtTime(0.001, now);
      gain1.gain.linearRampToValueAtTime(volume, now + 0.008);
      gain1.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      // Woody overtone (3.98x frequency, short decay)
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 3.0, now);
      gain2.gain.setValueAtTime(0.001, now);
      gain2.gain.linearRampToValueAtTime(volume * 0.24, now + 0.004);
      gain2.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.02);
      osc2.stop(now + 0.11);
    }

    /** Magical twinkling firework burst */
    playFirework() {
      if (!this._ready()) return;
      const startIdx = Math.floor(Math.random() * 4);
      for (let i = 0; i < 4; i++) {
        const delay = i * 48;
        setTimeout(() => {
          this.playMarimba(PENTATONIC[(startIdx + i) % PENTATONIC.length] * 1.5, 0.14, 0.45);
        }, delay);
      }
    }

    /** Soft harp brush sound while finger painting */
    playSparkleNote(normalizedX = 0.5) {
      if (!this._ready()) return;
      const idx = Math.min(PENTATONIC.length - 1, Math.max(0, Math.floor(normalizedX * PENTATONIC.length)));
      this.playMarimba(PENTATONIC[idx], 0.11, 0.35);
    }

    /** Playful peek-a-boo surprise fanfare */
    playPeekaboo(animalType) {
      if (!this._ready()) return;
      const patterns = {
        cat: [[660, 0], [880, 90], [740, 210]],
        dog: [[330, 0], [440, 100], [330, 200]],
        duck: [[587, 0], [523, 95], [587, 190]],
        cow: [[220, 0], [260, 130], [210, 280]],
        frog: [[349, 0], [523, 85], [698, 170]],
        sheep: [[440, 0], [494, 90], [440, 175], [494, 255]],
        bunny: [[659, 0], [784, 80], [1046, 160]],
        elephant: [[293, 0], [440, 110], [659, 240]]
      };
      const notes = patterns[animalType] || [[523, 0], [659, 90], [784, 180]];
      notes.forEach(([freq, delay]) => {
        setTimeout(() => this.playMarimba(freq, 0.22, 0.32), delay);
      });
    }

    /** Happy chomp / munching sound for Feed the Bear */
    playChomp() {
      if (!this._ready()) return;
      const bites = [0, 165, 320];
      bites.forEach((delay, idx) => {
        setTimeout(() => {
          if (!this._ready()) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(260 + idx * 45, now);
          osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
          gain.gain.setValueAtTime(0.24, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.12);
        }, delay);
      });
    }

    /** Celebratory happy chord arpeggio */
    playCelebrate() {
      if (!this._ready()) return;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
        setTimeout(() => this.playMarimba(freq, 0.2, 0.55), i * 80);
      });
    }

    /** Cute rising giggle chime */
    playGiggle() {
      if (!this._ready()) return;
      [587.33, 783.99, 659.25, 880, 1046.5].forEach((freq, i) => {
        setTimeout(() => this.playMarimba(freq, 0.18, 0.28), i * 65);
      });
    }

    /** Gentle Twinkle Twinkle music box lullaby for Bedtime mode */
    playLullaby() {
      this.stopLullaby();
      if (!this._ready()) return;
      const melody = [
        [523.25, 0], [523.25, 550], [783.99, 1100], [783.99, 1650],
        [880.0, 2200], [880.0, 2750], [783.99, 3300],
        [698.46, 4200], [698.46, 4750], [659.25, 5300], [659.25, 5850],
        [587.33, 6400], [587.33, 6950], [523.25, 7500]
      ];
      const timers = [];
      melody.forEach(([freq, delay]) => {
        timers.push(setTimeout(() => this.playMarimba(freq, 0.12, 0.95), delay));
      });
      this.lullabyTimer = timers;
    }

    stopLullaby() {
      if (Array.isArray(this.lullabyTimer)) {
        this.lullabyTimer.forEach((t) => clearTimeout(t));
      }
      this.lullabyTimer = null;
    }

    /** Speak friendly Mandarin phrase (throttled so toddler rapid-taps never queue up) */
    speak(text, { force = false, rate = 0.95, pitch = 1.2 } = {}) {
      if (!this.voiceEnabled || !('speechSynthesis' in window)) return;
      const now = Date.now();
      if (!force && now - this.lastSpokenAt < 650) return;
      this.lastSpokenAt = now;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'zh-TW';
        if (this.preferredVoice) utter.voice = this.preferredVoice;
        utter.rate = rate;
        utter.pitch = pitch;
        utter.volume = 0.95;
        window.speechSynthesis.speak(utter);
      } catch (_) {}
    }

    getPentatonic() {
      return PENTATONIC;
    }
  }

  window.KidsAudio = new AudioEngine();
})();
