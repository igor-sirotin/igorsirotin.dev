// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { APPS } from "./scripts/apps.mjs";

// Fully static output: `npm run build` writes plain HTML/CSS to dist/.
// Hosting is not decided yet (Cloudflare Pages or a VPS); keep it host-agnostic.
export default defineConfig({
  site: "https://igorsirotin.dev",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    mdx(),
    // The web apps under apps/ are plain files in public/, so list them by hand.
    sitemap({ customPages: APPS.map((app) => `https://igorsirotin.dev/${app.slug}/`) }),
  ],
});
