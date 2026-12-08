/**
 * KidsGames 5-Second Hand-Drawn Watercolor Intro & Colab Bedtime Animation Controller
 * - Runs a crisp 5.0s opening storybook sequence while PixiJS preloads cleanly behind it.
 * - Tap anywhere to skip immediately once PixiJS is ready.
 * - Automatically upgrades to Colab-generated Animated WebPs via assets/colab-media.json
 *   with ZERO 404 console errors.
 * - Removes itself cleanly from DOM on finish to keep mobile GPU/memory spotless.
 */
(function initKidsGamesIntroAndColabMedia() {
  const DEFAULT_DURATION_MS = 5000;
  const HARD_TIMEOUT_MS = 7800;
  const stage = document.getElementById('intro-stage');
  const artImg = document.getElementById('intro-art-img');
  const splashEl = document.getElementById('splash');
  const bedtimeOverlay = document.getElementById('bedtime-overlay');

  if (!stage) return;

  // Skip intro on WebGL recovery reload or explicit ?skipIntro=1 query
  const params = new URLSearchParams(window.location.search);
  const isRecoveryReload = (() => {
    try {
      const ts = Number(sessionStorage.getItem('kids_webgl_reload_ts') || '0');
      return ts > 0 && Date.now() - ts < 16000;
    } catch {
      return false;
    }
  })();

  if (params.get('skipIntro') === '1' || isRecoveryReload) {
    stage.remove();
    return;
  }

  let finished = false;
  let userSkipped = false;
  let minTimerDone = false;
  let appBooted = false;
  let introDurationMs = DEFAULT_DURATION_MS;
  let minTimerId = null;
  let hardTimerId = null;
  let pollTimerId = null;

  function isAppReady() {
    if (!splashEl) return true;
    return splashEl.classList.contains('hidden') || splashEl.classList.contains('fade-out');
  }

  function finishIntro() {
    if (finished) return;
    finished = true;
    if (minTimerId) clearTimeout(minTimerId);
    if (hardTimerId) clearTimeout(hardTimerId);
    if (pollTimerId) clearInterval(pollTimerId);

    stage.classList.add('intro-exit');
    window.setTimeout(() => {
      stage.classList.add('intro-gone');
      if (stage.parentNode) stage.parentNode.removeChild(stage);
    }, 580);
  }

  function tryFinish() {
    if (finished) return;
    if (isAppReady()) appBooted = true;
    if ((minTimerDone || userSkipped) && appBooted) {
      finishIntro();
    }
  }

  // Allow gentle tap-to-skip anywhere on the intro stage
  stage.addEventListener(
    'pointerdown',
    (e) => {
      e.stopPropagation();
      userSkipped = true;
      tryFinish();
    },
    { passive: true }
  );

  // Poll splash completion cleanly (lightweight, cleared on finish)
  pollTimerId = window.setInterval(() => {
    if (isAppReady()) {
      appBooted = true;
      tryFinish();
    }
  }, 120);

  // Schedule exact 5-second display duration
  function startTimers(durationMs) {
    introDurationMs = Math.max(2000, Math.min(8000, Number(durationMs) || DEFAULT_DURATION_MS));
    stage.style.setProperty('--intro-duration', `${introDurationMs}ms`);
    if (minTimerId) clearTimeout(minTimerId);
    minTimerId = window.setTimeout(() => {
      minTimerDone = true;
      tryFinish();
    }, introDurationMs);
  }

  startTimers(DEFAULT_DURATION_MS);

  // Hard guard so intro can never lock the screen on slow/offline boots
  hardTimerId = window.setTimeout(() => {
    appBooted = true;
    minTimerDone = true;
    finishIntro();
  }, HARD_TIMEOUT_MS);

  // Check zero-404 manifest for drop-in Colab Animated WebP assets
  let bedtimeAnimUrl = null;
  fetch('./assets/colab-media.json', { cache: 'no-cache' })
    .then((res) => (res.ok ? res.json() : null))
    .then((cfg) => {
      if (!cfg) return;
      if (typeof cfg.introDurationMs === 'number' && cfg.introDurationMs !== DEFAULT_DURATION_MS) {
        startTimers(cfg.introDurationMs);
      }
      if (cfg.introAnimatedWebp && artImg && !finished) {
        const pre = new Image();
        pre.decoding = 'async';
        pre.onload = () => {
          if (finished) return;
          artImg.src = cfg.introAnimatedWebp;
          stage.classList.add('intro-has-anim');
        };
        pre.src = cfg.introAnimatedWebp;
      }
      if (cfg.bedtimeAnimatedWebp) {
        bedtimeAnimUrl = cfg.bedtimeAnimatedWebp;
        setupBedtimeUpgrade();
      }
    })
    .catch(() => {
      // Offline or manifest unavailable — gracefully keep built-in watercolor intro
    });

  // Auto-upgrade Bedtime Mode overlay when Colab bedtime-loop.webp is configured
  function setupBedtimeUpgrade() {
    if (!bedtimeOverlay || !bedtimeAnimUrl) return;
    const bedImg = bedtimeOverlay.querySelector('.bedtime-bg');
    if (!bedImg) return;
    const staticSrc = bedImg.getAttribute('src') || './assets/bg-bedtime.webp';

    const syncBedtimeArt = () => {
      const visible = !bedtimeOverlay.classList.contains('hidden');
      if (visible && bedImg.getAttribute('src') !== bedtimeAnimUrl) {
        const pre = new Image();
        pre.decoding = 'async';
        pre.onload = () => {
          if (!bedtimeOverlay.classList.contains('hidden')) {
            bedImg.src = bedtimeAnimUrl;
          }
        };
        pre.src = bedtimeAnimUrl;
      } else if (!visible && bedImg.getAttribute('src') !== staticSrc) {
        // Restore lightweight static frame when leaving bedtime to save mobile RAM
        bedImg.src = staticSrc;
      }
    };

    const obs = new MutationObserver(syncBedtimeArt);
    obs.observe(bedtimeOverlay, { attributes: true, attributeFilter: ['class'] });
    syncBedtimeArt();
  }
})();
