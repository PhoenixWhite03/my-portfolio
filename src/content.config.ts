import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_CATEGORIES } from './lib/projects';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: ({ image }) => {
    const mediaItem = z.discriminatedUnion('type', [
      z.object({
        type: z.literal('image'),
        src: image(),
        alt: z.string(),
        caption: z.string().optional(),
      }),
      z.object({
        type: z.literal('gif'),
        src: image(),
        alt: z.string(),
        caption: z.string().optional(),
      }),
      z.object({
        type: z.literal('video'),
        src: z.string(),
        poster: image().optional(),
        alt: z.string(),
        caption: z.string().optional(),
        autoplay: z.boolean().optional(),
        loop: z.boolean().optional(),
        muted: z.boolean().optional(),
      }),
    ]);

    return z.object({
      titulo: z.string(),
      category: z.enum(PROJECT_CATEGORIES),
      resumen: z.string(),
      problema: z.string(),
      solucion: z.string(),
      decisiones: z.array(z.string()).optional(),
      stack: z.array(z.string()).min(1),
      image: image().optional(),
      imageAlt: z.string().optional(),
      media: z.array(mediaItem).optional(),
      repoUrl: z.url().optional(),
      demoUrl: z.url().optional(),
      featured: z.boolean().default(false),
    });
  },
});

const certifications = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/certifications' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.string(),
      category: z.string().optional(),
      highlights: z.string().optional(),
      credentialUrl: z.url().optional(),
      badgeImage: image().optional(),
    }),
});

export const collections = { projects, certifications };
