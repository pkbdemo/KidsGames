# 小小遊樂園 v11.0（Blender 風格化低多邊形 Stylized Low-Poly `.glb` 全面重構版）

專為 **1 歲一路玩到 5 歲** 打造的 **iPad A16 / iPhone / 手機 Chrome 跨裝置 60fps 風格化低多邊形（Stylized & Low Poly）Three.js 3D 玩具王國互動遊戲合輯**！  
**v11.0 全面導入 Blender 4.0.2（`bpy` 參數化腳本）→ 61 個風格化低多邊形 `.glb` 資產管線**，搭配零依賴純 ES Module GLB 解析器（`assets/glb-loader.js`）、頂點色 AO 漸層著色器（`assets/aaa-pbr.js`）與階層節點骨架（Node-Hierarchy Rigging，`assets/glb-rigs.js` / `assets/glb-games.js`），完整替換首頁 3D 彩虹浮島與全館 13 款遊戲之 3D 模型（含 6 隻全關節低多邊形動物、6 款點心、6 個活動機關躲貓貓藏身處、日式復古微縮電車與磚造高架橋、積木小鎮、3D 翻翻記憶卡座、彩虹敞篷小車，以及從 2D 紙片全面升級為**全 3D 關節低多邊形薑餅人與軟糖障礙**的跑酷遊戲），同時嚴格遵守 [AGENTS.md](./AGENTS.md) 行動端防崩潰與 60fps 規範。

- **線上直接玩**：https://pkbdemo.github.io/KidsGames/
- **工程避坑規範**：[AGENTS.md](./AGENTS.md)
- **Blender 一鍵重建全部 61 個 `.glb`**：`blender --background --python blender/build_all.py`

## 雙年齡分館設計
### 🧸 1-2 歲寶寶啟蒙館（Three.js 精緻 3D 微縮素材 × 2D 平面遊玩，共 9 款）
1. **形狀配對屋**：圓／方／三角／星／心／月倒角立體 3D 積木＋櫸木凹槽板，拖曳磁吸與點擊雙輔助，關卡由 2 個漸進至 5 個。
2. **大小排排站**：大／中／小真實等比 3D 立體動物與水果（小熊、草莓、小鴨、小兔、小貓、蘋果多主題輪替）。
3. **顏色分類火車**：致敬 Three.js `Littlest Tokyo` 風格的**復古日式微縮電車＋磚造高架橋、集電弓、暖光窗戶、架空電桿與吊燈籠**，紅／黃／綠／粉／橘露天車廂進站，配對上車後鳴笛吐蒸汽出發！
4. **影子找朋友**：由真實 3D 動物與點心壓平產生的精準剪影配對，配對成功立體彈跳發光並播報叫聲。
5. **戳泡泡**：立體半透明果凍泡泡（內藏旋轉 3D 星星／愛心／花朵）＋ 2D 彈性碰撞與顏色語音。
6. **動物躲貓貓**：6 個精緻 3D 微縮藏身處（紅穀倉、花叢、微笑雲、禮物盒、蘋果樹、紅蘑菇）＋ 6 隻立體 3D 動物。
7. **魔法煙火畫**：深藍 3D 星空＋立體微笑彎月，多點手指揮灑 3D 彩虹球、旋轉星星、立體花朵與立體煙火秀。
8. **彩虹木琴**：完整 C 大調 8 音階（`Do Re Mi Fa Sol La Si Do`）立體烤漆琴鍵＋會揮動敲擊的 3D 毛氈琴槌、飄升 3D 音符與 3 首兒歌示範。
9. **餵小熊吃點心**：會真實張大 3D 嘴巴與開心彎彎眼的立體蜂蜜小熊＋木質點心盤 6 款立體點心。

