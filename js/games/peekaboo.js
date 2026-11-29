/**
 * Game 2: 動物躲貓貓 (Peek-a-Boo Animal Friends)
 * - 6 large cozy hiding spots gently wiggling to invite toddler taps
 * - Tap -> adorable animal pops out with musical sound + friendly zh-TW voice!
 * - Auto-hides and rotates animals after a few seconds for endless surprise
 */
(function () {
  const SPOTS = ['barn', 'bush', 'cloud', 'gift', 'tree', 'mushroom'];

  const ANIMALS = [
    { key: 'cat', name: '小貓', sound: '喵喵！', speak: '喵喵！是小貓！' },
    { key: 'dog', name: '小狗', sound: '汪汪！', speak: '汪汪！是小狗！' },
    { key: 'duck', name: '小鴨', sound: '呱呱！', speak: '呱呱！是小鴨！' },
    { key: 'cow', name: '小牛', sound: '哞～！', speak: '哞！是小牛！' },
    { key: 'frog', name: '青蛙', sound: '呱呱！', speak: '呱呱！是小青蛙！' },
    { key: 'sheep', name: '綿羊', sound: '咩咩！', speak: '咩咩！是小綿羊！' },
    { key: 'bunny', name: '兔子', sound: '跳跳！', speak: '蹦蹦跳！是小兔子！' },
    { key: 'elephant', name: '大象', sound: '噗～！', speak: '噗！是小大象！' }
  ];

  class PeekabooGame {
    constructor() {
      this.timers = new Map();
      this.slotAnimals = [];
    }

    mount(container) {
      this._clearTimers();
      this.slotAnimals = this._pickInitialAnimals();

      container.innerHTML = `
        <div class="peekaboo-stage">
          <div class="peek-grid" id="peek-grid"></div>
        </div>
      `;

      const grid = container.querySelector('#peek-grid');

      SPOTS.forEach((spotKey, idx) => {
        const animal = this.slotAnimals[idx];
        const spotBtn = document.createElement('button');
        spotBtn.type = 'button';
        spotBtn.className = 'peek-spot';
        spotBtn.setAttribute('aria-label', '躲貓貓藏身處');
        spotBtn.innerHTML = `
          <div class="peek-cover">${window.KidsArt.hidingSpots[spotKey]()}</div>
          <div class="peek-animal">
            <div class="peek-animal-svg">${window.KidsArt.animals[animal.key]()}</div>
            <div class="peek-speech">${animal.sound} ${animal.name}</div>
          </div>
        `;

        spotBtn.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          window.KidsAudio.unlock();
          this._onTapSpot(spotBtn, idx, e.clientX, e.clientY);
        });

        grid.appendChild(spotBtn);
      });
    }

    _pickInitialAnimals() {
      const shuffled = [...ANIMALS].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, SPOTS.length);
    }

    _pickNextAnimal(currentKey) {
      const candidates = ANIMALS.filter((a) => a.key !== currentKey);
      return candidates[Math.floor(Math.random() * candidates.length)];
    }

    _onTapSpot(el, idx, clientX, clientY) {
      const isRevealed = el.classList.contains('revealed');

      if (this.timers.has(idx)) {
        clearTimeout(this.timers.get(idx));
        this.timers.delete(idx);
      }

      if (isRevealed) {
        // Already peeking -> giggle & play sound again, then gently hide
        const animal = this.slotAnimals[idx];
        window.KidsAudio.playPeekaboo(animal.key);
        window.KidsAudio.speak(animal.speak, { force: true });
        window.KidsFX.burst(clientX, clientY, { count: 14, shapes: ['heart', 'star'] });

        const t = setTimeout(() => this._hideAndSwap(el, idx), 1600);
        this.timers.set(idx, t);
        return;
      }

      // Pop out!
      const animal = this.slotAnimals[idx];
      el.classList.add('revealed');
      window.KidsAudio.playPeekaboo(animal.key);
      window.KidsAudio.speak(animal.speak, { force: true });
      window.KidsFX.burst(clientX, clientY, {
        count: 20,
        shapes: ['star', 'heart', 'note']
      });

      // Automatically hide again after 3.8s and bring a fresh animal surprise
      const t = setTimeout(() => this._hideAndSwap(el, idx), 3800);
      this.timers.set(idx, t);
    }

    _hideAndSwap(el, idx) {
      el.classList.remove('revealed');
      this.timers.delete(idx);

      // Swap the hidden animal after cover slides back
      const swapT = setTimeout(() => {
        const nextAnimal = this._pickNextAnimal(this.slotAnimals[idx].key);
        this.slotAnimals[idx] = nextAnimal;
        const svgWrap = el.querySelector('.peek-animal-svg');
        const speechEl = el.querySelector('.peek-speech');
        if (svgWrap) svgWrap.innerHTML = window.KidsArt.animals[nextAnimal.key]();
        if (speechEl) speechEl.textContent = `${nextAnimal.sound} ${nextAnimal.name}`;
      }, 380);
      this.timers.set(`swap-${idx}`, swapT);
    }

    _clearTimers() {
      this.timers.forEach((t) => clearTimeout(t));
      this.timers.clear();
    }

    unmount() {
      this._clearTimers();
    }
  }

  window.KidsGames = window.KidsGames || {};
  window.KidsGames.peekaboo = new PeekabooGame();
})();
