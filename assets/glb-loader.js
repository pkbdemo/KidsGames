/**
 * KidsGames v11.0 — Zero-Dependency Binary glTF 2.0 (.glb) Loader & Stylized Low-Poly Asset Cache
 *
 * Designed specifically for mobile WebGL2 safety (AGENTS.md):
 *   - Zero external CDN or duplicate Three.js bundle; uses exact Three.js r187 constructors from getAAAThree().
 *   - Parses binary .glb (POSITION, NORMAL, TEXCOORD_0, COLOR_0, indices, node hierarchy, extras).
 *   - Maps Blender material `extras` directly to our Stylized Low-Poly `createAAAMaterial()` shader.
 *   - Caches parsed BufferGeometry with `userData.keepAlive = true` (zero GPU churn across scenes).
 *   - Supports dynamic `tintColor` / `tintSecondary` per material `tintSlot` ("primary" | "accent").
 *   - Graceful fallback: if any .glb is unavailable or times out, returns null so procedural fallback runs seamlessly.
 */

import { getAAAThree, createAAAMaterial } from "./aaa-pbr.js";

// ─────────────────────────────────────────────────────────────────────────────
// 1. Model Manifest (46 Stylized Low-Poly .glb Assets Covering Hub + 13 Games)
// ─────────────────────────────────────────────────────────────────────────────
const BASE = "./assets/models/";

export const MODEL_MANIFEST = {
  // Core 6 Articulated Animals
  bear:         `${BASE}animals/bear.glb`,
  cat:          `${BASE}animals/cat.glb`,
  dog:          `${BASE}animals/dog.glb`,
  bunny:        `${BASE}animals/bunny.glb`,
  duck:         `${BASE}animals/duck.glb`,
  frog:         `${BASE}animals/frog.glb`,

  // 6 Gourmet Stylized Foods
  strawberry:   `${BASE}foods/strawberry.glb`,
  apple:        `${BASE}foods/apple.glb`,
  banana:       `${BASE}foods/banana.glb`,
  watermelon:   `${BASE}foods/watermelon.glb`,
  cupcake:      `${BASE}foods/cupcake.glb`,
  cookie:       `${BASE}foods/cookie.glb`,

  // 6 Interactive Mechanism Hiding Spots
  barn:         `${BASE}spots/barn.glb`,
  gift:         `${BASE}spots/gift.glb`,
  bush:         `${BASE}spots/bush.glb`,
  cloud:        `${BASE}spots/cloud.glb`,
  tree:         `${BASE}spots/tree.glb`,
  mushroom:     `${BASE}spots/mushroom.glb`,

  // Celestial & Shared Nature Kit
  sun:          `${BASE}env/sun.glb`,
  moon:         `${BASE}env/moon.glb`,
  env_cloud:    `${BASE}env/cloud.glb`,
  tree_round:   `${BASE}env/tree-round.glb`,
  tree_pine:    `${BASE}env/tree-pine.glb`,
  hub_island:   `${BASE}env/hub-island.glb`,
  flower:       `${BASE}env/flower.glb`,

  // 1-2yo Game Specific Props
  shape_circle:   `${BASE}props/shape-circle.glb`,
  shape_square:   `${BASE}props/shape-square.glb`,
  shape_triangle: `${BASE}props/shape-triangle.glb`,
  shape_star:     `${BASE}props/shape-star.glb`,
  shape_heart:    `${BASE}props/shape-heart.glb`,
  shape_moon:     `${BASE}props/shape-moon.glb`,
  pedestal:       `${BASE}props/pedestal.glb`,
  charm_star:     `${BASE}props/charm-star.glb`,
  charm_heart:    `${BASE}props/charm-heart.glb`,
  charm_flower:   `${BASE}props/charm-flower.glb`,
  gem_crystal:    `${BASE}props/gem-crystal.glb`,
  xylo_bar:       `${BASE}props/xylo-bar.glb`,
  xylo_mallet:    `${BASE}props/xylo-mallet.glb`,
  music_note:     `${BASE}props/music-note.glb`,
  honey_jar:      `${BASE}props/honey-jar.glb`,

  // Vehicles & Bridges
  tram_loco:      `${BASE}vehicles/tram-loco.glb`,
  tram_wagon:     `${BASE}vehicles/tram-wagon.glb`,
  viaduct_arch:   `${BASE}env/viaduct-arch.glb`,
  rainbow_car:    `${BASE}vehicles/rainbow-car.glb`,
  driver_barn:    `${BASE}env/driver-barn.glb`,
  boost_ramp:     `${BASE}props/boost-ramp.glb`,

  // 5yo Blocks Town & Memory Island
  block_cube:     `${BASE}blocks/cube.glb`,
  block_roof:     `${BASE}blocks/roof.glb`,
  block_tower:    `${BASE}blocks/tower.glb`,
  block_arch:     `${BASE}blocks/arch.glb`,
  block_star:     `${BASE}blocks/star.glb`,
  blocks_island:  `${BASE}env/blocks-island.glb`,
  memory_card:    `${BASE}props/memory-card.glb`,

  // 5yo Gingerbread Cookie Runner (Full 3D Articulated Upgrade!)
  gingerbread:    `${BASE}characters/gingerbread.glb`,
  obs_cane:       `${BASE}runner/obs-cane.glb`,
  obs_cake:       `${BASE}runner/obs-cake.glb`,
  obs_arch:       `${BASE}runner/obs-arch.glb`,
  obs_platform:   `${BASE}runner/obs-platform.glb`,
  gummy_bear:     `${BASE}runner/gummy-bear.glb`,
  potion:         `${BASE}runner/potion.glb`,
  candy_house:    `${BASE}runner/candy-house.glb`,
};

