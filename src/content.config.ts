
/**
 * Content collections for Escape from Lily.
 *
 * Blog posts are stored as individual Markdown files.
 * Their frontmatter is validated against the schema below.
 */

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.md',
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),

    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),

    author: z.string().default('MeowWow520'),
    category: z.string().default('Development'),
    tags: z.array(z.string()).default([]),

    cover: z.string().optional(),
    coverAlt: z.string().optional(),

    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
};
