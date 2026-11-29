/**
 * ParticleFX - Global 60fps celebratory sparkles, hearts, stars, and touch ripples
 */
(function () {
  const COLORS = ['#FF7A90', '#FFD166', '#64DFDF', '#9B89FF', '#7CE89B', '#FF9F68'];

  class ParticleFX {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.particles = [];
      this.ripples = [];
      this.running = false;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    }

    init(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this._loop();
    }

    resize() {
      if (!this.canvas) return;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(window.innerWidth * this.dpr);
      this.canvas.height = Math.floor(window.innerHeight * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    spawnRipple(x, y, color = '#FFFFFF') {
      this.ripples.push({ x, y, r: 10, maxR: 54, alpha: 0.75, color });
    }

    burst(x, y, { count = 16, shapes = ['star', 'circle', 'heart'], speed = 5.5, colors = COLORS } = {}) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const vel = speed * (0.45 + Math.random() * 0.85);
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * vel,
          vy: Math.sin(angle) * vel - 1.5,
          gravity: 0.14,
          size: 8 + Math.random() * 11,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          alpha: 1,
          decay: 0.018 + Math.random() * 0.014,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.18
        });
      }
      this.spawnRipple(x, y, colors[Math.floor(Math.random() * colors.length)]);
    }

    confettiShower() {
      const w = window.innerWidth;
      for (let i = 0; i < 42; i++) {
        this.particles.push({
          x: Math.random() * w,
          y: -20 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 3.5,
          vy: 2.2 + Math.random() * 3.6,
          gravity: 0.06,
          size: 9 + Math.random() * 10,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: Math.random() > 0.45 ? 'star' : 'heart',
          alpha: 1,
          decay: 0.008 + Math.random() * 0.006,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.15
        });
      }
    }

    _drawStar(ctx, r) {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }

    _drawHeart(ctx, s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.3, -s * 0.5, -s * 1.1, 0, -s * 0.45);
      ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.3, 0, s * 0.35);
      ctx.fill();
    }

    _drawNote(ctx, s) {
      ctx.beginPath();
      ctx.ellipse(-s * 0.25, s * 0.35, s * 0.38, s * 0.28, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(s * 0.02, -s * 0.65, s * 0.18, s * 1.0);
      ctx.beginPath();
      ctx.moveTo(s * 0.1, -s * 0.65);
      ctx.quadraticCurveTo(s * 0.75, -s * 0.45, s * 0.45, -s * 0.05);
      ctx.lineWidth = Math.max(2, s * 0.18);
      ctx.strokeStyle = ctx.fillStyle;
      ctx.stroke();
    }

    _loop() {
      requestAnimationFrame(() => this._loop());
      if (!this.ctx) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.ctx.clearRect(0, 0, w, h);

      // Draw ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 2.8;
        rp.alpha -= 0.04;
        if (rp.alpha <= 0 || rp.r >= rp.maxR) {
          this.ripples.splice(i, 1);
          continue;
        }
        this.ctx.save();
        this.ctx.globalAlpha = rp.alpha;
        this.ctx.strokeStyle = rp.color;
        this.ctx.lineWidth = 4;
        this.ctx.beginPath();
        this.ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.restore();
      }

      // Draw particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        this.ctx.save();
        this.ctx.globalAlpha = p.alpha;
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate(p.rot);
        this.ctx.fillStyle = p.color;
        if (p.shape === 'star') {
          this._drawStar(this.ctx, p.size);
        } else if (p.shape === 'heart') {
          this._drawHeart(this.ctx, p.size);
        } else if (p.shape === 'note') {
          this._drawNote(this.ctx, p.size);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          this.ctx.fill();
        }
        this.ctx.restore();
      }
    }
  }

  window.KidsFX = new ParticleFX();
})();
