// Copies the standalone web apps (git submodules under apps/) into public/<slug>/,
// so Astro serves them in `npm run dev` and copies them into dist/ on build.
// Only the files listed in scripts/apps.mjs are published: READMEs, tests and git metadata stay out.
// Runs as the predev/prebuild npm hook. public/<slug>/ is gitignored.
import { cpSync, existsSync, lstatSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { APPS } from "./apps.mjs";

for (const app of APPS) {
  const out = join("public", app.slug);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const file of app.files) {
    const src = join(app.dir, file);
    if (!existsSync(src)) {
      console.error(`sync-apps: ${src} is missing. Run \`git submodule update --init\`.`);
      process.exit(1);
    }
    cpSync(src, join(out, file), {
      recursive: true,
      // Publish regular files only: a symlink in an app repo could point outside it.
      filter: (path) => {
        if (lstatSync(path).isSymbolicLink()) {
          console.error(`sync-apps: refusing symlink ${path}`);
          process.exit(1);
        }
        return true;
      },
    });
  }
  console.error(`sync-apps: ${app.dir} -> ${out}/`);
}
