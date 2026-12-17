/**
 * KidsGames v11.0 — Blender Stylized Low-Poly GLB Rig Choreography & Interactive Controllers
 *
 * Automatically binds named Blender node-hierarchy pivots (BodyPivot, HeadPivot, EyeL/R,
 * OpenEyeL/R, HappyEyeL/R, LidL/R, EarL/R, ArmL/R, LegL/R, JawPivot, Tail1/2, WingL/R,
 * ThroatSac, DoorL/R, LidPivot, BranchL/R, PuffL/R, CanopyPivot, CapPivot, RaysPivot,
 * OrbitStar) into the 60fps KidsGames character animator!
 */

import { instantiateGLB, hasGLB } from "./glb-loader.js";

function extractEyes(parts) {
  const eyes = [];
  for (const tag of ["L", "R"]) {
    const openWrap = parts[`OpenEye${tag}`];
    const happyWrap = parts[`HappyEye${tag}`];
    const lidPivot = parts[`Lid${tag}`];
    if (openWrap && happyWrap && lidPivot) {
      happyWrap.visible = false;
      eyes.push({ openWrap, happyWrap, lidPivot, root: parts[`Eye${tag}`] || openWrap });
    }
  }
  return eyes;
}

export function createGLBAnimal(id, scale, createRigHandle) {
  if (!hasGLB(id)) return null;
  const inst = instantiateGLB(id, { scale });
  if (!inst) return null;

  const { root, parts } = inst;
  const body = parts.BodyPivot || root;
  const head = parts.HeadPivot || null;
  const earL = parts.EarL || null;
  const earR = parts.EarR || null;
  const earTipL = parts.EarTipL || null;
  const earTipR = parts.EarTipR || null;
  const armL = parts.ArmL || null;
  const armR = parts.ArmR || null;
  const wingL = parts.WingL || null;
  const wingR = parts.WingR || null;
  const legL = parts.LegL || null;
  const legR = parts.LegR || null;
  const tail1 = parts.Tail1 || null;
  const tail2 = parts.Tail2 || null;
  const jaw = parts.JawPivot || null;
  const smileArc = parts.SmileArc || null;
  const bow = parts.Bow || null;
  const tongue = parts.TonguePivot || null;
  const sac = parts.ThroatSac || null;
  const eyes = extractEyes(parts);

  // Record rest poses cleanly so animations layer relative to sculpted Blender transforms
  const rest = {};
  const saveRest = (k, obj) => {
    if (!obj) return;
    rest[k] = {
      px: obj.position.x, py: obj.position.y, pz: obj.position.z,
      rx: obj.rotation.x, ry: obj.rotation.y, rz: obj.rotation.z,
      sx: obj.scale.x, sy: obj.scale.y, sz: obj.scale.z,
    };
  };
  saveRest("head", head);
  saveRest("earL", earL);
  saveRest("earR", earR);
  saveRest("earTipL", earTipL);
  saveRest("earTipR", earTipR);
  saveRest("armL", armL);
  saveRest("armR", armR);
  saveRest("wingL", wingL);
  saveRest("wingR", wingR);
  saveRest("legL", legL);
  saveRest("legR", legR);
  saveRest("tail1", tail1);
  saveRest("tail2", tail2);
  saveRest("jaw", jaw);
  saveRest("bow", bow);
  saveRest("tongue", tongue);
  saveRest("sac", sac);

  if (id === "bear" && jaw) {
    jaw.visible = false;
  }

  createRigHandle(root, body, { eyes, head, jaw, earL, earR, armL, armR, legL, legR, tail1, tail2 }, (rig, dt, t, state) => {
    const ph = rig.phase;
    const dance = state.isDance ? Math.sin(t * 11 + ph) : 0;
    const bob = Math.sin(t * 2.5 + ph);

    // Expressive Head Pointer Gaze Tracking + Joyful Tilt
    if (head && rest.head) {
      head.rotation.y = rest.head.ry + state.lookX * 0.42 + (state.isDance ? Math.sin(t * 6.5 + ph) * 0.24 : Math.sin(t * 1.1 + ph) * 0.08);
      head.rotation.x = rest.head.rx - state.lookY * 0.28 + (state.isOpen ? -0.14 : 0) + (state.isChomp ? Math.sin(t * 22) * 0.08 : 0);
      head.rotation.z = rest.head.rz + (state.isHappy ? Math.sin(t * 7.5 + ph) * 0.14 : Math.sin(t * 1.4 + ph) * 0.05);
    }

    // Bear Jaw & Smile Choreography (FeedBear open-wide mouth + chewing!)
    if (id === "bear" && jaw) {
      const openWide = state.isOpen || state.isChomp;
      jaw.visible = openWide;
      if (smileArc) smileArc.visible = !openWide;
      if (openWide) {
        const chompAmt = state.isChomp ? Math.abs(Math.sin(t * 18)) * 0.52 : 0.62 + Math.sin(t * 5.2) * 0.08;
        jaw.rotation.x = rest.jaw.rx + chompAmt;
      }
      if (bow && rest.bow) {
        bow.rotation.z = rest.bow.rz + Math.sin(t * (state.isHappy ? 12 : 3.2) + ph) * (state.isHappy ? 0.16 : 0.04);
      }
    }

    // Duck Quacking Bill + Flapping Wings!
    if (id === "duck") {
      if (jaw && rest.jaw) {
        const quack = (state.isChomp || state.isHappy || state.isExcited) ? Math.abs(Math.sin(t * 16 + ph)) * 0.46 : Math.max(0, Math.sin(t * 2.4 + ph) - 0.72) * 0.45;
        jaw.rotation.x = rest.jaw.rx + quack;
      }
      const flap = state.isHappy || state.isExcited ? Math.sin(t * 16 + ph) * 0.68 + 0.35 : Math.sin(t * 3.1 + ph) * 0.16;
      if (wingL && rest.wingL) wingL.rotation.z = rest.wingL.rz - flap;
      if (wingR && rest.wingR) wingR.rotation.z = rest.wingR.rz + flap;
    }

    // Frog Inflatable Vocal Sac!
    if (id === "frog" && sac && rest.sac) {
      const puff = state.isHappy || state.isExcited ? 1.0 + Math.abs(Math.sin(t * 9.5 + ph)) * 0.48 : 1.0 + Math.max(0, Math.sin(t * 2.2 + ph)) * 0.22;
      sac.scale.set(rest.sac.sx * puff, rest.sac.sy * puff, rest.sac.sz * puff);
    }

    // Ears (Bear round wiggle / Cat twitch / Dog floppy bounce / Bunny 2-joint flop!)
    if (earL && rest.earL) {
      const ew = id === "dog"
        ? Math.sin(t * (state.isHappy ? 13 : 3.4) + ph) * (state.isHappy ? 0.38 : 0.10)
        : Math.sin(t * (state.isExcited ? 11 : 2.8) + ph) * (state.isExcited ? 0.22 : 0.07);
      earL.rotation.z = rest.earL.rz + ew;
    }
    if (earR && rest.earR) {
      const ew = id === "dog"
        ? Math.sin(t * (state.isHappy ? 13 : 3.4) + ph + 0.6) * (state.isHappy ? 0.38 : 0.10)
        : Math.sin(t * (state.isExcited ? 11 : 2.8) + ph + 0.8) * (state.isExcited ? 0.22 : 0.07);
      earR.rotation.z = rest.earR.rz - ew;
    }
    if (earTipL && rest.earTipL) earTipL.rotation.x = rest.earTipL.rx + Math.sin(t * 4.2 + ph) * 0.14;
    if (earTipR && rest.earTipR) earTipR.rotation.x = rest.earTipR.rx + Math.sin(t * 4.2 + ph + 0.5) * 0.18;

    // Articulated Arms (wave high when happy/open, playful idle sway!)
    if (armL && rest.armL) {
      if (state.isHappy || state.isDance) {
        armL.rotation.z = rest.armL.rz - 0.95 + Math.sin(t * 12 + ph) * 0.36;
        armL.rotation.x = rest.armL.rx - 0.35;
      } else if (state.isOpen) {
        armL.rotation.z = rest.armL.rz - 0.58 + Math.sin(t * 7 + ph) * 0.16;
        armL.rotation.x = rest.armL.rx - 0.45;
      } else {
        armL.rotation.z = rest.armL.rz + Math.sin(t * 2.4 + ph) * 0.12;
        armL.rotation.x = rest.armL.rx + Math.cos(t * 2.0 + ph) * 0.08;
      }
    }
    if (armR && rest.armR) {
      if (state.isHappy || state.isDance) {
        armR.rotation.z = rest.armR.rz + 0.95 - Math.sin(t * 12 + ph + 0.4) * 0.36;
        armR.rotation.x = rest.armR.rx - 0.35;
      } else if (state.isOpen) {
        armR.rotation.z = rest.armR.rz + 0.58 - Math.sin(t * 7 + ph) * 0.16;
        armR.rotation.x = rest.armR.rx - 0.45;
      } else {
        armR.rotation.z = rest.armR.rz - Math.sin(t * 2.4 + ph + 0.6) * 0.12;
        armR.rotation.x = rest.armR.rx + Math.cos(t * 2.0 + ph + 0.6) * 0.08;
      }
    }

    // Playful Legs / Feet kicking when dancing!
    if (legL && rest.legL) legL.rotation.x = rest.legL.rx + (state.isDance ? Math.sin(t * 11 + ph) * 0.28 : bob * 0.04);
    if (legR && rest.legR) legR.rotation.x = rest.legR.rx + (state.isDance ? -Math.sin(t * 11 + ph) * 0.28 : -bob * 0.04);

    // Wagging / Swishing Tails & Panting Dog Tongue
    if (tail1 && rest.tail1) {
      const spd = id === "dog" ? (state.isHappy ? 18 : 9.5) : (state.isHappy ? 9 : 3.2);
      const amp = id === "dog" ? (state.isHappy ? 0.58 : 0.34) : 0.32;
      tail1.rotation.y = rest.tail1.ry + Math.sin(t * spd + ph) * amp;
    }
    if (tail2 && rest.tail2) {
      tail2.rotation.z = rest.tail2.rz + Math.sin(t * 4.5 + ph + 0.9) * 0.28;
    }
    if (tongue && rest.tongue) {
      tongue.rotation.x = rest.tongue.rx + Math.sin(t * 11 + ph) * 0.14;
    }

    // Subtle body dance sway
    body.rotation.z = dance * 0.12 + Math.sin(t * 1.6 + ph) * 0.03;
    body.position.y = Math.abs(dance) * 0.08;
  });

  return root;
}

