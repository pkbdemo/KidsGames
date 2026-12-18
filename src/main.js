/**
 * KidsGames v14.0 — 晴空櫻丘小鎮 (VRoid VRM + Sanrio × Animal Crossing 3D Edition)
 * Main Application Entry Point:
 *   - Hash Routing: #hub | #garden | #onsen | #bento | #postman
 *   - Parent Settings Gate (Hold 2.2s), Eye-Care Warm Mode, Bedtime Starry Wind-Down Timer
 *   - Network-First PWA Service Worker Registration + Auto Update Check (`reg.update()`)
 */

import { AnimeThreeHost } from "./engine/threeHost.js";
import { AnimeAudioEngine } from "./engine/audioEngine.js";
import { createHubScene } from "./scenes/hubScene.js";
import { createGardenScene } from "./scenes/gardenScene.js";
import { createOnsenScene } from "./scenes/onsenScene.js";
import { createBentoScene } from "./scenes/bentoScene.js";
import { createPostmanScene } from "./scenes/postmanScene.js";

const APP_VERSION = "v14.0";

const SCENE_FACTORIES = {
  hub:     createHubScene,
  garden:  createGardenScene,
  onsen:   createOnsenScene,
  bento:   createBentoScene,
  postman: createPostmanScene,
};

const audio = new AnimeAudioEngine();

const mountEl = document.getElementById("three-mount");
const hudEl = document.getElementById("three-hud");
const splashEl = document.getElementById("splash");
const btnHome = document.getElementById("btn-home");
const btnParent = document.getElementById("btn-parent");
const parentRing = document.getElementById("parent-ring-progress");
const parentHint = document.getElementById("parent-hint");
const parentModal = document.getElementById("parent-modal");
const btnCloseParent = document.getElementById("btn-close-parent");
const versionTag = document.getElementById("app-version-tag");
const toggleSfx = document.getElementById("toggle-sfx");
const toggleVoice = document.getElementById("toggle-voice");
const toggleEyecare = document.getElementById("toggle-eyecare");
const eyecareOverlay = document.getElementById("eyecare-overlay");
const timerOptions = document.getElementById("timer-options");
const timerBadge = document.getElementById("timer-badge");
const timerText = document.getElementById("timer-text");
const bedtimeOverlay = document.getElementById("bedtime-overlay");
const btnBedtimeUnlock = document.getElementById("btn-bedtime-unlock");
const bedtimeRing = document.getElementById("bedtime-ring-progress");

if (versionTag) versionTag.textContent = APP_VERSION;

const host = new AnimeThreeHost(mountEl, hudEl);

let currentRoute = "";

