import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per beat in src/content/beats/<slug>.md.
// The file name is the slug used in URLs, download tokens and Discord's /descargar.
const beats = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/beats' }),
  schema: z.object({
    title: z.string(),
    bpm: z.number().int().positive(),
    key: z.string(),
    genre: z.enum(['trap', 'reggaeton', 'lofi', 'indie']),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(), // path under /public, e.g. /covers/<slug>.jpg
    preview: z.string().url().optional(), // public URL of the tagged preview MP3
    file: z.string(), // private R2 key of the untagged MP3, e.g. beats/<slug>.mp3
    free: z.boolean().default(true),
    released: z.coerce.date(),
    draft: z.boolean().default(false), // drafts show in `npm run dev` only
  }),
});

export const collections = { beats };
