# 單集上線清單（每集都照做）

PIC 2026-12-24 指示：發布網站時，該檢查、該寫的事項都要列出來。EP05 漏了唱片封面，因此建立本清單。
誰做：Claude（網站）／Muse（IG）／PIC（Inrō 與審稿）。每項做完打勾，貼到該集的 studio Issue。

## A. 文章推上 repo 前（`publish: false`）
- [ ] `src/content/lessons/epNN.md` frontmatter 齊全：
  - `ep`、`title`、`spine`（8 字內，唱片貼紙用）、`line`（share／are）、`summary`、`date`
  - **唱片殼**：分享線放 `photo: sleeves/epNN.webp`（480×480 正方形成品照，放 `public/sleeves/`）；深度線放 `clip`（kicker＋headline，自己排版的剪報，不放新聞截圖）
  - 深度線：`question`（討論題）；`sources`（原文標題 `name`、媒體 `outlet`、日期 `date`、連結 `url`；頁面只列標題與來源）
- [ ] 深度線內文照固定架構：發生什麼事、我的觀點、我還沒有答案的（討論題與原始新聞由程式排在後面）
- [ ] 深度線：觀點段已由 PIC 逐句審過；來源連結逐一打開，內文每個事實都找得到對應來源
- [ ] 文中圖片放 `src/content/lessons/epNN/`，每張 alt 寫清楚，AI 生成的圖註明「AI 生成」
- [ ] `summary`、標題用字和 IG 發布版（caption、圖文）一致
- [ ] 不署名參考畫家；不放別人的新聞截圖（著作權）
- [ ] 本機 build 通過；暫時 `publish: true` 截圖檢查：單集頁（桌機 1908／1280、手機 430）、首頁唱片架、深度線頁（深度線集數）
- [ ] 中文斷行：標題、摘要、頁尾不在詞中間斷開（必要時用 `.nobr`）
- [ ] PIC 審稿通過
- [ ] 提醒 PIC：網站 repo 是公開的，推上去原文即可在 GitHub 看到

## B. 發布當天（PIC 說「epNN 發布」）
- [ ] `publish: true`，push，等 GitHub 部署成功（build、deploy 都 success）
- [ ] 線上打開 `https://zedashare.com/lessons/epNN/`，內容與圖片正常
- [ ] 首頁唱片架：該集出現、**封面照或剪報有顯示**、貼紙集數與短標題正確（若看到舊畫面，Ctrl+F5）
- [ ] 上一集／下一集連結正常
- [ ] 行動呼籲（若有）：Inrō 觸發改「Next post only」、連結全部改成該集網址、啟用；之後才發 Reels
- [ ] 通知 Muse 發 Reels（圖文依分發實驗時間）

## C. IG 發布後
- [ ] Reels 網址補 `reel:`，圖文網址補 `carousel:`，push 並確認單集頁「看 IG 短片／看 IG 圖文」可點
- [ ] 用未追蹤帳號留言關鍵字，確認私訊與連結可開
- [ ] STATUS.md、該集 Issue 記錄發布時間、網址與分發實驗變因

## D. 網站大改版或新站上線前（單集上線不用做）

PIC 2026-12-28 同意加入。
- [ ] **5 秒測試**：給沒看過的人看首頁 5 秒，問他這個網站在做什麼、下一步要點哪裡。AI 只能當初篩，要註明「AI 初篩」；要不要找真人由 PIC 決定
- [ ] **手機實際滑一遍**：首頁、單集頁從頭滑到尾，文字沒有溢出、按鈕好點。AI 只能用手機尺寸的瀏覽器測，要註明「不是實機」
- [ ] **預設版型**：有沒有長得都一樣的卡片，或沒改過的預設排版

## 自動檢查（build 會擋）
`src/content.config.ts`：`publish: true` 的集數若缺 `date`，或分享線缺 `photo`、深度線缺 `clip`，build 直接失敗，避免漏掉封面。
