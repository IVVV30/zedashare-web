import { defineConfig } from 'astro/config';
// 正式網址 zedashare.com（2026-12-21 上線）。要預覽 GitHub 預設網址時設 SITE_BASE=/zedashare-web
const base = process.env.SITE_BASE || '/';
export default defineConfig({
  site: process.env.SITE_URL || 'https://zedashare.com',
  base,
  trailingSlash: 'ignore',
});
