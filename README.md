# 🌸 晴空櫻丘小鎮 — 日系動漫 3D 繪本樂園（KidsGames v13.0）

專為 **2–5 歲幼兒與學齡前孩子** 全面重做打造的 **日系動漫三渲二（NPR Cel Shading）旗艦 3D 互動繪本樂園**，部署於 GitHub Pages（PWA 支援 iPad / iPhone 全螢幕離線暢玩）：
👉 **線上試玩**：https://pkbdemo.github.io/KidsGames/

---

## ✨ v13.0 全新日系三渲二（Blender NPR ➔ Three.js `MeshToonMaterial`）架構

徹底刪除舊版 13 款遊戲與生硬球柱模型，改以 **4 款旗艦級全新玩法** 搭配完整動漫製作管線從頭打造：

1. **Blender 4.0 建模、UV 繪製與球體法線轉移（`DATA_TRANSFER` Apply）**：
   - 4 位全新精雕日系 Q 版角色（**小花 Hana**、**豆柴 Mame**、**小梅 Ume**、**咪醬 Mikan**），擁有圓潤臉頰與尖巧下巴、分層弧形瀏海髮片、獨立浮動眼球／眼白／睫毛／眉毛／眨眼眼皮網格。
   - 臉部與瀏海套用 **`DATA_TRANSFER` 修改器** 自光滑球體轉移客製平滑法線並 **`Apply` 烘焙進 `.glb`**，徹底消除 3D 鼻翼與眼窩鋸齒陰影。
   - 套用 `Solidify` 修改器（`use_flip_normals=True`, `offset=1.0`, `use_rim=False`）產生乾淨暖棕色手繪描邊，並提供 EEVEE `Standard`＋`Diffuse BSDF → Shader to RGB → Constant ColorRamp` 預覽驗證（[`blender/lib/eevee_preview.py`](blender/lib/eevee_preview.py)）。
   - 手繪無縫動漫貼圖（草地、檜木、石板、紅瓦、水波、臉部腮紅、雙層光澤虹膜、柴犬／三花貓毛色與便當料理）完整 UV 展開並壓縮封裝至 `.glb`。
2. **Three.js 賽璐珞即時渲染與視線追蹤**：
   - 透過官方 `GLTFLoader` 載入 `.glb`，遍歷所有材質替換為分層級 **`THREE.MeshToonMaterial`**（`skin / hair / cloth / wood / stone / foliage / water / shiny` 專屬 `NearestFilter` 階梯 `gradientMap` ＋ 色相陰影著色與動漫輪廓光）。
   - 搭配單一明確方向光（`THREE.DirectionalLight`）與 34° 長焦壓縮鏡頭、手繪新海誠／吉卜力天空與窗景、安全邊界 `OrbitControls`，以及即時滑鼠／觸控**頭部與浮動虹膜視線追蹤（Gaze Tracking）**。
3. **行動端 WebGL2 防崩潰與台灣中文語音**：
   - 嚴格遵守 `AGENTS.md`（零 ShadowMap、零 `backdrop-filter`、行動像素比上限、序列化 LRU 語音快取、Network-First Service Worker），並全新錄製 24 句台灣中文角色互動配音。

---

## 🎮 晴空櫻丘小鎮與 4 款旗艦級全新遊戲

| 館別 | 路由 | 遊戲名稱 | 全新互動玩法 |
| :--- | :--- | :--- | :--- |
| **大廳** | `#hub` | **晴空櫻丘小鎮** | 4 位動漫主角全員登場、滑鼠／手指視線追蹤、點擊歡呼互動與 4 張手繪動漫插畫入口卡 |
| **2–3歲** | `#garden` | **🌸 櫻花小園丁** | 點土堆播種 ➔ 黃銅澆水壺凌空傾斜灑水 ➔ 5 種精雕花朵（櫻花、向日葵、鬱金香、紫陽花、風鈴草）盛開招來 3D 蝴蝶 |
| **2–3歲** | `#onsen` | **🛁 溫泉小柴犬** | 檜木溫泉泡湯儀式：海綿抹滿 Q 彈泡泡 ➔ 木瓢溫水沖洗 ➔ 暖風吹蓬蓬 ➔ 切換溫泉毛巾柚子／櫻花冠／小黃鴨頭飾 |
| **4–5歲** | `#bento` | **🍱 可愛便當職人** | 視覺圖示「客製訂單」＋「自由創作」雙模式，將熊貓／貓咪飯糰、玉子燒、章魚香腸、炸蝦、草莓等 8 款美食擺入木便當盒 |
| **4–5歲** | `#postman` | **🐾 貓咪郵差送信去** | 5 關日系運河旋轉小橋解謎：點擊旋轉和風木橋連通道路，看三花貓咪醬小跑過橋收集愛心信件送給豆柴鄰居 |

---

## 🛠️ 本地重建指令

```bash
# 1. 重建手繪 UV 貼圖與台灣中文語音
python3 blender/scripts/paint_anime_textures.py
python3 blender/scripts/gen_voices.py

# 2. 使用 Blender 4.0 建模、Apply 球體法線轉移並匯出全部 33 個 .glb
blender --background --python blender/build_all.py

# 3. 驗證 Blender EEVEE Standard ColorRamp 角色渲染預覽
xvfb-run -a blender --background --python blender/lib/eevee_preview.py

# 4. 建置 Vite 正式版至根目錄（GitHub Pages 直接發佈）
npm install
npm run build
```
