/**
 * Game 5: 餵小熊吃點心 (Feed the Little Bear)
 * - Ultra-forgiving toddler controls: BOTH single-tap (auto-flies into mouth!) AND drag-to-mouth work
 * - Bear opens mouth wide when food approaches, chomps happily, and does a dance every 5 treats!
 * - Tapping the bear directly makes it giggle and wiggle
 */
(function () {
  const FOODS = [
    { key: 'strawberry', name: '草莓', yummy: '草莓好好吃！' },
    { key: 'apple', name: '蘋果', yummy: '脆脆的蘋果！' },
    { key: 'banana', name: '香蕉', yummy: '甜甜的香蕉！' },
    { key: 'watermelon', name: '西瓜', yummy: '多汁的大西瓜！' },
    { key: 'cupcake', name: '小蛋糕', yummy: '好甜的小蛋糕！' },
    { key: 'cookie', name: '小餅乾', yummy: '香香的小餅乾！' }
  ];

  class FeedBearGame {
    constructor() {
      this.fedCount = 0;
      this.bearWrapper = null;
      this.bearArt = null;
      this.bearBubble = null;
      this.scoreNum = null;
      this.isBusy = false;
      this.bubbleTimer = null;
      this.activeDrag = null;
    }

    mount(container) {
      this.fedCount = 0;
      this.isBusy = false;
      this.activeDrag = null;

      container.innerHTML = `
        <div class="bear-stage">
          <div class="bear-score">
            <span>💖</span>
            <span id="bear-score-num">0</span>
          </div>

          <div class="bear-zone">
            <div class="bear-wrapper" id="bear-wrapper" role="button" aria-label="可愛小熊">
              <div id="bear-art">${window.KidsArt.bear('idle')}</div>
              <div class="bear-bubble" id="bear-bubble">好好吃！</div>
            </div>
          </div>

          <div class="food-tray" id="food-tray">
            ${FOODS.map(
              (f) => `
              <div class="food-item" data-food="${f.key}" role="button" aria-label="${f.name}">
                ${window.KidsArt.foods[f.key]()}
              </div>`
            ).join('')}
          </div>
        </div>
      `;

      this.bearWrapper = container.querySelector('#bear-wrapper');
      this.bearArt = container.querySelector('#bear-art');
      this.bearBubble = container.querySelector('#bear-bubble');
      this.scoreNum = container.querySelector('#bear-score-num');

      // Tap bear directly -> giggle!
      this.bearWrapper.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        window.KidsAudio.unlock();
        if (this.isBusy) return;
        this._setBearMood('happy');
        this.bearWrapper.classList.remove('giggle');
        void this.bearWrapper.offsetWidth;
        this.bearWrapper.classList.add('giggle');
        window.KidsAudio.playGiggle();
        this._showBubble('嘻嘻！');
        window.KidsAudio.speak('嘻嘻！肚子好餓喔！');
        window.KidsFX.burst(e.clientX, e.clientY, { count: 14, shapes: ['heart', 'star'] });
        setTimeout(() => {
          if (!this.isBusy) this._setBearMood('idle');
        }, 700);
      });

      // Food items: support both easy tap AND drag-to-mouth
      const tray = container.querySelector('#food-tray');
      tray.querySelectorAll('.food-item').forEach((item) => {
        item.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          window.KidsAudio.unlock();
          this._startFoodInteraction(item, e);
        });
      });

      this.boundMove = (e) => this._onMove(e);
      this.boundUp = (e) => this._onUp(e);
      window.addEventListener('pointermove', this.boundMove);
      window.addEventListener('pointerup', this.boundUp);
      window.addEventListener('pointercancel', this.boundUp);
    }

    _setBearMood(mood) {
      if (!this.bearArt) return;
      this.bearArt.innerHTML = window.KidsArt.bear(mood);
    }

    _showBubble(text) {
      if (!this.bearBubble) return;
      clearTimeout(this.bubbleTimer);
      this.bearBubble.textContent = text;
      this.bearBubble.classList.add('show');
      this.bubbleTimer = setTimeout(() => {
        if (this.bearBubble) this.bearBubble.classList.remove('show');
      }, 1500);
    }

    _getBearMouthCenter() {
      const rect = this.bearWrapper.getBoundingClientRect();
      return {
        x: rect.left + rect.width * 0.5,
        y: rect.top + rect.height * 0.62,
        radius: Math.max(105, rect.width * 0.45)
      };
    }

    _startFoodInteraction(itemEl, e) {
      if (this.activeDrag) return;
      const foodKey = itemEl.dataset.food;
      const food = FOODS.find((f) => f.key === foodKey);
      if (!food) return;

      const floater = document.createElement('div');
      floater.className = 'flying-food';
      floater.innerHTML = window.KidsArt.foods[food.key]();
      floater.style.left = `${e.clientX}px`;
      floater.style.top = `${e.clientY}px`;
      document.body.appendChild(floater);

      itemEl.style.opacity = '0.35';
      this._setBearMood('open');
      window.KidsAudio.playSoftTap();

      this.activeDrag = {
        pointerId: e.pointerId,
        food,
        itemEl,
        floater,
        startX: e.clientX,
        startY: e.clientY,
        curX: e.clientX,
        curY: e.clientY,
        movedDist: 0
      };
    }

    _onMove(e) {
      const drag = this.activeDrag;
      if (!drag || e.pointerId !== drag.pointerId) return;
      drag.curX = e.clientX;
      drag.curY = e.clientY;
      drag.movedDist = Math.hypot(drag.curX - drag.startX, drag.curY - drag.startY);
      drag.floater.style.left = `${e.clientX}px`;
      drag.floater.style.top = `${e.clientY}px`;

      // Magnetic auto-eat as soon as food approaches the bear's face!
      const mouth = this._getBearMouthCenter();
      if (Math.hypot(e.clientX - mouth.x, e.clientY - mouth.y) < mouth.radius) {
        this._commitFeed(drag);
      }
    }

    _onUp(e) {
      const drag = this.activeDrag;
      if (!drag || e.pointerId !== drag.pointerId) return;

      // Forgiving 2-year-old UX: whether she tapped OR dragged toward bear, fly it gently into the mouth!
      this._commitFeed(drag);
    }

    _commitFeed(drag) {
      this.activeDrag = null;
      const mouth = this._getBearMouthCenter();
      const floater = drag.floater;
      const startX = drag.curX;
      const startY = drag.curY;
      const startTime = performance.now();
      const duration = 340;

      const animate = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Playful parabolic arc into the bear's mouth
        const ease = 1 - Math.pow(1 - t, 3);
        const arcLift = Math.sin(t * Math.PI) * 75;
        const x = startX + (mouth.x - startX) * ease;
        const y = startY + (mouth.y - startY) * ease - arcLift;
        const scale = 1 - t * 0.45;
        floater.style.left = `${x}px`;
        floater.style.top = `${y}px`;
        floater.style.transform = `translate(-50%, -50%) scale(${scale})`;

        if (t < 1) {
          requestAnimationFrame(animate);
        } else {
          floater.remove();
          drag.itemEl.style.opacity = '1';
          this._eatFood(drag.food, mouth.x, mouth.y);
        }
      };

      requestAnimationFrame(animate);
    }

    _eatFood(food, mx, my) {
      this.isBusy = true;
      this.fedCount++;
      if (this.scoreNum) this.scoreNum.textContent = String(this.fedCount);

      this._setBearMood('happy');
      this.bearWrapper.classList.remove('eating', 'happy-dance');
      void this.bearWrapper.offsetWidth;
      this.bearWrapper.classList.add('eating');

      window.KidsAudio.playChomp();
      this._showBubble(`啊嗚！${food.name}！`);
      window.KidsAudio.speak(`啊嗚！${food.yummy}`, { force: true });
      window.KidsFX.burst(mx, my, {
        count: 18,
        shapes: ['heart', 'star'],
        colors: ['#FF7A90', '#FFD166', '#FF9CE3', '#7CE89B']
      });

      const isParty = this.fedCount % 5 === 0;
      setTimeout(() => {
        if (!this.bearWrapper) return;
        this.bearWrapper.classList.remove('eating');
        if (isParty) {
          this.bearWrapper.classList.add('happy-dance');
          window.KidsAudio.playCelebrate();
          window.KidsFX.confettiShower();
          this._showBubble('吃飽好開心！🎉');
          window.KidsAudio.speak('哇！小熊吃得好開心喔！', { force: true });
          setTimeout(() => {
            if (this.bearWrapper) this.bearWrapper.classList.remove('happy-dance');
            this._setBearMood('idle');
            this.isBusy = false;
          }, 1100);
        } else {
          this._setBearMood('idle');
          this.isBusy = false;
        }
      }, 900);
    }

    unmount() {
      if (this.boundMove) window.removeEventListener('pointermove', this.boundMove);
      if (this.boundUp) {
        window.removeEventListener('pointerup', this.boundUp);
        window.removeEventListener('pointercancel', this.boundUp);
      }
      if (this.activeDrag && this.activeDrag.floater) {
        this.activeDrag.floater.remove();
      }
      this.activeDrag = null;
      clearTimeout(this.bubbleTimer);
    }
  }

  window.KidsGames = window.KidsGames || {};
  window.KidsGames.feedbear = new FeedBearGame();
})();
