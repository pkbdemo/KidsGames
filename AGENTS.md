---
description: KidsGames (PixiJS v8 + Three.js + PWA) 實戰避坑指南與強制工程規範，防止手機 Chrome / iOS Safari 黑白畫面、WebGL 崩潰與快取殘留。
---

# KidsGames 專案避坑規範（AGENTS.md）

本專案為靜態網頁兒童合輯（2 歲館 PixiJS v8 + 5 歲館 Three.js + PWA，部署於 GitHub Pages `docs/`）。所有後續開發與修改 **必須遵守以下硬性規則**，避免重蹈過去在手機 Chrome、iPhone Safari 與 iPad A16 踩過的地雷：

## 1. 手機 WebGL2 與雙引擎防崩潰（防 `[x_x]` 哭哭臉與閃白）
- **行動裝置禁止雙畫布 4× MSAA**：手機與平板初始化 PixiJS 與 Three.js 時一律設 `antialias: !isMobile`、`powerPreference: 'default'`、Three.js 額外加 `stencil: false` 與 `precision: isMobile ? 'mediump' : 'highp'`。
- **像素比上限**：手機（`min(w, h) < 560`）限制 `resolution / pixelRatio <= 1.5`；平板與桌面限制 `<= 2`。
- **禁用即時 GPU ShadowMap**：Three.js r186+ 已移除 `PCFSoftShadowMap`，且行動端 `PCFShadowMap`（`sampler2DShadow`）容易觸發 Android Chrome / iOS GPU 重置。3D 場景一律維持 `renderer.shadowMap.enabled = false`，改用 `src/three/clayKit.js` 的 `createContactShadowMaterial()` 預烘培軟接觸陰影。
- **禁止對 WebGL Canvas 切換 `display: none` 或縮放成 `1×1`**：改用 `.stage-active` / `.stage-hidden`（`visibility` + `opacity` + `pointer-events` + `z-index`）切換 2D/3D 舞台，避免 WebKit Metal IOSurface 與 Android EGL/Vulkan Swapchain 異常。
- **先顯示舞台再建立／繪製 WebGL**：進入 3D 遊戲時必須**先將 `#three-mount` 設為可見並顯示 `#btn-home`**，再執行 `threeHost.mount()`，且必須用 `try/catch` 包住；確認第 0 幀成功渲染後才停用並銷毀舊的 PixiJS 場景，絕不可讓使用者卡死在無首頁按鈕的白畫面。
- **強制監聽 `webglcontextlost` / `webglcontextrestored` 與 `visibilitychange`**：背景切換時暫停兩邊迴圈；若發生 WebGL Context Lost，透過受次數保護（15 秒內最多 2 次 `sessionStorage` 防死循環）的自動重載恢復回當前 `#hash` 遊戲。

## 2. PixiJS v8 渲染與效能守則
- **禁止在手機端使用 `blendMode = 'add'`**：PixiJS v8 在部分手機 Chrome GPU（Mali / Adreno）切換 `add` 混合模式會污染後續批次，導致夜空與工具列精靈整片反白（`#FFFFFF`）。一律使用 `blendMode = 'normal'` 搭配柔光貼圖與適當 `alpha`，並同步設定 `app.renderer.background.color` 符合場景底色（如魔法畫 `0x16123d`）。
- **純色背景改用 `Sprite(Texture.WHITE)`**：避免大型全螢幕 `Graphics` 緩衝在行動端異常。
- **不要用 PixiJS `Assets.load` 載入貼圖**：改用原生 `new Image()`（`decoding = 'async'`）+ `Texture.from(img)` 避免靜態站點 WebWorker 卡在啟動畫面。
- **大型 2D 背景延遲載入**：非首頁必需的 `1600×900` 背景（如 `bgPeekaboo`、`bgFeedbear`）僅於進入該遊戲時透過 `ensureLazyTexture()` 載入；純 HTML 圖片（如 `bg-bedtime.webp`）加 `loading="lazy"` 且勿重複載入到 PixiJS。
- **WebGL 上方禁用 `backdrop-filter: blur()`**：在 iPad / iPhone 上會造成全螢幕 GPU Readback 掉幀，一律改用不透明或半透明實色膠囊 UI。

## 3. Three.js 3D 幾何、貼圖與記憶體釋放
- **記憶卡背面翻轉公式不可動**：背面圖片平面只轉 `rotation.x = Math.PI / 2`（不可再加 `rotation.y = Math.PI`，否則法線翻進卡內變空白），並設 `scale.set(-1, -1, 1)` 與 `MeshBasicMaterial({ map, side: THREE.DoubleSide })`。
- **同步複用已解碼圖片**：3D 記憶島直接複用 PixiJS 開機已載入的 `HTMLImageElement` 繪製 `192×192` `CanvasTexture`（`generateMipmaps = false`、`THREE.LinearFilter`），消除 1 秒後非同步 `img.onload` 上傳尖峰。
- **精簡幾何與正確釋放**：
  - `createRoundedBoxGeometry` 的內部 2D `Shape` 必須先內縮 `bevelSize`，外框才會是精準的 `w × h × d`；`bevelSegments: 2`、`curveSegments: 4`。
  - 大量重複平面地磚（如 6×6 積木地板）用 `BoxGeometry` 而非 `ExtrudeGeometry`。
  - `group.remove(child)` 回傳的是 `group` 本身而非 `child`，釋放前務必先存下 `const ch = group.children[0]`。
  - 離場時統一用 `Set` 去重釋放幾何、材質、貼圖與 `shadow.map`，執行 `scene.clear()` 與 `renderer.renderLists.dispose()`，並清除所有場景內 `setTimeout`（搭配 `this.destroyed` 檢查）。
- **相機第 0 幀即時對焦與跨裝置雙軸構圖**：所有跟隨相機在建構子就先 `_snapCamera()`；3D 構圖距離同時計算 `hFov`（寬）與 `vFov`（高）取最大值，並於直立手機自動轉置矩陣格線（如 3×2 → 2×3）。

## 4. 行動音訊與觸控操作
- **嚴禁一次並行 `decodeAudioData()` 預載大量 MP3**：會瞬間佔用 ~50MB 未壓縮 PCM 記憶體導致 iOS/Android OOM。改為播放時按需透過**單線程佇列**解碼，搭配上限 12 筆的 **LRU 快取**。
- **拖曳／點擊釋放事件必須綁在 `window`**：不可只靠 Pixi 物件本身的 `pointerup`，否則手指快速移出會讓物件卡在半空中；浮動 DOM 按鈕（如 `#btn-home`）必須加 `e.stopPropagation()`。
- **樂器與 Canvas2D 細節**：彩虹琴維持完整 C 大調 8 音（含 `Fa`、`Si`）；Canvas2D 多筆畫 `arc` 前務必先 `moveTo` 避免拉出多餘弦線。

## 5. PWA Service Worker 與部署驗證
- **HTML 導航必採 Network-First**：`public/sw.js` 對 `event.request.mode === 'navigate'` 一律優先走網路、離線才退回快取；每次部署必升級 `CACHE_NAME` 並在啟動時呼叫 `reg.update()`。
- **家長設定標題顯示版本號**：每次發版同步更新 `index.html` 與 `src/main.js` 的 `APP_VERSION`，方便實機一眼確認是否已載入最新版。
- **部署前必經實機比例截圖驗收**：以 CDP `Emulation.setDeviceMetricsOverride` 模擬手機直立（`393×852` / `412×915`）與平板橫向，實測跨遊戲連續切換、等待 2.5 秒以上並透過圖片檢視確認畫面、文字、翻牌與 0 Console 錯誤後再建置部署。
