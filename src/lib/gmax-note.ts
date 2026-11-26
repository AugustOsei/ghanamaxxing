import { z } from "zod";

const httpsUrl = z.url({ protocol: /^https$/ }).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password;
});

const link = z.object({ label: z.string().trim().min(1).max(80), url: httpsUrl });
export const gmaxScreenshotDetails = z.object({
  alt: z.string().trim().min(1).max(150),
  source: link,
});

export const gmaxNote = z.object({
  summary: z.string().trim().min(40).max(650),
  sources: z.array(link).min(1).max(5),
  links: z.array(link.extend({ kind: z.enum(["try", "video", "screenshots"]) })).max(5),
  screenshot: gmaxScreenshotDetails.extend({
    path: z.string().regex(/^\/gmax\/[a-z0-9-]+\.webp$/),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
});
export type GmaxNote = z.infer<typeof gmaxNote>;
