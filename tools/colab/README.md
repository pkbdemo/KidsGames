# 🎨 KidsGames Google Colab 水彩繪本動畫工廠（完整實戰套件）

這裡整理了 KidsGames 專用的 **4 支開箱即用 Google Colab Notebook**，全部支援 **Google AI Pro 每月 200 運算單元（建議選 `L4 GPU`、不勾高 RAM）**，跑完會自動同步寫入 Google Drive `KidsGames_Studio/output/` 並自動釋放 GPU 省點數！

## 🚀 一鍵開啟清單（建議執行順序）

| 順序 | Notebook | 用途與產出 | 一鍵在 Google Colab 開啟 |
| :---: | :--- | :--- | :--- |
| **Wave 1A** | [`01_KidsGames_Intro_and_Bedtime_5s.ipynb`](./01_KidsGames_Intro_and_Bedtime_5s.ipynb) | **5 秒手繪水彩片頭**（`intro-bear-5s.webp` / `.mp4`）＋ **5 秒晚安月亮哄睡循環**（`bedtime-loop.webp` / `.mp4`） | [開啟 Wave 1A](https://colab.research.google.com/github/pkbdemo/KidsGames/blob/main/tools/colab/01_KidsGames_Intro_and_Bedtime_5s.ipynb) |
| **Wave 1B** | [`02_KidsGames_Batch_Watercolor_Repaint.ipynb`](./02_KidsGames_Batch_Watercolor_Repaint.ipynb) | **18 張舊版塑膠／向量素材一鍵重繪成 Beatrix Potter × 吉卜力透明水彩**（採輕量 6.5GB `SDXL 1.0 + 水彩 LoRA` 2–3 分鐘完稿，含 2 背景＋5 點心＋5 躲貓貓藏身處＋6 首頁徽章與新舊對照圖） | [開啟 Wave 1B](https://colab.research.google.com/github/pkbdemo/KidsGames/blob/main/tools/colab/02_KidsGames_Batch_Watercolor_Repaint.ipynb) |
| **單角試跑** | [`KidsGames_Watercolor_Animator.ipynb`](./KidsGames_Watercolor_Animator.ipynb) | 單角色精調（預設 `bear-idle.webp` → 張大嘴＋開心笑 8 幀 WebP Sprite Sheet ＋ 獨立單幀） | [開啟單角工廠](https://colab.research.google.com/github/pkbdemo/KidsGames/blob/main/tools/colab/KidsGames_Watercolor_Animator.ipynb) |
| **Wave 2+3** | [`03_KidsGames_Batch_Animals_and_VFX.ipynb`](./03_KidsGames_Batch_Animals_and_VFX.ipynb) | **5 隻動物＋太陽批次動態 Sprite Sheet** ＋ **3 組水彩特效**（泡泡水花／火車蒸汽／星花煙火）＋ **4 張 3D 無縫水彩貼圖** | [開啟 Wave 2+3](https://colab.research.google.com/github/pkbdemo/KidsGames/blob/main/tools/colab/03_KidsGames_Batch_Animals_and_VFX.ipynb) |

## 🔗 成品接回 KidsGames 的 2 個零痛點步驟

1. **5 秒手繪片頭 ＆ 晚安動畫（免改任何程式！）**：
   - 把 Wave 1A 產出的 `intro-bear-5s.webp` 與 `bedtime-loop.webp` 複製進專案 `assets/`。
   - 編輯 [`assets/colab-media.json`](../../assets/colab-media.json)，將 `introAnimatedWebp` 與 `bedtimeAnimatedWebp` 改為對應路徑即可自動啟用！
2. **18 張重繪水彩素材（同名覆蓋即生效！）**：
   - 把 Wave 1B 產出的 `assets/*.webp` 直接覆蓋進專案 `assets/`。
   - 同步升級 [`sw.js`](../../sw.js) 的 `CACHE_NAME` 版本號並推上 GitHub Pages 即可！

> ⚠️ **行動端安全規格提醒（對齊 [`AGENTS.md`](../../AGENTS.md)）**：所有 Sprite Sheet 皆已預設限制於 `<= 1024×1024`（80–150 KB 透明 WebP），水彩特效採用 `normal` 混合模式安全設計，不耗用即時 GPU ShadowMap 或 `backdrop-filter: blur()`。
