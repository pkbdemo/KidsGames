/**
 * Game 1: 戳泡泡 (Bubble & Balloon Pop)
 * - Big floating pastel bubbles with smiling faces & star surprises
 * - Multi-touch support: every finger pops bubbles simultaneously
 * - Tapping empty sky spawns a joyful new bubble right under the finger!
 */
(function () {
  const BUBBLE_THEMES = [
    { name: '粉紅色', fill: 'rgba(255, 138, 178, 0.72)', rim: '#FF70A6', glow: '#FFD1E3' },
    { name: '藍色', fill: 'rgba(110, 206, 255, 0.72)', rim: '#42B5F5', glow: '#D4F2FF' },
    { name: '黃色', fill: 'rgba(255, 224, 102, 0.78)', rim: '#FFB74D', glow: '#FFF6CC' },
    { name: '綠色', fill: 'rgba(126, 232, 155, 0.74)', rim: '#4CC970', glow: '#D8FCE2' },
    { name: '紫色', fill: 'rgba(186, 152, 255, 0.74)', rim: '#956DF2', glow: '#EADFFF' },
    { name: '橘色', fill: 'rgba(255, 179, 107, 0.76)', rim: '#FF8A47', glow: '#FFE5CC' }
  ];

  const SURPRISES = ['⭐', '💖', '🦋', '🌸', '🌈', '🎵'];

  class BubblesGame {
    constructor() {
      this.rafId = null;
      this.spawnTimer = null;
      this.bubbles = [];
      this.popUps = [];
      this.popCount = 0;
      this.canvas = null;
      this.ctx = null;
      this.counterEl = null;
      this.counterNumEl = null;
      this.boundResize = null;
    }

    mount(container) {
      this.popCount = 0;
      this.bubbles = [];
      this.popUps = [];

      container.innerHTML = `
        <div class="bubbles-stage">
          <div class="bubble-counter" id="bubble-counter">
            <svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true">
              <circle cx="20" cy="20" r="16" fill="#9EE6FF" stroke="#42B5F5" stroke-width="3"/>
              <ellipse cx="14" cy="14" rx="5" ry="3" transform="rotate(-35 14 14)" fill="#FFFFFF"/>
            </svg>
            <span id="bubble-count-num">0</span>
          </div>
          <canvas class="bubbles-canvas" id="bubbles-canvas"></canvas>
        </div>
      `;

      this.canvas = container.querySelector('#bubbles-canvas');
      this.ctx = this.canvas.getContext('2d');
      this.counterEl = container.querySelector('#bubble-counter');
      this.counterNumEl = container.querySelector('#bubble-count-num');

      this.boundResize = () => this._resize();
      window.addEventListener('resize', this.boundResize);
      this._resize();

      // Seed welcoming initial bubbles right away
      for (let i = 0; i < 8; i++) {
        this._spawnBubble({ randomY: true });
      }

      this.spawnTimer = setInterval(() => {
        if (this.bubbles.length < 13) {
          this._spawnBubble();
        }
      }, 850);

      // Multi-touch pointerdown handling
      this.canvas.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.KidsAudio.unlock();
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this._handleTap(x, y, e.clientX, e.clientY);
      });

      this._loop();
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

    _spawnBubble({ x, y, randomY = false } = {}) {
      const theme = BUBBLE_THEMES[Math.floor(Math.random() * BUBBLE_THEMES.length)];
      const minSide = Math.min(this.w, this.h);
      const baseR = Math.max(46, Math.min(74, minSide * 0.088));
      const r = baseR * (0.85 + Math.random() * 0.42);
      const isSpecial = Math.random() < 0.22;

      this.bubbles.push({
        x: x !== undefined ? x : r + 20 + Math.random() * Math.max(40, this.w - r * 2 - 40),
        y: y !== undefined ? y : randomY ? 120 + Math.random() * (this.h - 200) : this.h + r + 15,
        r,
        vy: -(0.75 + Math.random() * 0.95),
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.018 + Math.random() * 0.016,
        wobbleAmp: 0.45 + Math.random() * 0.65,
        theme,
        isSpecial,
        surprise: SURPRISES[Math.floor(Math.random() * SURPRISES.length)],
        scale: 0.2
      });
    }

    _handleTap(x, y, clientX, clientY) {
      // Generous hit padding (+22px) for 2-year-old fingers
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i];
        const dx = x - b.x;
        const dy = y - b.y;
        const hitR = b.r + 24;
        if (dx * dx + dy * dy <= hitR * hitR) {
          this.bubbles.splice(i, 1);
          this.popCount++;
          if (this.counterNumEl) this.counterNumEl.textContent = String(this.popCount);
          if (this.counterEl) {
            this.counterEl.classList.remove('pop-bump');
            void this.counterEl.offsetWidth;
            this.counterEl.classList.add('pop-bump');
          }

          window.KidsAudio.playPop(this.popCount);
          window.KidsFX.burst(clientX, clientY, {
            count: b.isSpecial ? 24 : 15,
            shapes: b.isSpecial ? ['star', 'heart'] : ['circle', 'star'],
            colors: [b.theme.rim, b.theme.glow, '#FFFFFF', '#FFE066']
          });

          this.popUps.push({
            x: b.x,
            y: b.y,
            text: b.surprise,
            alpha: 1,
            scale: 0.7,
            vy: -1.8
          });

          // Speak color occasionally or on special bubbles so voice stays delightful, not spammy
          if (this.popCount % 3 === 1 || b.isSpecial) {
            window.KidsAudio.speak(b.theme.name);
          }

          // Celebrate every 10 pops!
          if (this.popCount % 10 === 0) {
            window.KidsAudio.playCelebrate();
            window.KidsFX.confettiShower();
            window.KidsAudio.speak('好棒喔！', { force: true });
          }

          // Keep plenty of bubbles on screen
          if (this.bubbles.length < 7) {
            this._spawnBubble();
          }
          return;
        }
      }

      // Empty sky tap -> spawn a fresh little bubble right there + gentle ripple!
      window.KidsAudio.playSoftTap();
      window.KidsFX.spawnRipple(clientX, clientY, '#FFFFFF');
      if (this.bubbles.length < 15) {
        this._spawnBubble({ x, y });
      }
    }

    _drawBubble(b) {
      const ctx = this.ctx;
      const r = b.r * b.scale;
      ctx.save();
      ctx.translate(b.x, b.y);

      // Soft bubble body
      const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.32, b.theme.glow);
      grad.addColorStop(0.85, b.theme.fill);
      grad.addColorStop(1, b.theme.rim);

      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.stroke();

      // Glossy highlight arc
      ctx.beginPath();
      ctx.ellipse(-r * 0.34, -r * 0.34, r * 0.24, r * 0.13, -Math.PI / 4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fill();

      // Tiny second glint
      ctx.beginPath();
      ctx.arc(-r * 0.54, -r * 0.08, r * 0.06, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.fill();

      if (b.isSpecial) {
        ctx.font = `${Math.round(r * 0.88)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.surprise, 0, 4);
      } else {
        // Cute smiling face inside bubble
        ctx.fillStyle = 'rgba(92, 64, 51, 0.72)';
        ctx.beginPath();
        ctx.arc(-r * 0.2, -r * 0.04, r * 0.07, 0, Math.PI * 2);
        ctx.arc(r * 0.2, -r * 0.04, r * 0.07, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(0, r * 0.06, r * 0.17, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.lineWidth = Math.max(2.5, r * 0.055);
        ctx.strokeStyle = 'rgba(92, 64, 51, 0.72)';
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.restore();
    }

    _loop() {
      this.rafId = requestAnimationFrame(() => this._loop());
      if (!this.ctx) return;

      this.ctx.clearRect(0, 0, this.w, this.h);

      // Update & draw bubbles
      for (let i = this.bubbles.length - 1; i >= 0; i--) {
        const b = this.bubbles[i];
        b.scale += (1 - b.scale) * 0.14;
        b.wobblePhase += b.wobbleSpeed;
        b.x += Math.sin(b.wobblePhase) * b.wobbleAmp;
        b.y += b.vy;

        // Keep gently inside screen margins
        if (b.x < b.r + 10) b.x = b.r + 10;
        if (b.x > this.w - b.r - 10) b.x = this.w - b.r - 10;

        if (b.y < -b.r - 30) {
          this.bubbles.splice(i, 1);
          continue;
        }
        this._drawBubble(b);
      }

      // Draw floating surprise icons from popped bubbles
      for (let i = this.popUps.length - 1; i >= 0; i--) {
        const p = this.popUps[i];
        p.y += p.vy;
        p.scale += 0.03;
        p.alpha -= 0.022;
        if (p.alpha <= 0) {
          this.popUps.splice(i, 1);
          continue;
        }
        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.font = `${Math.round(44 * p.scale)}px sans-serif`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(p.text, p.x, p.y);
        this.ctx.restore();
      }
    }

    unmount() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this.spawnTimer) clearInterval(this.spawnTimer);
      if (this.boundResize) window.removeEventListener('resize', this.boundResize);
      this.rafId = null;
      this.spawnTimer = null;
    }
  }

  window.KidsGames = window.KidsGames || {};
  window.KidsGames.bubbles = new BubblesGame();
})();
