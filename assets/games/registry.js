/**
 * KidsGames v12.0 — Central Studio Ghibli 3D Scene Registry
 * Routes all 14 scene keys (Hub + 9 Toddler Worlds + 4 5yo Adventure Worlds)
 * with strictly isolated per-scene Blender Ghibli NPR `.glb` assets.
 */

import { createGhibliHubScene } from "../ghibli-hub.js";
import {
  createShapesScene,
  createSizesScene,
  createColorsScene,
  createShadowsScene,
  createBubblesScene,
} from "./toddler_a.js";
import {
  createPeekabooScene,
  createFireworksScene,
  createXylophoneScene,
  createFeedbearScene,
} from "./toddler_b.js";
import {
  createBlocksScene,
  createMemoryScene,
  createDriverScene,
  createRunnerScene,
} from "./adventure_games.js";

export { setGhibliPointerNDC } from "./common.js";

export const GHIBLI_SCENE_BG = {
  hub:       { hex: 0x56B8F5, css: "#56B8F5" },
  shapes:    { hex: 0x6DBAA0, css: "#6DBAA0" },
  sizes:     { hex: 0x6AB89C, css: "#6AB89C" },
  colors:    { hex: 0x4EAEE8, css: "#4EAEE8" },
  shadows:   { hex: 0x162448, css: "#162448" },
  bubbles:   { hex: 0x5EC0F4, css: "#5EC0F4" },
  peekaboo:  { hex: 0x5EBD6E, css: "#5EBD6E" },
  fireworks: { hex: 0x0E1B3E, css: "#0E1B3E" },
  xylophone: { hex: 0x6ABAA2, css: "#6ABAA2" },
  feedbear:  { hex: 0xF5E0C0, css: "#F5E0C0" },
  blocks:    { hex: 0x5ABCF4, css: "#5ABCF4" },
  memory:    { hex: 0x3A2E4C, css: "#3A2E4C" },
  driver:    { hex: 0x4CB6EC, css: "#4CB6EC" },
  runner:    { hex: 0x56B8F5, css: "#56B8F5" },
};

const FACTORIES = {
  hub:       createGhibliHubScene,
  shapes:    createShapesScene,
  sizes:     createSizesScene,
  colors:    createColorsScene,
  shadows:   createShadowsScene,
  bubbles:   createBubblesScene,
  peekaboo:  createPeekabooScene,
  fireworks: createFireworksScene,
  xylophone: createXylophoneScene,
  feedbear:  createFeedbearScene,
  blocks:    createBlocksScene,
  memory:    createMemoryScene,
  driver:    createDriverScene,
  runner:    createRunnerScene,
};

export function createGhibliScene(key, ctx, deps) {
  const fn = FACTORIES[key] || createGhibliHubScene;
  return fn(ctx, deps);
}
