import { defineCollection, z } from 'astro:content';

const postSchema = z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('DERESYS'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
});

const blog = defineCollection({ type: 'content', schema: postSchema });

// İngilizce yazılar. `tr`: Türkçe karşılığının slug'ı.
const blogEn = defineCollection({
  type: 'content',
  schema: postSchema.extend({ tr: z.string() }),
});

export const collections = { blog, blogEn };
