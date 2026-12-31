import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['active', 'wip', 'archived']).default('active'),
    stack: z
      .array(
        z.union([
          z.string(),
          z.object({
            label: z.string(),
            url: z.string().url(),
          }),
        ]),
      )
      .default([]),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(10),
    shape: z
      .enum(['cookie9', 'clover4', 'sunny', 'softBurst', 'flower5', 'cookie6', 'squircle'])
      .default('cookie9'),
  }),
});

export const collections = { blog, projects };
