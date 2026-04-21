#!/usr/bin/env node
/**
 * Builds the app as a static SPA for Netlify.
 *
 * Strategy:
 *  1. Temporarily rewrite src/routes/__root.tsx to remove the SSR `shellComponent`
 *     (which requires TanStack Start's server pipeline) and replace it with a
 *     plain `component` that renders the same React tree. The file is restored
 *     after the build finishes, even if the build fails.
 *  2. Run `vite build --config vite.config.netlify.ts` which emits a pure SPA
 *     into `dist-netlify/`.
 *  3. Rename the built `index.netlify.html` to `index.html` so Netlify serves it.
 *  4. Copy `public/_redirects` into `dist-netlify/` for SPA fallback.
 *
 * This script does NOT modify the Lovable / Cloudflare Workers build. Running
 * `npm run build` still uses the default SSR pipeline.
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, renameSync, copyFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, "..");
const rootRoutePath = resolve(projectRoot, "src/routes/__root.tsx");
const distDir = resolve(projectRoot, "dist-netlify");

// 1. Back up the SSR root route and swap in a SPA-friendly version.
const originalRoot = readFileSync(rootRoutePath, "utf8");

const spaRoot = originalRoot
  // Drop the `shellComponent: RootShell,` line — the SPA has a real index.html.
  .replace(/\n\s*shellComponent:\s*RootShell,?/g, "")
  // Remove the RootShell function definition (it references <html>/<body>/<Scripts/>
  // which are not valid in a client-only render).
  .replace(/\n\s*function RootShell\([^)]*\)\s*\{[\s\S]*?\n\}/g, "\n")
  // Remove Scripts + HeadContent imports since they are no longer referenced.
  .replace(/,\s*HeadContent\s*,?/, ",")
  .replace(/,\s*Scripts\s*,?/, ",")
  // Cleanup any double commas left from the replacements above.
  .replace(/,\s*,/g, ",")
  .replace(/\{\s*,/g, "{")
  .replace(/,\s*\}/g, " }");

writeFileSync(rootRoutePath, spaRoot, "utf8");

let buildFailed = false;
try {
  // 2. Run the SPA Vite build.
  execSync("vite build --config vite.config.netlify.ts", {
    cwd: projectRoot,
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: "production" },
  });

  // 3. Netlify expects `index.html` at the publish root.
  const builtHtml = resolve(distDir, "index.netlify.html");
  const targetHtml = resolve(distDir, "index.html");
  if (existsSync(builtHtml)) {
    renameSync(builtHtml, targetHtml);
  }

  // 4. Ensure _redirects is present for SPA fallback.
  const redirectsSrc = resolve(projectRoot, "public/_redirects");
  if (existsSync(redirectsSrc)) {
    if (!existsSync(distDir)) mkdirSync(distDir, { recursive: true });
    copyFileSync(redirectsSrc, resolve(distDir, "_redirects"));
  }
} catch (err) {
  buildFailed = true;
  console.error("\n[build-netlify] Build failed:", err?.message || err);
} finally {
  // Always restore the original SSR root route so Lovable keeps working.
  writeFileSync(rootRoutePath, originalRoot, "utf8");
}

if (buildFailed) process.exit(1);
console.log("\n[build-netlify] Done. Output: dist-netlify/");