export function createGLBFood(id, scale, createRigHandle) {
  if (!hasGLB(id)) return null;
  const inst = instantiateGLB(id, { scale: scale * 1.12 });
  if (!inst) return null;
  const { root, parts } = inst;
  const body = parts.BodyPivot || root;
  createRigHandle(root, body, {}, (rig, dt, t) => {
    const ph = rig.phase;
    body.position.y = Math.sin(t * 2.8 + ph) * 0.05;
    body.rotation.y = Math.sin(t * 1.5 + ph) * 0.34;
    body.rotation.z = Math.sin(t * 2.2 + ph) * 0.06;
  });
  return root;
}

export function createGLBSpot(id, scale, createRigHandle) {
  if (!hasGLB(id)) return null;
  const inst = instantiateGLB(id, { scale: scale * 1.05 });
  if (!inst) return null;
  const { root, parts } = inst;
  const body = parts.BodyPivot || root;
  const eyes = extractEyes(parts);

  const doorL = parts.DoorL || null;
  const doorR = parts.DoorR || null;
  const lidPivot = parts.LidPivot || null;
  const branchL = parts.BranchL || null;
  const branchR = parts.BranchR || null;
  const puffL = parts.PuffL || null;
  const puffR = parts.PuffR || null;
  const canopy = parts.CanopyPivot || null;
  const capPivot = parts.CapPivot || null;

  const baseLidY = lidPivot ? lidPivot.position.y : 0;
  const basePuffLX = puffL ? puffL.position.x : -0.46;
  const basePuffRX = puffR ? puffR.position.x : 0.46;
  const baseCanopyY = canopy ? canopy.position.y : 0.22;
  const baseCapY = capPivot ? capPivot.position.y : 0.02;

  createRigHandle(root, body, { eyes }, (rig, dt, t) => {
    rig.openAmt += (rig.openTarget - rig.openAmt) * Math.min(1, dt * 11);
    const o = rig.openAmt;

    if (rig.rustleMode && o < 0.2) {
      const beat = Math.sin(t * 2.2 + rig.phase);
      body.rotation.z = beat > 0.68 ? Math.sin(t * 24) * 0.11 : Math.sin(t * 1.5 + rig.phase) * 0.03;
    } else {
      body.rotation.z = 0;
    }

    if (id === "barn") {
      if (doorL) doorL.rotation.y = -o * 2.05;
      if (doorR) doorR.rotation.y = o * 2.05;
    } else if (id === "gift" && lidPivot) {
      const idlePeek = rig.rustleMode ? Math.max(0, Math.sin(t * 2.6 + rig.phase) - 0.65) * 0.45 : 0;
      lidPivot.rotation.x = -(o * 1.45 + idlePeek * 0.35);
      lidPivot.position.y = baseLidY + o * 0.28 + idlePeek * 0.14;
    } else if (id === "bush") {
      const sway = Math.sin(t * 2.4 + rig.phase) * 0.05;
      if (branchL) {
        branchL.position.x = -o * 0.72;
        branchL.rotation.z = o * 0.55 + sway;
      }
      if (branchR) {
        branchR.position.x = o * 0.72;
        branchR.rotation.z = -o * 0.55 - sway;
      }
    } else if (id === "cloud") {
      if (puffL) puffL.position.x = basePuffLX - o * 0.38;
      if (puffR) puffR.position.x = basePuffRX + o * 0.38;
      body.position.y = Math.sin(t * 1.9 + rig.phase) * 0.06 + o * 0.25;
    } else if (id === "tree" && canopy) {
      canopy.rotation.z = Math.sin(t * 2.2 + rig.phase) * 0.06 - o * 0.45;
      canopy.position.y = baseCanopyY + o * 0.24;
    } else if (id === "mushroom" && capPivot) {
      const peek = rig.rustleMode ? Math.max(0, Math.sin(t * 2.4 + rig.phase) - 0.62) * 0.35 : 0;
      capPivot.rotation.x = -(o * 1.15 + peek * 0.42);
      capPivot.position.y = baseCapY + o * 0.25 + peek * 0.10;
    }
  });
  return root;
}

