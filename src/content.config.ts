import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '*.mdx', base: './src/content/posts' }),
    schema: ({ image }) => z.object({
      title: z.string(),
      description: z.string().optional(),
      date: z.coerce.date(),
      // 1200 × 630, for the list of posts and for the links shared elsewhere
      image: image().optional(),
      // the same picture moving, a GIF of 1440 × 605: it takes the still one's place on the site
      animation: image().optional(),
      imageAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
  }),
};
