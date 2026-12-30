# igorsirotin.dev

Igor Sirotin's personal site. Static Astro site; content and code live here and are changed through PRs.
The site is meant to be largely AI-managed: keep everything as code in this repo.

## Stack

- Astro 7, `output: "static"`. `npm run build` writes plain HTML/CSS to `dist/`. No client JS on any page today; keep it that way unless a feature genuinely needs it.
- Content collections (`src/content.config.ts`): `blog` (MD/MDX), `projects` (MD frontmatter; for my web apps the body is the privacy policy) and `extensions` (MD; browser and VS Code extensions; body is the privacy policy).
- `@astrojs/mdx`, `@astrojs/rss` (`/rss.xml`), `@astrojs/sitemap` (`/sitemap-index.xml`).
- Fonts are self-hosted via `@fontsource` (Instrument Serif, Geist, Geist Mono). Do not add Google Fonts or other third-party requests.
- Node >= 22.23 (see `.nvmrc`, `engines`).

## Commands

```sh
npm ci            # install
npm run dev       # dev server, http://localhost:4321 (drafts visible)
npm run build     # static build to dist/
npm run check     # astro check (types + .astro diagnostics)
npm run preview   # serve dist/
```

CI (`.github/workflows/ci.yml`) runs `npm run check` and `npm run build` on every PR and push to `main`. Both must pass.
On push to `main` the same workflow deploys `dist/` to GitHub Pages (custom domain `igorsirotin.dev`). Merging to `main` publishes the site.
The "No files found" / "collection is empty" warnings are expected while `blog` or `projects` has no entries.

## Layout

```
src/
  site.ts               # site copy (name, tagline, footer note), nav, "Elsewhere" links
  content.config.ts     # collection schemas
  content/blog/         # posts: <slug>.md|mdx  -> /blog/<slug>/
  content/projects/     # projects: <slug>.md   -> listed on /projects; web apps also /projects/<slug>/privacy/
  content/extensions/   # browser + VS Code extensions: <slug>.md -> /projects/<slug>/ and /projects/<slug>/privacy/
  assets/extensions/    # extension icons and screenshots, referenced from content/extensions/*.md
  layouts/BaseLayout.astro   # <head>, header, footer
  components/           # NavLink, SectionLabel, ProjectRow, EmptyState (ports of design-system components)
  lib/posts.ts          # getPosts(), isoDate(), readTime()
  pages/                # /, /projects, /blog, /blog/[...slug], /projects/[slug] (extension pages), /privacy, /support, /rss.xml, 404
  styles/tokens.css     # design tokens, copied verbatim from the design system
  styles/global.css     # base element styles + composite type tokens
  assets/projects/      # optional project icons (web app logos), referenced from content/projects/*.md
public/                 # favicon.svg, robots.txt, licenses/ (font licenses)
infra/README.md         # hosting (GitHub Pages) and DNS records
```

## Web apps

Standalone apps are separate sites: each lives in its own public repo and is served by that repo's GitHub Pages on a subdomain.

| URL | Repo |
| --- | --- |
| `https://rent-or-buy.igorsirotin.dev/` | `igor-sirotin/rent-or-buy-uk` |
| `https://revolut-breakeven.igorsirotin.dev/` | `igor-sirotin/revolut-breakeven-plan` |
| `https://offsite-locator.igorsirotin.dev/` | `igor-sirotin/offsite-locator` |
| `https://compare-messengers.igorsirotin.dev/` | `igor-sirotin/messaging-comparison` |

- Merging to an app's `main` publishes it; this repo only lists it on /projects (a `projects` entry with the app URL and its logo as `icon`).
- The calculators are plain HTML/CSS/JS with no build step; offsite-locator and messaging-comparison are React on Vite, each deployed by its own workflow. They all follow the design system through their own `tokens.css` (verbatim copy) and shared `base.css`, self-host their fonts and make no third-party requests (offsite-locator has one, the flight route file on GitHub). Keep it that way.
- Their DNS records (CNAME to `igor-sirotin.github.io`, DNS only) are listed in `infra/README.md`. A new app needs a new record, which needs Igor's approval.

## Design source

The design lives in Claude Design, not in this repo:
- Canvas "igorsirotin.dev": boards Home (`Main.dc.html`), Projects, Blog (`Writing.dc.html`).
- Design system "Igor Sirotin Design System": tokens, components, voice rules.

