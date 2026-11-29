/**
 * Game 4: 彩虹木琴 (Rainbow Pentatonic Xylophone)
 * - 8 oversized colorful smiling bars tuned to C Major Pentatonic (always harmonious!)
 * - Supports multi-touch AND glissando dragging across keys
 * - 3 playful auto-play nursery rhyme buttons that light up each bar
 */
(function () {
  const BARS = [
    { note: 'Do', freq: 523.25, color: '#FF7A8A', shadow: '#E05568', hPct: 100 },
    { note: 'Re', freq: 587.33, color: '#FFA45B', shadow: '#E08238', hPct: 94 },
    { note: 'Mi', freq: 659.25, color: '#FFD95A', shadow: '#DFB635', hPct: 88 },
    { note: 'Sol', freq: 783.99, color: '#7CE89B', shadow: '#52C474', hPct: 82 },
    { note: 'La', freq: 880.0, color: '#6BD4FF', shadow: '#42B0E0', hPct: 76 },
    { note: 'Do', freq: 1046.5, color: '#8FA8FF', shadow: '#6580E0', hPct: 70 },
    { note: 'Re', freq: 1174.66, color: '#C59BFF', shadow: '#9B6EE0', hPct: 65 },
    { note: 'Mi', freq: 1318.51, color: '#FF9CE3', shadow: '#DF72C0', hPct: 60 }
  ];

  // Pentatonic-adapted joyful children's melodies (indices into BARS 0..7)
  const SONGS = [
    {
      name: '⭐ 小星星',
      tempo: 370,
      seq: [0, 0, 3, 3, 4, 4, 3, -1, 2, 2, 1, 1, 0, -1, 3, 3, 2, 2, 1, -1, 0, 0, 3, 3, 4, 4, 3]
    },
    {
      name: '🐝 小蜜蜂',
      tempo: 330,
      seq: [3, 2, 2, -1, 2, 1, 1, -1, 0, 1, 2, 3, 3, 3, 3, -1, 3, 2, 2, -1, 2, 1, 1, -1, 0, 2, 3, 3, 0]
    },
    {
      name: '🌈 彩虹舞',
      tempo: 260,
      seq: [0, 1, 2, 3, 4, 5, 6, 7, -1, 7, 6, 5, 4, 3, 2, 1, 0, -1, 0, 2, 3, 5, 7]
    }
  ];

  class XylophoneGame {
    constructor() {
      this.barEls = [];
      this.songTimers = [];
      this.activeSongBtn = null;
      this.pointerLastBar = new Map();
    }

    mount(container) {
      this._stopSong();
      this.pointerLastBar.clear();

      container.innerHTML = `
        <div class="xylo-stage">
          <div class="xylo-songs" id="xylo-songs">
            ${SONGS.map(
              (s, i) => `<button class="song-btn" data-song="${i}" type="button">${s.name}</button>`
            ).join('')}
          </div>
          <div class="xylo-frame" id="xylo-frame"></div>
        </div>
      `;

      const frame = container.querySelector('#xylo-frame');
      this.barEls = [];

      BARS.forEach((bar, idx) => {
        const el = document.createElement('div');
        el.className = 'xylo-bar';
        el.dataset.idx = String(idx);
        el.style.background = bar.color;
        el.style.boxShadow = `0 10px 0 ${bar.shadow}, 0 16px 26px rgba(92,64,51,0.16)`;
        el.style.height = `${bar.hPct}%`;
        el.innerHTML = `
          <div class="xylo-screw"></div>
          <div class="xylo-face">
            <div class="xylo-eyes">
              <div class="xylo-eye"></div>
              <div class="xylo-eye"></div>
            </div>
            <div class="xylo-mouth"></div>
          </div>
          <div class="xylo-note-name">${bar.note}</div>
          <div class="xylo-screw"></div>
        `;
        frame.appendChild(el);
        this.barEls.push(el);
      });

      // Multi-touch + glissando swipe across bars
      frame.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.KidsAudio.unlock();
        this._stopSong();
        const barEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xylo-bar');
        if (barEl) {
          const idx = Number(barEl.dataset.idx);
          this.pointerLastBar.set(e.pointerId, idx);
          this._hitBar(idx, e.clientX, e.clientY);
        }
      });

      frame.addEventListener('pointermove', (e) => {
        if (!this.pointerLastBar.has(e.pointerId)) return;
        e.preventDefault();
        const barEl = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xylo-bar');
        if (!barEl) return;
        const idx = Number(barEl.dataset.idx);
        if (this.pointerLastBar.get(e.pointerId) !== idx) {
          this.pointerLastBar.set(e.pointerId, idx);
          this._hitBar(idx, e.clientX, e.clientY);
        }
      });

      const endPtr = (e) => this.pointerLastBar.delete(e.pointerId);
      frame.addEventListener('pointerup', endPtr);
      frame.addEventListener('pointercancel', endPtr);

      // Song buttons
      const songsWrap = container.querySelector('#xylo-songs');
      songsWrap.addEventListener('pointerdown', (e) => {
        const btn = e.target.closest('.song-btn');
        if (!btn) return;
        e.preventDefault();
        window.KidsAudio.unlock();
        this._playSong(Number(btn.dataset.song), btn);
      });
    }

    _hitBar(idx, x, y) {
      const bar = BARS[idx];
      const el = this.barEls[idx];
      if (!bar || !el) return;

      window.KidsAudio.playMarimba(bar.freq, 0.3, 0.7);

      el.classList.remove('hit');
      void el.offsetWidth;
      el.classList.add('hit');
      setTimeout(() => el.classList.remove('hit'), 210);

      const rect = el.getBoundingClientRect();
      const px = x ?? rect.left + rect.width / 2;
      const py = y ?? rect.top + rect.height / 2;
      window.KidsFX.burst(px, py, {
        count: 10,
        shapes: ['note', 'star'],
        speed: 4.5,
        colors: [bar.color, '#FFFFFF', '#FFE066']
      });
    }

    _playSong(songIdx, btn) {
      const wasSame = this.activeSongBtn === btn;
      this._stopSong();
      if (wasSame) return;

      const song = SONGS[songIdx];
      if (!song) return;
      this.activeSongBtn = btn;
      btn.classList.add('playing');

      song.seq.forEach((barIdx, step) => {
        const t = setTimeout(() => {
          if (barIdx >= 0) {
            this._hitBar(barIdx);
          }
          if (step === song.seq.length - 1) {
            btn.classList.remove('playing');
            this.activeSongBtn = null;
          }
        }, step * song.tempo);
        this.songTimers.push(t);
      });
    }

    _stopSong() {
      this.songTimers.forEach((t) => clearTimeout(t));
      this.songTimers = [];
      if (this.activeSongBtn) {
        this.activeSongBtn.classList.remove('playing');
        this.activeSongBtn = null;
      }
    }

    unmount() {
      this._stopSong();
      this.pointerLastBar.clear();
    }
  }

  window.KidsGames = window.KidsGames || {};
  window.KidsGames.xylophone = new XylophoneGame();
})();