export const GAME_MODEL_GROUPS = {
  hub:       ["hub_island", "bear", "bunny", "cat", "duck", "sun", "barn", "mushroom", "tree", "env_cloud", "tree_round", "flower", "charm_star", "charm_heart"],
  shapes:    ["shape_circle", "shape_square", "shape_triangle", "shape_star", "shape_heart", "shape_moon", "env_cloud", "charm_star", "charm_heart"],
  sizes:     ["bear", "strawberry", "duck", "bunny", "cat", "apple", "pedestal", "charm_star", "charm_heart"],
  colors:    ["tram_loco", "tram_wagon", "viaduct_arch", "env_cloud", "apple", "strawberry", "duck", "banana", "sun", "frog", "tree", "bunny", "cupcake", "cat", "dog"],
  shadows:   ["cat", "dog", "frog", "duck", "bunny", "bear", "strawberry", "banana", "watermelon", "cupcake", "pedestal"],
  bubbles:   ["charm_star", "charm_heart", "charm_flower", "tree_round", "env_cloud"],
  peekaboo:  ["barn", "gift", "bush", "cloud", "tree", "mushroom", "cat", "dog", "frog", "bear", "duck", "bunny", "env_cloud"],
  fireworks: ["moon", "charm_star", "charm_heart", "charm_flower", "gem_crystal"],
  xylophone: ["xylo_bar", "xylo_mallet", "music_note", "charm_star"],
  feedbear:  ["bear", "strawberry", "apple", "banana", "watermelon", "cupcake", "cookie", "honey_jar", "charm_heart"],
  blocks:    ["blocks_island", "block_cube", "block_roof", "block_tower", "block_arch", "block_star", "tree_pine", "env_cloud"],
  memory:    ["memory_card", "charm_star", "env_cloud"],
  driver:    ["rainbow_car", "driver_barn", "boost_ramp", "charm_star", "tree_round", "tree_pine", "env_cloud"],
  runner:    ["gingerbread", "obs_cane", "obs_cake", "obs_arch", "obs_platform", "gummy_bear", "potion", "candy_house", "tree_round", "env_cloud", "charm_star"],
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. Binary glTF 2.0 (.glb) Spec Parser
// ─────────────────────────────────────────────────────────────────────────────
const TYPE_COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
const COMP_BYTES = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };

