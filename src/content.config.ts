import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Blog posts: src/content/blog/<slug>.md or .mdx
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // One sentence on what the reader gets (design-system voice rule).
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Projects: src/content/projects/<slug>.md (frontmatter only; body optional).
const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Section the project is listed under on /projects, e.g. "Messaging".
    group: z.string(),
    url: z.url(),
    year: z.string().optional(),
    meta: z.array(z.string()).max(3).default([]),
    order: z.number().default(0),
  }),
});

export const collections = { blog, projects };