### 🚀 5 歲 3D 探險館（Three.js・空間建構 × 記憶配對 × 方向數數 × 橫向跑酷）
1. **3D 積木小鎮**：360° 旋轉浮島，6 種立體水彩積木＋6 色自由堆疊，內建建築小任務挑戰。
2. **3D 翻翻記憶島**：真實 3D 翻牌配對水彩角色與點心，支援 6／12／16 張三段難度，手機直立自動轉置版面。
3. **3D 彩虹小車車**：點哪開到哪（支援加速跳板與喇叭叭叭），在立體水彩島上邊開邊數 1～10 收集星星！
4. **薑餅人跑酷（v8.1 60fps 骨架紙偶升級）**：致敬《逃跑薑餅人》的水彩繪本橫向跑酷！採用 60fps 關節骨架水彩紙偶（自然擺動四肢、自動眨眼與 5 種表情、兩段飄動圍巾＋腳步糖霜塵煙）與適合 5 歲小朋友的柔和步調，支援單跳／二段翻滾跳／絲滑低姿滑行、果凍路線視覺引導、體力愛心條＋能量藥水、巨大化／光速彩虹衝刺／彩虹磁鐵三大道具，以及集滿 `B-O-N-U-S` 進入「彩虹天空獎勵時間」！

---

## 開發實戰避坑紀錄（Mobile WebGL / PixiJS v8 / Three.js / PWA）

以下是本專案從 v1.0 演進至 v3.3 在 **Android 手機 Chrome、iPhone Safari 與 iPad A16** 上實測踩過的真實地雷與根治做法，整理留存以避免後續開發重蹈覆轍（完整工程強制規範詳見 [AGENTS.md](./AGENTS.md)）：

### 1. 手機 WebGL2 與雙引擎防崩潰（防 `[x_x]` 哭哭臉與閃白）
- **雙畫布 4× MSAA 撐爆行動 GPU**：同時開啟 PixiJS 與 Three.js 的 `antialias: true` 在 Retina 手機上會佔用 ~90MB 畫布顯存，導致手機 Chrome（Mali/Adreno ANGLE/Vulkan）與 iOS WebKit GPU 重置並出現左上角 `[x_x]` 哭哭臉。
  - **解法**：行動裝置設 `antialias: !isMobile`、`powerPreference: 'default'`、Three.js 加 `stencil: false` 與 `precision: isMobile ? 'mediump' : 'highp'`；手機 `pixelRatio / resolution <= 1.5`、平板/桌面 `<= 2`。
- **Three.js r186+ `PCFSoftShadowMap` 已移除且即時 ShadowMap 易崩潰**：`PCFShadowMap`（`sampler2DShadow`）深度陰影通道在手機 Chrome 容易觸發驅動崩潰，切場景時若未釋放 `light.shadow.map` 還會洩漏顯存。
  - **解法**：維持 `renderer.shadowMap.enabled = false`，改用預烘培的柔和徑向接觸陰影圓盤（`64×64` `CanvasTexture`，關 Mipmap、`depthWrite: false`），幀率翻倍且零陰影 Shader 崩潰。
- **禁止對 WebGL Canvas 下 `display: none` 或縮放成 `1×1`**：前者會破壞 iOS WebKit Metal IOSurface 且讓寬高讀成 `0×0`，後者會在 Android Chrome 反覆拆建 EGL/Vulkan Swapchain 導致 Context Lost。
  - **解法**：改用 `.stage-active` / `.stage-hidden`（`visibility` + `opacity` + `pointer-events` + `z-index`）切換舞台。
- **先顯示舞台再建立／繪製 WebGL，並以 `try/catch` 保護**：在隱藏容器內初始化 Three.js 容易黑/白畫面，且若失敗前就銷毀首頁會讓使用者失去返回首頁按鈕。
  - **解法**：先顯示 `#three-mount` 與 `#btn-home` 再呼叫 `threeHost.mount()`，確認第 0 幀成功渲染後才停用並銷毀舊的 PixiJS 場景。
- **監聽 `webglcontextlost` / `webglcontextrestored` 與 `visibilitychange`**：背景切出時暫停迴圈；萬一系統回收 GPU，透過 `sessionStorage` 次數保護（15 秒內最多 2 次防死循環）自動重載恢復回當前 `#hash` 遊戲。

### 2. PixiJS v8 行動端地雷
- **手機 Chrome 禁用 `blendMode = 'add'`**：在部分 Android GPU 上，PixiJS v8 切換 `add` 混合模式會污染後續批次，導致「魔法畫」夜空與工具列圖示整片反白成 `#FFFFFF`。
  - **解法**：全面改用 `blendMode = 'normal'` 搭配柔光貼圖與適當 `alpha`，純色背景改用 `Sprite(Texture.WHITE)` 染色，並同步切換 `app.renderer.background.color`。
