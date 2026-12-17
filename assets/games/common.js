/**
 * KidsGames v12.0 — Shared Studio Ghibli 3D Scene Helpers
 * Strictly compliant with AGENTS.md:
 *   - Dual-axis (hFov + vFov) camera framing so mobile portrait & tablet landscape never clip
 *   - Window-bound pointermove / pointerup / pointercancel drag controller
 *   - Timer pool with destroyed-guard preventing post-unmount callbacks
 *   - Zero backdrop-filter: blur() over WebGL (solid/translucent parchment-ink capsules only)
 */

import { getGhibliThree } from "../ghibli-npr.js";

const ptrNDC = { x: 0, y: 0, active: false };

export function setGhibliPointerNDC(x, y) {
  ptrNDC.x = Math.max(-1, Math.min(1, x));
  ptrNDC.y = Math.max(-1, Math.min(1, y));
  ptrNDC.active = true;
}

export function getGhibliPointerNDC() {
  return ptrNDC;
}

export function createTimerPool() {
  const ids = new Set();
  const pool = {
    destroyed: false,
    after(fn, ms) {
      if (pool.destroyed) return null;
      const id = setTimeout(() => {
        ids.delete(id);
        if (!pool.destroyed) fn();
      }, ms);
      ids.add(id);
      return id;
    },
    clearAll() {
      pool.destroyed = true;
      for (const id of ids) clearTimeout(id);
      ids.clear();
    },
  };
  return pool;
}

/**
 * Dual-axis camera distance framing (AGENTS.md §3):
 * Fits BOTH worldW (horizontal) AND worldH (vertical) cleanly inside any aspect ratio.
 */
export function fitGhibliCamera(
  camera,
  width,
  height,
  {
    worldW = 8.2,
    worldH = 6.2,
    targetX = 0,
    targetY = 1.0,
    targetZ = 0,
    elevDeg = 16,
    yawDeg = 0,
    minDist = 5.5,
    maxDist = 26.0,
    margin = 1.10,
  } = {}
) {
  const aspect = Math.max(0.42, width / Math.max(1, height));
  camera.aspect = aspect;
  const vFov = (camera.fov * Math.PI) / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov * 0.5) * aspect);

  const distV = (worldH * 0.5 * margin) / Math.tan(vFov * 0.5);
  const distH = (worldW * 0.5 * margin) / Math.tan(hFov * 0.5);
  const dist = Math.max(minDist, Math.min(maxDist, Math.max(distV, distH)));

  const el = (elevDeg * Math.PI) / 180;
  const yw = (yawDeg * Math.PI) / 180;
  const ch = Math.cos(el) * dist;

  camera.position.set(
    targetX + Math.sin(yw) * ch,
    targetY + Math.sin(el) * dist,
    targetZ + Math.cos(yw) * ch
  );
  camera.lookAt(targetX, targetY, targetZ);
  camera.updateProjectionMatrix();
  return dist;
}

/**
 * Analytical Raycast & Plane Drag Helper (Zero extra allocations per move)
 */