function parseHashRoute() {
  const raw = (window.location.hash || "#hub").replace(/^#\/?/, "").toLowerCase();
  return SCENE_FACTORIES[raw] ? raw : "hub";
}

async function navigateTo(route, { pushHash = true } = {}) {
  const key = SCENE_FACTORIES[route] ? route : "hub";
  if (pushHash && window.location.hash !== `#${key}`) {
    window.location.hash = `#${key}`;
  }
  currentRoute = key;

  // AGENTS.md §1: Always reveal stage & Home button BEFORE mounting 3D scene so user can NEVER get stuck!
  mountEl.classList.add("stage-active");
  mountEl.classList.remove("stage-hidden");
  btnHome.classList.toggle("hidden", key === "hub");

  const factory = SCENE_FACTORIES[key];
  await host.mountScene(factory, {
    audio,
    onOpenGame: (gameKey) => {
      audio.unlock();
      navigateTo(gameKey);
    },
  });

  if (splashEl && !splashEl.classList.contains("fade-out")) {
    splashEl.classList.add("fade-out");
  }
}

// Floating Home button (always stopPropagation so it never falls through to WebGL!)
btnHome.addEventListener("pointerdown", (e) => e.stopPropagation());
btnHome.addEventListener("click", (e) => {
  e.stopPropagation();
  audio.unlock();
  audio.stopVoice();
  audio.playTap();
  navigateTo("hub");
});

window.addEventListener("hashchange", () => {
  const next = parseHashRoute();
  if (next !== currentRoute) {
    audio.stopVoice();
    navigateTo(next, { pushHash: false });
  }
});

// Unlock Web Audio cleanly on first touch/click anywhere
window.addEventListener("pointerdown", () => audio.unlock(), { once: true, passive: true });

// ── Parent Gate (Hold 2.2s on Gear or Bedtime Unlock) ──
function setupHoldButton(btn, ringEl, holdMs, onComplete, onShortTap) {
  let raf = 0;
  let startTs = 0;
  let holding = false;
  const CIRC = 176;

  function resetRing() {
    holding = false;
    cancelAnimationFrame(raf);
    if (ringEl) ringEl.style.strokeDashoffset = String(CIRC);
  }

  btn.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    audio.unlock();
    holding = true;
    startTs = performance.now();
    const step = (now) => {
      if (!holding) return;
      const pct = Math.min(1, (now - startTs) / holdMs);
      if (ringEl) ringEl.style.strokeDashoffset = String(CIRC * (1 - pct));
      if (pct >= 1) {
        resetRing();
        onComplete();
      } else {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
  });

  const cancel = (e) => {
    if (!holding) return;
    e?.stopPropagation?.();
    const elapsed = performance.now() - startTs;
    resetRing();
    if (elapsed < 400 && onShortTap) onShortTap();
  };
  window.addEventListener("pointerup", cancel);
  window.addEventListener("pointercancel", cancel);
}

let hintTimeout = 0;
setupHoldButton(
  btnParent,
  parentRing,
  2200,
  () => {
    audio.playTap();
    parentModal.classList.remove("hidden");
  },
  () => {
    parentHint.classList.add("show");
    clearTimeout(hintTimeout);
    hintTimeout = window.setTimeout(() => parentHint.classList.remove("show"), 2000);
  }
);

btnCloseParent.addEventListener("click", (e) => {
  e.stopPropagation();
  audio.playTap();
  parentModal.classList.add("hidden");
});
parentModal.addEventListener("click", (e) => {
  if (e.target === parentModal) parentModal.classList.add("hidden");
});

// ── Parent Settings Controls ──
toggleSfx.addEventListener("change", () => audio.setSfxEnabled(toggleSfx.checked));
toggleVoice.addEventListener("change", () => audio.setVoiceEnabled(toggleVoice.checked));
toggleEyecare.addEventListener("change", () => {
  eyecareOverlay.classList.toggle("active", toggleEyecare.checked);
});

// ── Bedtime Wind-Down Timer ──
let countdownSec = 0;
let countdownTimer = 0;

function enterBedtime() {
  clearInterval(countdownTimer);
  countdownSec = 0;
  timerBadge.classList.add("hidden");
  parentModal.classList.add("hidden");
  bedtimeOverlay.classList.remove("hidden");
  audio.playVoice("bedtime");
  audio.startLullaby();
}

function exitBedtime() {
  bedtimeOverlay.classList.add("hidden");
  audio.stopLullaby();
  audio.stopVoice();
  audio.playTap();
}

setupHoldButton(btnBedtimeUnlock, bedtimeRing, 1800, exitBedtime);

timerOptions.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip-btn");
  if (!btn) return;
  const mins = Number(btn.dataset.minutes);
  timerOptions.querySelectorAll(".chip-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  clearInterval(countdownTimer);

  if (mins === -1) {
    enterBedtime();
    return;
  }
  if (mins <= 0) {
    countdownSec = 0;
    timerBadge.classList.add("hidden");
    return;
  }
  countdownSec = mins * 60;
  timerBadge.classList.remove("hidden");
  const renderTimer = () => {
    const m = Math.floor(countdownSec / 60);
    const s = countdownSec % 60;
    timerText.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };
  renderTimer();
  countdownTimer = window.setInterval(() => {
    countdownSec -= 1;
    if (countdownSec <= 0) {
      enterBedtime();
    } else {
      renderTimer();
    }
  }, 1000);
});

// ── PWA Service Worker Registration + Update Check (AGENTS.md §5) ──
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        try { reg.update(); } catch {}
      })
      .catch(() => {});
  });
}

// Boot directly into current hash route!
navigateTo(parseHashRoute(), { pushHash: false });
