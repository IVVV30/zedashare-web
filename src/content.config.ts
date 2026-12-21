import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    ep: z.number(),
    title: z.string(),
    spine: z.string().max(8).optional(),   // 書脊上的短標題，8 字內
    cover: z.string().optional(),          // 書封圖，放 public/covers/，4:5
    line: z.enum(['share', 'are']),       // share＝Zeda 分享線；are＝Zedash 深度線
    summary: z.string(),
    date: z.coerce.date().optional(),
    reel: z.string().url().optional(),
    carousel: z.string().url().optional(),
    publish: z.boolean().default(false),   // 只有 true 才會出現在網站上
  }),
});
export const collections = { lessons };
