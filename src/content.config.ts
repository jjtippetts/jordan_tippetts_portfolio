import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['photography', 'recipes', 'woodworking', 'software', 'adventures', 'journal']),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    illustration: z.enum(['forest', 'bird', 'curry', 'workshop', 'desk', 'mountain']).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    sample: z.boolean().default(false),
    status: z.enum(['In progress', 'Completed', 'Reference']).optional(),
    recipe: z.object({
      servings: z.string(),
      prep: z.string(),
      cook: z.string(),
      ingredients: z.array(z.string()),
      steps: z.array(z.string()),
    }).optional(),
    photography: z.object({
      species: z.string().optional(),
      location: z.string().optional(),
      camera: z.string().optional(),
      lens: z.string().optional(),
      settings: z.string().optional(),
    }).optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
  }),
});
export const collections = { posts };
