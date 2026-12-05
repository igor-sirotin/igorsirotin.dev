// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Fully static output: `npm run build` writes plain HTML/CSS to dist/.
// Hosting is not decided yet (Cloudflare Pages or a VPS); keep it host-agnostic.
export default defineConfig({
  site: "https://igorsirotin.dev",
  output: "static",
  trailingSlash: "ignore",
  integrations: [mdx(), sitemap()],
});
