import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const languageCodeSchema = z.object({
  python: z.string(),
  c: z.string(),
  cpp: z.string(),
  java: z.string(),
});

const approachSchema = z.object({
  id: z.string(),
  name: z.string(),
  intuition: z.string(),
  timeComplexity: z.string(),
  spaceComplexity: z.string(),
  videoStart: z.number().optional(),
  code: languageCodeSchema,
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const problems = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/problems' }),
  schema: z.object({
    number: z.number(),
    title: z.string(),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    topics: z.array(z.string()),
    leetcodeUrl: z.string().url(),
    summary: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    publishedAt: z.string().optional(),
    updatedAt: z.string().optional(),
    youtubeId: z.string(),
    videoTitle: z.string().optional(),
    optimalComplexity: z.string(),
    defaultInput: z.object({
      nums: z.array(z.number()),
      target: z.number(),
    }),
    exampleOutput: z.array(z.number()),
    takeaways: z.array(z.string()),
    relatedSlugs: z.array(z.string()).optional(),
    faqs: z.array(faqSchema).optional(),
    approaches: z.array(approachSchema).min(1),
  }),
});

export const collections = { problems };
