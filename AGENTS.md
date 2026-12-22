# KidsGames 專案規範（AGENTS.md）

本專案是**「鴨鴨樂園」**，給 3 歲孩子玩的兩款小遊戲：**「鴨鴨躲貓貓」**（找找、數數）和**「動物洗澎澎」**（搓泡泡、沖水、擦乾、學動物叫）。技術上是純靜態網頁：單一 Canvas 2D 舞台，沒有任何框架、圖片或音效檔（唯一的音檔是一組國語人聲短句），也不需要建置步驟。直接由 GitHub Pages 從 repo 根目錄提供，可安裝成 PWA 離線玩。

v14 以前的 PixiJS / Three.js / VRM 3D 架構已在 v15.0 全部移除。舊規範裡與 WebGL 相關的條目不再適用，新增功能時也**不要再引入 WebGL 引擎或大型素材**。

## 0. 檔案結構
- `index.html`：舞台 `<canvas id="stage">`、選遊戲的圖卡、回選單的小房子、家長設定面板
- `src/main.js`：外殼。選單與圖卡、切換遊戲、輸入、家長面板、遊戲時間限制、主迴圈
- `src/app.js`：各遊戲共用的 canvas、`sound`、設定；`src/fx.js`：共用的計時器與粒子
- `src/duck.js`：鴨鴨躲貓貓（`title → intro → seek → celebrate → transition`，以及 `sleep`）。它的 `title` 畫面同時是選單背景
- `src/bath.js`：動物洗澎澎（`change → arrive → scrub → rinse → dry → done`，五隻洗完是 `party`，以及 `sleep`；`pause` 是步驟之間的短暫空檔）
- `src/animals.js`：洗澎澎的五隻動物、泥巴與泡泡（單位是動物身高）
- 每款遊戲都是一個物件，介面為 `resize / update / render / start / reset / goSleep / tap / drag / timeUp / extendTime / sleeping / sleepText`。新增遊戲時照這個介面寫，再到 `main.js` 加圖卡
- `src/draw.js`：共用與鴨鴨的美術（色票、風景、鴨子、遮蔽物、小動物）。全部用 Canvas 2D 向量繪製
- `src/audio.js`：Web Audio 即時合成音效＋環境音，播放國語人聲短句（`voice/*.mp3`），失敗時退回 `speechSynthesis`
- `voice/`：32 句神經網路人聲 MP3，對應 `VOICE_LINES`；`tools/build_voice.py` 負責重新產生，`tools/voice_ref.mp3` 是參考聲線（決定全部句子的音色，遊戲不會載入）
- `src/util.js`：數學／亂數工具
- `sw.js`、`manifest.json`、`icons/`：PWA

## 1. 3 歲孩子的設計原則（改玩法前必讀）
- **沒有失敗、沒有計時壓力、不需要識字**。每一次點擊都要有正面回饋：點到空的地方會跑出青蛙、錦鯉、烏龜或蝴蝶，點水面會發出音階，點太陽會閃亮。
- **點擊目標要大**：遮蔽物的點擊範圍至少 72px，鴨子至少 52px。觸發用 `pointerdown`，反應要即時。
- **不需要拖曳**。3 歲孩子的拖曳還不穩定。洗澎澎可以用滑的搓泥巴，但只是額外方便，光用點的一定要能玩完。
- **點「附近」就算數**：洗澎澎時點動物身上任何地方，都會作用在最近的目標上。
- **自動提示**：孩子 7 秒沒找到時，小鴨會偷偷探頭並發出啾啾聲；之後大約每 4 秒再提示一次。洗澎澎則是 6 秒後讓海綿、花灑或毛巾晃動。
- 難度上限是 5 隻小鴨（3→4→5），配合這個年齡的數數能力。
- 家長功能一律放在**長按 2 秒**的齒輪後面，放開事件綁在 `window` 上。

## 2. Canvas 與效能
- 像素比上限 `devicePixelRatio <= 2`。每一幀整張重畫，所以要控制每幀的路徑數量，不要每幀新建大型離屏 canvas。洗澎澎的牆面和地板畫在一張重複使用的底圖上，只有光線變化或版面改變時才重畫；窗景每秒重畫 15 次。
- Canvas2D 畫多段 `arc` 前，每個子路徑都要先 `moveTo(圓弧起點)`，避免拉出多餘的弦線（參考 `drawCloud`）。
- 頁面切到背景時（`visibilitychange` / `pagehide`）要暫停迴圈並 `AudioContext.suspend()`，回到前景再恢復。
- 版面全部由 `computeLayout()` 依照視窗比例算出，並且尊重 `env(safe-area-inset-*)`（透過 `#safe-probe` 讀取）。旋轉螢幕時，藏身處會重新對應到新的格子，躲在裡面的小鴨也跟著移動。
- WebGL / Canvas 上方的 UI 禁用 `backdrop-filter: blur()`（iPad / iPhone 會掉幀），改用實色或半透明色塊。

## 3. 音訊
- 音效一律用 Web Audio 即時合成，**不要加入音效檔**。唯一的音檔是 `voice/` 裡的國語人聲短句。
- 人聲 MP3 必須按需經由**單線程佇列**解碼，並放進上限 12 筆的 **LRU 快取**（`Sound._clip`）。各遊戲開始時用 `sound.preload()` 只預解碼馬上會用到的幾句；嚴禁一次並行 `decodeAudioData()`，否則 iOS / Android 會記憶體不足。
- 新增或修改台詞時，要同時改 `src/audio.js` 的 `VOICE_LINES` 和 `tools/build_voice.py` 的 `LINES`，並重新產生音檔。腳本會用語音辨識核對每一句，結果必須是 `ALL OK`。聲線由使用者親耳選定，換聲音前要先給使用者試聽。含有生成式語音條款限制的雲端服務（例如 Gemini API 禁止用於未滿 18 歲對象的網站）不可使用。單音節（例如「一！」）模型會念壞，所以數數用「一隻小鴨！」。模型會念錯的字用同音字餵（「哞」寫「谋」、「澎澎」寫「砰砰」），`VOICE_LINES` 仍寫正確的字。動物叫聲一律用同一個人聲模仿，不用合成音。
- 人聲播放時會壓低音效與環境音（ducking）；新台詞會打斷舊台詞。
- iOS 只在 `touchend` / `click` 解鎖音訊，所以選單圖卡要用 `click`，並在同一個手勢中建立 `AudioContext`。
- 系統語音只作為退路：只挑 `zh-TW` → `cmn` → `zh-CN` 等中文聲音；裝置有語音清單但沒有中文時就保持安靜，不要讓英文語音念中文。

## 4. PWA 與發版
- `sw.js` 對所有同源請求採 **Network-First**，離線時才退回快取。每次發版都要升級 `CACHE_NAME`。啟動時呼叫 `reg.update()`。
- 每次發版同步更新 `src/main.js` 的 `APP_VERSION` 與 `index.html` 中 `#ver` 的預設文字，家長設定的標題會顯示版本號，方便在實機上確認是否已載入新版。
- **部署前必須實機比例截圖驗收**：用 Playwright / CDP 模擬手機直立（`393×852`、`412×915`）、手機橫向（`852×393`）與平板橫向（`1180×820`）。鴨鴨要連玩完早晨→中午→黃昏→夜晚四輪，洗澎澎要洗完五隻並進入下一輪，並測試切換遊戲、旋轉、睡覺畫面與家長面板。用圖片檢視確認畫面，Console 必須 0 錯誤。