function readAccessor(gltf, binView, accessorIdx) {
  const acc = gltf.accessors[accessorIdx];
  const bv = gltf.bufferViews[acc.bufferView];
  const compCount = TYPE_COMPONENTS[acc.type];
  const compSize = COMP_BYTES[acc.componentType];
  const elemSize = compCount * compSize;
  const stride = bv.byteStride || elemSize;
  const baseOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const count = acc.count;
  const normalized = !!acc.normalized;

  const total = count * compCount;

  // Fast path: tightly packed Float32 or Uint16/Uint32
  if (stride === elemSize && !normalized) {
    const absOff = binView.byteOffset + baseOffset;
    if (acc.componentType === 5126 && absOff % 4 === 0) {
      return { array: new Float32Array(binView.buffer.slice(absOff, absOff + total * 4)), itemSize: compCount, acc };
    }
    if (acc.componentType === 5123 && absOff % 2 === 0) {
      return { array: new Uint16Array(binView.buffer.slice(absOff, absOff + total * 2)), itemSize: compCount, acc };
    }
    if (acc.componentType === 5125 && absOff % 4 === 0) {
      return { array: new Uint32Array(binView.buffer.slice(absOff, absOff + total * 4)), itemSize: compCount, acc };
    }
  }

  // General strided / normalized / integer conversion path
  const isFloatOut = acc.componentType === 5126 || normalized;
  const out = isFloatOut
    ? new Float32Array(total)
    : acc.componentType === 5125
      ? new Uint32Array(total)
      : new Uint16Array(total);

  let scale = 1.0;
  if (normalized) {
    if (acc.componentType === 5121) scale = 1 / 255;
    else if (acc.componentType === 5123) scale = 1 / 65535;
    else if (acc.componentType === 5120) scale = 1 / 127;
    else if (acc.componentType === 5122) scale = 1 / 32767;
  }

  for (let i = 0; i < count; i++) {
    const rowOff = baseOffset + i * stride;
    for (let c = 0; c < compCount; c++) {
      const off = rowOff + c * compSize;
      let v = 0;
      switch (acc.componentType) {
        case 5126: v = binView.getFloat32(off, true); break;
        case 5123: v = binView.getUint16(off, true); break;
        case 5125: v = binView.getUint32(off, true); break;
        case 5121: v = binView.getUint8(off); break;
        case 5120: v = binView.getInt8(off); break;
        case 5122: v = binView.getInt16(off, true); break;
      }
      if (normalized) {
        v = Math.max(acc.componentType === 5120 || acc.componentType === 5122 ? -1 : 0, v * scale);
      }
      out[i * compCount + c] = v;
    }
  }
  return { array: out, itemSize: compCount, acc };
}

function linearToHex(r, g, b) {
  const toSrgb = (c) => {
    c = Math.max(0, Math.min(1, c));
    return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
  };
  const R = Math.round(toSrgb(r) * 255) & 255;
  const G = Math.round(toSrgb(g) * 255) & 255;
  const B = Math.round(toSrgb(b) * 255) & 255;
  return (R << 16) | (G << 8) | B;
}

