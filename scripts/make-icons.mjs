// Renders the original glyph to favicon.svg and PNG app icons for the prototype and landing page.
import { writeFileSync, mkdirSync } from "node:fs";
import { withBrowser } from "./lib/browser.mjs";

function svg(size, padding) {
  const s = 32;
  const inner = `<rect x="1" y="1" width="30" height="30" rx="9" fill="#141a2b"/><g fill="none" stroke="#f8f6f1" stroke-width="1.1" stroke-linecap="round"><circle cx="16" cy="16" r="7.25" stroke-opacity="0.9"/><path d="M16 8.75c2.6 2.2 2.6 12.3 0 14.5M16 8.75c-2.6 2.2-2.6 12.3 0 14.5M8.75 16c2.2-2.6 12.3-2.6 14.5 0M8.75 16c2.2 2.6 12.3 2.6 14.5 0" stroke-opacity="0.75"/></g><circle cx="16" cy="16" r="1.6" fill="#f8f6f1"/>`;
  const pad = padding * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-pad} ${-pad} ${s + pad * 2} ${s + pad * 2}">${padding ? `<rect x="${-pad}" y="${-pad}" width="${s + pad * 2}" height="${s + pad * 2}" fill="#141a2b"/>` : ""}${inner}</svg>`;
}

for (const app of ["apps/prototype/public", "apps/landing/public"]) {
  mkdirSync(app, { recursive: true });
  writeFileSync(`${app}/favicon.svg`, svg(32, 0));
}
await withBrowser(async function render(browser) {
  const page = await browser.newPage();
  for (const [name, size, padding] of [["icon-192.png", 192, 0.12], ["icon-512.png", 512, 0.12], ["apple-touch-icon.png", 180, 0.1]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0">${svg(size, padding)}</body></html>`);
    for (const app of ["apps/prototype/public", "apps/landing/public"]) {
      await page.screenshot({ path: `${app}/${name}`, clip: { x: 0, y: 0, width: size, height: size } });
    }
  }
});
console.log("icons written");
