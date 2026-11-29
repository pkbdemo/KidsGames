/**
 * Main App Controller - Hub, iPad A16 touch protection, Parent Gate (2.5s hold),
 * Eye-Care Mode, Gentle Bedtime Wind-Down ("晚安月亮"), and PWA registration
 */
(function () {
  const STORAGE_KEY = 'kids_wonderland_settings_v1';
  const HOLD_DURATION_MS = 2200;
  const RING_CIRCUMFERENCE = 176;

  const state = {
    activeGameKey: null,
    settings: {
      sfx: true,
      voice: true,
      eyecare: false
    },
    timerSecondsLeft: 0,
    timerInterval: null,
    isBedtime: false
  };

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.assign(state.settings, saved);
    } catch (_) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings));
    } catch (_) {}
  }

  function applySettings() {
    window.KidsAudio.sfxEnabled = state.settings.sfx;
    window.KidsAudio.voiceEnabled = state.settings.voice;
    document.getElementById('toggle-sfx').checked = state.settings.sfx;
    document.getElementById('toggle-voice').checked = state.settings.voice;
    document.getElementById('toggle-eyecare').checked = state.settings.eyecare;
    document.getElementById('eyecare-overlay').classList.toggle('active', state.settings.eyecare);
  }

  /** Render custom SVG artwork into Hub cards, Sun, and Bedtime overlay */
  function hydrateArtwork() {
    document.getElementById('hub-sun').innerHTML = window.KidsArt.sun();
    document.getElementById('art-bubbles').innerHTML = window.KidsArt.cardBubbles();
    document.getElementById('art-peekaboo').innerHTML = window.KidsArt.cardPeekaboo();
    document.getElementById('art-fireworks').innerHTML = window.KidsArt.cardFireworks();
    document.getElementById('art-xylophone').innerHTML = window.KidsArt.cardXylophone();
    document.getElementById('art-feedbear').innerHTML = window.KidsArt.cardFeedbear();
    document.getElementById('bedtime-moon').innerHTML = window.KidsArt.moon();
    document.getElementById('bedtime-animals').innerHTML = window.KidsArt.sleepingFriends();

    // Generate twinkling stars in Bedtime view
    const starBox = document.getElementById('night-stars');
    starBox.innerHTML = '';
    for (let i = 0; i < 45; i++) {
      const s = document.createElement('div');
      s.className = 'night-star';
      const sz = 4 + Math.random() * 6;
      s.style.width = `${sz}px`;
      s.style.height = `${sz}px`;
      s.style.left = `${Math.random() * 100}%`;
      s.style.top = `${Math.random() * 100}%`;
      s.style.animationDelay = `${Math.random() * 3}s`;
      starBox.appendChild(s);
    }
  }

  /** Navigate into a mini-game */
  function openGame(gameKey, originX, originY) {
    const game = window.KidsGames && window.KidsGames[gameKey];
    if (!game) return;

    window.KidsAudio.unlock();
    window.KidsAudio.playGiggle();
    if (originX && originY) {
      window.KidsFX.burst(originX, originY, { count: 18, shapes: ['star', 'heart'] });
    }

    if (state.activeGameKey && window.KidsGames[state.activeGameKey]) {
      window.KidsGames[state.activeGameKey].unmount();
    }

    state.activeGameKey = gameKey;
    const stage = document.getElementById('game-stage');
    stage.innerHTML = '';
    game.mount(stage);

    document.getElementById('hub-view').classList.remove('active');
    document.getElementById('game-view').classList.add('active');
    document.getElementById('btn-home').classList.remove('hidden');

    const names = {
      bubbles: '來戳泡泡囉！',
      peekaboo: '動物躲貓貓！',
      fireworks: '畫出魔法煙火吧！',
      xylophone: '一起彈彩虹木琴！',
      feedbear: '餵小熊吃點心囉！'
    };
    if (names[gameKey]) {
      setTimeout(() => window.KidsAudio.speak(names[gameKey], { force: true }), 200);
    }
  }

  /** Return to Home Hub */
  function goHome() {
    window.KidsAudio.unlock();
    window.KidsAudio.playSoftTap();

    if (state.activeGameKey && window.KidsGames[state.activeGameKey]) {
      window.KidsGames[state.activeGameKey].unmount();
    }
    state.activeGameKey = null;
    document.getElementById('game-stage').innerHTML = '';
    document.getElementById('game-view').classList.remove('active');
    document.getElementById('hub-view').classList.add('active');
    document.getElementById('btn-home').classList.add('hidden');
  }

  /** Attach toddler-proof long-press ring to a button */
  function setupLongPress(btnEl, ringEl, onComplete, onShortTap) {
    let rafId = null;
    let startTime = 0;
    let holding = false;

    const reset = () => {
      holding = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      btnEl.classList.remove('holding');
      ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    };

    const tick = (now) => {
      if (!holding) return;
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / HOLD_DURATION_MS);
      ringEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
      if (ratio >= 1) {
        reset();
        onComplete();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    btnEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      window.KidsAudio.unlock();
      holding = true;
      startTime = performance.now();
      btnEl.classList.add('holding');
      rafId = requestAnimationFrame(tick);
    });

    const cancel = () => {
      if (!holding) return;
      const elapsed = performance.now() - startTime;
      reset();
      if (elapsed < 450 && onShortTap) onShortTap();
    };

    btnEl.addEventListener('pointerup', cancel);
    btnEl.addEventListener('pointerleave', cancel);
    btnEl.addEventListener('pointercancel', cancel);
  }

  /** Gentle Bedtime Timer */
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function setBedtimeTimer(minutes) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;

    const badge = document.getElementById('timer-badge');
    const text = document.getElementById('timer-text');

    if (minutes === -1) {
      badge.classList.add('hidden');
      closeParentModal();
      enterBedtimeMode();
      return;
    }

    if (minutes <= 0) {
      state.timerSecondsLeft = 0;
      badge.classList.add('hidden');
      return;
    }

    state.timerSecondsLeft = minutes * 60;
    text.textContent = formatTime(state.timerSecondsLeft);
    badge.classList.remove('hidden');

    state.timerInterval = setInterval(() => {
      state.timerSecondsLeft--;
      if (state.timerSecondsLeft <= 0) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        badge.classList.add('hidden');
        enterBedtimeMode();
      } else {
        text.textContent = formatTime(state.timerSecondsLeft);
      }
    }, 1000);
  }

  function enterBedtimeMode() {
    state.isBedtime = true;
    document.getElementById('bedtime-overlay').classList.remove('hidden');
    window.KidsAudio.playLullaby();
    setTimeout(() => {
      window.KidsAudio.speak('天黑囉，小動物要睡覺了，明天再一起玩喔，晚安！', {
        force: true,
        rate: 0.85,
        pitch: 1.05
      });
    }, 600);
  }

  function exitBedtimeMode() {
    state.isBedtime = false;
    window.KidsAudio.stopLullaby();
    document.getElementById('bedtime-overlay').classList.add('hidden');
    window.KidsAudio.playGiggle();
    // Reset active timer chip to "Off"
    document.querySelectorAll('#timer-options .chip-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.minutes === '0');
    });
  }

  function openParentModal() {
    window.KidsAudio.playSoftTap();
    document.getElementById('parent-modal').classList.remove('hidden');
  }

  function closeParentModal() {
    document.getElementById('parent-modal').classList.add('hidden');
  }

  /** Guard against iPad Safari pinch-zoom, double-tap zoom, and context menu */
  function setupIpadTouchGuards() {
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('gestureend', (e) => e.preventDefault(), { passive: false });

    // Unlock audio reliably on first touch anywhere
    const firstTouch = () => {
      window.KidsAudio.unlock();
      window.removeEventListener('pointerdown', firstTouch);
      window.removeEventListener('touchstart', firstTouch);
    };
    window.addEventListener('pointerdown', firstTouch, { passive: true });
    window.addEventListener('touchstart', firstTouch, { passive: true });
  }

  function init() {
    loadSettings();
    hydrateArtwork();
    applySettings();
    setupIpadTouchGuards();
    window.KidsFX.init(document.getElementById('fx-canvas'));

    // Hub game cards
    document.getElementById('game-grid').addEventListener('pointerdown', (e) => {
      const card = e.target.closest('.game-card');
      if (!card) return;
      e.preventDefault();
      openGame(card.dataset.game, e.clientX, e.clientY);
    });

    // Interactive smiling sun on Hub!
    const sunEl = document.getElementById('hub-sun');
    sunEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      window.KidsAudio.unlock();
      sunEl.classList.remove('spin-giggle');
      void sunEl.offsetWidth;
      sunEl.classList.add('spin-giggle');
      window.KidsAudio.playGiggle();
      window.KidsAudio.speak('太陽公公早安！', { force: true });
      window.KidsFX.burst(e.clientX, e.clientY, {
        count: 16,
        shapes: ['star'],
        colors: ['#FFE066', '#FFB74D', '#FFFFFF']
      });
    });

    // Home button
    document.getElementById('btn-home').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      goHome();
    });

    // Parent long-press gate
    let hintTimeout = null;
    const hintEl = document.getElementById('parent-hint');
    setupLongPress(
      document.getElementById('btn-parent'),
      document.getElementById('parent-ring-progress'),
      openParentModal,
      () => {
        clearTimeout(hintTimeout);
        hintEl.classList.add('show');
        hintTimeout = setTimeout(() => hintEl.classList.remove('show'), 1800);
      }
    );

    // Bedtime long-press unlock
    setupLongPress(
      document.getElementById('btn-bedtime-unlock'),
      document.getElementById('bedtime-ring-progress'),
      exitBedtimeMode
    );

    // Parent modal controls
    document.getElementById('btn-close-parent').addEventListener('click', closeParentModal);
    document.getElementById('parent-modal').addEventListener('click', (e) => {
      if (e.target.id === 'parent-modal') closeParentModal();
    });

    document.getElementById('toggle-sfx').addEventListener('change', (e) => {
      state.settings.sfx = e.target.checked;
      applySettings();
      saveSettings();
    });
    document.getElementById('toggle-voice').addEventListener('change', (e) => {
      state.settings.voice = e.target.checked;
      applySettings();
      saveSettings();
    });
    document.getElementById('toggle-eyecare').addEventListener('change', (e) => {
      state.settings.eyecare = e.target.checked;
      applySettings();
      saveSettings();
    });

    document.getElementById('timer-options').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      const mins = Number(btn.dataset.minutes);
      if (mins !== -1) {
        document.querySelectorAll('#timer-options .chip-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      }
      setBedtimeTimer(mins);
    });

    // Support optional direct game hash (e.g. #bubbles, #peekaboo, #bedtime)
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash === 'bedtime') {
      document.getElementById('bedtime-overlay').classList.add('instant');
      enterBedtimeMode();
    } else if (initialHash && window.KidsGames && window.KidsGames[initialHash]) {
      document.body.classList.add('no-anim');
      openGame(initialHash);
      requestAnimationFrame(() => document.body.classList.remove('no-anim'));
    }

    // Register Service Worker for offline iPad Home Screen play
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