function parseGLBBuffer(arrayBuffer) {
  const T = getAAAThree();
  if (!T || !T.BufferGeometry || !T.BufferAttribute) {
    throw new Error("Three.js BufferGeometry/BufferAttribute not initialized in getAAAThree()");
  }

  const dv = new DataView(arrayBuffer);
  if (arrayBuffer.byteLength < 20) throw new Error("GLB buffer too short");
  const magic = dv.getUint32(0, true);
  const version = dv.getUint32(4, true);
  if (magic !== 0x46546c67 || version !== 2) {
    throw new Error("Invalid glTF 2.0 binary header");
  }

  let offset = 12;
  let gltf = null;
  let binView = null;

  while (offset + 8 <= arrayBuffer.byteLength) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    offset += 8;
    if (chunkType === 0x4e4f534a) {
      const jsonBytes = new Uint8Array(arrayBuffer, offset, chunkLen);
      gltf = JSON.parse(new TextDecoder("utf-8").decode(jsonBytes));
    } else if (chunkType === 0x004e4942) {
      binView = new DataView(arrayBuffer, offset, chunkLen);
    }
    offset += chunkLen;
  }

  if (!gltf || !binView) throw new Error("Missing JSON or BIN chunk in GLB");

  // Pre-build cached material specs (instantiated cleanly per model or cloned on tint!)
  const matSpecs = (gltf.materials || []).map((m) => {
    const ex = m.extras || {};
    const pbr = m.pbrMetallicRoughness || {};
    const bcf = pbr.baseColorFactor || [0.9, 0.9, 0.9, 1.0];
    const hex = typeof ex.hexColor === "number" ? ex.hexColor : linearToHex(bcf[0], bcf[1], bcf[2]);
    const opacity = typeof ex.opacity === "number" ? ex.opacity : bcf[3] ?? 1.0;
    return {
      name: m.name || "",
      hex,
      surface: ex.surface || ((pbr.metallicFactor ?? 0) > 0.5 ? "metal" : "vinyl"),
      roughness: ex.roughness,
      clearcoat: ex.clearcoat,
      sheen: ex.sheen,
      sss: ex.sss,
      glow: ex.glow ?? 0.0,
      rawColor: !!ex.rawColor,
      opacity,
      doubleSide: !!(ex.doubleSide || m.doubleSided),
      tintSlot: ex.tintSlot || null,
      emissiveHex: typeof ex.emissiveHex === "number" ? ex.emissiveHex : undefined,
    };
  });

  // Pre-build persistent BufferGeometries (keepAlive = true -> never disposed on scene unmount!)
  const meshPrimitives = (gltf.meshes || []).map((meshDef) => {
    return (meshDef.primitives || []).map((prim) => {
      const geo = new T.BufferGeometry();
      const attrs = prim.attributes || {};

      if (attrs.POSITION !== undefined) {
        const pos = readAccessor(gltf, binView, attrs.POSITION);
        geo.setAttribute("position", new T.BufferAttribute(pos.array, 3));
      }
      if (attrs.NORMAL !== undefined) {
        const norm = readAccessor(gltf, binView, attrs.NORMAL);
        geo.setAttribute("normal", new T.BufferAttribute(norm.array, 3));
      }
      if (attrs.TEXCOORD_0 !== undefined) {
        const uv = readAccessor(gltf, binView, attrs.TEXCOORD_0);
        geo.setAttribute("uv", new T.BufferAttribute(uv.array, 2));
      }
      let hasVCol = false;
      if (attrs.COLOR_0 !== undefined) {
        const col = readAccessor(gltf, binView, attrs.COLOR_0);
        // Convert VEC4 vertex color to clean RGB Float32Array so Three.js always uses USE_COLOR (vec3)
        if (col.itemSize === 4) {
          const nVerts = col.array.length / 4;
          const rgb = new Float32Array(nVerts * 3);
          for (let i = 0; i < nVerts; i++) {
            rgb[i * 3] = col.array[i * 4];
            rgb[i * 3 + 1] = col.array[i * 4 + 1];
            rgb[i * 3 + 2] = col.array[i * 4 + 2];
          }
          geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
        } else {
          geo.setAttribute("color", new T.BufferAttribute(col.array, 3));
        }
        hasVCol = true;
      }
      if (prim.indices !== undefined) {
        const idx = readAccessor(gltf, binView, prim.indices);
        geo.setIndex(new T.BufferAttribute(idx.array, 1));
      }
      if (!attrs.NORMAL) {
        geo.computeVertexNormals();
      }
      geo.computeBoundingSphere();
      geo.computeBoundingBox();
      geo.userData.keepAlive = true;

      return {
        geometry: geo,
        materialIndex: prim.material !== undefined ? prim.material : -1,
        hasVCol,
      };
    });
  });

  return { gltf, matSpecs, meshPrimitives };
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Persistent Cache, Preloader & Node-Hierarchy Instantiator
// ─────────────────────────────────────────────────────────────────────────────
const parsedCache = new Map();     // id -> parsed template | null (failed/missing)
const inflightCache = new Map();   // id -> Promise<parsed | null>
const sharedMatCache = new Map();  // key -> keepAlive ShaderMaterial

