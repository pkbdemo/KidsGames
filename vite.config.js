import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const REPO_ROOT = path.resolve(__dirname);
const STATIC_PREFIXES = ["/art/", "/models/", "/audio/", "/icons/", "/manifest.json", "/sw.js"];

function serveRootStaticPlugin() {
  return {
    name: "serve-root-static",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanUrl = (req.url || "").split("?")[0];
        if (!STATIC_PREFIXES.some((p) => cleanUrl === p || cleanUrl.startsWith(p))) {
          return next();
        }
        const filePath = path.join(REPO_ROOT, cleanUrl.slice(1));
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          return next();
        }
        const ext = path.extname(filePath).toLowerCase();
        const mime = {
          ".webp": "image/webp",
          ".png": "image/png",
          ".jpg": "image/jpeg",
          ".glb": "model/gltf-binary",
          ".vrm": "model/gltf-binary",
          ".vrma": "model/gltf-binary",
          ".mp3": "audio/mpeg",
          ".json": "application/json",
          ".js": "application/javascript",
        }[ext] || "application/octet-stream";
        res.setHeader("Content-Type", mime);
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

export default defineConfig({
  root: "src",
  base: "./",
  publicDir: false,
  plugins: [serveRootStaticPlugin()],
  build: {
    outDir: "..",
    emptyOutDir: false,
    assetsDir: "assets",
    target: "es2020",
    sourcemap: false,
  },
});
