import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const skills = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/skills',
    generateId: ({ entry, data }) => {
      if (typeof data.slug === 'string' && data.slug.trim()) {
        return data.slug.trim();
      }
      return entry.replace(/\.md$/i, '');
    },
  }),
  schema: z.object({
    name: z.string(),
    slug: z.string().optional(),
    category: z.string(),
    summary: z.string(),
    link: z.string().url(),
    source: z.enum(['github', 'web']).optional(),
    installed: z.boolean().optional(),
    tags: z.array(z.string()).default([]),
    install: z.string().optional(),
    cover: z.string().optional(),
    rating: z.number().int().min(1).max(5).optional(),
    tools: z.array(z.string()).default([]),
    addedAt: z
      .union([z.date(), z.string()])
      .transform((val) =>
        val instanceof Date ? val.toISOString().slice(0, 10) : String(val).slice(0, 10)
      ),
    draft: z.boolean().default(false),
    repo: z
      .object({
        owner: z.string(),
        name: z.string(),
        avatar: z.string().optional(),
        stars: z.number().optional(),
        forks: z.number().optional(),
        license: z.string().nullable().optional(),
        createdAt: z.string().optional(),
        pushedAt: z.string().optional(),
        syncedAt: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { skills };
