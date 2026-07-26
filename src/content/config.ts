import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['AI Tools', 'Dev Ops']),
    tags: z.array(z.string()).default([])
  })
});

export const collections = { posts };