export function createRayHelper(camera, domElement) {
  const T = getGhibliThree();
  const raycaster = new T.Raycaster();
  const ndc = new T.Vector2();
  const hitPt = new T.Vector3();

  function updateRay(clientX, clientY) {
    const r = domElement.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    ndc.x = ((clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    return true;
  }

  return {
    pick(clientX, clientY, objects) {
      if (!updateRay(clientX, clientY)) return [];
      return raycaster.intersectObjects(objects, true);
    },
    intersectZ(clientX, clientY, planeZ = 0) {
      if (!updateRay(clientX, clientY)) return null;
      const ro = raycaster.ray.origin;
      const rd = raycaster.ray.direction;
      if (Math.abs(rd.z) < 1e-4) return null;
      const t = (planeZ - ro.z) / rd.z;
      if (t < 0) return null;
      hitPt.set(ro.x + rd.x * t, ro.y + rd.y * t, planeZ);
      return hitPt;
    },
    intersectY(clientX, clientY, planeY = 0) {
      if (!updateRay(clientX, clientY)) return null;
      const ro = raycaster.ray.origin;
      const rd = raycaster.ray.direction;
      if (Math.abs(rd.y) < 1e-4) return null;
      const t = (planeY - ro.y) / rd.y;
      if (t < 0) return null;
      hitPt.set(ro.x + rd.x * t, planeY, ro.z + rd.z * t);
      return hitPt;
    },
    getNDC(clientX, clientY) {
      const r = domElement.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return { x: 0, y: 0 };
      return {
        x: ((clientX - r.left) / r.width) * 2 - 1,
        y: -((clientY - r.top) / r.height) * 2 + 1,
      };
    },
  };
}

/**
 * Window-bound pointer drag/tap controller (AGENTS.md §4: never stuck on fast exit!)
 */
export function bindWindowPointer(domElement, { onDown, onMove, onUp }) {
  let activeId = null;

  const handleDown = (e) => {
    if (activeId !== null && e.pointerId !== activeId) return;
    activeId = e.pointerId;
    onDown?.(e);
  };
  const handleMove = (e) => {
    if (activeId !== null && e.pointerId !== activeId) return;
    onMove?.(e);
  };
  const handleUp = (e) => {
    if (activeId !== null && e.pointerId !== activeId) return;
    activeId = null;
    onUp?.(e);
  };

  domElement.addEventListener("pointerdown", handleDown);
  window.addEventListener("pointermove", handleMove, { passive: true });
  window.addEventListener("pointerup", handleUp);
  window.addEventListener("pointercancel", handleUp);

  return () => {
    domElement.removeEventListener("pointerdown", handleDown);
    window.removeEventListener("pointermove", handleMove);
    window.removeEventListener("pointerup", handleUp);
    window.removeEventListener("pointercancel", handleUp);
  };
}

/**
 * Expressive 60fps Ghibli Character Rig Animator (breathing, blinking, gaze, joy bounce!)
 */
export function createCharRigState(inst, { baseY = 0, phase = Math.random() * 6.28 } = {}) {
  return {
    root: inst?.root || null,
    parts: inst?.parts || {},
    eyes: inst?.eyes || null,
    baseY,
    phase,
    happyTimer: 0,
    hopVel: 0,
    hopY: 0,
    blinkTimer: 1.5 + Math.random() * 2.5,
    blinkProg: 0,
  };
}

export function triggerCharJoy(rig, dur = 1.1, hop = 4.2) {
  if (!rig) return;
  rig.happyTimer = Math.max(rig.happyTimer, dur);
  rig.hopVel = Math.max(rig.hopVel, hop);
}

export function tickCharRig(rig, dt, t, { gaze = true, breathAmp = 0.032 } = {}) {
  if (!rig || !rig.root) return;
  const p = rig.parts;

  // Hop physics
  if (rig.hopY > 0 || rig.hopVel > 0) {
    rig.hopY += rig.hopVel * dt;
    rig.hopVel -= 14.5 * dt;
    if (rig.hopY <= 0) {
      rig.hopY = 0;
      rig.hopVel = 0;
    }
  }
  rig.root.position.y = rig.baseY + rig.hopY;

  // Gentle organic Ghibli breathing squash-stretch
  const br = Math.sin(t * 2.3 + rig.phase);
  if (p.BodyPivot) {
    p.BodyPivot.scale.set(1 - br * breathAmp * 0.5, 1 + br * breathAmp, 1 - br * breathAmp * 0.5);
  }

  // Happy timer + waving arms + tail wag
  const isHappy = rig.happyTimer > 0;
  if (isHappy) rig.happyTimer = Math.max(0, rig.happyTimer - dt);

  if (p.ArmLPivot) {
    p.ArmLPivot.rotation.z = isHappy ? -0.65 - Math.sin(t * 16) * 0.35 : Math.sin(t * 2.1 + rig.phase) * 0.08;
  }
  if (p.ArmRPivot) {
    p.ArmRPivot.rotation.z = isHappy ? 0.65 + Math.sin(t * 16) * 0.35 : -Math.sin(t * 2.1 + rig.phase) * 0.08;
  }
  if (p.TailPivot) {
    p.TailPivot.rotation.y = Math.sin(t * (isHappy ? 12 : 3.2) + rig.phase) * (isHappy ? 0.42 : 0.16);
  }
  if (p.WingLPivot && p.WingRPivot) {
    const fl = isHappy ? Math.sin(t * 22) * 0.55 : Math.sin(t * 4.5 + rig.phase) * 0.12;
    p.WingLPivot.rotation.z = fl;
    p.WingRPivot.rotation.z = -fl;
  }

  // Head subtle gaze toward pointer
  if (p.HeadPivot) {
    const ty = gaze && ptrNDC.active ? ptrNDC.x * 0.24 : Math.sin(t * 0.9 + rig.phase) * 0.10;
    const tx = gaze && ptrNDC.active ? -ptrNDC.y * 0.14 : Math.sin(t * 1.4 + rig.phase) * 0.05;
    p.HeadPivot.rotation.y += (ty - p.HeadPivot.rotation.y) * Math.min(1, dt * 6);
    p.HeadPivot.rotation.x += (tx - p.HeadPivot.rotation.x) * Math.min(1, dt * 6);
    if (isHappy) p.HeadPivot.rotation.z = Math.sin(t * 12) * 0.12;
    else p.HeadPivot.rotation.z *= Math.max(0, 1 - dt * 8);
  }

  // Eye blinking & happy crescent-arc expression swap
  if (rig.eyes) {
    const e = rig.eyes;
    if (e.openL && e.happyL) {
      e.openL.visible = !isHappy;
      e.happyL.visible = isHappy;
    }
    if (e.openR && e.happyR) {
      e.openR.visible = !isHappy;
      e.happyR.visible = isHappy;
    }
    if (!isHappy && (e.lidL || e.lidR)) {
      rig.blinkTimer -= dt;
      if (rig.blinkTimer <= 0) {
        rig.blinkProg += dt * 9.5;
        if (rig.blinkProg >= Math.PI) {
          rig.blinkProg = 0;
          rig.blinkTimer = 2.2 + Math.random() * 3.0;
        }
      }
      const closed = rig.blinkProg > 0 ? Math.sin(rig.blinkProg) : 0;
      const rotX = -1.32 + closed * 1.38;
      if (e.lidL) e.lidL.rotation.x = rotX;
      if (e.lidR) e.lidR.rotation.x = rotX;
    }
  }
}

/**
 * Clean Parchment-and-Ink Ghibli HUD Builder (NO backdrop-filter: blur() per AGENTS.md §2!)
 */
export function createGhibliHUD(hudEl, { title = "", subtitle = "", topRight = "" } = {}) {
  hudEl.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.style.cssText =
    "position:absolute;inset:0;pointer-events:none;font-family:'Hiragino Maru Gothic ProN','PingFang TC','Noto Sans TC',sans-serif;user-select:none;-webkit-user-select:none;";
  hudEl.appendChild(wrap);

  // Top center Ghibli cream-parchment banner (safely clears BOTH #btn-home on left AND #btn-parent on right!)
  const topBar = document.createElement("div");
  topBar.style.cssText =
    "position:absolute;top:max(10px,env(safe-area-inset-top));left:74px;right:74px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;pointer-events:none;";
  wrap.appendChild(topBar);

  const titlePill = document.createElement("div");
  titlePill.style.cssText =
    "background:#FFFDF5;color:#3E2A1E;border:2.5px solid #5D4230;border-radius:999px;padding:4px 12px;box-shadow:0 3px 0 #5D4230;font-weight:900;font-size:clamp(12px,3.1vw,16px);line-height:1.15;display:inline-flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:5px;max-width:100%;text-align:center;";
  titlePill.innerHTML = `<span>${title}</span>${subtitle ? `<span style="font-size:0.80em;font-weight:700;color:#7C5840;">${subtitle}</span>` : ""}`;
  topBar.appendChild(titlePill);

  const badge = document.createElement("div");
  badge.style.cssText =
    "background:#FFE89E;color:#3E2A1E;border:2.5px solid #5D4230;border-radius:999px;padding:4px 11px;box-shadow:0 3px 0 #5D4230;font-weight:900;font-size:clamp(12px,3vw,15px);white-space:nowrap;display:" +
    (topRight ? "inline-flex" : "none") +
    ";align-items:center;gap:4px;";
  badge.textContent = topRight;
  topBar.appendChild(badge);

  // Floating toast celebration banner
  const toast = document.createElement("div");
  toast.style.cssText =
    "position:absolute;top:92px;left:50%;transform:translateX(-50%) scale(0.85);opacity:0;transition:opacity 0.22s ease,transform 0.25s cubic-bezier(.22,1.35,.36,1);background:#FFF6D6;color:#3E2A1E;border:3px solid #5D4230;border-radius:999px;padding:7px 18px;box-shadow:0 4px 0 #5D4230;font-weight:900;font-size:clamp(14px,3.5vw,18px);white-space:nowrap;pointer-events:none;z-index:20;";
  wrap.appendChild(toast);

  // Bottom dock for interactive game controls
  const bottomDock = document.createElement("div");
  bottomDock.style.cssText =
    "position:absolute;bottom:max(14px,env(safe-area-inset-bottom));left:12px;right:12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;pointer-events:none;";
  wrap.appendChild(bottomDock);

  let toastTimer = null;

  return {
    wrap,
    topBar,
    titlePill,
    badge,
    bottomDock,
    setBadge(txt) {
      badge.textContent = txt;
      badge.style.display = txt ? "inline-flex" : "none";
    },
    setSubtitle(txt) {
      titlePill.innerHTML = `<span>${title}</span>${txt ? `<span style="font-size:0.82em;font-weight:700;color:#7C5840;">${txt}</span>` : ""}`;
    },
    showToast(msg, ms = 1400) {
      toast.textContent = msg;
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) scale(1)";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(-50%) scale(0.88)";
      }, ms);
    },
    addButton(label, onClick, { bg = "#FFFDF5", color = "#3E2A1E", active = false, compact = false } = {}) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = label;
      btn.style.cssText = `pointer-events:auto;background:${active ? "#FFE078" : bg};color:${color};border:3px solid #5D4230;border-radius:999px;padding:${compact ? "7px 12px" : "9px 16px"};box-shadow:0 4px 0 #5D4230;font-weight:900;font-size:clamp(13px,3.1vw,16px);cursor:pointer;touch-action:manipulation;font-family:inherit;`;
      const fire = (e) => {
        e.stopPropagation();
        e.preventDefault();
        onClick(btn, e);
      };
      btn.addEventListener("pointerdown", fire);
      bottomDock.appendChild(btn);
      return btn;
    },
    cleanup() {
      clearTimeout(toastTimer);
      hudEl.innerHTML = "";
    },
  };
}
