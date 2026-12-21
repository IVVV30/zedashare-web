# zedashare-web

Zedashare 分享網站（預定網域 zedashare.com）。Astro 靜態網站，GitHub Pages 託管。工作法見 studio repo 的 `docs/WEB-DESIGN.md`。

## 新增一集

1. 在 `src/content/lessons/` 加 `epNN.md`，照現有檔案填 frontmatter：`ep`、`title`、`spine`（書脊短標題，8 字內）、`line`（`share`＝Zeda、`are`＝Zedash）、`summary`、`date`、`reel`、`carousel`。
2. 內文用 Markdown 寫完整做法。
3. `publish: true` 才會出現在網站上；`false` 時書架顯示「即將推出」。
4. 發布前必經 PIC 審稿。

## 本機預覽

```
npm ci
npm run dev
```

## 規則

- 角色圖在 `public/characters/`，由 studio repo `brand/` 的 cel 轉成 360px WebP。不放未發布的素材、不放金鑰。
- 動態只用三個：首頁三步驟（左右分割捲動）、書架（集數多時橫移）、全站平滑捲動。系統開「減少動態」時全部關閉。