export function createGLBSun(scale, createRigHandle) {
  if (!hasGLB("sun")) return null;
  const inst = instantiateGLB("sun", { scale: scale * 1.05 });
  if (!inst) return null;
  const { root, parts } = inst;
  const body = parts.BodyPivot || root;
  const rays = parts.RaysPivot || null;
  const eyes = extractEyes(parts);

  createRigHandle(root, body, { rays, eyes }, (rig, dt, t, state) => {
    if (rays) {
      rays.rotation.z += dt * (state.isHappy || state.isExcited ? 2.4 : 0.55);
      rays.scale.setScalar(1.0 + Math.sin(t * 3.0 + rig.phase) * 0.04);
    }
    body.rotation.y = state.lookX * 0.32;
    body.rotation.x = -state.lookY * 0.22;
  });
  return root;
}

export function createGLBMoon(scale, createRigHandle) {
  if (!hasGLB("moon")) return null;
  const inst = instantiateGLB("moon", { scale: scale * 1.15 });
  if (!inst) return null;
  const { root, parts } = inst;
  const body = parts.BodyPivot || root;
  const orbitStar = parts.OrbitStar || null;
  const eyes = extractEyes(parts);

  createRigHandle(root, body, { orbitStar, eyes }, (rig, dt, t, state) => {
    body.rotation.z = Math.sin(t * 1.1 + rig.phase) * 0.10;
    body.rotation.y = Math.sin(t * 0.8 + rig.phase) * 0.22 + state.lookX * 0.25;
    if (orbitStar) {
      orbitStar.position.set(Math.cos(t * 1.6) * 0.56, Math.sin(t * 2.1) * 0.32 + 0.12, 0.18 + Math.sin(t * 1.6) * 0.18);
      orbitStar.rotation.z += dt * 2.2;
      orbitStar.scale.setScalar(0.95 + Math.sin(t * 4.5) * 0.15);
    }
  });
  return root;
}
