# 🍃 小小遊樂園 — 吉卜力 3D 繪本樂園（KidsGames v12.0）

專為 **1–2 歲幼童** 與 **5 歲學齡前兒童** 從頭打造的 **吉卜力風非真實感渲染（NPR）3D 繪本互動合輯**，部署於 GitHub Pages（PWA 可安裝離線遊玩）：
👉 **線上試玩**：https://pkbdemo.github.io/KidsGames/

---

## ✨ v12.0 全新吉卜力 NPR 美術與遊戲全面重構

- **Blender NPR 賽璐珞色塊渲染（Cel Shading）**：所有 3D 資產皆以 Blender 4.0 NPR 節點（`Diffuse BSDF → Shader to RGB → Constant 3-Band ColorRamp`）製作明確的 **三段色塊光影**（清澈冷藍陰影／濃郁水粉主色／暖陽高光）與階梯式逆光輪廓光，搭配 Three.js 自研 `mediump` 行動端安全吉卜力著色器（[`assets/ghibli-npr.js`](assets/ghibli-npr.js)）與手繪積雲天空穹頂。
- **實體 3D 反轉法線手繪外輪廓線（Solidify Inverted-Hull Outlines）**：每個模型皆在 Blender 透過 `Solidify` 修改器（`use_flip_normals=True`, `offset=1.0`, `use_rim=False`）生成暖棕色（`#382820`）手繪墨線外殼，在 EEVEE 與 Three.js 皆以單面背面剔除高效呈現流暢動漫描邊。
- **14 個世界完全獨立素材（零跨遊戲共用）**：大廳與 13 款遊戲各自擁有專屬獨立的 `.glb` 模型資料夾（共 **89 個獨立 `.glb` 資產**），每款遊戲的背景、角色、機關與玩法皆依 Blender 3D 主流遊戲模式從頭設計！

---

## 🎮 14 個獨立吉卜力 3D 世界一覽

| 館別 | 路由 | 遊戲名稱 | 全新 3D 玩法設計 | 獨立資產目錄（零共用） |
| :--- | :--- | :--- | :--- | :--- |
| **大廳** | `#hub` | **山丘風車童話村** | 旋轉大風車、巨大神木樟樹、點擊森林精靈／探險家／小狐狸互動 | `assets/models/hub/` (6 GLBs) |
| **1–2歲** | `#shapes` | **石碑古蹟拼圖** | 3D 苔蘚古蹟祭壇符文槽配對、拉普達石像守護者歡呼互動 | `assets/models/game_shapes/` (8 GLBs) |
| **1–2歲** | `#sizes` | **森林木靈疊疊樂** | 竹林溪畔青苔石台，將木靈／橡果精靈／石燈籠從大到小疊疊樂 | `assets/models/game_sizes/` (5 GLBs) |
| **1–2歲** | `#colors` | **海原海上列車** | 淺海車站彩繪列車進站，幫披風小旅人搭上同色車廂啟航 | `assets/models/game_colors/` (5 GLBs) |
| **1–2歲** | `#shadows` | **月光皮影森林** | 和紙燈籠皮影戲台，看剪影猜出撐傘精靈、黑貓、紅豬、煤炭與白龍 | `assets/models/game_shadows/` (6 GLBs) |
| **1–2歲** | `#bubbles` | **空中花園泡泡** | 浮空噴泉吹出賽璐珞玻璃泡泡，點擊天空飛船與紙飛機觸發泡泡雨 | `assets/models/game_bubbles/` (5 GLBs) |
| **1–2歲** | `#peekaboo` | **森林樹洞捉迷藏** | 6 座機關躲藏點（樹洞門、紅信箱、繡球花叢、藤籃、蘑菇、水車屋）與鏡頭推進特寫 | `assets/models/game_peekaboo/` (13 GLBs) |
| **1–2歲** | `#fireworks` | **星夜飛船煙火祭** | 月夜海港山城，自由施放 3D 水晶煙火、祈福天燈與飛船煙火大秀 | `assets/models/game_fireworks/` (5 GLBs) |
| **1–2歲** | `#xylophone` | **風之谷流水竹琴** | 完整 C 大調 8 音階流水竹管琴（含 Fa、Si），小藍鳥跳躍伴唱與 3 首導引兒歌 | `assets/models/game_xylophone/` (5 GLBs) |
| **1–2歲** | `#feedbear` | **森林烘焙坊** | 麵包熊大廚張嘴咀嚼互動，餵食拉普達荷包蛋吐司、焦糖布丁、飯糰等 6 道動畫美食 | `assets/models/game_feedbear/` (8 GLBs) |
| **5歲館** | `#blocks` | **天空之島建築師** | 360° 環繞浮空石島沙盒，在 6×6 綠地自由建造風車塔、小屋、鐘樓、石橋與飛行石神殿 | `assets/models/game_blocks/` (7 GLBs) |
| **5歲館** | `#memory` | **魔法圖書館翻牌** | 巫師書桌魔導書翻牌配對（6／12／16 張難度、直立手機自動轉置矩陣） | `assets/models/game_memory/` (2 GLBs) |
| **5歲館** | `#driver` | **海濱公路雙翼車** | 第三人稱地中海海岸環島兜風、燈塔與石橋飛躍坡道，收集 10 顆海濱金星 | `assets/models/game_driver/` (6 GLBs) |
| **5歲館** | `#runner` | **魔女掃帚大冒險** | 魔女與黑貓掃帚飛行跑酷，橫越紅瓦海鎮／夕陽山谷／極光星海，含二段跳、俯衝、護盾與極光 Bonus Time | `assets/models/game_runner/` (8 GLBs) |

---

## 🛠️ Blender 資產重建流程

所有模型均由腳本自動生成並匯出為 glTF 2.0 `.glb`（可於無頭 Linux 環境一鍵重建全部 89 個獨立資產）：

```bash
blender --background --python blender/build_all.py
```

### 核心目錄結構
- `blender/lib/ghibli_npr_kit.py` — Blender 4.0 NPR ColorRamp 材質與 Solidify 反轉法線外框工具庫
- `blender/lib/ghibli_preview.py` — EEVEE 四視角轉盤自動渲染檢驗腳本
- `blender/scripts/` — 各場景獨立建模腳本（`build_hub.py`, `build_toddler_part1.py`, `build_toddler_part2.py`, `build_5yo_worlds.py`）
- `assets/ghibli-npr.js` — Three.js 行動端強化 3 段賽璐珞著色器與手繪積雲天空引擎
- `assets/glb-loader.js` — 零共用清單載入器與材質快取
- `assets/games/` — 模組化 14 個 3D 遊戲實作（`common.js`, `toddler_a.js`, `toddler_b.js`, `adventure_games.js`, `registry.js`）與大廳 `assets/ghibli-hub.js`