Rules to follow when changing UI (from the design system README):
- Grayscale only. The single chromatic token is `--status-live`, for a "live" dot. Emphasis is by inversion, never hue.
- Use CSS variables from `tokens.css` / `global.css`; do not hard-code colours, sizes or fonts.
- One centred column, `--page-max` 704px, 24px gutter. Hairlines (1px `--border`), not boxes. Project and post rows have no line between them, only the section label's rule. No images, gradients, shadows, emoji. Exception: extension icons and screenshots (below).
- Instrument Serif for display/titles, Geist for text, Geist Mono for metadata. Weights 400/500 only.
- Dark mode follows the OS via `prefers-color-scheme`; no toggle.
- ISO dates (`2026-12-05`) in mono. Sentence case everywhere; UPPERCASE only for mono section labels.
- If `tokens.css` changes in the design system, re-copy it verbatim; don't hand-edit it here.

## Content conventions

Blog post frontmatter (`src/content/blog/<slug>.mdx`):

```yaml
---
title: Keeping a monorepo fast      # sentence case
description: One sentence on what the reader gets.
date: 2026-12-05
tags: [Go, Build]                  # optional
draft: true                        # optional; drafts only render in `npm run dev`
---
```

Project frontmatter (`src/content/projects/<slug>.md`; optional `icon` is a square SVG/PNG under `src/assets/projects/<slug>/`, path relative to the .md; a project without one sets `placeholder: terminal | window | globe` (developer tool, web app, website), drawn as a dashed tile per the design system's ProjectRow so every row on /projects has a tile):

```yaml
---
title: logos-chat
description: A chat protocol library, formerly called libchat.   # one sentence, ends with a period
group: Messaging          # section heading on /projects
url: https://github.com/...
year: "2025"              # optional
meta: [Library]           # optional, max 3
order: 0                  # optional, lower first within the page
privacyUpdated: 2026-12-30 # my web apps only: date of the policy text in the body
---
```

Extension frontmatter (`src/content/extensions/<slug>.md`): `title`, `description`, `repo`, `platform` (`chrome` default, or `vscode`), `features[]`, `permissions[{name, reason}]` (Chrome: every manifest permission and host; VS Code: what it reads, writes or signs in to), `worksWith[]` (companies whose product it works with, for the "not affiliated" line), `privacyUpdated`, optional `icon` and `screenshots[{src, alt}]` (files in `src/assets/extensions/<slug>/`, paths relative to the .md; Astro converts them to WebP at build; take them from the extension repo's `icons/`, `images/`, `store/out/` or `docs/`), optional `chromeId` / `marketplaceId` (`publisher.name`; set only once the store item is live; the store link renders only then). Extensions are listed automatically on /projects in a "Browser extensions" or "VS Code extensions" group; no `projects` entry needed. Each VS Code extension's `package.json` `homepage` points to `https://igorsirotin.dev/projects/<slug>/`. The `/projects/<slug>/privacy/` URL is registered with the Chrome Web Store: don't move it, and bump `privacyUpdated` whenever the policy text changes.

Voice: first person, concrete, short, no marketing verbs, no exclamation marks, no emoji.

Each of my web apps has its own privacy policy at `/projects/<slug>/privacy/`, linked from the app's footer: the Markdown body of its `projects` entry plus `privacyUpdated`. `/privacy/` covers only this site and lists all policies. Hosting, contact and rights are shared text in `src/components/PrivacyCommon.astro`. When an app starts to store or send something new, or this site adds a request to another host, update the policy and its date in the same change; a new app gets a policy before it goes live. Don't move these URLs: the apps link to them.

## Workflow

- All changes go through PRs against `main`; CI must be green.
- Every PR that changes how a page looks (layout, styles, components, page copy, new or moved pages) must show screenshots of each affected page in its description, light and dark. Take them from the built site: `npm run build && npm run preview`, then `node scripts/screenshots.cjs <dir> /path/ ...` (900px wide, 2x, full page). Host the images on the `pr-screenshots` branch (an orphan branch, never merged) under `pr-<number>/`, and embed them with `https://raw.githubusercontent.com/igor-sirotin/igorsirotin.dev/pr-screenshots/pr-<number>/<file>.png`, light and dark side by side in a table. Retake them when a later push changes the pages.
- This repo is public: never commit secrets, tokens, `.env` files, private hostnames or IPs.
- Hosting: GitHub Pages, deployed from `main` by CI. Keep the build static: no SSR adapters, no server-only features.
- Merging to `main` is publishing. Treat it that way for drafts and unfinished pages.
- DNS lives on Cloudflare; the records the site needs are in `infra/README.md`. Changes to live infrastructure, DNS, Pages settings or email need Igor's explicit approval.
