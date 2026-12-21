import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    ep: z.number(),
    title: z.string(),
    spine: z.string().max(8).optional(),   // 書脊上的短標題，8 字內
    // 唱片殼：深度線貼「剪報」（我們自己排版的標題，不放新聞截圖），分享線貼「照片」
    clip: z.object({ kicker: z.string(), headline: z.string() }).optional(),
    photo: z.string().optional(),          // 放 public/sleeves/，正方形
    sources: z.array(z.object({ name: z.string(), url: z.string().url() })).default([]),  // 原始新聞，顯示在單集頁
    line: z.enum(['share', 'are']),       // share＝Zeda 分享線；are＝Zedash 深度線
    summary: z.string(),
    date: z.coerce.date().optional(),
    reel: z.string().url().optional(),
    carousel: z.string().url().optional(),
    publish: z.boolean().default(false),   // 只有 true 才會出現在網站上
  }),
});
export const collections = { lessons };
