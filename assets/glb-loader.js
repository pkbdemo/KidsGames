/**
 * KidsGames v12.0 — Isolated Per-Game Binary glTF 2.0 (.glb) Loader for Ghibli NPR Assets
 *
 * STRICT ZERO-SHARING GUARANTEE:
 *   Every single one of the 14 scenes (Hub + 13 Games) has its OWN dedicated directory
 *   under `assets/models/<scene>/` with ZERO cross-game asset sharing!
 *
 * Features:
 *   - Zero external CDN / Three.js duplication (uses exact Three.js r187 constructors from getGhibliThree())
 *   - Binds `surface: "ink"` to FrontSide backface-culled Solidify Inverted-Hull outlines
 *   - Binds `surface: "cel*"` to 3-band Ghibli Cel-Shading materials with exact `shadowHex`/`hiHex`
 *   - Persistent `keepAlive: true` geometry cache per scene + `tintSlot` dynamic color swapping
 */

import { getGhibliThree, createGhibliCelMaterial, createGhibliInkMaterial } from "./ghibli-npr.js";

const B = "./assets/models/";

// 14 COMPLETELY INDEPENDENT ASSET MANIFESTS — ZERO SHARED .GLB ACROSS ANY TWO GAMES!
export const GAME_MANIFESTS = {
  hub: {
    hilltop_island: `${B}hub/hilltop_island.glb`,
    windmill:       `${B}hub/windmill.glb`,
    camphor_tree:   `${B}hub/camphor_tree.glb`,
    meadow_spirit:  `${B}hub/meadow_spirit.glb`,
    explorer_kid:   `${B}hub/explorer_kid.glb`,
    little_fox:     `${B}hub/little_fox.glb`,
  },
  shapes: {
    shrine_altar:   `${B}game_shapes/shrine_altar.glb`,
    stone_guardian: `${B}game_shapes/stone_guardian.glb`,
    rune_circle:    `${B}game_shapes/rune_circle.glb`,
    rune_square:    `${B}game_shapes/rune_square.glb`,
    rune_triangle:  `${B}game_shapes/rune_triangle.glb`,
    rune_star:      `${B}game_shapes/rune_star.glb`,
    rune_heart:     `${B}game_shapes/rune_heart.glb`,
    rune_moon:      `${B}game_shapes/rune_moon.glb`,
  },
  sizes: {
    bamboo_clearing:`${B}game_sizes/bamboo_clearing.glb`,
    kodama_spirit:  `${B}game_sizes/kodama_spirit.glb`,
    acorn_gnome:    `${B}game_sizes/acorn_gnome.glb`,
    river_lantern:  `${B}game_sizes/river_lantern.glb`,
    moss_pedestal:  `${B}game_sizes/moss_pedestal.glb`,
  },
  colors: {
    sea_station:    `${B}game_colors/sea_station.glb`,
    sea_loco:       `${B}game_colors/sea_loco.glb`,
    sea_coach:      `${B}game_colors/sea_coach.glb`,
    traveler_sprite:`${B}game_colors/traveler_sprite.glb`,
    sea_buoy:       `${B}game_colors/sea_buoy.glb`,
  },
  shadows: {
    shadow_theater: `${B}game_shadows/shadow_theater.glb`,
    forest_totoro:  `${B}game_shadows/forest_totoro.glb`,
    witch_cat:      `${B}game_shadows/witch_cat.glb`,
    aviator_pig:    `${B}game_shadows/aviator_pig.glb`,
    soot_sprite:    `${B}game_shadows/soot_sprite.glb`,
    sky_dragon:     `${B}game_shadows/sky_dragon.glb`,
  },
  bubbles: {
    sky_fountain:   `${B}game_bubbles/sky_fountain.glb`,
    bubble_wand:    `${B}game_bubbles/bubble_wand.glb`,
    paper_plane:    `${B}game_bubbles/paper_plane.glb`,
    mini_airship:   `${B}game_bubbles/mini_airship.glb`,
    dandelion_seed: `${B}game_bubbles/dandelion_seed.glb`,
  },
  peekaboo: {
    woodland_yard:  `${B}game_peekaboo/woodland_yard.glb`,
    hide_hollow:    `${B}game_peekaboo/hide_hollow.glb`,
    hide_mailbox:   `${B}game_peekaboo/hide_mailbox.glb`,
    hide_hydrangea: `${B}game_peekaboo/hide_hydrangea.glb`,
    hide_basket:    `${B}game_peekaboo/hide_basket.glb`,
    hide_toadstool: `${B}game_peekaboo/hide_toadstool.glb`,
    hide_mill:      `${B}game_peekaboo/hide_mill.glb`,
    critter_squirrel:`${B}game_peekaboo/critter_squirrel.glb`,
    critter_fox:    `${B}game_peekaboo/critter_fox.glb`,
    critter_owl:    `${B}game_peekaboo/critter_owl.glb`,
    critter_hedgehog:`${B}game_peekaboo/critter_hedgehog.glb`,
    critter_deer:   `${B}game_peekaboo/critter_deer.glb`,
    critter_frogking:`${B}game_peekaboo/critter_frogking.glb`,
  },
  fireworks: {
    harbor_town:    `${B}game_fireworks/harbor_town.glb`,
    night_airship:  `${B}game_fireworks/night_airship.glb`,
    crescent_moon:  `${B}game_fireworks/crescent_moon.glb`,
    sky_lantern:    `${B}game_fireworks/sky_lantern.glb`,
    fw_burst:       `${B}game_fireworks/fw_burst.glb`,
  },
  xylophone: {
    stream_stage:   `${B}game_xylophone/stream_stage.glb`,
    bamboo_key:     `${B}game_xylophone/bamboo_key.glb`,
    wood_hammer:    `${B}game_xylophone/wood_hammer.glb`,
    songbird:       `${B}game_xylophone/songbird.glb`,
    chime_note:     `${B}game_xylophone/chime_note.glb`,
  },
  feedbear: {
    bakery_counter: `${B}game_feedbear/bakery_counter.glb`,
    baker_bear:     `${B}game_feedbear/baker_bear.glb`,
    dish_toast:     `${B}game_feedbear/dish_toast.glb`,
    dish_pudding:   `${B}game_feedbear/dish_pudding.glb`,
    dish_shortcake: `${B}game_feedbear/dish_shortcake.glb`,
    dish_dorayaki:  `${B}game_feedbear/dish_dorayaki.glb`,
    dish_croissant: `${B}game_feedbear/dish_croissant.glb`,
    dish_onigiri:   `${B}game_feedbear/dish_onigiri.glb`,
  },
  blocks: {
    sky_citadel_base:`${B}game_blocks/sky_citadel_base.glb`,
    bldg_cottage:   `${B}game_blocks/bldg_cottage.glb`,
    bldg_windmill:  `${B}game_blocks/bldg_windmill.glb`,
    bldg_belltower: `${B}game_blocks/bldg_belltower.glb`,
    bldg_bridge:    `${B}game_blocks/bldg_bridge.glb`,
    bldg_camphor:   `${B}game_blocks/bldg_camphor.glb`,
    bldg_crystal:   `${B}game_blocks/bldg_crystal.glb`,
  },
  memory: {
    library_desk:   `${B}game_memory/library_desk.glb`,
    grimoire_card:  `${B}game_memory/grimoire_card.glb`,
  },
  driver: {
    coastal_island: `${B}game_driver/coastal_island.glb`,
    vintage_roadster:`${B}game_driver/vintage_roadster.glb`,
    coastal_lighthouse:`${B}game_driver/coastal_lighthouse.glb`,
    stone_ramp:     `${B}game_driver/stone_ramp.glb`,
    sea_pine:       `${B}game_driver/sea_pine.glb`,
    star_shell:     `${B}game_driver/star_shell.glb`,
  },
  runner: {
    witch_broom:    `${B}game_runner/witch_broom.glb`,
    sky_cloud_obs:  `${B}game_runner/sky_cloud_obs.glb`,
    clock_tower_obs:`${B}game_runner/clock_tower_obs.glb`,
    balloon_arch_obs:`${B}game_runner/balloon_arch_obs.glb`,
    cloud_deck_obs: `${B}game_runner/cloud_deck_obs.glb`,
    konpeito_star:  `${B}game_runner/konpeito_star.glb`,
    magic_flask:    `${B}game_runner/magic_flask.glb`,
    town_house_bg:  `${B}game_runner/town_house_bg.glb`,
  },
};

