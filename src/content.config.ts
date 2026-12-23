import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['coding', 'optics', 'random']),
    slug: z.string(),
    description: z.string(),
    lang: z.enum(['en', 'th']).default('en'),
    tags: z.array(z.string()).default([]),
    math: z.boolean().default(false),
    coverImage: z.string().optional(),
    customPath: z.string().optional(),
    hiddenFromList: z.boolean().default(false),
  }),
});

export const collections = { posts };