function getMaterialForSpec(spec, hasVCol, { tintColor = null, tintSecondary = null, surfaceOverride = null, cloneMaterials = false } = {}) {
  const T = getAAAThree();
  let hex = spec ? spec.hex : 0xeeeeee;
  let rawColor = spec ? spec.rawColor : false;

  if (spec && spec.tintSlot === "primary" && tintColor !== null && tintColor !== undefined) {
    hex = tintColor;
    rawColor = false;
  } else if (spec && spec.tintSlot === "accent" && tintSecondary !== null && tintSecondary !== undefined) {
    hex = tintSecondary;
    rawColor = false;
  }

  const surface = surfaceOverride || (spec ? spec.surface : "vinyl");
  const opts = {
    surface,
    roughness: spec?.roughness,
    clearcoat: spec?.clearcoat,
    sheen: spec?.sheen,
    sss: spec?.sss,
    glow: spec?.glow ?? 0.0,
    rawColor,
    opacity: spec?.opacity ?? 1.0,
    side: spec?.doubleSide ? T.DoubleSide : T.FrontSide,
    vertexColors: !!hasVCol,
    emissive: spec?.emissiveHex,
  };

  if (cloneMaterials) {
    const m = createAAAMaterial(hex, opts);
    if (spec?.tintSlot) m.userData.tintSlot = spec.tintSlot;
    return m;
  }

  const cacheKey = `${hex}_${surface}_${hasVCol ? 1 : 0}_${opts.opacity}_${opts.glow}_${opts.roughness ?? "d"}_${opts.clearcoat ?? "d"}_${opts.sheen ?? "d"}_${opts.doubleSide ? 1 : 0}_${rawColor ? 1 : 0}_${opts.emissive ?? "n"}`;
  let mat = sharedMatCache.get(cacheKey);
  if (!mat) {
    mat = createAAAMaterial(hex, opts);
    mat.userData.keepAlive = true;
    if (spec?.tintSlot) mat.userData.tintSlot = spec.tintSlot;
    sharedMatCache.set(cacheKey, mat);
  }
  return mat;
}

export function loadGLB(id, customUrl = null) {
  if (parsedCache.has(id)) return Promise.resolve(parsedCache.get(id));
  if (inflightCache.has(id)) return inflightCache.get(id);

  const url = customUrl || MODEL_MANIFEST[id];
  if (!url) return Promise.resolve(null);

  const p = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      return res.arrayBuffer();
    })
    .then((buf) => {
      const parsed = parseGLBBuffer(buf);
      parsedCache.set(id, parsed);
      inflightCache.delete(id);
      return parsed;
    })
    .catch(() => {
      // Quietly cache null only for non-network permanent 404? Better: delete inflight so retry is possible
      inflightCache.delete(id);
      return null;
    });

  inflightCache.set(id, p);
  return p;
}