const TYPE_COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
const COMP_SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };

function readAccessor(gltf, binView, idx) {
  const acc = gltf.accessors[idx];
  const bv = gltf.bufferViews[acc.bufferView];
  const cc = TYPE_COMP[acc.type];
  const cs = COMP_SIZE[acc.componentType];
  const es = cc * cs;
  const stride = bv.byteStride || es;
  const base = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const count = acc.count;
  const total = count * cc;

  if (stride === es && !acc.normalized) {
    const abs = binView.byteOffset + base;
    if (acc.componentType === 5126 && abs % 4 === 0) return new Float32Array(binView.buffer.slice(abs, abs + total * 4));
    if (acc.componentType === 5123 && abs % 2 === 0) return new Uint16Array(binView.buffer.slice(abs, abs + total * 2));
    if (acc.componentType === 5125 && abs % 4 === 0) return new Uint32Array(binView.buffer.slice(abs, abs + total * 4));
  }

  const out = acc.componentType === 5126 || acc.normalized ? new Float32Array(total) : acc.componentType === 5125 ? new Uint32Array(total) : new Uint16Array(total);
  const scale = acc.normalized ? (acc.componentType === 5121 ? 1 / 255 : acc.componentType === 5123 ? 1 / 65535 : 1) : 1;
  for (let i = 0; i < count; i++) {
    const row = base + i * stride;
    for (let c = 0; c < cc; c++) {
      const off = row + c * cs;
      let v = 0;
      if (acc.componentType === 5126) v = binView.getFloat32(off, true);
      else if (acc.componentType === 5123) v = binView.getUint16(off, true);
      else if (acc.componentType === 5125) v = binView.getUint32(off, true);
      else if (acc.componentType === 5121) v = binView.getUint8(off);
      out[i * cc + c] = acc.normalized ? v * scale : v;
    }
  }
  return out;
}

