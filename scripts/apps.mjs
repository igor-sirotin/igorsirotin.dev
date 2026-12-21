// Standalone web apps published under igorsirotin.dev/<slug>/. Each is a public repo
// pinned as a git submodule under apps/; scripts/sync-apps.mjs copies the listed files.
export const APPS = [
  {
    slug: "rent-or-buy",
    dir: "apps/rent-or-buy-uk",
    files: ["index.html", "styles.css", "tokens.css", "base.css", "model.js", "app.js", "logo.svg", "fonts", "LICENSE"],
  },
  {
    slug: "revolut-breakeven",
    dir: "apps/revolut-breakeven-plan",
    files: ["index.html", "styles.css", "tokens.css", "base.css", "rates.js", "app.js", "logo.svg", "fonts", "LICENSE"],
  },
];
