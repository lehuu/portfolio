import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdownIn = (folder: string) =>
  glob({ pattern: '**/*.md', base: `./src/content/${folder}` });

const links = z.array(
  z.strictObject({
    type: z.enum(['external', 'github', 'instagram', 'linkedin', 'mail']),
    link: z.string(),
  })
);

// Strict objects make the build fail on misspelled frontmatter keys instead of dropping them
export const collections = {
  about: defineCollection({ loader: markdownIn('about') }),
  contact: defineCollection({ loader: markdownIn('contact') }),
  imprint: defineCollection({ loader: markdownIn('imprint') }),

  intro: defineCollection({
    loader: markdownIn('intro'),
    schema: ({ image }) =>
      z.strictObject({
        title: z.string(),
        pictures: z.strictObject({ light: image(), dark: image() }),
        links,
      }),
  }),

  resume: defineCollection({
    loader: markdownIn('resume'),
    schema: z.strictObject({
      title: z.string(),
      link: z.url(),
    }),
  }),

  experience: defineCollection({
    loader: markdownIn('experience'),
    schema: z.strictObject({
      title: z.string(),
      company: z.string(),
      location: z.string(),
      url: z.url(),
      startDate: z.coerce.date(),
      // Omitted for the current job
      endDate: z.coerce.date().optional(),
      consultancy: z.string().optional(),
      consultancyUrl: z.url().optional(),
    }),
  }),

  projects: defineCollection({
    loader: markdownIn('projects'),
    schema: ({ image }) =>
      z.strictObject({
        name: z.string(),
        company: z.string().optional(),
        startDate: z.coerce.date(),
        endDate: z.coerce.date().optional(),
        techstack: z.array(z.string()),
        links: links.default([]),
        picture: image().optional(),
        // Position in the featured list, lowest first
        featured: z.number().optional(),
      }),
  }),
};