function parseGLB(buf) {
  const T = getGhibliThree();
  const dv = new DataView(buf);
  if (buf.byteLength < 20 || dv.getUint32(0, true) !== 0x46546c67 || dv.getUint32(4, true) !== 2) {
    throw new Error("Invalid GLB binary");
  }
  let off = 12, gltf = null, binView = null;
  while (off + 8 <= buf.byteLength) {
    const len = dv.getUint32(off, true);
    const type = dv.getUint32(off + 4, true);
    off += 8;
    if (type === 0x4e4f534a) gltf = JSON.parse(new TextDecoder("utf-8").decode(new Uint8Array(buf, off, len)));
    else if (type === 0x004e4942) binView = new DataView(buf, off, len);
    off += len;
  }
  if (!gltf || !binView) throw new Error("Incomplete GLB chunks");

  const matSpecs = (gltf.materials || []).map((m) => {
    const ex = m.extras || {};
    return {
      name: m.name || "",
      surface: ex.surface || "cel",
      hex: typeof ex.hexColor === "number" ? ex.hexColor : 0xEFE8D8,
      shadowHex: typeof ex.shadowHex === "number" ? ex.shadowHex : undefined,
      hiHex: typeof ex.hiHex === "number" ? ex.hiHex : undefined,
      rim: typeof ex.rim === "number" ? ex.rim : 0.34,
      spec: typeof ex.spec === "number" ? ex.spec : 0.16,
      glow: typeof ex.glow === "number" ? ex.glow : 0.0,
      opacity: typeof ex.opacity === "number" ? ex.opacity : 1.0,
      doubleSide: !!ex.doubleSide,
      tintSlot: ex.tintSlot || null,
    };
  });

  const meshPrimitives = (gltf.meshes || []).map((md) =>
    (md.primitives || []).map((pr) => {
      const geo = new T.BufferGeometry();
      if (pr.attributes.POSITION !== undefined) geo.setAttribute("position", new T.BufferAttribute(readAccessor(gltf, binView, pr.attributes.POSITION), 3));
      if (pr.attributes.NORMAL !== undefined) geo.setAttribute("normal", new T.BufferAttribute(readAccessor(gltf, binView, pr.attributes.NORMAL), 3));
      if (pr.indices !== undefined) geo.setIndex(new T.BufferAttribute(readAccessor(gltf, binView, pr.indices), 1));
      if (pr.attributes.NORMAL === undefined) geo.computeVertexNormals();
      geo.computeBoundingSphere();
      geo.computeBoundingBox();
      geo.userData.keepAlive = true;
      return { geometry: geo, materialIndex: pr.material !== undefined ? pr.material : -1 };
    })
  );

  return { gltf, matSpecs, meshPrimitives };
}

