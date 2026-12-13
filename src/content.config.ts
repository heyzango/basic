import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Case studies — one Markdown file per project in src/content/work/. */
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    order: z.number(),                       // position on Home + Work
    client: z.string(),
    title: z.string(),                       // case-page headline
    line: z.string(),                        // one-line project description
    description: z.string().optional(),    // search and social preview only
    short: z.string(),                       // short caption on cards
    tag: z.string(),                         // e.g. "Web · Design system"
    category: z.enum(['web', 'product', 'brand']),
    status: z.enum(['case-study', 'in-progress']),
    featured: z.boolean().default(false),    // show on Home
    meta: z.array(z.object({ label: z.string(), value: z.string() })),
    visual: z.string().optional(),           // Visual variant (see src/lib/visuals.ts)
    cover: z.string().optional(),            // image in /public, overrides visual on cards
    coverAlt: z.string().optional(),
    video: z.string().optional(),            // silent preview loop; plays on cards + case hero
    poster: z.string().optional(),
    videoCaption: z.string().optional(),     // small label over the film
    stills: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    overview: z.string(),
    approach: z.array(z.string()),
    outcome: z.string().optional(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    gallery: z.array(z.object({ label: z.string() })).default([]),  // placeholders until real images exist
  }),
});

/** Practices — Brand, Websites, Products. */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    anchor: z.string(),
    visual: z.string(),
    line: z.string(),
    summary: z.string(),
    design: z.array(z.string()),
    build: z.array(z.string()),
    related: z.array(z.string()).default([]),  // work slugs
  }),
});

export const collections = { work, services };