- **避免 `Assets.load` WebWorker 卡住啟動畫面**：改用原生 `new Image()`（`decoding = 'async'`）+ `Texture.from(img)` 載入貼圖。
- **大圖延遲載入與禁用 `backdrop-filter: blur()`**：非首頁必需的 `1600×900` 背景（每張 ~5.5MB GPU VRAM）改於進場時延遲載入；純 HTML 圖片加 `loading="lazy"`；WebGL 上方 UI 一律不用毛玻璃濾鏡避免 iPad 全螢幕 GPU Readback 掉幀。

### 3. Three.js 幾何、貼圖、翻牌與記憶體釋放
- **3D 記憶卡背面翻轉公式**：背面圖片平面只旋轉 `rotation.x = Math.PI / 2`（不可再加 `rotation.y = Math.PI`，否則法線翻進卡內變空白），並設 `scale.set(-1, -1, 1)` 與 `MeshBasicMaterial({ map, side: THREE.DoubleSide })`。
- **同步複用已解碼圖片**：記憶島直接複用 PixiJS 開機載入好的 `HTMLImageElement` 繪製 `192×192` `CanvasTexture`（`generateMipmaps = false`、`THREE.LinearFilter`），消除進場 1 秒後的非同步 `img.onload` 顯存尖峰。
- **幾何最佳化與完整釋放**：
  - `ExtrudeGeometry` 圓角方塊的內部 2D `Shape` 必先內縮 `bevelSize`，外框才是精準的 `w × h × d`；`bevelSegments: 2`、`curveSegments: 4`。
  - 大量重複平面地磚（如 6×6 積木地板）改用 `BoxGeometry`（頂點數少 80%）。
  - `group.remove(child)` 回傳的是 `group` 本身而非 `child`，釋放前務必先存下 `const ch = group.children[0]`。
  - 離場時以 `Set` 去重釋放幾何、材質、貼圖與 `shadow.map`，執行 `scene.clear()` 與 `renderer.renderLists.dispose()`，並清除所有場景計時器（搭配 `this.destroyed` 旗標）。
- **第 0 幀相機即時對焦與跨裝置雙軸構圖**：跟隨相機於建構子就先 `_snapCamera()` 避免卡在模型內部閃白；構圖距離同時計算 `hFov` 與 `vFov` 取最大值，直立手機自動轉置矩陣格線（3×2 → 2×3）。

### 4. 行動音訊與觸控操作
- **嚴禁一次並行 `decodeAudioData()` 預載大量 MP3**：一次把 49 支語音解碼成未壓縮 Float32 PCM 會暴衝 ~50MB RAM 導致手機 OOM 閃退。改為播放時按需透過**單線程佇列**解碼＋上限 **12 筆 LRU 快取**。
- **拖曳釋放事件綁在 `window`**：不可只靠 Pixi 精靈本身的 `pointerup`（手指快速滑出會讓食物卡在半空）；浮動 DOM 按鈕（如 `#btn-home`）務必加 `e.stopPropagation()`。
- **樂器與 Canvas2D 細節**：彩虹琴需含完整 C 大調 8 音階（含 `Fa`、`Si`）；Canvas2D 多筆畫 `arc` 前務必 `moveTo` 避免拉出多餘弦線。

### 5. PWA Service Worker 與發版驗證
- **HTML 導航必採 Network-First**：`public/sw.js` 對 `event.request.mode === 'navigate'` 優先走網路、離線才回快取；每次部署必升級 `CACHE_NAME` 並於啟動呼叫 `reg.update()`。
- **UI 顯示版本號**：於「家長設定」標題顯示 `v3.3`，方便實機立即確認已載入最新版。
- **部署前以實機比例截圖驗收**：以 CDP `Emulation.setDeviceMetricsOverride` 模擬直立手機（`393×852` / `412×915`）與平板橫向，連續跨遊戲切換並等待 2.5 秒以上，透過實際圖片檢視確認畫面、翻牌與 0 Console 錯誤。

---

## 開發指令
```bash
npm install
npm run dev     # 本地開發預覽
npm run build   # 打包最佳化靜態檔至 docs/（並同步 README.md 與 AGENTS.md）
```