const cache = new Map();       // "gameKey/assetId" -> parsed
const inflight = new Map();
const matPool = new Map();

function buildMat(spec, { tintColor = null, tintSecondary = null, silhouetteColor = null, cloneMaterials = false } = {}) {
  if (silhouetteColor !== null && silhouetteColor !== undefined) {
    if (spec && spec.surface === "ink") return createGhibliInkMaterial(silhouetteColor, 0.96);
    const sm = createGhibliCelMaterial(silhouetteColor, { surface: "silhouette", opacity: 0.96 });
    return sm;
  }

  if (spec && spec.surface === "ink") {
    const k = `ink_${spec.hex}_${spec.opacity}`;
    if (!cloneMaterials && matPool.has(k)) return matPool.get(k);
    const m = createGhibliInkMaterial(spec.hex, spec.opacity);
    if (!cloneMaterials) { m.userData.keepAlive = true; matPool.set(k, m); }
    return m;
  }

  let hex = spec ? spec.hex : 0xEFE8D8;
  let shadowHex = spec?.shadowHex;
  let hiHex = spec?.hiHex;

  if (spec?.tintSlot === "primary" && tintColor !== null && tintColor !== undefined) {
    hex = tintColor;
    shadowHex = undefined;
    hiHex = undefined;
  } else if (spec?.tintSlot === "accent" && tintSecondary !== null && tintSecondary !== undefined) {
    hex = tintSecondary;
    shadowHex = undefined;
    hiHex = undefined;
  }

  const opts = {
    surface: spec?.surface || "cel",
    shadowHex,
    hiHex,
    rim: spec?.rim ?? 0.34,
    spec: spec?.spec ?? 0.16,
    glow: spec?.glow ?? 0.0,
    opacity: spec?.opacity ?? 1.0,
    doubleSide: !!spec?.doubleSide,
  };

  if (cloneMaterials) {
    const m = createGhibliCelMaterial(hex, opts);
    if (spec?.tintSlot) m.userData.tintSlot = spec.tintSlot;
    return m;
  }

  const key = `${hex}_${opts.surface}_${shadowHex ?? "a"}_${hiHex ?? "a"}_${opts.glow}_${opts.opacity}_${opts.doubleSide ? 1 : 0}`;
  let m = matPool.get(key);
  if (!m) {
    m = createGhibliCelMaterial(hex, opts);
    m.userData.keepAlive = true;
    if (spec?.tintSlot) m.userData.tintSlot = spec.tintSlot;
    matPool.set(key, m);
  }
  return m;
}

