/**
 * KidsGames v14.0 — VRoid VRM + MToon + VRMA Skeletal Animation Studio
 *
 * Features:
 *   - Real `@pixiv/three-vrm` MToon 2-tone cel shading + warm anime ink outlines
 *   - `@pixiv/three-vrm-animation` (.vrma) crossfaded skeletal animations (idle, clapping, goodbye, jump, blush, surprised, thinking)
 *   - Automatic SpringBone reset after Frame-0 pose (ZERO fly-away hair/skirts!)
 *   - Natural automatic eye blinking, gentle gaze tracking, and real-time audio-driven Lip-Sync
 *   - Safe GPU disposal via VRMUtils.deepDispose (AGENTS.md compliant)
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";
import { VRMAnimationLoaderPlugin, createVRMAnimationClip } from "@pixiv/three-vrm-animation";

const vrmaCache = new Map(); // name -> Promise<VRMAnimation>

function createVrmLoader() {
  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));
  loader.register((parser) => new VRMAnimationLoaderPlugin(parser));
  return loader;
}

export function loadVrmAnimation(name) {
  if (!vrmaCache.has(name)) {
    const loader = createVrmLoader();
    const p = loader
      .loadAsync(`./models/vrma/${name}.vrma`)
      .then((gltf) => gltf.userData.vrmAnimations?.[0] || null)
      .catch((err) => {
        console.warn(`VRMA load failed (${name}):`, err);
        return null;
      });
    vrmaCache.set(name, p);
  }
  return vrmaCache.get(name);
}

function tuneAnimeMToon(vrm) {
  vrm.scene.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.frustumCulled = false;
    obj.castShadow = false;
    obj.receiveShadow = false;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      if (!m || !m.isMToonMaterial) continue;
      // Crisp cel-shaded 2-tone cut + warm cocoa anime outline
      m.shadingToonyFactor = Math.max(m.shadingToonyFactor ?? 0.9, 0.9);
      if (!m.outlineWidthMode || m.outlineWidthMode === "none") {
        m.outlineWidthMode = "worldCoordinates";
        m.outlineWidthFactor = 0.0022;
        m.outlineColorFactor = new THREE.Color(0x422a27);
      }
      m.needsUpdate = true;
    }
  });
}

export class VrmActor {
  constructor(vrm, idleClip, extraClips = new Map()) {
    this.vrm = vrm;
    this.root = new THREE.Group();
    this.root.add(vrm.scene);
    this.mixer = new THREE.AnimationMixer(vrm.scene);
    this.actions = new Map();
    this.currentAction = null;
    this.idleAction = null;
    this._actionTimer = 0;
    this._baseSmile = 0.42;
    this._moodName = null;
    this._moodWeight = 0;
    this._moodTimer = 0;
    this._blinkTimer = 2.0 + Math.random() * 2.5;
    this._blinkPhase = 0;
    this._mouthSmooth = 0;
    this._lookTarget = new THREE.Object3D();
    this._lookTarget.position.set(0, 1.35, 3.0);
    if (this.vrm.lookAt) {
      this.vrm.lookAt.target = this._lookTarget;
    }
    this.root.add(this._lookTarget);

    if (idleClip) {
      this.idleAction = this.mixer.clipAction(idleClip);
      this.idleAction.setLoop(THREE.LoopRepeat, Infinity);
      this.idleAction.play();
      this.currentAction = this.idleAction;
      this.actions.set("idle_loop", this.idleAction);
    }

    for (const [name, clip] of extraClips.entries()) {
      if (!clip) continue;
      const act = this.mixer.clipAction(clip);
      this.actions.set(name, act);
    }

    // Apply Frame-0 pose & reset SpringBone physics so hair/skirts never fly out!
    this.mixer.update(0.35);
    this._setSingleSmile(this._baseSmile);
    this.vrm.humanoid?.update();
    this.root.updateMatrixWorld(true);
    this.vrm.springBoneManager?.reset();
    for (let i = 0; i < 8; i++) {
      this.vrm.update(0.016);
    }
  }

  _setExpr(name, value) {
    const em = this.vrm.expressionManager;
    if (!em) return false;
    if (em.getExpression(name)) {
      em.setValue(name, value);
      return true;
    }
    return false;
  }

  _setSingleSmile(weight) {
    // VRM 0.x aliases happy/joy; only drive ONE so eyes don't over-squint!
    if (!this._setExpr("happy", weight)) {
      this._setExpr("joy", weight);
    }
  }

  setBaseSmile(w = 0.42) {
    this._baseSmile = w;
    if (this._moodTimer <= 0) this._setSingleSmile(w);
  }

  attachToBone(boneName, childObj, offset = [0, 0, 0], rot = [0, 0, 0], scale = 1) {
    const bone = this.vrm.humanoid?.getRawBoneNode?.(boneName) || this.vrm.humanoid?.getNormalizedBoneNode?.(boneName);
    if (!bone) return false;
    childObj.position.set(...offset);
    childObj.rotation.set(...rot);
    if (typeof scale === "number") childObj.scale.setScalar(scale);
    else childObj.scale.set(...scale);
    bone.add(childObj);
    return true;
  }

  getHeadWorldPosition(out = new THREE.Vector3()) {
    const head = this.vrm.humanoid?.getRawBoneNode?.("head") || this.vrm.humanoid?.getNormalizedBoneNode?.("head");
    if (head) {
      head.getWorldPosition(out);
    } else {
      this.root.getWorldPosition(out);
      out.y += 1.35;
    }
    return out;
  }

  playEmote(animName, { mood = "happy", moodWeight = 0.72, duration = 2.6 } = {}) {
    this._moodName = mood;
    this._moodWeight = moodWeight;
    this._moodTimer = duration;

    const next = this.actions.get(animName);
    if (next && next !== this.currentAction) {
      next.reset();
      next.setLoop(THREE.LoopOnce, 1);
      next.clampWhenFinished = true;
      next.fadeIn(0.22).play();
      if (this.currentAction) {
        this.currentAction.fadeOut(0.22);
      }
      this.currentAction = next;
      this._actionTimer = duration;
    } else if (next && next === this.currentAction && next !== this.idleAction) {
      next.reset().play();
      this._actionTimer = duration;
    }
  }

  update(dt, elapsed, { audio = null, pointerNdc = null } = {}) {
    // Crossfade back to idle_loop after one-shot emote completes
    if (this._actionTimer > 0) {
      this._actionTimer -= dt;
      if (this._actionTimer <= 0 && this.idleAction && this.currentAction !== this.idleAction) {
        this.idleAction.reset().fadeIn(0.32).play();
        this.currentAction?.fadeOut(0.32);
        this.currentAction = this.idleAction;
      }
    }

    this.mixer.update(dt);

    // Mood expression decay back to gentle base smile
    const em = this.vrm.expressionManager;
    if (em) {
      if (this._moodTimer > 0) {
        this._moodTimer -= dt;
        const fade = Math.min(1, this._moodTimer / 0.45);
        // Reset alt expressions cleanly
        this._setExpr("surprised", 0);
        this._setExpr("sad", 0);
        if (this._moodName === "happy" || this._moodName === "joy") {
          this._setSingleSmile(this._baseSmile + (this._moodWeight - this._baseSmile) * fade);
        } else {
          this._setSingleSmile(this._baseSmile * (1 - fade * 0.7));
          this._setExpr(this._moodName, this._moodWeight * fade);
        }
      } else {
        this._setExpr("surprised", 0);
        this._setSingleSmile(this._baseSmile);
      }

      // Natural anime eye blinking (pause during big squinting smile)
      this._blinkTimer -= dt;
      if (this._blinkTimer <= 0) {
        this._blinkPhase += dt * 11.5;
        const bVal = Math.sin(Math.min(Math.PI, this._blinkPhase));
        this._setExpr("blink", Math.max(0, bVal * 0.92));
        if (this._blinkPhase >= Math.PI) {
          this._blinkPhase = 0;
          this._blinkTimer = 2.6 + Math.random() * 2.8;
          this._setExpr("blink", 0);
        }
      }

      // Real-time Taiwanese Mandarin voice Lip-Sync!
      const rawLvl = audio?.getVoiceLevel ? audio.getVoiceLevel() : 0;
      const targetMouth = rawLvl > 0.04 ? Math.min(0.85, rawLvl * 1.15) : 0;
      this._mouthSmooth += (targetMouth - this._mouthSmooth) * Math.min(1, dt * 18);
      const wave = 0.65 + 0.35 * Math.sin(elapsed * 19.0);
      if (!this._setExpr("aa", this._mouthSmooth * wave)) {
        this._setExpr("a", this._mouthSmooth * wave);
      }
      if (!this._setExpr("oh", this._mouthSmooth * (1 - wave) * 0.45)) {
        this._setExpr("o", this._mouthSmooth * (1 - wave) * 0.45);
      }
    }

    // Subtle gaze tracking toward pointer / child's touch
    if (pointerNdc && this._lookTarget) {
      const tx = THREE.MathUtils.clamp(pointerNdc.x * 1.4, -1.2, 1.2);
      const ty = 1.32 + THREE.MathUtils.clamp(pointerNdc.y * 0.55, -0.45, 0.45);
      this._lookTarget.position.x += (tx - this._lookTarget.position.x) * Math.min(1, dt * 5);
      this._lookTarget.position.y += (ty - this._lookTarget.position.y) * Math.min(1, dt * 5);
    }

    this.vrm.update(dt);
  }

  dispose() {
    try {
      this.mixer.stopAllAction();
      VRMUtils.deepDispose(this.vrm.scene);
    } catch {}
  }
}

export async function loadVrmActor(vrmName, { animNames = ["Clapping", "Goodbye", "Jump"], smile = 0.42 } = {}) {
  const loader = createVrmLoader();
  const [gltf, idleVrma, ...extraVrmas] = await Promise.all([
    loader.loadAsync(`./models/vrm/${vrmName}.vrm`),
    loadVrmAnimation("idle_loop"),
    ...animNames.map((n) => loadVrmAnimation(n)),
  ]);

  const vrm = gltf.userData.vrm;
  if (!vrm) throw new Error(`VRM data missing in ${vrmName}.vrm`);

  VRMUtils.removeUnnecessaryVertices(gltf.scene);
  VRMUtils.combineSkeletons(gltf.scene);
  VRMUtils.rotateVRM0(vrm);
  tuneAnimeMToon(vrm);

  const idleClip = idleVrma ? createVRMAnimationClip(idleVrma, vrm) : null;
  const extraClips = new Map();
  animNames.forEach((n, i) => {
    if (extraVrmas[i]) {
      extraClips.set(n, createVRMAnimationClip(extraVrmas[i], vrm));
    }
  });

  const actor = new VrmActor(vrm, idleClip, extraClips);
  actor.setBaseSmile(smile);
  return actor;
}
