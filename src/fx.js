// Timers and particles shared by every game.

import { TAU, lerp, rand, pick, easeOutBack, easeOutCubic } from './util.js';
import { drawHeart, drawSparkle } from './draw.js';

// Callbacks on game time, so they pause with the game and vanish on reset.
export class Timers {
  constructor() { this.t = 0; this.list = []; }
  after(sec, fn) { this.list.push({ at: this.t + sec, fn }); }
  clear() { this.list = []; }
  update(dt) {
    this.t += dt;
    if (!this.list.length) return;
    const due = [];
    this.list = this.list.filter((tm) => (tm.at <= this.t ? (due.push(tm), false) : true));
    due.sort((a, b) => a.at - b.at).forEach((tm) => tm.fn());
  }
}

export class Particles {
  constructor() { this.list = []; }
  clear() { this.list = []; }

  add(p) {
    if (this.list.length > 220) this.list.shift();
    this.list.push({ age: 0, vx: 0, vy: 0, g: 0, rot: 0, vr: 0, ...p });
  }

  sparkles(x, y, n, spread, S) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU);
      this.add({ type: 'sparkle', x: x + Math.cos(a) * spread * 0.2, y: y + Math.sin(a) * spread * 0.2, vx: Math.cos(a) * spread * 1.2, vy: Math.sin(a) * spread * 1.2, size: S * rand(0.012, 0.022), life: rand(0.5, 0.8), color: pick(['#FFFFFF', '#FFE27A', '#FFC2D6']) });
    }
  }

  update(dt) {
    for (const p of this.list) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += p.g * dt;
      p.rot += p.vr * dt;
      if (p.type === 'sparkle') { p.vx *= 0.9; p.vy *= 0.9; }
    }
    this.list = this.list.filter((p) => p.age < p.life);
  }

  // layer 'water' = ripples lying on the surface, 'air' = everything else
  draw(ctx, layer, S, hi) {
    for (const p of this.list) {
      const isRipple = p.type === 'ripple';
      if ((layer === 'water') !== isRipple) continue;
      const k = p.age / p.life;
      switch (p.type) {
        case 'ripple': {
          const r = lerp(p.r0, p.r1, easeOutCubic(k));
          ctx.strokeStyle = hi;
          ctx.globalAlpha = (1 - k) * 0.75;
          ctx.lineWidth = Math.max(1.5, S * 0.006 * (1 - k * 0.5));
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, r, r * 0.3, 0, 0, TAU);
          ctx.stroke();
          break;
        }
        case 'drop':
          ctx.fillStyle = p.color || hi;
          ctx.globalAlpha = 0.9 * (1 - k);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, TAU);
          ctx.fill();
          break;
        case 'leaf':
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 1 - k;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.45, p.rot, 0, TAU);
          ctx.fill();
          break;
        case 'heart':
          ctx.fillStyle = '#FF7E9B';
          ctx.globalAlpha = k < 0.75 ? 1 : (1 - k) / 0.25;
          drawHeart(ctx, p.x + Math.sin(p.age * 4) * 6, p.y, p.size * (0.5 + 0.5 * easeOutBack(Math.min(1, k * 4))));
          break;
        case 'sparkle':
          ctx.fillStyle = p.color;
          ctx.globalAlpha = 1 - k * 0.6;
          drawSparkle(ctx, p.x, p.y, p.size * Math.sin(Math.min(1, k * 1.2) * Math.PI));
          break;
        case 'z':
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = Math.sin(k * Math.PI) * 0.85;
          ctx.font = `800 ${Math.round(p.size)}px system-ui, sans-serif`;
          ctx.fillText('z', p.x + Math.sin(p.age * 2) * 8, p.y);
          break;
      }
    }
    ctx.globalAlpha = 1;
  }
}
