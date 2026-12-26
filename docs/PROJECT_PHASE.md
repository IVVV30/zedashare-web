# Project Phase

記錄每一版的重點調整。

## v0.1（2026-12-21，Claude）

- Astro 7 靜態網站骨架；內容集合 `lessons`，以 `publish` 控制是否上線。
- 首頁：主視覺（Zeda、Zedash 12fps 揮手）、一集怎麼看（三步驟，桌機左側角色固定並隨步驟換動作）、書架（書脊直排標題，依主持線上色；集數超過一屏寬才啟用橫移）、兩條主持線入口。
- 單集頁：閱讀寬度 34em，桌機右側角色固定；IG 短片與圖文連結；追蹤 IG 行動呼籲。
- 深度線頁 `/are/`。
- 平滑捲動用 Lenis＋GSAP ScrollTrigger；reduced-motion 時關閉平滑捲動、角色只顯示最後一格。
- 字體 Noto Sans TC（400/700/900）＋Poppins（500/700），自架不連 Google。
- 部署工作流只能手動觸發，等 PIC 審稿後再開 Pages 與自訂網域。
- 已知限制：集數只有 5 集，桌機書架寬度不足一屏，橫移效果尚未觸發；EP01–EP03 只有摘要與 IG 連結，文字版待補。

## v0.1.1（2026-12-21，Claude）

- 右上角導覽只留「所有集數」「Instagram」（PIC 指示）。深度線頁 `/are/` 保留，從首頁「Zedash 深度線」入口進入。

## v0.2（2026-12-21，Claude）

- 書架改為方案 C（PIC 選）：桌機是有質感的書脊（布紋、書頭書尾線、社標），滑鼠移上或鍵盤選到時，那本書以左緣為軸轉出封面；手機與減少動態時直接排封面左右滑。
- 書封暫用各集 IG 圖文第 1 張（`public/covers/`，480×600 WebP），frontmatter 新增 `cover`。
- 木板改成書架底部背景，跟著整排書延伸；書架左緣與標題對齊。
- 已知：EP01–EP03 封面都是深藍底，排在一起相似；是否另做書封待 PIC 定。

## v0.3（2026-12-21，Claude）

- 書架改為**唱片架**（PIC 定案）：每集一張唱片。殼依主持線上色；深度線殼上貼「剪報」，分享線貼成品照片；黑膠貼紙寫集數與短標題。
- **剪報不放新聞截圖**（著作權）：標題用我們自己的鉤子句排成剪報樣式；原始新聞改在單集頁「原始新聞」區附來源與連結（frontmatter `sources`）。
- 桌機：選到時黑膠滑出、貼紙慢慢轉（只轉貼紙，溝紋是同心圓轉了看不出來）。手機與減少動態：黑膠固定露出、不轉。
- frontmatter：移除 `cover`，新增 `clip`（kicker、headline）、`photo`、`sources`。新增字體 Noto Serif TC 900（剪報標題）。
- 已知：EP01–EP03 的 `sources` 尚未填，需 PIC 或黑妹提供原始新聞連結。

## v0.3.1（2026-12-21，Claude）

- 上線準備（PIC 說「上線」）：網站預設網址改為 `https://zedashare.com`、根目錄 `/`（`astro.config.mjs`），不再依賴 repo 變數；部署工作流改成推到 main 自動部署。
- GitHub Pages 開啟與自訂網域由 PIC 在 repo 設定頁操作（Claude 環境無法呼叫 Pages／Actions 設定 API）。
- 單集頁文章內圖片與表格樣式（為 EP05 文章準備；EP05 文章本身尚未推上，待 PIC 審稿）。

## v0.3.2（2026-12-22，Claude）

- 網站上線：https://zedashare.com（HTTPS）。zedash-are.com 改由另一個 repo `IVVV30/zedash-are-redirect`（GitHub Pages）跳轉到 `/are/`，因為 Namecheap 的 URL Redirect 不支援 https。
- 頁尾與深度線頁簡介：分句加 `.nobr`（`global.css`），不在詞中間斷行（PIC 指示）。
- EP03 摘要與 IG 發布版一致：「土地是別人的」改為「沒有開門的鑰匙」（PIC 指示）。
- 單集頁（桌機）：主持人靠近內容。欄寬由「內容 1fr＋角色 16rem」改為「內容 34em＋角色 16rem、間距 3rem、靠左」（PIC 指示）。
- 單集頁（桌機 ≥1000px）改為比例版面（PIC 2026-12-22 指定）：左右各留 5%、文字 65%、主持人最多 25%（置中、最高 76vh、跟著捲）。`Base` 新增 `wide` 參數，單集頁的頁首頁尾也改成 5% 邊距對齊。取代上一條的固定欄寬。
- EP05 文章「Zeda 和 Zedash 是怎麼做出來的」（PIC 2026-12-23 審稿通過）與 3 張圖推上，`publish: false`，IG 發布時再打開。單集頁右側主持人保留（PIC 確認）。
- EP05 文章公開（PIC 2026-12-24 00:18 說「EP05 發布」）。IG 連結待 Reels 發布後補進 frontmatter。
- EP05 Reels 網址補進 frontmatter（2026-12-24）；圖文網址待 08:05 發布後補。
- EP05 唱片架封面：補成品照 `public/sleeves/ep05.webp`（Reels 封面裁正方形，兩人揮手）與 date（PIC 指出缺封面）。
- 新增 `docs/PUBLISH_CHECKLIST.md`（單集上線清單，PIC 2026-12-24 指示），`content.config.ts` 加自動檢查：公開集數缺 date、分享線缺 photo、深度線缺 clip 時 build 失敗。
- EP05 圖文網址補進 frontmatter（2026-12-24 08:20，Muse 08:05 發布）。

## v0.4（2026-12-26，Claude）

- 深度線單集頁補上完整內容，EP03 為樣板：發生什麼事、我的觀點、我還沒有答案的＋討論題、原始新聞。EP01、EP02 待補。
- frontmatter：新增 `question`（討論題，附「到 IG 留言」）；`sources` 新增選填 `outlet`、`date`。原始新聞只列標題與來源（PIC 2026-12-26 指示，拿掉「佐證」說明）。
- 分享線的來源區標題改為「參考資料」。
- 單集頁摘要、討論題、深度線頁摘要、唱片架剪報依標點換行，不在詞中間斷開（`src/scripts/text.ts` 的 `parts()`＋`.seg`，全部集數適用）。
- 修正：手機版深度線頁簡介太長，把 Zedash 擠出畫面右側。
- EP03 摘要「台灣砸一千億美元買算力，買到的可能是租約」改為「台灣要用十年，帶動一千億美元建算力，換到的可能是租約」：1000 億美元是公私協力帶動的投資目標。
