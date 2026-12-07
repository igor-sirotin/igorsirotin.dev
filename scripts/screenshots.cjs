// Full-page screenshots of site pages in light and dark mode, for PR descriptions.
// Run against `npm run preview` (http://localhost:4321) after `npm run build`.
// Usage: node scripts/screenshots.cjs <out-dir> /projects/ /support/ ...
// Needs Playwright with Chromium (preinstalled in Claude Code cloud sessions; otherwise `npx playwright install chromium`).
const { chromium } = require("playwright");

const [outDir, ...paths] = process.argv.slice(2);
const base = process.env.BASE_URL || "http://localhost:4321";
if (!outDir || paths.length === 0) {
  console.error("usage: node scripts/screenshots.cjs <out-dir> <path>...");
  process.exit(1);
}

(async () => {
  const browser = await chromium.launch();
  for (const colorScheme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2, colorScheme });
    const page = await ctx.newPage();
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: "networkidle" });
      const name = `${p.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "home"}-${colorScheme}.png`;
      await page.screenshot({ path: `${outDir}/${name}`, fullPage: true });
      console.log(name);
    }
    await ctx.close();
  }
  await browser.close();
})();
