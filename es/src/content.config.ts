import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['hw', 'news', 'gal', 'proj']),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    sample: z.boolean().default(false),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['plan', 'ppt', 'ws', 'meth']),
    grade: z.string(),
    format: z.string().optional(),
    file: z.string().optional(),
    sample: z.boolean().default(false),
  }),
});

const curriculum = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/curriculum' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    sample: z.boolean().default(false),
  }),
});

const links = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/links' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    sample: z.boolean().default(false),
  }),
});

const quizzes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/quizzes' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    sample: z.boolean().default(false),
    questions: z.array(
      z.object({
        type: z.enum(['single', 'multi', 'tf', 'pic']),
        question: z.string(),
        image: z.string().optional(),
        picture: z.string().optional(),
        imageAlt: z.string().optional(),
        options: z.array(z.object({ text: z.string(), correct: z.boolean().default(false) })).optional(),
        answer: z.boolean().optional(),
        explanation: z.string(),
      })
    ),
  }),
});

export const collections = { posts, resources, curriculum, links, quizzes };
