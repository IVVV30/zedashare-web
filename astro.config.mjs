import { defineConfig } from 'astro/config';
// 掛上 zedashare.com 前，GitHub Pages 網址是 ivvv30.github.io/zedashare-web/
// 設 SITE_BASE=/ 即可改回根目錄（接上自訂網域時）
const base = process.env.SITE_BASE || '/zedashare-web';
export default defineConfig({
  site: process.env.SITE_URL || 'https://ivvv30.github.io',
  base,
  trailingSlash: 'ignore',
});
