// Builds the public site: prerendered landing page at the root, installable prototype at /app/.
// node scripts/build-site.mjs <outDir> [basePath]
import { execSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const out = resolve(process.argv[2] ?? "dist-site");
const base = process.argv[3] ?? "/digilocker-unlocked/";
const root = process.cwd();
const ssrOut = join(root, "apps", "landing", "dist-ssr");

function run(cmd, cwd, env = {}) {
  execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, ...env } });
}

run("node --experimental-strip-types ../../scripts/make-guilloche-assets.mjs", join(root, "apps", "landing"));
run(`npx vite build --outDir "${out}" --emptyOutDir`, join(root, "apps", "landing"), { LANDING_BASE: base });
run(`npx vite build --ssr src/entry-server.tsx --outDir "${ssrOut}" --emptyOutDir`, join(root, "apps", "landing"), { LANDING_BASE: base });
const { render } = await import(pathToFileURL(join(ssrOut, "entry-server.js")).href);
const html = readFileSync(join(out, "index.html"), "utf8").replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
writeFileSync(join(out, "index.html"), html);
rmSync(ssrOut, { recursive: true, force: true });

run(`npx vite build --outDir "${join(out, "app")}" --emptyOutDir`, join(root, "apps", "prototype"), { PROTOTYPE_BASE: `${base}app/` });
copyFileSync(join(out, "app", "index.html"), join(out, "app", "404.html"));
// GitHub Pages serves the site-root 404.html for any missing path, so dynamic routes such as
// /app/s/<code> need the app shell there (its asset URLs are absolute, so it loads from anywhere).
copyFileSync(join(out, "app", "index.html"), join(out, "404.html"));
// Real files for every route so deep links (e.g. from the tester QR) return 200, not the 404 fallback.
const ROUTES = ["m", "m/welcome", "m/signin", "m/otp", "m/pin", "m/biometric", "m/discovery", "m/home", "m/search", "m/get", "m/access", "m/academic", "m/notifications", "m/settings", "m/help", "d", "d/get", "d/access", "d/academic", "d/settings", "wire/draft-1", "wire/draft-2", "wire/flows/1", "wire/flows/2", "wire/sitemap", "wire/test", "wire/remote", "system", "try", "live", "test", "test/results", ...["aadhaar", "pan", "class10", "class12", "apaar", "sem6", "sem5", "dl", "vaccine", "passport-scan", "offer-letter"].flatMap(function docRoutes(id) {
  return [`m/doc/${id}`, `d/doc/${id}`];
})];
for (const route of ROUTES) {
  mkdirSync(join(out, "app", route), { recursive: true });
  copyFileSync(join(out, "app", "index.html"), join(out, "app", route, "index.html"));
}
writeFileSync(join(out, ".nojekyll"), "");
console.log(`site built → ${out}`);
