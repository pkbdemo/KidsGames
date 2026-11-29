/**
 * Game 3: 魔法手指畫與煙火 (Magic Fireworks & Rainbow Finger Paint)
 * - Multi-touch glowing rainbow ribbons when dragging across iPad
 * - Joyful fireworks of stars, flowers, and butterflies on every tap
 * - Gentle fade-out keeps canvas fresh; bottom icons switch magic brush style!
 */
(function () {
  const BRUSH_MODES = [
    { id: 'rainbow', icon: '🌈', label: '彩虹魔法' },
    { id: 'stars', icon: '⭐', label: '星星煙火' },
    { id: 'flowers', icon: '🌸', label: '花園蝴蝶' }
  ];

  const FLOWER_ICONS = ['🌸', '🌼', '🌺', '🦋', '🍀', '🌷'];

  class FireworksGame {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.rafId = null;
      this.mode = 'rainbow';
      this.hue = 0;
      this.pointers = new Map();
      this.sparks = [];
      this.stamps = [];
      this.ribbons = [];
      this.bgStars = [];
      this.lastSoundAt = 0;
      this.boundResize = null;
    }

    mount(container) {
      this.mode = 'rainbow';
      this.pointers.clear();
      this.sparks = [];
      this.stamps = [];
      this.ribbons = [];

      container.innerHTML = `
        <div class="fireworks-stage">
          <canvas class="fireworks-canvas" id="fireworks-canvas"></canvas>
          <div class="fireworks-tools" id="fireworks-tools">
            ${BRUSH_MODES.map(
              (m, i) =>
                `<button class="magic-btn ${i === 0 ? 'active' : ''}" data-mode="${m.id}" type="button" aria-label="${m.label}">${m.icon}</button>`
            ).join('')}
            <button class="magic-btn" data-action="burst" type="button" aria-label="放煙火">🎆</button>
          </div>
        </div>
      `;

      this.canvas = container.querySelector('#fireworks-canvas');
      this.ctx = this.canvas.getContext('2d');

      this.boundResize = () => this._resize();
      window.addEventListener('resize', this.boundResize);
      this._resize();
      this._initBgStars();

      const tools = container.querySelector('#fireworks-tools');
      tools.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const btn = e.target.closest('button');
        if (!btn) return;
        window.KidsAudio.unlock();
        if (btn.dataset.action === 'burst') {
          this._grandFireworks();
          return;
        }
        const newMode = btn.dataset.mode;
        if (newMode) {
          this.mode = newMode;
          tools.querySelectorAll('[data-mode]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          window.KidsAudio.playGiggle();
          const rect = btn.getBoundingClientRect();
          window.KidsFX.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, { count: 14 });
        }
      });

      this.canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.KidsAudio.unlock();
        const pt = this._pos(e);
        this.pointers.set(e.pointerId, { x: pt.x, y: pt.y, moved: false });
        this._spawnFirework(pt.x, pt.y);
      });

      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.pointers.has(e.pointerId)) return;
        e.preventDefault();
        const prev = this.pointers.get(e.pointerId);
        const pt = this._pos(e);
        const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
        if (dist > 4) {
          prev.moved = true;
          this._paintTrail(prev.x, prev.y, pt.x, pt.y);
          prev.x = pt.x;
          prev.y = pt.y;
        }
      });

      const endPointer = (e) => {
        this.pointers.delete(e.pointerId);
      };
      this.canvas.addEventListener('pointerup', endPointer);
      this.canvas.addEventListener('pointercancel', endPointer);

      // Welcome firework so the dark sky feels instantly alive
      setTimeout(() => {
        if (this.canvas) this._spawnFirework(this.w * 0.5, this.h * 0.42, true);
      }, 280);

      this._loop();
    }

    _pos(e) {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    _resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = this.canvas.clientWidth || window.innerWidth;
      this.h = this.canvas.clientHeight || window.innerHeight;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _initBgStars() {
      this.bgStars = [];
      for (let i = 0; i < 42; i++) {
        this.bgStars.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: 1.2 + Math.random() * 2.5,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    _grandFireworks() {
      window.KidsAudio.playCelebrate();
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          if (!this.canvas) return;
          const x = this.w * (0.18 + Math.random() * 0.64);
          const y = this.h * (0.2 + Math.random() * 0.45);
          this._spawnFirework(x, y, true);
        }, i * 160);
      }
    }

    _spawnFirework(x, y, silent = false) {
      if (!silent) window.KidsAudio.playFirework();
      const baseHue = (this.hue + Math.random() * 60) % 360;
      const count = 26;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 2.6 + Math.random() * 5.2;
        this.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 4 + Math.random() * 7,
          hue: (baseHue + i * 10) % 360,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.01,
          star: this.mode === 'stars' || i % 3 === 0
        });
      }

      if (this.mode === 'flowers') {
        for (let i = 0; i < 5; i++) {
          const a = Math.random() * Math.PI * 2;
          this.stamps.push({
            x: x + Math.cos(a) * 18,
            y: y + Math.sin(a) * 18,
            vx: Math.cos(a) * 1.4,
            vy: -0.9 - Math.random() * 1.2,
            icon: FLOWER_ICONS[Math.floor(Math.random() * FLOWER_ICONS.length)],
            size: 32 + Math.random() * 20,
            alpha: 1,
            decay: 0.008
          });
        }
      }
    }

    _paintTrail(x1, y1, x2, y2) {
      this.hue = (this.hue + 5) % 360;
      const now = Date.now();
      if (now - this.lastSoundAt > 110) {
        this.lastSoundAt = now;
        window.KidsAudio.playSparkleNote(x2 / Math.max(1, this.w));
      }

      if (this.mode === 'rainbow') {
        this.ribbons.push({
          x1,
          y1,
          x2,
          y2,
          hue: this.hue,
          width: 24,
          alpha: 1
        });
        if (Math.random() < 0.45) {
          this.sparks.push({
            x: x2,
            y: y2,
            vx: (Math.random() - 0.5) * 2.2,
            vy: (Math.random() - 0.5) * 2.2 - 0.6,
            size: 5 + Math.random() * 5,
            hue: this.hue,
            alpha: 1,
            decay: 0.025,
            star: true
          });
        }
      } else if (this.mode === 'stars') {
        for (let i = 0; i < 2; i++) {
          this.sparks.push({
            x: x2 + (Math.random() - 0.5) * 18,
            y: y2 + (Math.random() - 0.5) * 18,
            vx: (Math.random() - 0.5) * 2.6,
            vy: (Math.random() - 0.5) * 2.6 - 0.5,
            size: 7 + Math.random() * 8,
            hue: (this.hue + i * 40) % 360,
            alpha: 1,
            decay: 0.016,
            star: true
          });
        }
      } else if (this.mode === 'flowers') {
        this.ribbons.push({ x1, y1, x2, y2, hue: 125 + (this.hue % 40), width: 12, alpha: 0.85 });
        if (Math.random() < 0.35) {
          this.stamps.push({
            x: x2,
            y: y2,
            vx: (Math.random() - 0.5) * 0.8,
            vy: -0.5 - Math.random() * 0.7,
            icon: FLOWER_ICONS[Math.floor(Math.random() * FLOWER_ICONS.length)],
            size: 28 + Math.random() * 18,
            alpha: 1,
            decay: 0.008
          });
        }
      }
    }

    _drawStar(x, y, r, color) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _loop() {
      this.rafId = requestAnimationFrame(() => this._loop());
      if (!this.ctx) return;

      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Twinkling background night stars
      const t = Date.now() * 0.0025;
      for (let i = 0; i < this.bgStars.length; i++) {
        const s = this.bgStars[i];
        ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t + s.phase));
        ctx.fillStyle = '#FFF5C2';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Glowing rainbow paint ribbons
      for (let i = this.ribbons.length - 1; i >= 0; i--) {
        const rb = this.ribbons[i];
        rb.alpha -= 0.0055;
        if (rb.alpha <= 0) {
          this.ribbons.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = rb.alpha;
        ctx.lineCap = 'round';
        ctx.lineWidth = rb.width;
        ctx.strokeStyle = `hsl(${rb.hue}, 95%, 68%)`;
        ctx.shadowColor = `hsl(${rb.hue}, 100%, 72%)`;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(rb.x1, rb.y1);
        ctx.lineTo(rb.x2, rb.y2);
        ctx.stroke();
        ctx.restore();
      }

      // Sparks & stars
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const p = this.sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.975;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        const col = `hsl(${p.hue}, 96%, 72%)`;
        if (p.star) {
          this._drawStar(p.x, p.y, p.size * 1.35, col);
        } else {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Floating flowers & butterflies
      for (let i = this.stamps.length - 1; i >= 0; i--) {
        const st = this.stamps[i];
        st.x += st.vx + Math.sin(t * 2 + i) * 0.4;
        st.y += st.vy;
        st.alpha -= st.decay;
        if (st.alpha <= 0) {
          this.stamps.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = st.alpha;
        ctx.font = `${Math.round(st.size)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.icon, st.x, st.y);
        ctx.restore();
      }
    }

    unmount() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this.boundResize) window.removeEventListener('resize', this.boundResize);
      this.pointers.clear();
      this.rafId = null;
    }
  }

  window.KidsGames = window.KidsGames || {};
  window.KidsGames.fireworks = new FireworksGame();
})();