export function preloadGLBs(ids = [], timeoutMs = 2600) {
  const unique = [...new Set(ids)].filter((id) => MODEL_MANIFEST[id] && !parsedCache.has(id));
  if (unique.length === 0) return Promise.resolve();
  const all = Promise.all(unique.map((id) => loadGLB(id)));
  if (!timeoutMs || timeoutMs <= 0) return all;
  return Promise.race([
    all,
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

export function preloadGameGLBs(gameKey, timeoutMs = 2600) {
  const list = GAME_MODEL_GROUPS[gameKey];
  if (!list || list.length === 0) return Promise.resolve();
  return preloadGLBs(list, timeoutMs);
}

export function hasGLB(id) {
  return !!parsedCache.get(id);
}

/**
 * Instantiate a cached Stylized Low-Poly .glb as a Three.js Group with named pivot lookup!
 * Returns `{ root, parts }` or `null` if model is not loaded yet.
 */
export function instantiateGLB(
  id,
  { scale = 1, tintColor = null, tintSecondary = null, surfaceOverride = null, cloneMaterials = false } = {}
) {
  const parsed = parsedCache.get(id);
  if (!parsed) return null;

  const T = getAAAThree();
  const { gltf, matSpecs, meshPrimitives } = parsed;
  const parts = {};
  const nodes = gltf.nodes || [];

  function buildNode(nodeIdx) {
    const def = nodes[nodeIdx];
    const hasMesh = def.mesh !== undefined;
    const prims = hasMesh ? meshPrimitives[def.mesh] : null;

    let obj;
    if (hasMesh && prims && prims.length === 1 && (!def.children || def.children.length === 0)) {
      const pr = prims[0];
      const spec = pr.materialIndex >= 0 ? matSpecs[pr.materialIndex] : null;
      const mat = getMaterialForSpec(spec, pr.hasVCol, { tintColor, tintSecondary, surfaceOverride, cloneMaterials });
      obj = new T.Mesh(pr.geometry, mat);
    } else {
      obj = new T.Group();
      if (hasMesh && prims) {
        for (const pr of prims) {
          const spec = pr.materialIndex >= 0 ? matSpecs[pr.materialIndex] : null;
          const mat = getMaterialForSpec(spec, pr.hasVCol, { tintColor, tintSecondary, surfaceOverride, cloneMaterials });
          const m = new T.Mesh(pr.geometry, mat);
          obj.add(m);
        }
      }
    }

    if (def.name) {
      obj.name = def.name;
      // Store clean name (strip Blender duplicate suffix if ever present)
      parts[def.name] = obj;
    }
    if (def.extras) {
      obj.userData.extras = def.extras;
    }

    if (def.matrix && def.matrix.length === 16 && T.Matrix4) {
      const m4 = new T.Matrix4().fromArray(def.matrix);
      m4.decompose(obj.position, obj.quaternion, obj.scale);
    } else {
      if (def.translation) obj.position.set(def.translation[0], def.translation[1], def.translation[2]);
      if (def.rotation) obj.quaternion.set(def.rotation[0], def.rotation[1], def.rotation[2], def.rotation[3]);
      if (def.scale) obj.scale.set(def.scale[0], def.scale[1], def.scale[2]);
    }

    if (def.children) {
      for (const childIdx of def.children) {
        obj.add(buildNode(childIdx));
      }
    }
    return obj;
  }

  const root = new T.Group();
  root.name = `glb_${id}`;
  const sceneDef = (gltf.scenes && gltf.scenes[gltf.scene ?? 0]) || { nodes: [] };
  for (const nIdx of sceneDef.nodes || []) {
    root.add(buildNode(nIdx));
  }

  if (scale !== 1) {
    if (Array.isArray(scale)) root.scale.set(scale[0], scale[1], scale[2]);
    else root.scale.setScalar(scale);
  }

  root.userData.glbId = id;
  root.userData.parts = parts;
  return { root, parts };
}

export function disposeGLBCache() {
  for (const parsed of parsedCache.values()) {
    if (!parsed) continue;
    for (const prims of parsed.meshPrimitives) {
      for (const pr of prims) {
        try { pr.geometry.dispose(); } catch {}
      }
    }
  }
  parsedCache.clear();
  for (const mat of sharedMatCache.values()) {
    try { mat.dispose(); } catch {}
  }
  sharedMatCache.clear();
}