export function loadSceneGLB(gameKey, assetId) {
  const fullKey = `${gameKey}/${assetId}`;
  if (cache.has(fullKey)) return Promise.resolve(cache.get(fullKey));
  if (inflight.has(fullKey)) return inflight.get(fullKey);
  const url = GAME_MANIFESTS[gameKey]?.[assetId];
  if (!url) return Promise.resolve(null);

  const p = fetch(url)
    .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`); return r.arrayBuffer(); })
    .then((b) => { const parsed = parseGLB(b); cache.set(fullKey, parsed); inflight.delete(fullKey); return parsed; })
    .catch((err) => { console.warn("[GhibliGLB]", fullKey, err.message); inflight.delete(fullKey); return null; });

  inflight.set(fullKey, p);
  return p;
}

export function preloadGameGLBs(gameKey, timeoutMs = 4500) {
  const manifest = GAME_MANIFESTS[gameKey];
  if (!manifest) return Promise.resolve();
  const ids = Object.keys(manifest).filter((id) => !cache.has(`${gameKey}/${id}`));
  if (ids.length === 0) return Promise.resolve();
  const all = Promise.all(ids.map((id) => loadSceneGLB(gameKey, id)));
  return timeoutMs > 0 ? Promise.race([all, new Promise((res) => setTimeout(res, timeoutMs))]) : all;
}

export function instantiateSceneGLB(gameKey, assetId, opts = {}) {
  const parsed = cache.get(`${gameKey}/${assetId}`);
  if (!parsed) return null;

  const T = getGhibliThree();
  const { gltf, matSpecs, meshPrimitives } = parsed;
  const parts = {};
  const nodes = gltf.nodes || [];

  function buildNode(idx) {
    const def = nodes[idx];
    const hasMesh = def.mesh !== undefined;
    const prims = hasMesh ? meshPrimitives[def.mesh] : null;
    let obj;
    if (hasMesh && prims && prims.length === 1 && (!def.children || def.children.length === 0)) {
      const pr = prims[0];
      const spec = pr.materialIndex >= 0 ? matSpecs[pr.materialIndex] : null;
      obj = new T.Mesh(pr.geometry, buildMat(spec, opts));
    } else {
      obj = new T.Group();
      if (hasMesh && prims) {
        for (const pr of prims) {
          const spec = pr.materialIndex >= 0 ? matSpecs[pr.materialIndex] : null;
          obj.add(new T.Mesh(pr.geometry, buildMat(spec, opts)));
        }
      }
    }
    if (def.name) {
      obj.name = def.name;
      parts[def.name] = obj;
    }
    if (def.matrix && def.matrix.length === 16 && T.Matrix4) {
      new T.Matrix4().fromArray(def.matrix).decompose(obj.position, obj.quaternion, obj.scale);
    } else {
      if (def.translation) obj.position.set(def.translation[0], def.translation[1], def.translation[2]);
      if (def.rotation) obj.quaternion.set(def.rotation[0], def.rotation[1], def.rotation[2], def.rotation[3]);
      if (def.scale) obj.scale.set(def.scale[0], def.scale[1], def.scale[2]);
    }
    if (def.children) {
      for (const ch of def.children) obj.add(buildNode(ch));
    }
    return obj;
  }

  const root = new T.Group();
  root.name = `ghibli_${gameKey}_${assetId}`;
  const sc = (gltf.scenes && gltf.scenes[gltf.scene ?? 0]) || { nodes: [] };
  for (const n of sc.nodes || []) root.add(buildNode(n));

  if (opts.scale !== undefined && opts.scale !== 1) {
    if (Array.isArray(opts.scale)) root.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
    else root.scale.setScalar(opts.scale);
  }
  root.userData.parts = parts;
  return { root, parts };
}

export function extractGhibliEyes(parts) {
  const eyes = [];
  for (const tag of ["L", "R"]) {
    const openWrap = parts[`OpenEye${tag}`];
    const happyWrap = parts[`HappyEye${tag}`];
    const lidPivot = parts[`Lid${tag}`];
    if (openWrap && happyWrap && lidPivot) {
      happyWrap.visible = false;
      eyes.push({ openWrap, happyWrap, lidPivot });
    }
  }
  return eyes;
}

export function disposeGLBCache() {
  for (const p of cache.values()) {
    if (!p) continue;
    for (const prims of p.meshPrimitives) {
      for (const pr of prims) { try { pr.geometry.dispose(); } catch {} }
    }
  }
  cache.clear();
  for (const m of matPool.values()) { try { m.dispose(); } catch {} }
  matPool.clear();
}
