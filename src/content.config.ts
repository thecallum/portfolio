import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
// To add a project, add a file. Nothing else needs to change.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number(),
    status: z.enum(['idea', 'in-progress', 'live', 'complete', 'archived']).default('in-progress'),
    liveUrl: z.url().optional(), // hosted version. If set, the title links to it
    repos: z.array(z.object({ label: z.string().default('Code'), href: z.url() })).default([]), // source code links
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
