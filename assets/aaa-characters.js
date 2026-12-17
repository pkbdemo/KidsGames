/**
 * KidsGames v10.0 — AAA Sculpted Articulated 3D Characters, Gourmet 3D Foods,
 * Interactive 3D Mechanism Hiding Spots, Thin-Film Iridescent 3D Bubbles,
 * 3D Sun / Moon & 60fps Skeletal Animator.
 *
 * Every asset is a genuine multi-part 3D Pixar/Nintendo toy figurine with
 * studio PBR lighting, rotating 3D eyelids, articulated limbs/ears/tails/wings/jaws,
 * 3D pointer gaze tracking, and big joyful animations.
 */

import {
  getAAAThree,
  createAAAMaterial,
  createAAABubbleMaterial,
  getSharedGeo,
} from "./aaa-pbr.js";
import { instantiateGLB } from "./glb-loader.js";
import { createGLBAnimal, createGLBFood, createGLBSpot, createGLBSun, createGLBMoon } from "./glb-rigs.js";

const activeRigs = new Set();
let animTime = 0;
let ptrNDC = { x: 0, y: 0, active: false, lastAt: 0 };

// 3D Emote particles (real glossy 3D hearts, gold stars, music notes!)
let emotePool = [];
let emoteActive = [];
let emoteScene = null;

// Shared unit geometries (keepAlive = true -> zero GPU churn!)
function geoSphere(segW = 18, segH = 14) {
  return getSharedGeo(`sph_${segW}_${segH}`, () => new (getAAAThree().SphereGeometry)(1, segW, segH));
}
function geoHalfSphere(segW = 14, segH = 10) {
  return getSharedGeo(`hsph_${segW}_${segH}`, () => new (getAAAThree().SphereGeometry)(1, segW, segH, 0, Math.PI * 2, 0, Math.PI * 0.54));
}
function geoCyl(seg = 14) {
  return getSharedGeo(`cyl_${seg}`, () => new (getAAAThree().CylinderGeometry)(1, 1, 1, seg));
}
function geoCone(seg = 14) {
  return getSharedGeo(`cone_${seg}`, () => new (getAAAThree().ConeGeometry)(1, 1, seg));
}
function geoBox() {
  return getSharedGeo("box_1", () => new (getAAAThree().BoxGeometry)(1, 1, 1));
}
function geoTorus(tube = 0.24, arc = Math.PI * 2) {
  const k = `tor_${tube.toFixed(2)}_${arc.toFixed(2)}`;
  return getSharedGeo(k, () => new (getAAAThree().TorusGeometry)(1, tube, 10, 22, arc));
}
function geoStar3D() {
  return getSharedGeo("star3d_aaa", () => {
    const T = getAAAThree();
    const s = new T.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 + Math.PI / 2;
      const r = i % 2 === 0 ? 0.52 : 0.24;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.07, bevelSegments: 2 });
    g.center();
    return g;
  });
}
function geoHeart3D() {
  return getSharedGeo("heart3d_aaa", () => {
    const T = getAAAThree();
    const s = new T.Shape();
    s.moveTo(0, -0.36);
    s.bezierCurveTo(-0.56, 0.02, -0.44, 0.48, 0, 0.20);
    s.bezierCurveTo(0.44, 0.48, 0.56, 0.02, 0, -0.36);
    s.closePath();
    const g = new T.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.07, bevelSegments: 2 });
    g.center();
    return g;
  });
}

