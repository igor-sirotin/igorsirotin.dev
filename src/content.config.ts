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
    // External URL, or a site path such as /extensions/<slug>/.
    url: z.union([z.url(), z.string().startsWith("/")]),
    year: z.string().optional(),
    meta: z.array(z.string()).max(3).default([]),
    order: z.number().default(0),
  }),
});

// Browser extensions: src/content/extensions/<slug>.md -> /extensions/<slug>/.
// The Markdown body is the extension's privacy policy (/extensions/<slug>/privacy/),
// which is the URL given to the Chrome Web Store.
const extensions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/extensions" }),
  schema: z.object({
    title: z.string(),
    // One sentence, ends with a period.
    description: z.string(),
    repo: z.url(),
    // Chrome Web Store item ID. Leave unset until the item is published:
    // the store link only renders when it is present.
    chromeId: z
      .string()
      .regex(/^[a-p]{32}$/)
      .optional(),
    // What the extension does, one short sentence each.
    features: z.array(z.string()).default([]),
    // Every permission and host the manifest asks for, with the reason.
    permissions: z.array(z.object({ name: z.string(), reason: z.string() })).default([]),
    // Date of the last change to the privacy policy text.
    privacyUpdated: z.coerce.date(),
    order: z.number().default(0),
  }),
});

export const collections = { blog, projects, extensions };
