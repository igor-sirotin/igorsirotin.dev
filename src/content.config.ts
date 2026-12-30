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

// Projects: src/content/projects/<slug>.md. For my web apps the Markdown body is the app's privacy
// policy (/projects/<slug>/privacy/, linked from the app's footer); other projects have no body.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Section the project is listed under on /projects, e.g. "Messaging".
      group: z.string(),
      // External URL, or a site path such as /projects/<slug>/.
      url: z.union([z.url(), z.string().startsWith("/")]),
      year: z.string().optional(),
      meta: z.array(z.string()).max(3).default([]),
      order: z.number().default(0),
      // Optional square icon, e.g. a web app's logo: ../../assets/projects/<slug>/icon.svg.
      icon: image().optional(),
      // Without an icon: the kind glyph for the dashed placeholder tile (design system ProjectRow).
      placeholder: z.enum(["terminal", "window", "globe"]).optional(),
      // Web apps with a privacy policy: date of the last change to its text. Goes with a body.
      privacyUpdated: z.coerce.date().optional(),
    }),
});

// Browser and VS Code extensions: src/content/extensions/<slug>.md -> /projects/<slug>/.
// The Markdown body is the extension's privacy policy (/projects/<slug>/privacy/).
// For Chrome extensions that URL is registered with the Chrome Web Store.
const extensions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/extensions" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // One sentence, ends with a period.
      description: z.string(),
      repo: z.url(),
      // Where it runs: decides the /projects group and the install links.
      platform: z.enum(["chrome", "vscode"]).default("chrome"),
      // Chrome Web Store item ID (platform: chrome). Leave unset until the item is published:
      // the store link only renders when it is present.
      chromeId: z
        .string()
        .regex(/^[a-p]{32}$/)
        .optional(),
      // VS Code Marketplace item, `<publisher>.<name>` (platform: vscode). Leave unset
      // until it is published: the Marketplace link only renders when it is present.
      marketplaceId: z
        .string()
        .regex(/^[\w-]+\.[\w-]+$/)
        .optional(),
      // What the extension does, one short sentence each.
      features: z.array(z.string()).default([]),
      // Chrome: every permission and host the manifest asks for, with the reason.
      // VS Code: what it reads, writes or signs in to, with the reason.
      permissions: z.array(z.object({ name: z.string(), reason: z.string() })).default([]),
      // Companies whose product the extension works with, for the "not affiliated" line.
      worksWith: z.array(z.string()).default([]),
      // Date of the last change to the privacy policy text.
      privacyUpdated: z.coerce.date(),
      // Square icon, from the extension repo (icons/icon128.png or images/icon.png).
      // Paths are relative to the .md file: ../../assets/extensions/<slug>/icon.png.
      icon: image().optional(),
      // Store or README screenshots, shown on /projects/<slug>/ in this order.
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      order: z.number().default(0),
    }),
});

export const collections = { blog, projects, extensions };