function addPart(parent, geo, mat, { pos = [0, 0, 0], scale = [1, 1, 1], rot = [0, 0, 0] } = {}) {
  const T = getAAAThree();
  const m = new T.Mesh(geo, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  if (typeof scale === "number") m.scale.setScalar(scale);
  else m.scale.set(scale[0], scale[1], scale[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(m);
  return m;
}

// ─────────────────────────────────────────────────────────────────────────────
// 1. Pixar Glossy 3D Eyeball + Rotating 3D Eyelid + Happy Smiling Arc Builder
// ─────────────────────────────────────────────────────────────────────────────
function buildPixarEye(parent, { x, y, z, r = 0.088, lidColor = 0xd9a166, irisColor = 0x1b120e, sclera = false } = {}) {
  const T = getAAAThree();
  const eyeGroup = new T.Group();
  eyeGroup.position.set(x, y, z);

  const openWrap = new T.Group();
  if (sclera) {
    addPart(openWrap, geoSphere(14, 12), createAAAMaterial(0xfffdf8, { surface: "gloss", rawColor: true }), {
      scale: [r * 1.38, r * 1.38, r * 1.1],
    });
  }
  // Glossy marble dark iris/pupil with crisp clearcoat reflection!
  const ballMat = createAAAMaterial(irisColor, { surface: "gloss", rawColor: true, roughness: 0.06, clearcoat: 1.0 });
  addPart(openWrap, geoSphere(14, 12), ballMat, {
    pos: [0, 0, sclera ? r * 0.42 : 0],
    scale: [r, r * 1.05, r * 0.85],
  });
  // Crisp white Pixar catchlight twin pearls
  const glintMat = createAAAMaterial(0xffffff, { surface: "emissive", rawColor: true, glow: 0.95 });
  addPart(openWrap, geoSphere(10, 8), glintMat, {
    pos: [r * 0.30, r * 0.32, (sclera ? r * 0.42 : 0) + r * 0.72],
    scale: r * 0.30,
  });
  addPart(openWrap, geoSphere(8, 6), glintMat, {
    pos: [-r * 0.24, -r * 0.20, (sclera ? r * 0.42 : 0) + r * 0.72],
    scale: r * 0.14,
  });

  // Real rotating curved 3D upper eyelid (sweeps down smoothly during blinks!)
  const lidPivot = new T.Group();
  const lidR = sclera ? r * 1.48 : r * 1.15;
  const lidMat = createAAAMaterial(lidColor, { surface: "plush" });
  const lidCap = addPart(lidPivot, geoHalfSphere(12, 8), lidMat, {
    scale: [lidR, lidR, lidR * 1.02],
  });
  // Subtle dark eyelash rim along eyelid edge
  const lashMat = createAAAMaterial(0x3b2416, { surface: "vinyl", rawColor: true });
  addPart(lidPivot, geoTorus(0.11, Math.PI), lashMat, {
    pos: [0, 0.0, 0.02],
    scale: [lidR * 0.95, lidR * 0.95, lidR * 0.95],
    rot: [Math.PI * 0.5, 0, 0],
  });
  lidPivot.rotation.x = -1.25; // tucked behind top of eye when open
  openWrap.add(lidPivot);
  eyeGroup.add(openWrap);

  // Joyful 3D Crescent Smile-Eye (^ ^) shown during happy / dance / celebrate!
  const happyWrap = new T.Group();
  const arcMat = createAAAMaterial(0x3a2216, { surface: "gloss", rawColor: true });
  addPart(happyWrap, geoTorus(0.22, Math.PI * 0.88), arcMat, {
    pos: [0, -r * 0.18, r * 0.35],
    scale: [r * 1.18, r * 1.18, r * 0.85],
    rot: [0, 0, Math.PI * 0.06],
  });
  happyWrap.visible = false;
  eyeGroup.add(happyWrap);

  parent.add(eyeGroup);
  return { eyeGroup, openWrap, lidPivot, happyWrap };
}

function buildSatinBow(parent, colorHex, { pos = [0, 0, 0], scale = 1, rot = [0, 0, 0] } = {}) {
  const T = getAAAThree();
  const bow = new T.Group();
  bow.position.set(pos[0], pos[1], pos[2]);
  bow.scale.setScalar(scale);
  bow.rotation.set(rot[0], rot[1], rot[2]);
  const mat = createAAAMaterial(colorHex, { surface: "vinyl", clearcoat: 0.72, sss: 0.4 });
  addPart(bow, geoSphere(12, 10), mat, { scale: [0.11, 0.09, 0.09] });
  addPart(bow, geoSphere(14, 10), mat, { pos: [-0.20, 0.02, -0.02], scale: [0.22, 0.14, 0.09], rot: [0, 0, 0.22] });
  addPart(bow, geoSphere(14, 10), mat, { pos: [0.20, 0.02, -0.02], scale: [0.22, 0.14, 0.09], rot: [0, 0, -0.22] });
  const tailL = new T.Group();
  tailL.position.set(-0.07, -0.04, -0.02);
  addPart(tailL, geoCone(10), mat, { pos: [-0.07, -0.14, 0], scale: [0.08, 0.24, 0.04], rot: [0, 0, -0.32] });
  const tailR = new T.Group();
  tailR.position.set(0.07, -0.04, -0.02);
  addPart(tailR, geoCone(10), mat, { pos: [0.07, -0.14, 0], scale: [0.08, 0.24, 0.04], rot: [0, 0, 0.32] });
  bow.add(tailL, tailR);
  parent.add(bow);
  return { bow, tailL, tailR };
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. Rig Registration & Common 60fps Expression/Physics Controller
// ─────────────────────────────────────────────────────────────────────────────
function createRigHandle(root, bodyPivot, parts, animateFn) {
  const T = getAAAThree();
  const rig = {
    root,
    bodyPivot,
    parts,
    phase: Math.random() * Math.PI * 2,
    mood: "idle", // "idle" | "open" | "happy"
    exciteTimer: 0,
    happyTimer: 0,
    chompTimer: 0,
    danceTimer: 0,
    squishVal: 0,
    squishVel: 0,
    hopY: 0,
    hopVel: 0,
    blinkTimer: 1.0 + Math.random() * 2.8,
    blinkProg: -1,
    doubleBlink: false,
    lookX: 0,
    lookY: 0,
    manualLook: null,
    prevWorld: new T.Vector3(),
    hasPrev: false,
    bankZ: 0,
    bankX: 0,
    openAmt: 0, // for interactive hiding spots (0 = closed, 1 = wide open!)
    openTarget: 0,
    rustleMode: false,

    setMood(m) {
      this.mood = m || "idle";
      this.squishVel += 3.2;
      if (m === "happy") this.happyTimer = Math.max(this.happyTimer, 1.3);
      if (m === "open") this.exciteTimer = Math.max(this.exciteTimer, 1.2);
    },
    poke(strength = 1.0) {
      this.squishVel += 3.6 * strength;
      this.hopVel = Math.max(this.hopVel, 3.2 * strength);
    },
    setHappy(dur = 2.0, withDance = true) {
      this.happyTimer = Math.max(this.happyTimer, dur);
      this.exciteTimer = Math.max(this.exciteTimer, dur * 0.9);
      if (withDance) this.danceTimer = Math.max(this.danceTimer, Math.min(2.2, dur));
      this.squishVel += 3.8;
      this.hopVel = Math.max(this.hopVel, 4.4);
    },
    setExcited(dur = 1.2) {
      this.exciteTimer = Math.max(this.exciteTimer, dur);
      this.squishVel += 2.6;
      this.hopVel = Math.max(this.hopVel, 2.5);
    },
    setChomp(dur = 0.85) {
      this.chompTimer = Math.max(this.chompTimer, dur);
      this.happyTimer = Math.max(this.happyTimer, dur + 0.5);
      this.squishVel += 4.2;
    },
    setTalking(dur = 0.8) {
      this.chompTimer = Math.max(this.chompTimer, dur);
    },
    setManualLook(posOrNull) {
      this.manualLook = posOrNull;
    },
    setOpen(isOpen) {
      this.openTarget = isOpen ? 1.0 : 0.0;
      this.squishVel += isOpen ? 4.2 : -2.2;
    },
    setRustle(on) {
      this.rustleMode = !!on;
    },
    animateFn,
  };

  root.userData.rig = rig;
  root.userData.living = rig; // full compatibility with existing hooks
  activeRigs.add(rig);
  return rig;
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. SIX FULL SCULPTED ARTICULATED 3D PIXAR ANIMALS
// ─────────────────────────────────────────────────────────────────────────────

export function createBear3D(scale = 1) {
  const _glb = createGLBAnimal("bear", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const furMat = createAAAMaterial(0xd99a5b, { surface: "plush" });
  const bellyMat = createAAAMaterial(0xfce6c2, { surface: "plush" });
  const earInMat = createAAAMaterial(0xf3b3a2, { surface: "plush" });
  const noseMat = createAAAMaterial(0x4a291a, { surface: "gloss", rawColor: true });
  const blushMat = createAAAMaterial(0xff7e88, { surface: "vinyl", transparent: true, opacity: 0.72 });
  const mouthInMat = createAAAMaterial(0x7c1f2c, { surface: "vinyl", rawColor: true });
  const tongueMat = createAAAMaterial(0xff758c, { surface: "gloss" });
  const padMat = createAAAMaterial(0xefcca0, { surface: "plush" });

  // Torso + Cream Tummy + Cute Pom-Pom Tail
  addPart(body, geoSphere(20, 16), furMat, { pos: [0, -0.22, 0], scale: [0.54, 0.56, 0.46] });
  addPart(body, geoSphere(16, 12), bellyMat, { pos: [0, -0.24, 0.25], scale: [0.36, 0.39, 0.26] });
  addPart(body, geoSphere(12, 10), furMat, { pos: [0, -0.44, -0.44], scale: 0.16 });

  // Articulated Legs with Sculpted Paw Pads & Toe Beans
  const legL = new T.Group();
  legL.position.set(-0.34, -0.58, 0.16);
  addPart(legL, geoSphere(14, 12), furMat, { pos: [0, -0.05, 0.14], scale: [0.22, 0.24, 0.28], rot: [0.15, 0.2, 0] });
  addPart(legL, geoSphere(12, 10), padMat, { pos: [0, -0.06, 0.36], scale: [0.15, 0.17, 0.08], rot: [0.15, 0.2, 0] });
  [-0.08, 0, 0.08].forEach((tx, idx) =>
    addPart(legL, geoSphere(8, 6), padMat, { pos: [tx, 0.10 - Math.abs(idx - 1) * 0.03, 0.36], scale: 0.045 })
  );
  body.add(legL);

  const legR = new T.Group();
  legR.position.set(0.34, -0.58, 0.16);
  addPart(legR, geoSphere(14, 12), furMat, { pos: [0, -0.05, 0.14], scale: [0.22, 0.24, 0.28], rot: [0.15, -0.2, 0] });
  addPart(legR, geoSphere(12, 10), padMat, { pos: [0, -0.06, 0.36], scale: [0.15, 0.17, 0.08], rot: [0.15, -0.2, 0] });
  [-0.08, 0, 0.08].forEach((tx, idx) =>
    addPart(legR, geoSphere(8, 6), padMat, { pos: [tx, 0.10 - Math.abs(idx - 1) * 0.03, 0.36], scale: 0.045 })
  );
  body.add(legR);

  // Articulated Shoulder-Pivoted Arms (can wave high, clap, hug belly!)
  const armL = new T.Group();
  armL.position.set(-0.46, 0.04, 0.06);
  addPart(armL, geoSphere(14, 12), furMat, { pos: [-0.14, -0.20, 0.08], scale: [0.18, 0.32, 0.18], rot: [0.25, 0, -0.35] });
  addPart(armL, geoSphere(10, 8), padMat, { pos: [-0.22, -0.36, 0.18], scale: [0.10, 0.10, 0.07] });
  body.add(armL);

  const armR = new T.Group();
  armR.position.set(0.46, 0.04, 0.06);
  addPart(armR, geoSphere(14, 12), furMat, { pos: [0.14, -0.20, 0.08], scale: [0.18, 0.32, 0.18], rot: [0.25, 0, 0.35] });
  addPart(armR, geoSphere(10, 8), padMat, { pos: [0.22, -0.36, 0.18], scale: [0.10, 0.10, 0.07] });
  body.add(armR);

  // Satin Coral Bow-Tie with Fluttering Ribbon Tails
  const bow = buildSatinBow(body, 0xf2645a, { pos: [0, 0.16, 0.38], scale: 0.95 });

  // Articulated Head Pivot
  const head = new T.Group();
  head.position.set(0, 0.48, 0.02);
  addPart(head, geoSphere(22, 16), furMat, { scale: [0.54, 0.49, 0.48] });
  // Cream upper snout muzzle
  addPart(head, geoSphere(16, 12), bellyMat, { pos: [0, -0.07, 0.36], scale: [0.24, 0.17, 0.20] });
  // Glossy chocolate nose
  addPart(head, geoSphere(12, 10), noseMat, { pos: [0, 0.02, 0.52], scale: [0.09, 0.065, 0.065] });
  // Cute smile rim
  const smileArc = addPart(head, geoTorus(0.16, Math.PI * 0.85), noseMat, {
    pos: [0, -0.06, 0.50],
    scale: [0.11, 0.10, 0.08],
    rot: [0, 0, Math.PI * 1.075],
  });

  // REAL ARTICULATED OPENING 3D JAW + PINK TONGUE!!
  const jaw = new T.Group();
  jaw.position.set(0, -0.14, 0.30);
  addPart(jaw, geoSphere(14, 10), bellyMat, { pos: [0, -0.06, 0.10], scale: [0.19, 0.11, 0.18] });
  const mouthCavity = addPart(jaw, geoSphere(12, 10), mouthInMat, { pos: [0, 0.02, 0.12], scale: [0.15, 0.11, 0.14] });
  const tongue = addPart(jaw, geoSphere(10, 8), tongueMat, { pos: [0, -0.01, 0.19], scale: [0.10, 0.05, 0.11] });
  jaw.visible = false;
  head.add(jaw);

  // Rosy 3D Blush Cheeks
  const cheekL = addPart(head, geoSphere(12, 10), blushMat, { pos: [-0.30, -0.06, 0.36], scale: [0.11, 0.075, 0.045] });
  const cheekR = addPart(head, geoSphere(12, 10), blushMat, { pos: [0.30, -0.06, 0.36], scale: [0.11, 0.075, 0.045] });

  // Glossy Marble Eyes + Rotating 3D Eyelids
  const eyeL = buildPixarEye(head, { x: -0.20, y: 0.10, z: 0.40, r: 0.076, lidColor: 0xd99a5b });
  const eyeR = buildPixarEye(head, { x: 0.20, y: 0.10, z: 0.40, r: 0.076, lidColor: 0xd99a5b });

  // Pivoting 3D Round Bear Ears
  const earL = new T.Group();
  earL.position.set(-0.38, 0.36, -0.02);
  addPart(earL, geoSphere(14, 12), furMat, { scale: [0.19, 0.19, 0.12] });
  addPart(earL, geoSphere(12, 10), earInMat, { pos: [0.02, -0.01, 0.07], scale: [0.12, 0.12, 0.07] });
  head.add(earL);

  const earR = new T.Group();
  earR.position.set(0.38, 0.36, -0.02);
  addPart(earR, geoSphere(14, 12), furMat, { scale: [0.19, 0.19, 0.12] });
  addPart(earR, geoSphere(12, 10), earInMat, { pos: [-0.02, -0.01, 0.07], scale: [0.12, 0.12, 0.07] });
  head.add(earR);

  body.add(head);
  root.scale.setScalar(scale * 1.12);

  createRigHandle(
    root,
    body,
    { head, jaw, smileArc, earL, earR, armL, armR, legL, legR, bow, eyes: [eyeL, eyeR], cheeks: [cheekL, cheekR], tongue },
    (rig, dt, t, state) => {
      const { isHappy, isOpen, isChomp, isDance, isExcited, blinkAmt, lookX, lookY } = state;
      const ph = rig.phase;
      const spd = isDance ? 10.5 : isExcited ? 6.5 : 2.6;

      // Head tracks pointer/food in genuine 3D!
      const targetHY = lookX * 0.48 + Math.sin(t * 1.2 + ph) * 0.08;
      const targetHX = -lookY * 0.28 + (isChomp ? Math.sin(t * 18) * 0.18 + 0.10 : isOpen ? -0.14 : Math.sin(t * 2.1 + ph) * 0.05);
      const targetHZ = isDance ? Math.sin(t * 8.0) * 0.24 : Math.sin(t * 1.6 + ph) * 0.07;
      head.rotation.y += (targetHY - head.rotation.y) * Math.min(1, dt * 10);
      head.rotation.x += (targetHX - head.rotation.x) * Math.min(1, dt * 10);
      head.rotation.z += (targetHZ - head.rotation.z) * Math.min(1, dt * 10);

      // Opening & Chomp Jaw!
      const wantJaw = isOpen || isChomp;
      jaw.visible = wantJaw;
      smileArc.visible = !wantJaw;
      if (wantJaw) {
        const openA = isChomp ? 0.18 + Math.abs(Math.sin(t * 18)) * 0.56 : 0.62 + Math.sin(t * 6) * 0.08;
        jaw.rotation.x += (openA - jaw.rotation.x) * Math.min(1, dt * 20);
        jaw.scale.setScalar(1.0 + (isChomp ? Math.sin(t * 18) * 0.1 : 0));
      }

      // BIG JOYFUL ARM WAVING, REACHING & DANCING!
      let aLZ = 0.08 + Math.sin(t * 2.4 + ph) * 0.14;
      let aRZ = -0.08 - Math.sin(t * 2.4 + ph + 0.8) * 0.14;
      let aLX = -0.15;
      let aRX = -0.15;
      if (isDance || isHappy) {
        // Arms pump high overhead & clap joyfully!
        aLZ = -1.65 + Math.sin(t * 11.5) * 0.48;
        aRZ = 1.65 - Math.sin(t * 11.5 + 0.9) * 0.48;
        aLX = -0.55;
        aRX = -0.55;
      } else if (isOpen || isExcited) {
        // Eager outstretched welcoming arms waving for food!
        aLZ = -0.95 + Math.sin(t * 9.5) * 0.35;
        aRZ = 0.95 - Math.sin(t * 9.5) * 0.35;
        aLX = -0.78;
        aRX = -0.78;
      } else if (Math.sin(t * 0.75 + ph) > 0.65) {
        // Friendly spontaneous idle wave with right arm!
        aRZ = 1.45 + Math.sin(t * 10.0) * 0.36;
        aRX = -0.45;
      }
      const k = Math.min(1, dt * 12);
      armL.rotation.z += (aLZ - armL.rotation.z) * k;
      armR.rotation.z += (aRZ - armR.rotation.z) * k;
      armL.rotation.x += (aLX - armL.rotation.x) * k;
      armR.rotation.x += (aRX - armR.rotation.x) * k;

      // Playful leg kicks when happy/dancing
      legL.rotation.x = isDance || isHappy ? Math.sin(t * 11.5) * 0.38 : Math.sin(t * 2.0 + ph) * 0.06;
      legR.rotation.x = isDance || isHappy ? -Math.sin(t * 11.5) * 0.38 : -Math.sin(t * 2.0 + ph) * 0.06;

      // Perky ear wiggle & ribbon tail flutter
      const earW = isHappy || isOpen ? Math.sin(t * 12) * 0.24 : Math.sin(t * 3.0 + ph) * 0.08;
      earL.rotation.z = 0.08 + earW;
      earR.rotation.z = -0.08 - earW;
      bow.tailL.rotation.z = Math.sin(t * spd * 1.4) * 0.22;
      bow.tailR.rotation.z = -Math.sin(t * spd * 1.4 + 0.5) * 0.22;

      // Body dance groove
      body.rotation.z = isDance ? Math.sin(t * 8.0) * 0.16 : Math.sin(t * 1.4 + ph) * 0.04;
      body.position.y = isDance ? Math.abs(Math.sin(t * 8.0)) * 0.22 : Math.sin(t * 2.4 + ph) * 0.03;

      // Cheek glow boost
      const cSc = isHappy ? 1.24 : 1.0 + Math.sin(t * 2.6) * 0.06;
      cheekL.scale.set(0.11 * cSc, 0.075 * cSc, 0.045);
      cheekR.scale.set(0.11 * cSc, 0.075 * cSc, 0.045);
    }
  );
  return root;
}

export function createCat3D(scale = 1) {
  const _glb = createGLBAnimal("cat", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const furMat = createAAAMaterial(0xf4a259, { surface: "plush" });
  const stripeMat = createAAAMaterial(0xcf6a28, { surface: "plush" });
  const creamMat = createAAAMaterial(0xfff4e0, { surface: "plush" });
  const pinkMat = createAAAMaterial(0xff9aa8, { surface: "vinyl" });
  const collarMat = createAAAMaterial(0x2bb8a8, { surface: "vinyl", clearcoat: 0.75 });
  const bellMat = createAAAMaterial(0xffd24c, { surface: "metal", roughness: 0.16 });
  const whiskMat = createAAAMaterial(0x5a3e2e, { surface: "vinyl", rawColor: true });

  // Seated Plush Cat Body + Cream Chest
  addPart(body, geoSphere(18, 14), furMat, { pos: [0, -0.24, 0], scale: [0.46, 0.50, 0.44] });
  addPart(body, geoSphere(14, 12), creamMat, { pos: [0, -0.18, 0.24], scale: [0.30, 0.34, 0.25] });

  // Mint Collar + Swinging Golden Jingle Bell
  addPart(body, geoTorus(0.14, Math.PI * 2), collarMat, { pos: [0, 0.14, 0.04], scale: [0.36, 0.36, 0.36], rot: [Math.PI * 0.5, 0, 0] });
  const bellPivot = new T.Group();
  bellPivot.position.set(0, 0.10, 0.40);
  addPart(bellPivot, geoSphere(12, 10), bellMat, { pos: [0, -0.07, 0], scale: 0.10 });
  body.add(bellPivot);

  // Articulated Front Paws (Right paw waves like a Lucky Cat!)
  const pawL = new T.Group();
  pawL.position.set(-0.24, -0.42, 0.24);
  addPart(pawL, geoSphere(12, 10), furMat, { pos: [0, -0.12, 0.08], scale: [0.13, 0.22, 0.14] });
  addPart(pawL, geoSphere(10, 8), creamMat, { pos: [0, -0.28, 0.14], scale: [0.12, 0.09, 0.13] });
  body.add(pawL);

  const pawR = new T.Group();
  pawR.position.set(0.24, -0.10, 0.24);
  addPart(pawR, geoSphere(12, 10), furMat, { pos: [0.06, -0.22, 0.08], scale: [0.13, 0.24, 0.14], rot: [0, 0, 0.2] });
  addPart(pawR, geoSphere(10, 8), creamMat, { pos: [0.10, -0.40, 0.14], scale: [0.12, 0.10, 0.13] });
  body.add(pawR);

  // 3-Segment Articulated Swishing Cat Tail!
  const tail1 = new T.Group();
  tail1.position.set(-0.34, -0.42, -0.24);
  addPart(tail1, geoSphere(12, 10), furMat, { pos: [-0.14, 0.08, 0], scale: [0.22, 0.11, 0.11], rot: [0, 0, -0.45] });
  const tail2 = new T.Group();
  tail2.position.set(-0.28, 0.18, 0);
  addPart(tail2, geoSphere(12, 10), stripeMat, { pos: [-0.10, 0.14, 0.04], scale: [0.11, 0.22, 0.11], rot: [0, 0, 0.35] });
  const tail3 = new T.Group();
  tail3.position.set(-0.16, 0.30, 0.06);
  addPart(tail3, geoSphere(10, 8), creamMat, { pos: [0.04, 0.12, 0.02], scale: [0.10, 0.18, 0.10], rot: [0, 0, -0.35] });
  tail2.add(tail3);
  tail1.add(tail2);
  body.add(tail1);

  // Sculpted Cat Head + Stripes + Pointy Ears + Whiskers
  const head = new T.Group();
  head.position.set(0, 0.46, 0.04);
  addPart(head, geoSphere(20, 16), furMat, { scale: [0.50, 0.44, 0.44] });
  addPart(head, geoSphere(14, 12), creamMat, { pos: [0, -0.10, 0.30], scale: [0.26, 0.17, 0.20] });
  // Forehead tiger stripes
  [-0.10, 0, 0.10].forEach((sx, idx) =>
    addPart(head, geoSphere(8, 6), stripeMat, { pos: [sx, 0.28 - Math.abs(idx - 1) * 0.03, 0.30], scale: [0.035, 0.11, 0.05] })
  );
  // Pink nose
  addPart(head, geoSphere(10, 8), pinkMat, { pos: [0, -0.04, 0.47], scale: [0.07, 0.05, 0.05] });
  // Rosy cheeks
  addPart(head, geoSphere(10, 8), pinkMat, { pos: [-0.27, -0.09, 0.34], scale: [0.095, 0.065, 0.04] });
  addPart(head, geoSphere(10, 8), pinkMat, { pos: [0.27, -0.09, 0.34], scale: [0.095, 0.065, 0.04] });
  // Whiskers
  [-1, 1].forEach((side) => {
    [-0.04, 0.04].forEach((wy, idx) =>
      addPart(head, geoCyl(6), whiskMat, {
        pos: [side * 0.38, -0.09 + wy, 0.36],
        scale: [0.014, 0.28, 0.014],
        rot: [0, 0, Math.PI * 0.5 + side * (idx === 0 ? -0.15 : 0.15)],
      })
    );
  });

  // Big Expressive Eyes
  const eyeL = buildPixarEye(head, { x: -0.19, y: 0.06, z: 0.38, r: 0.088, lidColor: 0xf4a259, irisColor: 0x3b2210, sclera: true });
  const eyeR = buildPixarEye(head, { x: 0.19, y: 0.06, z: 0.38, r: 0.088, lidColor: 0xf4a259, irisColor: 0x3b2210, sclera: true });

  // Pointy Pivoting 3D Cat Ears
  const earL = new T.Group();
  earL.position.set(-0.30, 0.34, 0.0);
  addPart(earL, geoCone(12), furMat, { pos: [-0.04, 0.16, 0], scale: [0.18, 0.34, 0.14], rot: [0, 0, 0.28] });
  addPart(earL, geoCone(10), pinkMat, { pos: [-0.02, 0.14, 0.06], scale: [0.10, 0.22, 0.06], rot: [0, 0, 0.28] });
  head.add(earL);

  const earR = new T.Group();
  earR.position.set(0.30, 0.34, 0.0);
  addPart(earR, geoCone(12), furMat, { pos: [0.04, 0.16, 0], scale: [0.18, 0.34, 0.14], rot: [0, 0, -0.28] });
  addPart(earR, geoCone(10), pinkMat, { pos: [0.02, 0.14, 0.06], scale: [0.10, 0.22, 0.06], rot: [0, 0, -0.28] });
  head.add(earR);

  body.add(head);
  root.scale.setScalar(scale * 1.12);

  createRigHandle(
    root,
    body,
    { head, earL, earR, pawL, pawR, tail1, tail2, tail3, bellPivot, eyes: [eyeL, eyeR] },
    (rig, dt, t, state) => {
      const { isHappy, isExcited, isDance, lookX, lookY } = state;
      const ph = rig.phase;
      const k = Math.min(1, dt * 11);

      head.rotation.y += (lookX * 0.52 + Math.sin(t * 1.4 + ph) * 0.10 - head.rotation.y) * k;
      head.rotation.x += (-lookY * 0.25 + Math.sin(t * 2.2 + ph) * 0.06 - head.rotation.x) * k;
      head.rotation.z += ((isHappy ? Math.sin(t * 7.5) * 0.22 : Math.sin(t * 1.8 + ph) * 0.12) - head.rotation.z) * k;

      // Iconic beckoning waving cat paw!
      const waveNow = isHappy || isExcited || isDance || Math.sin(t * 1.1 + ph) > 0.35;
      const targetPawRZ = waveNow ? 2.35 + Math.sin(t * (isHappy ? 12.5 : 8.5)) * 0.42 : 0.06;
      const targetPawRX = waveNow ? -0.38 : 0;
      pawR.rotation.z += (targetPawRZ - pawR.rotation.z) * k;
      pawR.rotation.x += (targetPawRX - pawR.rotation.x) * k;
      pawL.rotation.x = isDance ? Math.sin(t * 10) * 0.35 : 0;

      // S-Wave 3-segment tail swish!
      const tSpd = isHappy || isExcited ? 7.5 : 3.2;
      tail1.rotation.z = Math.sin(t * tSpd + ph) * 0.35;
      tail2.rotation.z = Math.sin(t * tSpd + ph - 0.8) * 0.45;
      tail3.rotation.z = Math.sin(t * tSpd + ph - 1.6) * 0.55;

      // Cute independent ear flicks & jingling bell
      earL.rotation.z = Math.sin(t * 3.8 + ph) > 0.85 ? 0.32 : Math.sin(t * 2.2 + ph) * 0.06;
      earR.rotation.z = Math.cos(t * 4.1 + ph) > 0.85 ? -0.32 : -Math.sin(t * 2.2 + ph) * 0.06;
      bellPivot.rotation.z = Math.sin(t * (isHappy ? 14 : 3.5) + ph) * (isHappy ? 0.45 : 0.12);
      body.position.y = isDance ? Math.abs(Math.sin(t * 8.5)) * 0.22 : Math.sin(t * 2.5 + ph) * 0.03;
    }
  );
  return root;
}

export function createDog3D(scale = 1) {
  const _glb = createGLBAnimal("dog", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const furMat = createAAAMaterial(0xe8a04c, { surface: "plush" });
  const creamMat = createAAAMaterial(0xfff6e5, { surface: "plush" });
  const noseMat = createAAAMaterial(0x281b16, { surface: "gloss", rawColor: true });
  const tongueMat = createAAAMaterial(0xff6b88, { surface: "gloss" });
  const blushMat = createAAAMaterial(0xff8a96, { surface: "vinyl", transparent: true, opacity: 0.72 });

  // Seated Shiba Body + Fluffy White Chest
  addPart(body, geoSphere(18, 14), furMat, { pos: [0, -0.24, 0], scale: [0.48, 0.50, 0.46] });
  addPart(body, geoSphere(14, 12), creamMat, { pos: [0, -0.20, 0.25], scale: [0.34, 0.36, 0.24] });

  // Sky-Blue Satin Bow-Tie
  const bow = buildSatinBow(body, 0x5ab2f0, { pos: [0, 0.14, 0.38], scale: 0.92 });

  // Animated Tippy-Tap Front Paws!
  const pawL = new T.Group();
  pawL.position.set(-0.22, -0.44, 0.22);
  addPart(pawL, geoSphere(12, 10), furMat, { pos: [0, -0.10, 0.08], scale: [0.13, 0.22, 0.14] });
  addPart(pawL, geoSphere(10, 8), creamMat, { pos: [0, -0.26, 0.15], scale: [0.13, 0.09, 0.14] });
  body.add(pawL);

  const pawR = new T.Group();
  pawR.position.set(0.22, -0.44, 0.22);
  addPart(pawR, geoSphere(12, 10), furMat, { pos: [0, -0.10, 0.08], scale: [0.13, 0.22, 0.14] });
  addPart(pawR, geoSphere(10, 8), creamMat, { pos: [0, -0.26, 0.15], scale: [0.13, 0.09, 0.14] });
  body.add(pawR);

  // Turbo-Wagging Curled Fluffy Shiba Tail!
  const tailPivot = new T.Group();
  tailPivot.position.set(0.32, -0.34, -0.22);
  addPart(tailPivot, geoTorus(0.36, Math.PI * 1.45), furMat, { pos: [0.16, 0.16, 0], scale: 0.26, rot: [0.15, 0.2, -0.4] });
  addPart(tailPivot, geoSphere(12, 10), creamMat, { pos: [0.22, 0.32, 0.06], scale: 0.15 });
  body.add(tailPivot);

  // Shiba Head + Cream Cheeks + Eyebrow Dots + Panting Pink Tongue!
  const head = new T.Group();
  head.position.set(0, 0.46, 0.04);
  addPart(head, geoSphere(20, 16), furMat, { scale: [0.52, 0.46, 0.46] });
  addPart(head, geoSphere(16, 12), creamMat, { pos: [0, -0.10, 0.28], scale: [0.42, 0.24, 0.26] });
  addPart(head, geoSphere(12, 10), creamMat, { pos: [0, -0.04, 0.42], scale: [0.18, 0.14, 0.16] });
  // Adorable Shiba cream eyebrow dots
  addPart(head, geoSphere(8, 6), creamMat, { pos: [-0.15, 0.22, 0.41], scale: [0.06, 0.04, 0.04] });
  addPart(head, geoSphere(8, 6), creamMat, { pos: [0.15, 0.22, 0.41], scale: [0.06, 0.04, 0.04] });
  // Glossy black button nose
  addPart(head, geoSphere(12, 10), noseMat, { pos: [0, 0.03, 0.54], scale: [0.085, 0.065, 0.065] });
  // Rosy cheeks
  addPart(head, geoSphere(10, 8), blushMat, { pos: [-0.30, -0.06, 0.36], scale: [0.10, 0.065, 0.04] });
  addPart(head, geoSphere(10, 8), blushMat, { pos: [0.30, -0.06, 0.36], scale: [0.10, 0.065, 0.04] });

  // Animated Panting Happy Pink Tongue!
  const tongue = new T.Group();
  tongue.position.set(0, -0.10, 0.46);
  addPart(tongue, geoSphere(12, 10), tongueMat, { pos: [0, -0.07, 0.04], scale: [0.10, 0.13, 0.06], rot: [-0.35, 0, 0] });
  head.add(tongue);

  const eyeL = buildPixarEye(head, { x: -0.19, y: 0.09, z: 0.40, r: 0.074, lidColor: 0xe8a04c });
  const eyeR = buildPixarEye(head, { x: 0.19, y: 0.09, z: 0.40, r: 0.074, lidColor: 0xe8a04c });

  // Perky Shiba Triangular Ears
  const earL = new T.Group();
  earL.position.set(-0.30, 0.34, 0.0);
  addPart(earL, geoCone(12), furMat, { pos: [-0.04, 0.16, 0], scale: [0.17, 0.34, 0.13], rot: [0, 0, 0.26] });
  addPart(earL, geoCone(10), creamMat, { pos: [-0.02, 0.13, 0.06], scale: [0.09, 0.21, 0.06], rot: [0, 0, 0.26] });
  head.add(earL);

  const earR = new T.Group();
  earR.position.set(0.30, 0.34, 0.0);
  addPart(earR, geoCone(12), furMat, { pos: [0.04, 0.16, 0], scale: [0.17, 0.34, 0.13], rot: [0, 0, -0.26] });
  addPart(earR, geoCone(10), creamMat, { pos: [0.02, 0.13, 0.06], scale: [0.09, 0.21, 0.06], rot: [0, 0, -0.26] });
  head.add(earR);

  body.add(head);
  root.scale.setScalar(scale * 1.12);

  createRigHandle(
    root,
    body,
    { head, earL, earR, pawL, pawR, tailPivot, tongue, bow, eyes: [eyeL, eyeR] },
    (rig, dt, t, state) => {
      const { isHappy, isExcited, isDance, lookX, lookY } = state;
      const ph = rig.phase;
      const k = Math.min(1, dt * 12);

      head.rotation.y += (lookX * 0.48 + Math.sin(t * 1.8 + ph) * 0.10 - head.rotation.y) * k;
      head.rotation.x += (-lookY * 0.24 + Math.sin(t * 5.0 + ph) * 0.06 - head.rotation.x) * k;
      head.rotation.z += ((isHappy ? Math.sin(t * 8.0) * 0.20 : Math.sin(t * 2.2 + ph) * 0.08) - head.rotation.z) * k;

      // Turbo-wagging Shiba tail!
      const wagSpd = isHappy || isDance ? 22.0 : isExcited ? 16.0 : 10.5;
      tailPivot.rotation.z = Math.sin(t * wagSpd + ph) * (isHappy ? 0.58 : 0.34);
      tailPivot.rotation.y = Math.cos(t * wagSpd + ph) * 0.28;

      // Happy panting tongue bob!
      const pant = Math.abs(Math.sin(t * (isHappy ? 13 : 7.5) + ph));
      tongue.scale.set(1.0, 0.78 + pant * 0.45, 1.0);
      tongue.rotation.x = pant * 0.28;

      // Excited tippy-tap paws!
      const tapSpd = isHappy || isDance ? 14.0 : isExcited ? 10.0 : 3.5;
      const tapAmp = isHappy || isDance ? 0.42 : isExcited ? 0.26 : 0.06;
      pawL.rotation.x = Math.max(0, Math.sin(t * tapSpd + ph)) * -tapAmp;
      pawR.rotation.x = Math.max(0, -Math.sin(t * tapSpd + ph)) * -tapAmp;

      earL.rotation.z = Math.sin(t * 6.0 + ph) * (isHappy ? 0.20 : 0.07);
      earR.rotation.z = -Math.sin(t * 6.0 + ph) * (isHappy ? 0.20 : 0.07);
      body.position.y = isDance ? Math.abs(Math.sin(t * 9.5)) * 0.24 : Math.abs(Math.sin(t * 4.5 + ph)) * 0.04;
      body.rotation.z = isDance ? Math.sin(t * 9.5) * 0.14 : 0;
    }
  );
  return root;
}

export function createBunny3D(scale = 1) {
  const _glb = createGLBAnimal("bunny", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const furMat = createAAAMaterial(0xfff1e8, { surface: "plush" });
  const pinkInMat = createAAAMaterial(0xffb5c2, { surface: "plush" });
  const blushMat = createAAAMaterial(0xff8e9e, { surface: "vinyl", transparent: true, opacity: 0.75 });
  const noseMat = createAAAMaterial(0xf47a8e, { surface: "gloss" });

  // Plump Velvet Bunny Body + Fluffy Cotton Tail
  addPart(body, geoSphere(18, 14), furMat, { pos: [0, -0.28, 0], scale: [0.44, 0.48, 0.42] });
  addPart(body, geoSphere(12, 10), furMat, { pos: [0, -0.42, -0.42], scale: 0.19 });

  // Hopping Hind Feet
  const footL = addPart(body, geoSphere(12, 10), furMat, { pos: [-0.24, -0.66, 0.16], scale: [0.16, 0.11, 0.26] });
  const footR = addPart(body, geoSphere(12, 10), furMat, { pos: [0.24, -0.66, 0.16], scale: [0.16, 0.11, 0.26] });

  // Cute Articulated Waving Front Paws
  const pawL = new T.Group();
  pawL.position.set(-0.24, -0.14, 0.26);
  addPart(pawL, geoSphere(12, 10), furMat, { pos: [0, -0.12, 0.08], scale: [0.11, 0.20, 0.12], rot: [0.4, 0, 0.25] });
  body.add(pawL);

  const pawR = new T.Group();
  pawR.position.set(0.24, -0.14, 0.26);
  addPart(pawR, geoSphere(12, 10), furMat, { pos: [0, -0.12, 0.08], scale: [0.11, 0.20, 0.12], rot: [0.4, 0, -0.25] });
  body.add(pawR);

  // Pink Satin Neck Ribbon
  buildSatinBow(body, 0xff8ea6, { pos: [0, 0.08, 0.34], scale: 0.85 });

  // Velvet Head + Twitchy Pink Nose + 2-SEGMENT ARTICULATED LONG BUNNY EARS!!
  const head = new T.Group();
  head.position.set(0, 0.36, 0.04);
  addPart(head, geoSphere(20, 16), furMat, { scale: [0.45, 0.42, 0.42] });
  const nose = addPart(head, geoSphere(10, 8), noseMat, { pos: [0, -0.05, 0.42], scale: [0.065, 0.05, 0.055] });
  addPart(head, geoSphere(10, 8), blushMat, { pos: [-0.26, -0.08, 0.32], scale: [0.095, 0.065, 0.04] });
  addPart(head, geoSphere(10, 8), blushMat, { pos: [0.26, -0.08, 0.32], scale: [0.095, 0.065, 0.04] });

  const eyeL = buildPixarEye(head, { x: -0.18, y: 0.07, z: 0.36, r: 0.084, lidColor: 0xfff1e8, irisColor: 0x2a1812 });
  const eyeR = buildPixarEye(head, { x: 0.18, y: 0.07, z: 0.36, r: 0.084, lidColor: 0xfff1e8, irisColor: 0x2a1812 });

  // Left 2-segment floppy ear!
  const earLBase = new T.Group();
  earLBase.position.set(-0.18, 0.34, 0.0);
  addPart(earLBase, geoSphere(14, 10), furMat, { pos: [0, 0.22, 0], scale: [0.13, 0.28, 0.08] });
  addPart(earLBase, geoSphere(10, 8), pinkInMat, { pos: [0, 0.20, 0.05], scale: [0.075, 0.20, 0.04] });
  const earLTip = new T.Group();
  earLTip.position.set(0, 0.42, 0);
  addPart(earLTip, geoSphere(12, 10), furMat, { pos: [0, 0.18, 0], scale: [0.11, 0.24, 0.07] });
  addPart(earLTip, geoSphere(10, 8), pinkInMat, { pos: [0, 0.16, 0.04], scale: [0.065, 0.17, 0.035] });
  earLBase.add(earLTip);
  head.add(earLBase);

  // Right 2-segment floppy ear!
  const earRBase = new T.Group();
  earRBase.position.set(0.18, 0.34, 0.0);
  addPart(earRBase, geoSphere(14, 10), furMat, { pos: [0, 0.22, 0], scale: [0.13, 0.28, 0.08] });
  addPart(earRBase, geoSphere(10, 8), pinkInMat, { pos: [0, 0.20, 0.05], scale: [0.075, 0.20, 0.04] });
  const earRTip = new T.Group();
  earRTip.position.set(0, 0.42, 0);
  addPart(earRTip, geoSphere(12, 10), furMat, { pos: [0, 0.18, 0], scale: [0.11, 0.24, 0.07] });
  addPart(earRTip, geoSphere(10, 8), pinkInMat, { pos: [0, 0.16, 0.04], scale: [0.065, 0.17, 0.035] });
  earRBase.add(earRTip);
  head.add(earRBase);

  body.add(head);
  root.scale.setScalar(scale * 1.12);

  createRigHandle(
    root,
    body,
    { head, earLBase, earLTip, earRBase, earRTip, pawL, pawR, nose, footL, footR, eyes: [eyeL, eyeR] },
    (rig, dt, t, state) => {
      const { isHappy, isExcited, isDance, lookX, lookY } = state;
      const ph = rig.phase;
      const k = Math.min(1, dt * 11);

      head.rotation.y += (lookX * 0.48 + Math.sin(t * 1.5 + ph) * 0.08 - head.rotation.y) * k;
      head.rotation.x += (-lookY * 0.24 - head.rotation.x) * k;

      // Iconic 2-segment floppy bouncing bunny ears with follow-through delay!
      const eSpd = isHappy || isDance ? 9.5 : 3.2;
      const eAmp = isHappy || isDance ? 0.38 : 0.16;
      earLBase.rotation.z = 0.18 + Math.sin(t * eSpd + ph) * eAmp;
      earLTip.rotation.z = 0.12 + Math.sin(t * eSpd + ph - 0.7) * (eAmp * 1.25);
      earLTip.rotation.x = 0.16 + Math.abs(Math.sin(t * eSpd * 0.5 + ph)) * 0.22;

      earRBase.rotation.z = -0.18 - Math.sin(t * eSpd * 1.08 + ph + 0.6) * eAmp;
      earRTip.rotation.z = -0.12 - Math.sin(t * eSpd * 1.08 + ph - 0.2) * (eAmp * 1.25);
      earRTip.rotation.x = 0.12 + Math.abs(Math.cos(t * eSpd * 0.5 + ph)) * 0.20;

      // Cute rapid twitchy nose!
      const tw = Math.sin(t * 14 + ph) > 0.65 ? Math.sin(t * 28) * 0.02 : 0;
      nose.position.y = -0.05 + tw;

      // Joyful bunny hop & waving paws!
      const hopPhase = isDance || isHappy ? Math.abs(Math.sin(t * 7.5 + ph)) : Math.max(0, Math.sin(t * 2.2 + ph) - 0.72) * 2.2;
      body.position.y = hopPhase * (isDance || isHappy ? 0.34 : 0.14);
      pawL.rotation.z = isHappy || isExcited ? -1.1 + Math.sin(t * 11) * 0.35 : Math.sin(t * 3 + ph) * 0.15;
      pawR.rotation.z = isHappy || isExcited ? 1.1 - Math.sin(t * 11) * 0.35 : -Math.sin(t * 3 + ph) * 0.15;
    }
  );
  return root;
}

export function createDuck3D(scale = 1) {
  const _glb = createGLBAnimal("duck", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const yellowMat = createAAAMaterial(0xffe04a, { surface: "plush" });
  const bellyMat = createAAAMaterial(0xfff6b8, { surface: "plush" });
  const beakMat = createAAAMaterial(0xff8a24, { surface: "gloss", clearcoat: 0.9 });
  const blushMat = createAAAMaterial(0xff8c82, { surface: "vinyl", transparent: true, opacity: 0.72 });

  // Plump Duckling Body + Fluffy Tail (belly cleanly clears body front with zero z-fighting!)
  addPart(body, geoSphere(18, 14), yellowMat, { pos: [0, -0.22, -0.04], scale: [0.48, 0.44, 0.50] });
  addPart(body, geoSphere(14, 12), bellyMat, { pos: [0, -0.22, 0.30], scale: [0.30, 0.28, 0.22] });
  addPart(body, geoCone(10), yellowMat, { pos: [0, -0.14, -0.52], scale: [0.18, 0.28, 0.16], rot: [-1.15, 0, 0] });

  // TWO ARTICULATED FLAPPING 3D WINGS!!
  const wingL = new T.Group();
  wingL.position.set(-0.44, -0.14, 0.0);
  addPart(wingL, geoSphere(14, 12), yellowMat, { pos: [-0.14, -0.06, -0.02], scale: [0.24, 0.14, 0.28], rot: [0, 0, 0.35] });
  body.add(wingL);

  const wingR = new T.Group();
  wingR.position.set(0.44, -0.14, 0.0);
  addPart(wingR, geoSphere(14, 12), yellowMat, { pos: [0.14, -0.06, -0.02], scale: [0.24, 0.14, 0.28], rot: [0, 0, -0.35] });
  body.add(wingR);

  // Orange Webbed Feet (paddle & waddle!)
  const footL = new T.Group();
  footL.position.set(-0.18, -0.56, 0.04);
  addPart(footL, geoCyl(10), beakMat, { pos: [0, -0.08, 0], scale: [0.05, 0.18, 0.05] });
  addPart(footL, geoSphere(12, 8), beakMat, { pos: [0, -0.18, 0.10], scale: [0.16, 0.05, 0.22] });
  body.add(footL);

  const footR = new T.Group();
  footR.position.set(0.18, -0.56, 0.04);
  addPart(footR, geoCyl(10), beakMat, { pos: [0, -0.08, 0], scale: [0.05, 0.18, 0.05] });
  addPart(footR, geoSphere(12, 8), beakMat, { pos: [0, -0.18, 0.10], scale: [0.16, 0.05, 0.22] });
  body.add(footR);

  // Duckling Head + Bouncy Tuft Curl + ARTICULATED 2-PIECE QUACKING BEAK!
  const head = new T.Group();
  head.position.set(0, 0.34, 0.08);
  addPart(head, geoSphere(20, 16), yellowMat, { scale: [0.42, 0.40, 0.40] });
  // Head tuft feathers
  const tuft = new T.Group();
  tuft.position.set(0, 0.38, 0.02);
  addPart(tuft, geoCone(10), yellowMat, { pos: [-0.04, 0.10, 0], scale: [0.07, 0.20, 0.07], rot: [0, 0, 0.35] });
  addPart(tuft, geoCone(10), yellowMat, { pos: [0.06, 0.08, 0], scale: [0.055, 0.16, 0.055], rot: [0, 0, -0.45] });
  head.add(tuft);

  // Upper & Hinged Lower Beak (ACTUALLY opens & quacks!)
  const beakTop = new T.Group();
  beakTop.position.set(0, -0.04, 0.34);
  addPart(beakTop, geoSphere(14, 10), beakMat, { pos: [0, 0.02, 0.14], scale: [0.18, 0.07, 0.20] });
  head.add(beakTop);

  const beakBot = new T.Group();
  beakBot.position.set(0, -0.07, 0.32);
  addPart(beakBot, geoSphere(12, 10), beakMat, { pos: [0, -0.02, 0.12], scale: [0.15, 0.055, 0.17] });
  head.add(beakBot);

  addPart(head, geoSphere(10, 8), blushMat, { pos: [-0.26, -0.08, 0.30], scale: [0.09, 0.06, 0.04] });
  addPart(head, geoSphere(10, 8), blushMat, { pos: [0.26, -0.08, 0.30], scale: [0.09, 0.06, 0.04] });

  const eyeL = buildPixarEye(head, { x: -0.18, y: 0.08, z: 0.34, r: 0.074, lidColor: 0xffe04a });
  const eyeR = buildPixarEye(head, { x: 0.18, y: 0.08, z: 0.34, r: 0.074, lidColor: 0xffe04a });

  body.add(head);
  root.scale.setScalar(scale * 1.15);

  createRigHandle(
    root,
    body,
    { head, tuft, wingL, wingR, beakTop, beakBot, footL, footR, eyes: [eyeL, eyeR] },
    (rig, dt, t, state) => {
      const { isHappy, isExcited, isDance, isChomp, lookX, lookY } = state;
      const ph = rig.phase;
      const k = Math.min(1, dt * 12);

      head.rotation.y += (lookX * 0.50 + Math.sin(t * 2.0 + ph) * 0.10 - head.rotation.y) * k;
      head.rotation.x += (-lookY * 0.24 - head.rotation.x) * k;

      // Energetic 3D wing flapping!
      const flapSpd = isHappy || isDance ? 18.0 : isExcited ? 13.0 : 4.2;
      const flapAmp = isHappy || isDance ? 0.88 : isExcited ? 0.62 : 0.20;
      wingL.rotation.z = -0.25 + Math.sin(t * flapSpd + ph) * flapAmp;
      wingR.rotation.z = 0.25 - Math.sin(t * flapSpd + ph) * flapAmp;

      // Quacking articulated 2-piece beak!
      const quack = isHappy || isExcited || isChomp ? Math.abs(Math.sin(t * 14.0 + ph)) : Math.max(0, Math.sin(t * 2.5 + ph) - 0.78) * 3.0;
      beakTop.rotation.x = -quack * 0.26;
      beakBot.rotation.x = quack * 0.42;

      // Waddling webbed feet & happy flutter-hop!
      const wSpd = isDance ? 11.0 : 3.2;
      footL.rotation.x = Math.sin(t * wSpd + ph) * (isDance ? 0.45 : 0.14);
      footR.rotation.x = -Math.sin(t * wSpd + ph) * (isDance ? 0.45 : 0.14);
      body.rotation.z = Math.sin(t * wSpd + ph) * (isDance ? 0.16 : 0.06);
      body.position.y = isDance ? Math.abs(Math.sin(t * 9.0)) * 0.26 : Math.abs(Math.sin(t * 3.2 + ph)) * 0.04;
      tuft.rotation.z = Math.sin(t * 6.5 + ph) * 0.22;
    }
  );
  return root;
}

export function createFrog3D(scale = 1) {
  const _glb = createGLBAnimal("frog", scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const greenMat = createAAAMaterial(0x4fc768, { surface: "vinyl", clearcoat: 0.78, sss: 0.44 });
  const darkGreenMat = createAAAMaterial(0x31a64b, { surface: "vinyl", clearcoat: 0.65 });
  const bellyMat = createAAAMaterial(0xf7f5d2, { surface: "vinyl", clearcoat: 0.45 });
  const blushMat = createAAAMaterial(0xff8898, { surface: "vinyl", transparent: true, opacity: 0.76 });
  const mouthMat = createAAAMaterial(0x28562b, { surface: "gloss", rawColor: true });
  const tongueMat = createAAAMaterial(0xff6b8b, { surface: "gloss" });

  // Plump Glossy Frog Body + Cream Belly
  addPart(body, geoSphere(20, 16), greenMat, { pos: [0, -0.14, 0], scale: [0.58, 0.48, 0.50] });
  addPart(body, geoSphere(16, 12), bellyMat, { pos: [0, -0.24, 0.24], scale: [0.42, 0.34, 0.30] });

  // DYNAMICALLY INFLATING 3D VOCAL THROAT SAC!!
  const throatSac = addPart(body, geoSphere(14, 12), bellyMat, { pos: [0, -0.02, 0.36], scale: [0.28, 0.18, 0.20] });

  // Wide Cheerful Frog Smile + Extendable Pink Frog Tongue!
  addPart(body, geoTorus(0.08, Math.PI * 0.78), mouthMat, {
    pos: [0, 0.14, 0.38],
    scale: [0.34, 0.20, 0.22],
    rot: [0.22, 0, Math.PI * 1.11],
  });
  const tongue = new T.Group();
  tongue.position.set(0, 0.04, 0.46);
  addPart(tongue, geoCyl(10), tongueMat, { pos: [0, 0, 0.16], scale: [0.055, 0.34, 0.055], rot: [Math.PI * 0.5, 0, 0] });
  addPart(tongue, geoSphere(10, 8), tongueMat, { pos: [0, 0, 0.34], scale: 0.08 });
  tongue.scale.set(0.001, 0.001, 0.001);
  body.add(tongue);

  // Rosy Cheeks
  addPart(body, geoSphere(10, 8), blushMat, { pos: [-0.36, 0.10, 0.34], scale: [0.11, 0.07, 0.05] });
  addPart(body, geoSphere(10, 8), blushMat, { pos: [0.36, 0.10, 0.34], scale: [0.11, 0.07, 0.05] });

  // TWO ICONIC PROTRUDING DOME EYE TURRETS ON TOP OF HEAD!
  const eyeTurretL = new T.Group();
  eyeTurretL.position.set(-0.26, 0.38, 0.14);
  addPart(eyeTurretL, geoSphere(16, 12), greenMat, { scale: 0.22 });
  const eyeL = buildPixarEye(eyeTurretL, { x: 0, y: 0.02, z: 0.11, r: 0.108, lidColor: 0x4fc768, sclera: true });
  body.add(eyeTurretL);

  const eyeTurretR = new T.Group();
  eyeTurretR.position.set(0.26, 0.38, 0.14);
  addPart(eyeTurretR, geoSphere(16, 12), greenMat, { scale: 0.22 });
  const eyeR = buildPixarEye(eyeTurretR, { x: 0, y: 0.02, z: 0.11, r: 0.108, lidColor: 0x4fc768, sclera: true });
  body.add(eyeTurretR);

  // Crouching Articulated Hind Legs & Front Feet
  const legL = new T.Group();
  legL.position.set(-0.46, -0.34, -0.06);
  addPart(legL, geoSphere(14, 10), darkGreenMat, { pos: [-0.08, -0.06, 0], scale: [0.22, 0.26, 0.24], rot: [0, 0, 0.35] });
  addPart(legL, geoSphere(10, 8), greenMat, { pos: [-0.14, -0.26, 0.14], scale: [0.18, 0.06, 0.22] });
  body.add(legL);

  const legR = new T.Group();
  legR.position.set(0.46, -0.34, -0.06);
  addPart(legR, geoSphere(14, 10), darkGreenMat, { pos: [0.08, -0.06, 0], scale: [0.22, 0.26, 0.24], rot: [0, 0, -0.35] });
  addPart(legR, geoSphere(10, 8), greenMat, { pos: [0.14, -0.26, 0.14], scale: [0.18, 0.06, 0.22] });
  body.add(legR);

  const armL = addPart(body, geoSphere(12, 10), greenMat, { pos: [-0.24, -0.46, 0.26], scale: [0.12, 0.22, 0.14], rot: [0.3, 0, 0.2] });
  const armR = addPart(body, geoSphere(12, 10), greenMat, { pos: [0.24, -0.46, 0.26], scale: [0.12, 0.22, 0.14], rot: [0.3, 0, -0.2] });

  root.scale.setScalar(scale * 1.15);

  createRigHandle(
    root,
    body,
    { throatSac, tongue, eyeTurretL, eyeTurretR, legL, legR, armL, armR, eyes: [eyeL, eyeR] },
    (rig, dt, t, state) => {
      const { isHappy, isExcited, isDance, lookX, lookY } = state;
      const ph = rig.phase;

      // Rhythmic croaking throat-sac inflation!
      const croak = Math.max(0, Math.sin(t * (isHappy ? 7.5 : 2.8) + ph));
      const puff = 1.0 + Math.pow(croak, 2.0) * (isHappy || isExcited ? 0.72 : 0.42);
      throatSac.scale.set(0.28 * puff, 0.18 * puff, 0.20 * (1.0 + (puff - 1.0) * 1.4));

      // Protruding eyes track pointer in 3D!
      eyeTurretL.rotation.y = lookX * 0.42;
      eyeTurretR.rotation.y = lookX * 0.42;
      eyeTurretL.rotation.x = -lookY * 0.24;
      eyeTurretR.rotation.x = -lookY * 0.24;

      // Playful pink frog tongue flick on happy/celebrate!
      const tFlick = isHappy || isDance ? Math.max(0, Math.sin(t * 7.0 + ph) - 0.55) / 0.45 : 0;
      if (tFlick > 0.02) {
        tongue.scale.set(1.0, 1.0, 0.2 + tFlick * 1.35);
      } else {
        tongue.scale.set(0.001, 0.001, 0.001);
      }

      // Spring-loaded frog hop!
      const hop = isDance || isHappy ? Math.abs(Math.sin(t * 6.5 + ph)) : Math.max(0, Math.sin(t * 1.8 + ph) - 0.75) * 2.5;
      body.position.y = hop * (isDance || isHappy ? 0.38 : 0.16);
      legL.rotation.x = hop * 0.45;
      legR.rotation.x = hop * 0.45;
    }
  );
  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. SIX FULL SCULPTED 3D GOURMET TOY FOODS (Glossy Pixar Vinyl & Glaze!)
// ─────────────────────────────────────────────────────────────────────────────
export function createFood3D(id, scale = 1) {
  const _glb = createGLBFood(id, scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  if (id === "strawberry") {
    const berryMat = createAAAMaterial(0xf02e48, { surface: "gloss", roughness: 0.14, clearcoat: 0.95, sss: 0.5 });
    const seedMat = createAAAMaterial(0xffde68, { surface: "metal", roughness: 0.22 });
    const leafMat = createAAAMaterial(0x4bc258, { surface: "vinyl", clearcoat: 0.55 });
    // Smooth plump rounded strawberry silhouette (no sharp cone spike!)
    addPart(body, geoSphere(18, 14), berryMat, { pos: [0, 0.10, 0], scale: [0.48, 0.40, 0.45] });
    addPart(body, geoSphere(16, 12), berryMat, { pos: [0, -0.14, 0], scale: [0.38, 0.34, 0.36] });
    addPart(body, geoSphere(14, 10), berryMat, { pos: [0, -0.32, 0], scale: [0.24, 0.22, 0.23] });
    // Gleaming golden 3D seeds arranged cleanly around berry
    for (let ring = 0; ring < 3; ring++) {
      const n = ring === 0 ? 8 : ring === 1 ? 6 : 4;
      const y = 0.14 - ring * 0.20;
      const rad = ring === 0 ? 0.46 : ring === 1 ? 0.36 : 0.23;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + ring * 0.45;
        addPart(body, geoSphere(6, 6), seedMat, { pos: [Math.cos(a) * rad, y, Math.sin(a) * rad], scale: [0.032, 0.048, 0.032] });
      }
    }
    // 6-Leaf Emerald Calyx Crown + Curved Stem
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      addPart(body, geoCone(8), leafMat, {
        pos: [Math.cos(a) * 0.22, 0.42, Math.sin(a) * 0.22],
        scale: [0.14, 0.30, 0.06],
        rot: [Math.sin(a) * 1.15, -a, -Math.cos(a) * 1.15],
      });
    }
    addPart(body, geoCyl(8), leafMat, { pos: [0.03, 0.58, 0], scale: [0.04, 0.22, 0.04], rot: [0, 0, -0.22] });
  } else if (id === "apple") {
    const redMat = createAAAMaterial(0xea2e3b, { surface: "gloss", roughness: 0.10, clearcoat: 1.0, sss: 0.45 });
    const stemMat = createAAAMaterial(0x7c4a26, { surface: "wood" });
    const leafMat = createAAAMaterial(0x4cc450, { surface: "vinyl", clearcoat: 0.6 });
    // Sculpted double-lobed apple body
    addPart(body, geoSphere(18, 14), redMat, { pos: [-0.14, -0.02, 0], scale: [0.42, 0.48, 0.44] });
    addPart(body, geoSphere(18, 14), redMat, { pos: [0.14, -0.02, 0], scale: [0.42, 0.48, 0.44] });
    addPart(body, geoCyl(8), stemMat, { pos: [0.02, 0.50, 0], scale: [0.045, 0.26, 0.045], rot: [0, 0, -0.22] });
    addPart(body, geoSphere(12, 8), leafMat, { pos: [0.22, 0.54, 0.04], scale: [0.20, 0.09, 0.04], rot: [0.2, 0.2, 0.35] });
  } else if (id === "banana") {
    const yelMat = createAAAMaterial(0xffd633, { surface: "gloss", roughness: 0.18, clearcoat: 0.85, sss: 0.42 });
    const tipMat = createAAAMaterial(0x6b4423, { surface: "wood" });
    const R = 0.54;
    const cx = 0.02;
    const cy = 0.16;
    const a0 = Math.PI * 1.14;
    const arc = Math.PI * 0.72;
    const a1 = a0 + arc;
    addPart(body, geoTorus(0.25, arc), yelMat, { pos: [cx, cy, 0], scale: R, rot: [0, 0, a0] });
    // Exact seamless rounded yellow end-caps + attached brown stem & tip!
    const x0 = cx + Math.cos(a0) * R, y0 = cy + Math.sin(a0) * R;
    const x1 = cx + Math.cos(a1) * R, y1 = cy + Math.sin(a1) * R;
    addPart(body, geoSphere(10, 8), yelMat, { pos: [x0, y0, 0], scale: 0.135 });
    addPart(body, geoSphere(10, 8), yelMat, { pos: [x1, y1, 0], scale: 0.13 });
    addPart(body, geoCyl(8), tipMat, { pos: [x0 - 0.04, y0 + 0.12, 0], scale: [0.048, 0.18, 0.048], rot: [0, 0, 0.38] });
    addPart(body, geoSphere(8, 6), tipMat, { pos: [x1 + 0.07, y1 + 0.05, 0], scale: 0.06 });
  } else if (id === "watermelon") {
    const rindMat = createAAAMaterial(0x28a84a, { surface: "gloss", clearcoat: 0.8 });
    const whiteMat = createAAAMaterial(0xf4fae6, { surface: "vinyl" });
    const fleshMat = createAAAMaterial(0xff3e58, { surface: "gloss", roughness: 0.14, clearcoat: 0.9, sss: 0.55 });
    const seedMat = createAAAMaterial(0x231816, { surface: "gloss", rawColor: true });
    // Crisp 3D triangular watermelon wedge!
    const s = new T.Shape();
    s.moveTo(-0.58, -0.24);
    s.quadraticCurveTo(0, -0.44, 0.58, -0.24);
    s.lineTo(0, 0.56);
    s.closePath();
    const wedgeGeo = getSharedGeo("wm_wedge", () => {
      const g = new T.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 2 });
      g.center();
      return g;
    });
    addPart(body, wedgeGeo, fleshMat, { pos: [0, 0.06, 0] });
    addPart(body, geoTorus(0.14, Math.PI * 0.62), whiteMat, { pos: [0, 0.22, 0], scale: [0.68, 0.62, 0.42], rot: [0, 0, Math.PI * 1.19] });
    addPart(body, geoTorus(0.16, Math.PI * 0.64), rindMat, { pos: [0, 0.20, 0], scale: [0.74, 0.68, 0.48], rot: [0, 0, Math.PI * 1.18] });
    [[-0.20, -0.06], [0, 0.16], [0.20, -0.06], [-0.10, 0.04], [0.10, 0.04], [0, -0.10]].forEach(([sx, sy]) => {
      addPart(body, geoSphere(8, 6), seedMat, { pos: [sx, sy, 0.17], scale: [0.032, 0.048, 0.025] });
      addPart(body, geoSphere(8, 6), seedMat, { pos: [sx, sy, -0.17], scale: [0.032, 0.048, 0.025] });
    });
  } else if (id === "cupcake") {
    const cupMat = createAAAMaterial(0x6ec6f5, { surface: "vinyl", clearcoat: 0.55 });
    const frostMat = createAAAMaterial(0xff9bb8, { surface: "gloss", roughness: 0.18, clearcoat: 0.85, sss: 0.5 });
    const cherryMat = createAAAMaterial(0xee1c38, { surface: "gloss", roughness: 0.06, clearcoat: 1.0 });
    const stemMat = createAAAMaterial(0x52b848, { surface: "vinyl" });
    // Fluted base cup
    const cupGeo = getSharedGeo("cup_base", () => new T.CylinderGeometry(0.42, 0.30, 0.44, 16));
    addPart(body, cupGeo, cupMat, { pos: [0, -0.28, 0] });
    // 3-tier whipped strawberry frosting swirl!
    addPart(body, geoTorus(0.36, Math.PI * 2), frostMat, { pos: [0, 0.02, 0], scale: [0.38, 0.38, 0.34], rot: [Math.PI * 0.5, 0, 0] });
    addPart(body, geoTorus(0.38, Math.PI * 2), frostMat, { pos: [0, 0.20, 0], scale: [0.28, 0.28, 0.28], rot: [Math.PI * 0.5, 0, 0] });
    addPart(body, geoCone(14), frostMat, { pos: [0, 0.38, 0], scale: [0.22, 0.26, 0.22] });
    // Rainbow 3D sprinkles!
    const spCols = [0xffe04a, 0x5ae286, 0x5ac8ff, 0xff6b88, 0xc988ff];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const r = k % 2 === 0 ? 0.38 : 0.27;
      const y = k % 2 === 0 ? 0.08 : 0.24;
      addPart(body, geoCyl(6), createAAAMaterial(spCols[k % spCols.length], { surface: "gloss" }), {
        pos: [Math.cos(a) * r, y, Math.sin(a) * r],
        scale: [0.028, 0.09, 0.028],
        rot: [0.6, a, 0.5],
      });
    }
    // Glossy cherry on top!
    addPart(body, geoSphere(14, 12), cherryMat, { pos: [0, 0.54, 0], scale: 0.14 });
    addPart(body, geoCyl(6), stemMat, { pos: [0.04, 0.68, 0], scale: [0.02, 0.16, 0.02], rot: [0, 0, -0.35] });
  } else {
    // Chunky Chocolate Chip Cookie!
    const doughMat = createAAAMaterial(0xdfa055, { surface: "plush", roughness: 0.52, clearcoat: 0.18 });
    const chipMat = createAAAMaterial(0x4b2814, { surface: "gloss", roughness: 0.14, clearcoat: 0.85, rawColor: true });
    addPart(body, geoCyl(20), doughMat, { scale: [0.54, 0.16, 0.54], rot: [Math.PI * 0.5, 0, 0] });
    addPart(body, geoTorus(0.16, Math.PI * 2), doughMat, { scale: [0.50, 0.50, 0.45] });
    [[0, 0.04], [-0.24, 0.18], [0.24, 0.14], [-0.22, -0.20], [0.20, -0.22], [0.02, 0.30], [-0.04, -0.28]].forEach(([cx, cy]) => {
      addPart(body, geoSphere(10, 8), chipMat, { pos: [cx, cy, 0.09], scale: [0.078, 0.072, 0.05] });
      addPart(body, geoSphere(10, 8), chipMat, { pos: [cx, cy, -0.09], scale: [0.078, 0.072, 0.05] });
    });
  }

  root.scale.setScalar(scale * 1.12);
  createRigHandle(root, body, {}, (rig, dt, t, state) => {
    const ph = rig.phase;
    body.position.y = Math.sin(t * 2.8 + ph) * 0.05;
    body.rotation.y = Math.sin(t * 1.5 + ph) * 0.34;
    body.rotation.z = Math.sin(t * 2.2 + ph) * 0.06;
  });
  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. SIX REAL INTERACTIVE MECHANISM 3D HIDING SPOTS (Doors Swing, Lids Pop, Bushes Part!)
// ─────────────────────────────────────────────────────────────────────────────
export function createSpot3D(id, scale = 1) {
  const _glb = createGLBSpot(id, scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  let animSpot = () => {};

  if (id === "barn") {
    const redMat = createAAAMaterial(0xdf3b3b, { surface: "wood", clearcoat: 0.42 });
    const trimMat = createAAAMaterial(0xfff9ee, { surface: "vinyl", clearcoat: 0.55 });
    const roofMat = createAAAMaterial(0x8e3b32, { surface: "wood" });
    const darkInMat = createAAAMaterial(0x3a241b, { surface: "vinyl", rawColor: true });
    // Barn house shell + pitched roof
    addPart(body, geoBox(), redMat, { pos: [0, -0.10, -0.14], scale: [1.32, 1.06, 0.55] });
    addPart(body, geoBox(), darkInMat, { pos: [0, -0.16, 0.14], scale: [0.92, 0.88, 0.04] });
    // Pitched Roof Wings
    addPart(body, geoBox(), roofMat, { pos: [-0.38, 0.62, -0.06], scale: [0.92, 0.14, 0.86], rot: [0, 0, 0.52] });
    addPart(body, geoBox(), roofMat, { pos: [0.38, 0.62, -0.06], scale: [0.92, 0.14, 0.86], rot: [0, 0, -0.52] });
    addPart(body, geoCone(4), redMat, { pos: [0, 0.62, -0.14], scale: [0.88, 0.48, 0.42], rot: [0, Math.PI * 0.25, 0] });
    // Loft round window
    addPart(body, geoTorus(0.22, Math.PI * 2), trimMat, { pos: [0, 0.58, 0.16], scale: 0.13 });
    // REAL HINGED LEFT & RIGHT BARN DOORS!!
    const doorL = new T.Group();
    doorL.position.set(-0.46, -0.16, 0.18);
    addPart(doorL, geoBox(), redMat, { pos: [0.23, 0, 0], scale: [0.45, 0.86, 0.08] });
    addPart(doorL, geoBox(), trimMat, { pos: [0.23, 0, 0.05], scale: [0.38, 0.06, 0.03], rot: [0, 0, 0.88] });
    addPart(doorL, geoBox(), trimMat, { pos: [0.23, 0, 0.05], scale: [0.38, 0.06, 0.03], rot: [0, 0, -0.88] });
    body.add(doorL);

    const doorR = new T.Group();
    doorR.position.set(0.46, -0.16, 0.18);
    addPart(doorR, geoBox(), redMat, { pos: [-0.23, 0, 0], scale: [0.45, 0.86, 0.08] });
    addPart(doorR, geoBox(), trimMat, { pos: [-0.23, 0, 0.05], scale: [0.38, 0.06, 0.03], rot: [0, 0, 0.88] });
    addPart(doorR, geoBox(), trimMat, { pos: [-0.23, 0, 0.05], scale: [0.38, 0.06, 0.03], rot: [0, 0, -0.88] });
    body.add(doorR);

    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      doorL.rotation.y = -o * 2.05;
      doorR.rotation.y = o * 2.05;
    };
  } else if (id === "gift") {
    const boxMat = createAAAMaterial(0x45b8ec, { surface: "gloss", clearcoat: 0.9 });
    const ribMat = createAAAMaterial(0xffcf40, { surface: "metal", roughness: 0.16 });
    const lidMat = createAAAMaterial(0xff6b8b, { surface: "gloss", clearcoat: 0.92 });
    // Gift Box Body + Vertical Gold Ribbons
    addPart(body, geoBox(), boxMat, { pos: [0, -0.18, 0], scale: [1.14, 0.94, 0.86] });
    addPart(body, geoBox(), ribMat, { pos: [0, -0.18, 0], scale: [0.22, 0.96, 0.90] });
    addPart(body, geoBox(), ribMat, { pos: [0, -0.18, 0], scale: [1.18, 0.96, 0.22] });
    // REAL SEPARATE HINGED POP-OPEN 3D GIFT LID + GIANT METALLIC BOW!!
    const lidPivot = new T.Group();
    lidPivot.position.set(0, 0.30, -0.44);
    addPart(lidPivot, geoBox(), lidMat, { pos: [0, 0.11, 0.44], scale: [1.24, 0.24, 0.96] });
    addPart(lidPivot, geoBox(), ribMat, { pos: [0, 0.12, 0.44], scale: [0.24, 0.26, 1.00] });
    addPart(lidPivot, geoBox(), ribMat, { pos: [0, 0.12, 0.44], scale: [1.28, 0.26, 0.24] });
    buildSatinBow(lidPivot, 0xffcf40, { pos: [0, 0.32, 0.44], scale: 1.25 });
    body.add(lidPivot);

    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      const idlePeek = rig.rustleMode ? Math.max(0, Math.sin(t * 2.6 + rig.phase) - 0.65) * 0.45 : 0;
      lidPivot.rotation.x = -(o * 1.45 + idlePeek * 0.35);
      lidPivot.position.y = 0.30 + o * 0.28 + idlePeek * 0.14;
    };
  } else if (id === "bush") {
    const leaf1 = createAAAMaterial(0x47bd5c, { surface: "plush", sheen: 0.72 });
    const leaf2 = createAAAMaterial(0x63d66e, { surface: "plush", sheen: 0.72 });
    const flwP = createAAAMaterial(0xff8eb0, { surface: "gloss" });
    const flwY = createAAAMaterial(0xffe04a, { surface: "gloss" });
    // LEFT & RIGHT PARTING 3D FLOWER BUSH CLUSTERS!!
    const leftBranch = new T.Group();
    [[-0.36, -0.10, 0.10, 0.48], [-0.56, -0.26, 0.04, 0.36], [-0.18, 0.20, 0.14, 0.42]].forEach(([x, y, z, r], i) =>
      addPart(leftBranch, geoSphere(14, 12), i % 2 === 0 ? leaf1 : leaf2, { pos: [x, y, z], scale: r })
    );
    [[-0.45, 0.12, 0.46, flwP], [-0.22, -0.18, 0.48, flwY], [-0.62, -0.14, 0.36, flwP]].forEach(([x, y, z, m]) =>
      addPart(leftBranch, geoSphere(10, 8), m, { pos: [x, y, z], scale: 0.11 })
    );
    body.add(leftBranch);

    const rightBranch = new T.Group();
    [[0.36, -0.10, 0.10, 0.48], [0.56, -0.26, 0.04, 0.36], [0.18, 0.20, 0.14, 0.42]].forEach(([x, y, z, r], i) =>
      addPart(rightBranch, geoSphere(14, 12), i % 2 === 0 ? leaf2 : leaf1, { pos: [x, y, z], scale: r })
    );
    [[0.45, 0.14, 0.46, flwY], [0.24, -0.14, 0.48, flwP], [0.60, -0.18, 0.36, flwY]].forEach(([x, y, z, m]) =>
      addPart(rightBranch, geoSphere(10, 8), m, { pos: [x, y, z], scale: 0.11 })
    );
    body.add(rightBranch);

    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      const sway = Math.sin(t * 2.4 + rig.phase) * 0.05;
      leftBranch.position.x = -o * 0.72;
      leftBranch.rotation.z = o * 0.55 + sway;
      rightBranch.position.x = o * 0.72;
      rightBranch.rotation.z = -o * 0.55 - sway;
    };
  } else if (id === "cloud") {
    const cloudMat = createAAAMaterial(0xf0f8ff, { surface: "plush", rawColor: true, sheen: 0.92 });
    const bellyCloudMat = createAAAMaterial(0xc4e4ff, { surface: "plush", rawColor: true, sheen: 0.75 });
    const blushMat = createAAAMaterial(0xff8a9e, { surface: "vinyl", transparent: true, opacity: 0.78 });
    const smileMat = createAAAMaterial(0x4b3628, { surface: "gloss", rawColor: true });
    const puffL = addPart(body, geoSphere(16, 12), bellyCloudMat, { pos: [-0.46, -0.06, 0], scale: [0.42, 0.36, 0.36] });
    const puffR = addPart(body, geoSphere(16, 12), bellyCloudMat, { pos: [0.46, -0.06, 0], scale: [0.42, 0.36, 0.36] });
    addPart(body, geoSphere(18, 14), cloudMat, { pos: [0, 0.14, 0.06], scale: [0.54, 0.46, 0.42] });
    addPart(body, geoSphere(10, 8), blushMat, { pos: [-0.28, -0.06, 0.42], scale: [0.095, 0.06, 0.04] });
    addPart(body, geoSphere(10, 8), blushMat, { pos: [0.28, -0.06, 0.42], scale: [0.095, 0.06, 0.04] });
    addPart(body, geoTorus(0.18, Math.PI * 0.85), smileMat, { pos: [0, -0.06, 0.44], scale: [0.12, 0.10, 0.08], rot: [0, 0, Math.PI * 1.075] });
    const eyeL = buildPixarEye(body, { x: -0.18, y: 0.09, z: 0.43, r: 0.062, lidColor: 0xf0f8ff });
    const eyeR = buildPixarEye(body, { x: 0.18, y: 0.09, z: 0.43, r: 0.062, lidColor: 0xf0f8ff });
    body.userData._eyes = [eyeL, eyeR];
    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      puffL.position.x = -0.46 - o * 0.38;
      puffR.position.x = 0.46 + o * 0.38;
      body.position.y = Math.sin(t * 1.9 + rig.phase) * 0.06 + o * 0.25;
    };
  } else if (id === "tree") {
    const trunkMat = createAAAMaterial(0x9a6338, { surface: "wood" });
    const folMat = createAAAMaterial(0x47c258, { surface: "plush", sheen: 0.65 });
    const fol2Mat = createAAAMaterial(0x63d66e, { surface: "plush", sheen: 0.65 });
    const appMat = createAAAMaterial(0xf0323e, { surface: "gloss", clearcoat: 1.0 });
    addPart(body, geoCyl(12), trunkMat, { pos: [0, -0.34, 0], scale: [0.20, 0.72, 0.20] });
    const canopy = new T.Group();
    canopy.position.set(0, 0.22, 0);
    [[0, 0.22, 0, 0.52], [-0.36, 0.02, 0.08, 0.40], [0.36, 0.02, -0.06, 0.40], [0, 0.04, 0.22, 0.36]].forEach(([x, y, z, r], i) =>
      addPart(canopy, geoSphere(14, 12), i % 2 === 0 ? folMat : fol2Mat, { pos: [x, y, z], scale: r })
    );
    [[-0.28, 0.12, 0.38], [0.30, 0.24, 0.30], [0.06, -0.04, 0.48], [-0.12, 0.42, 0.34]].forEach(([x, y, z]) =>
      addPart(canopy, geoSphere(10, 8), appMat, { pos: [x, y, z], scale: 0.11 })
    );
    body.add(canopy);
    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      canopy.rotation.z = Math.sin(t * 2.2 + rig.phase) * 0.06 - o * 0.45;
      canopy.position.y = 0.22 + o * 0.24;
    };
  } else {
    // Fairytale Spotted Red Mushroom with Pop-Up Cap Lid!!
    const stalkMat = createAAAMaterial(0xfff1dc, { surface: "vinyl", clearcoat: 0.48 });
    const capMat = createAAAMaterial(0xe83b44, { surface: "gloss", clearcoat: 0.92, sss: 0.48 });
    const spotMat = createAAAMaterial(0xfffdf6, { surface: "vinyl", rawColor: true });
    addPart(body, geoCyl(14), stalkMat, { pos: [0, -0.32, 0], scale: [0.32, 0.64, 0.30] });
    const capPivot = new T.Group();
    capPivot.position.set(0, 0.02, -0.25);
    addPart(capPivot, geoHalfSphere(18, 12), capMat, { pos: [0, -0.04, 0.25], scale: [0.76, 0.64, 0.68] });
    [[-0.36, 0.26, 0.64], [0.32, 0.30, 0.62], [0, 0.48, 0.56], [-0.08, 0.18, 0.80], [0.44, 0.16, 0.46]].forEach(([x, y, z]) =>
      addPart(capPivot, geoSphere(10, 8), spotMat, { pos: [x, y, z], scale: [0.13, 0.12, 0.07] })
    );
    body.add(capPivot);
    animSpot = (rig, dt, t) => {
      const o = rig.openAmt;
      const peek = rig.rustleMode ? Math.max(0, Math.sin(t * 2.4 + rig.phase) - 0.62) * 0.35 : 0;
      capPivot.rotation.x = -(o * 1.15 + peek * 0.42);
      capPivot.position.y = 0.02 + o * 0.25 + peek * 0.10;
    };
  }

  root.scale.setScalar(scale * 1.05);
  createRigHandle(root, body, { eyes: body.userData._eyes || [] }, (rig, dt, t) => {
    rig.openAmt += (rig.openTarget - rig.openAmt) * Math.min(1, dt * 11);
    // Mysterious rustle shiver before reveal!
    if (rig.rustleMode && rig.openAmt < 0.2) {
      const beat = Math.sin(t * 2.2 + rig.phase);
      body.rotation.z = beat > 0.68 ? Math.sin(t * 24) * 0.11 : Math.sin(t * 1.5 + rig.phase) * 0.03;
    } else {
      body.rotation.z = 0;
    }
    animSpot(rig, dt, t);
  });
  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. 3D SUN, 3D GLOWING CRESCENT MOON, 3D THIN-FILM BUBBLES & 3D SILHOUETTES
// ─────────────────────────────────────────────────────────────────────────────
export function createSun3D(scale = 1) {
  const _glb = createGLBSun(scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const sunMat = createAAAMaterial(0xffcf33, { surface: "emissive", glow: 0.35, clearcoat: 0.65 });
  const rayMat = createAAAMaterial(0xffaa28, { surface: "emissive", glow: 0.25, clearcoat: 0.5 });
  const blushMat = createAAAMaterial(0xff7268, { surface: "vinyl", transparent: true, opacity: 0.78 });

  addPart(body, geoSphere(20, 16), sunMat, { scale: 0.48 });
  const rays = new T.Group();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const len = i % 2 === 0 ? 0.28 : 0.20;
    addPart(rays, geoCone(10), rayMat, {
      pos: [Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0],
      scale: [0.10, len, 0.08],
      rot: [0, 0, a - Math.PI * 0.5],
    });
  }
  body.add(rays);

  const eyeL = buildPixarEye(body, { x: -0.17, y: 0.08, z: 0.42, r: 0.068, lidColor: 0xffcf33 });
  const eyeR = buildPixarEye(body, { x: 0.17, y: 0.08, z: 0.42, r: 0.068, lidColor: 0xffcf33 });
  addPart(body, geoSphere(10, 8), blushMat, { pos: [-0.26, -0.05, 0.39], scale: [0.085, 0.055, 0.04] });
  addPart(body, geoSphere(10, 8), blushMat, { pos: [0.26, -0.05, 0.39], scale: [0.085, 0.055, 0.04] });
  addPart(body, geoTorus(0.18, Math.PI * 0.85), createAAAMaterial(0x6b3a16, { surface: "gloss", rawColor: true }), {
    pos: [0, -0.06, 0.44],
    scale: [0.13, 0.11, 0.08],
    rot: [0, 0, Math.PI * 1.075],
  });

  root.scale.setScalar(scale * 1.05);
  createRigHandle(root, body, { rays, eyes: [eyeL, eyeR] }, (rig, dt, t, state) => {
    rays.rotation.z += dt * (state.isHappy || state.isExcited ? 2.4 : 0.55);
    const pulse = 1.0 + Math.sin(t * 3.0 + rig.phase) * 0.04;
    rays.scale.setScalar(pulse);
    body.rotation.y = state.lookX * 0.32;
    body.rotation.x = -state.lookY * 0.22;
  });
  return root;
}

export function createMoon3D(scale = 1) {
  const _glb = createGLBMoon(scale, createRigHandle);
  if (_glb) return _glb;
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  const moonMat = createAAAMaterial(0xffe066, { surface: "emissive", glow: 0.52, clearcoat: 0.65 });
  const blushMat = createAAAMaterial(0xff8e9e, { surface: "vinyl", transparent: true, opacity: 0.72 });
  const starMat = createAAAMaterial(0xfff5a8, { surface: "emissive", glow: 0.85 });

  // Sculpted smooth 3D golden crescent!
  const s = new T.Shape();
  s.moveTo(0.28, 0.76);
  s.bezierCurveTo(-0.76, 0.68, -0.78, -0.68, 0.30, -0.76);
  s.bezierCurveTo(-0.22, -0.46, -0.22, 0.46, 0.28, 0.76);
  s.closePath();
  const moonGeo = getSharedGeo("moon3d_aaa", () => {
    const g = new T.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.10, bevelSegments: 3, curveSegments: 18 });
    g.center();
    return g;
  });
  addPart(body, moonGeo, moonMat, { scale: 1.05 });

  // Cute glossy eyes, smile & warm cheeks centered cleanly inside the crescent!
  const eyeL = buildPixarEye(body, { x: -0.32, y: 0.08, z: 0.22, r: 0.056, lidColor: 0xffe066 });
  const eyeR = buildPixarEye(body, { x: -0.15, y: 0.08, z: 0.22, r: 0.056, lidColor: 0xffe066 });
  addPart(body, geoSphere(10, 8), blushMat, { pos: [-0.39, -0.03, 0.21], scale: [0.065, 0.045, 0.03] });
  addPart(body, geoSphere(10, 8), blushMat, { pos: [-0.08, -0.03, 0.21], scale: [0.065, 0.045, 0.03] });
  addPart(body, geoTorus(0.18, Math.PI * 0.85), createAAAMaterial(0x6b3f18, { surface: "gloss", rawColor: true }), {
    pos: [-0.235, -0.03, 0.23],
    scale: [0.085, 0.075, 0.06],
    rot: [0, 0, Math.PI * 1.075],
  });

  // Orbiting miniature golden 3D star around the crescent!
  const orbitStar = addPart(body, geoStar3D(), starMat, { pos: [0.46, 0.24, 0.15], scale: 0.34 });

  root.scale.setScalar(scale * 1.15);
  createRigHandle(root, body, { orbitStar, eyes: [eyeL, eyeR] }, (rig, dt, t, state) => {
    body.rotation.z = Math.sin(t * 1.1 + rig.phase) * 0.10;
    body.rotation.y = Math.sin(t * 0.8 + rig.phase) * 0.22 + state.lookX * 0.25;
    orbitStar.position.set(Math.cos(t * 1.6) * 0.56, Math.sin(t * 2.1) * 0.32 + 0.12, 0.18 + Math.sin(t * 1.6) * 0.18);
    orbitStar.rotation.z += dt * 2.2;
    orbitStar.scale.setScalar(0.32 + Math.sin(t * 4.5) * 0.06);
  });
  return root;
}

export function createBubble3D(colorHex, radius = 0.75, charmKind = null) {
  const T = getAAAThree();
  const root = new T.Group();
  const body = new T.Group();
  root.add(body);

  // Real 3D Charm Floating Inside (Metallic Gold Star / Ruby Glossy Heart / 3D Blossom!)
  if (charmKind) {
    const glbKey = charmKind === "star" ? "charm_star" : charmKind === "heart" ? "charm_heart" : "charm_flower";
    const glbCharm = instantiateGLB(glbKey, { scale: radius * 1.15 });
    if (glbCharm) {
      body.add(glbCharm.root);
      root.userData.charm = glbCharm.root;
    } else {
    const charm = new T.Group();
    if (charmKind === "star") {
      addPart(charm, geoStar3D(), createAAAMaterial(0xffd54a, { surface: "metal", roughness: 0.14, glow: 0.22 }), { scale: radius * 1.18 });
    } else if (charmKind === "heart") {
      addPart(charm, geoHeart3D(), createAAAMaterial(0xff4d7a, { surface: "gloss", clearcoat: 1.0, glow: 0.18 }), { scale: radius * 1.18 });
    } else {
      const petMat = createAAAMaterial(0xff8eb4, { surface: "gloss", clearcoat: 0.85 });
      const ctrMat = createAAAMaterial(0xffd84d, { surface: "emissive", glow: 0.35 });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        addPart(charm, geoSphere(10, 8), petMat, { pos: [Math.cos(a) * radius * 0.26, Math.sin(a) * radius * 0.26, 0], scale: [radius * 0.22, radius * 0.18, radius * 0.14], rot: [0, 0, a] });
      }
      addPart(charm, geoSphere(10, 8), ctrMat, { scale: radius * 0.16 });
    }
    body.add(charm);
    root.userData.charm = charm;
    }
  } else {
    // Adorable floating 3D eyes & cheeks inside smiling soap bubbles!
    const eyeMat = createAAAMaterial(0x3a241a, { surface: "gloss", rawColor: true });
    const blushMat = createAAAMaterial(0xff8a9a, { surface: "vinyl", transparent: true, opacity: 0.65 });
    const glintMat = createAAAMaterial(0xffffff, { surface: "emissive", rawColor: true, glow: 0.9 });
    [-1, 1].forEach((s) => {
      addPart(body, geoSphere(10, 8), eyeMat, { pos: [s * radius * 0.22, radius * 0.04, radius * 0.68], scale: radius * 0.085 });
      addPart(body, geoSphere(8, 6), glintMat, { pos: [s * radius * 0.22 + radius * 0.03, radius * 0.07, radius * 0.75], scale: radius * 0.03 });
      addPart(body, geoSphere(8, 6), blushMat, { pos: [s * radius * 0.36, -radius * 0.08, radius * 0.64], scale: [radius * 0.11, radius * 0.07, radius * 0.05] });
    });
    addPart(body, geoTorus(0.18, Math.PI * 0.85), eyeMat, {
      pos: [0, -radius * 0.05, radius * 0.72],
      scale: [radius * 0.14, radius * 0.12, radius * 0.08],
      rot: [0, 0, Math.PI * 1.075],
    });
  }

  // Real 3D Thin-Film Iridescent Glass Soap Sphere!
  const bubMat = createAAABubbleMaterial(colorHex);
  const sphere = addPart(body, geoSphere(24, 18), bubMat, { scale: radius });
  sphere.renderOrder = 6;

  createRigHandle(root, body, { bubMat }, (rig, dt, t) => {
    if (root.userData.charm) {
      root.userData.charm.rotation.y += dt * 1.6;
      root.userData.charm.rotation.x = Math.sin(t * 2.4 + rig.phase) * 0.25;
    }
  });
  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. UNIFIED FACTORY (Replaces ALL 2D Flat Standees & Silhouettes Across All Games!)
// ─────────────────────────────────────────────────────────────────────────────
export function createAAAsset(id, scale = 1) {
  if (id === "bear" || id === "bear_open" || id === "bear_happy") return createBear3D(scale);
  if (id === "cat") return createCat3D(scale);
  if (id === "dog") return createDog3D(scale);
  if (id === "bunny") return createBunny3D(scale);
  if (id === "duck") return createDuck3D(scale);
  if (id === "frog") return createFrog3D(scale);
  if (id === "sun") return createSun3D(scale);
  if (id === "moon") return createMoon3D(scale);
  if (["barn", "gift", "bush", "cloud", "tree", "mushroom"].includes(id)) return createSpot3D(id, scale);
  return createFood3D(id, scale);
}

export function createSilhouette3D(id, scale = 1, colorHex = 0x5c4f8a) {
  const model = createAAAsset(id, scale);
  const silMat = createAAAMaterial(colorHex, { surface: "silhouette", rawColor: true, opacity: 0.94, transparent: true });
  model.traverse((obj) => {
    if (obj.isMesh) {
      if (obj.material && !obj.material.userData?.keepAlive) {
        try { obj.material.dispose(); } catch {}
      }
      obj.material = silMat;
    }
  });
  // Slightly flatten along Z so it sits snugly as a sleek 3D twilight mystery figurine!
  model.scale.z *= 0.28;
  return model;
}

// ─────────────────────────────────────────────────────────────────────────────
// 8. 3D Sculpted Glossy Emote Burst Pool (Real 3D Gold Stars & Ruby Hearts!)
// ─────────────────────────────────────────────────────────────────────────────
export function spawnAAAEmote(scene, x, y, z = 0.9, kind = "heart", { count = 2, scale = 1.0, spread = 0.6 } = {}) {
  const T = getAAAThree();
  if (!T || !scene) return;
  if (emoteScene !== scene) {
    emotePool = [];
    emoteActive = [];
    emoteScene = scene;
  }
  const kinds = Array.isArray(kind) ? kind : [kind];
  for (let i = 0; i < count; i++) {
    const k = kinds[i % kinds.length];
    let it = emotePool.pop();
    const isHeart = k === "heart" || k === "blossom";
    const geo = isHeart ? geoHeart3D() : geoStar3D();
    const col = isHeart ? 0xff4d7a : k === "note" ? 0x4cc4ff : 0xffd244;
    if (!it) {
      const mat = createAAAMaterial(col, { surface: isHeart ? "gloss" : "metal", glow: 0.28, transparent: true, opacity: 1 });
      const mesh = new T.Mesh(geo, mat);
      mesh.renderOrder = 25;
      scene.add(mesh);
      it = { mesh, mat, vx: 0, vy: 0, life: 0, maxLife: 1, baseScale: 1, phase: 0 };
    } else {
      it.mesh.geometry = geo;
      it.mat.color.setHex(col);
      it.mat.emissive.setHex(col);
      if (it.mesh.parent !== scene) scene.add(it.mesh);
    }
    const ox = (Math.random() - 0.5) * spread * 2;
    const oy = (Math.random() - 0.2) * spread;
    it.mesh.position.set(x + ox, y + oy, z);
    it.mesh.rotation.set(0, Math.random() * Math.PI, (Math.random() - 0.5) * 0.4);
    it.mesh.scale.setScalar(0.01);
    it.mesh.visible = true;
    it.mat.opacity = 1;
    it.vx = (Math.random() - 0.5) * 0.9 + ox * 0.5;
    it.vy = 1.45 + Math.random() * 0.85;
    it.life = 0;
    it.maxLife = 0.9 + Math.random() * 0.35;
    it.baseScale = 0.42 * scale * (0.85 + Math.random() * 0.35);
    it.phase = Math.random() * Math.PI * 2;
    emoteActive.push(it);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 9. Global 60fps 3D Rig Update, Pointer Tracking & Clean Lifecycle
// ─────────────────────────────────────────────────────────────────────────────
export function setAAAPointerNDC(nx, ny) {
  ptrNDC.x = Math.max(-1, Math.min(1, nx));
  ptrNDC.y = Math.max(-1, Math.min(1, ny));
  ptrNDC.active = true;
  ptrNDC.lastAt = performance.now();
}

export function findAAARig(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData.rig) return cur.userData.rig;
    cur = cur.parent;
  }
  if (obj && obj.children) {
    for (const c of obj.children) {
      if (c.userData && c.userData.rig) return c.userData.rig;
    }
  }
  return null;
}

export function triggerAAAHappy(obj, scene, { duration = 2.0, emotes = ["heart", "sparkle"], count = 3 } = {}) {
  const rig = findAAARig(obj);
  if (!rig) return;
  rig.setHappy(duration, true);
  if (scene) {
    const T = getAAAThree();
    const wp = new T.Vector3();
    rig.root.getWorldPosition(wp);
    spawnAAAEmote(scene, wp.x, wp.y + 1.1, Math.max(0.95, wp.z + 0.4), emotes, { count, scale: 1.05, spread: 0.75 });
  }
}

export function triggerAAAExcited(obj, scene, { duration = 1.1, emotes = ["sparkle"], count = 1 } = {}) {
  const rig = findAAARig(obj);
  if (!rig) return;
  rig.setExcited(duration);
  if (scene && count > 0) {
    const T = getAAAThree();
    const wp = new T.Vector3();
    rig.root.getWorldPosition(wp);
    spawnAAAEmote(scene, wp.x + 0.3, wp.y + 0.95, Math.max(0.95, wp.z + 0.4), emotes, { count, scale: 0.92, spread: 0.45 });
  }
}

export function unregisterAAARig(rig) {
  if (rig) activeRigs.delete(rig);
}

let scratchV = null;
let scratchP = null;

export function updateAAACharacters(dt, camera = null) {
  const T = getAAAThree();
  if (!T) return;
  const cdt = Math.min(0.05, Math.max(0.001, dt));
  animTime = (animTime + cdt) % 628.31853;
  if (!scratchV) {
    scratchV = new T.Vector3();
    scratchP = new T.Vector3();
  }
  const ptrFresh = ptrNDC.active && performance.now() - ptrNDC.lastAt < 4500;

  for (const rig of activeRigs) {
    if (!rig.root) {
      activeRigs.delete(rig);
      continue;
    }
    // 1. Timers
    if (rig.happyTimer > 0) rig.happyTimer = Math.max(0, rig.happyTimer - cdt);
    if (rig.exciteTimer > 0) rig.exciteTimer = Math.max(0, rig.exciteTimer - cdt);
    if (rig.chompTimer > 0) rig.chompTimer = Math.max(0, rig.chompTimer - cdt);
    if (rig.danceTimer > 0) rig.danceTimer = Math.max(0, rig.danceTimer - cdt);

    const isHappy = rig.mood === "happy" || rig.happyTimer > 0;
    const isOpen = rig.mood === "open";
    const isChomp = rig.chompTimer > 0;
    const isDance = rig.danceTimer > 0;
    const isExcited = rig.exciteTimer > 0 || isOpen || isHappy;

    // 2. Spring-damped jelly squash & hop physics!
    rig.squishVel = (rig.squishVel - rig.squishVal * 260 * cdt) * Math.exp(-11.5 * cdt);
    rig.squishVal += rig.squishVel * cdt;
    if (rig.hopY > 0 || rig.hopVel > 0) {
      rig.hopVel -= 20.0 * cdt;
      rig.hopY += rig.hopVel * cdt;
      if (rig.hopY <= 0) {
        rig.hopY = 0;
        if (Math.abs(rig.hopVel) > 1.2) rig.squishVel += 2.2; // juicy landing squash!
        rig.hopVel = 0;
      }
    }

    // 3. Automatic drag-velocity 3D banking/tilt + 3D pointer gaze tracking!
    rig.root.getWorldPosition(scratchV);
    if (rig.hasPrev && rig.root.visible) {
      const vx = (scratchV.x - rig.prevWorld.x) / cdt;
      const vy = (scratchV.y - rig.prevWorld.y) / cdt;
      if (Math.hypot(vx, vy) < 35) {
        const tz = Math.max(-0.36, Math.min(0.36, -vx * 0.032));
        const tx = Math.max(-0.24, Math.min(0.24, vy * 0.022));
        rig.bankZ += (tz - rig.bankZ) * Math.min(1, cdt * 12);
        rig.bankX += (tx - rig.bankX) * Math.min(1, cdt * 12);
      }
    }
    rig.prevWorld.copy(scratchV);
    rig.hasPrev = true;

    let tLookX = Math.sin(animTime * 0.8 + rig.phase) * 0.25;
    let tLookY = Math.cos(animTime * 0.6 + rig.phase) * 0.14;
    if (rig.manualLook) {
      tLookX = Math.max(-1, Math.min(1, (rig.manualLook.x - scratchV.x) * 0.34));
      tLookY = Math.max(-1, Math.min(1, (rig.manualLook.y - scratchV.y) * 0.34));
    } else if (ptrFresh && camera) {
      scratchP.copy(scratchV).project(camera);
      tLookX = Math.max(-1, Math.min(1, (ptrNDC.x - scratchP.x) * 1.35));
      tLookY = Math.max(-1, Math.min(1, (ptrNDC.y - scratchP.y) * 1.35));
    }
    rig.lookX += (tLookX - rig.lookX) * Math.min(1, cdt * 8.0);
    rig.lookY += (tLookY - rig.lookY) * Math.min(1, cdt * 8.0);

    // 4. Real 3D Rotating Eyelid Blinking & Happy Crescent Switching!
    let blinkAmt = 0;
    const eyes = rig.parts.eyes || [];
    if (eyes.length > 0) {
      if (!isHappy) {
        if (rig.blinkProg >= 0) {
          rig.blinkProg += cdt / 0.16;
          if (rig.blinkProg >= 1) {
            rig.blinkProg = -1;
            if (rig.doubleBlink) {
              rig.doubleBlink = false;
              rig.blinkTimer = 0.10;
            } else {
              rig.blinkTimer = 2.2 + Math.random() * 3.0;
            }
          } else {
            const p = rig.blinkProg;
            blinkAmt = p < 0.42 ? Math.sin((p / 0.42) * Math.PI * 0.5) : Math.cos(((p - 0.42) / 0.58) * Math.PI * 0.5);
          }
        } else {
          rig.blinkTimer -= cdt;
          if (rig.blinkTimer <= 0) {
            rig.blinkProg = 0;
            rig.doubleBlink = Math.random() < 0.26;
          }
        }
      }
      for (const e of eyes) {
        e.openWrap.visible = !isHappy;
        e.happyWrap.visible = isHappy;
        // Sweep 3D eyelid dome smoothly from -1.25 (open) down to +0.28 (closed)!
        e.lidPivot.rotation.x = -1.25 + blinkAmt * 1.55;
      }
    }

    // 5. Run bespoke character skeletal pose update!
    rig.bodyPivot.position.set(0, 0, 0);
    rig.bodyPivot.rotation.set(0, 0, 0);
    const state = { isHappy, isOpen, isChomp, isDance, isExcited, blinkAmt, lookX: rig.lookX, lookY: rig.lookY };
    rig.animateFn(rig, cdt, animTime, state);

    // Apply elastic breathing + jelly squish + hop + drag banking cleanly onto bodyPivot!
    const breath = Math.sin(animTime * 2.6 + rig.phase) * 0.028;
    const sq = Math.max(-0.26, Math.min(0.26, rig.squishVal));
    rig.bodyPivot.scale.set(1 + breath + sq, 1 - breath * 0.7 - sq * 0.8, 1 + breath + sq * 0.5);
    rig.bodyPivot.position.y += rig.hopY;
    rig.bodyPivot.rotation.z += rig.bankZ;
    rig.bodyPivot.rotation.x += rig.bankX;
  }

  // 6. Update 3D Glossy Emote Particles
  for (let i = emoteActive.length - 1; i >= 0; i--) {
    const it = emoteActive[i];
    it.life += cdt;
    const p = it.life / it.maxLife;
    if (p >= 1) {
      it.mesh.visible = false;
      emoteActive.splice(i, 1);
      emotePool.push(it);
      continue;
    }
    it.mesh.position.x += (it.vx + Math.sin(animTime * 5.0 + it.phase) * 0.4) * cdt;
    it.mesh.position.y += it.vy * cdt;
    it.vy *= Math.pow(0.96, cdt * 60);
    it.mesh.rotation.y += cdt * 4.5;
    it.mesh.rotation.z = Math.sin(animTime * 6.0 + it.phase) * 0.25;
    const pop = p < 0.18 ? Math.sin((p / 0.18) * Math.PI * 0.65) * 1.25 : 1.0 + (p - 0.18) * 0.12;
    it.mesh.scale.setScalar(Math.max(0.01, it.baseScale * pop));
    it.mat.opacity = p < 0.62 ? 1.0 : Math.max(0, 1.0 - (p - 0.62) / 0.38);
  }
}

export function clearAAACharacters() {
  activeRigs.clear();
  for (const it of emoteActive) {
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.mat.dispose();
  }
  for (const it of emotePool) {
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.mat.dispose();
  }
  emoteActive = [];
  emotePool = [];
  emoteScene = null;
}
