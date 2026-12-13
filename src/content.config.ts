import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    code: z.string(),
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    heroImage: z.string(),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    features: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    applications: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.union([z.string(), z.date()]),
    updatedDate: z.union([z.string(), z.date()]).optional(),
    heroImage: z.string().optional(),
    category: z.string().default('guide'),
    products: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { products, posts };
