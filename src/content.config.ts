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
    // 原始新聞／參考資料，顯示在單集頁。只列標題與來源（PIC 2026-12-26）。name＝原文標題，outlet＝媒體
    sources: z.array(z.object({
      name: z.string(), url: z.string().url(),
      outlet: z.string().optional(), date: z.coerce.date().optional(),
    })).default([]),
    question: z.string().optional(),       // 留給讀者的討論題，附「到 IG 留言」
    line: z.enum(['share', 'are']),       // share＝Zeda 分享線；are＝Zedash 深度線
    summary: z.string(),
    date: z.coerce.date().optional(),
    reel: z.string().url().optional(),
    carousel: z.string().url().optional(),
    publish: z.boolean().default(false),   // 只有 true 才會出現在網站上
  }).superRefine((d, ctx) => {
    // 上線清單（docs/PUBLISH_CHECKLIST.md）的自動檢查：公開的集數不能缺日期或唱片封面
    if (!d.publish) return;
    if (!d.date) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `EP${String(d.ep).padStart(2, "0")}：公開前要填 date` });
    if (d.line === 'share' && !d.photo) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `EP${String(d.ep).padStart(2, "0")}：分享線公開前要放唱片封面 photo（public/sleeves/）` });
    if (d.line === 'are' && !d.clip) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `EP${String(d.ep).padStart(2, "0")}：深度線公開前要填唱片剪報 clip` });
  }),
});
export const collections = { lessons };
