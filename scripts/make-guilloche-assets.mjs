// Pre-renders large decorative guilloché patterns to static SVG files so the landing page doesn't
// compute ~200k curve points on the main thread. They are used as CSS masks, so they still take
// their colour from design tokens (and follow dark mode).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { rosettePaths } from "../packages/design-tokens/src/guilloche.ts";

const out = join(process.cwd(), "apps", "landing", "public", "g");
mkdirSync(out, { recursive: true });
const ASSETS = [
  { name: "landing-hero", size: 1100, strokeWidth: 0.6 },
  { name: "privacy", size: 900, strokeWidth: 0.55 },
  { name: "join", size: 800, strokeWidth: 0.55 },
];
for (const a of ASSETS) {
  const r = a.size / 2;
  const paths = rosettePaths({ seed: a.name, cx: r, cy: r, radius: r * 0.96, samples: 420 }).map(function integerise(d) {
    return d.replace(/-?\d+\.\d+/g, function round(n) {
      return String(Math.round(Number(n)));
    });
  });
  const body = paths.map(function el(d) {
    return `<path d="${d}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a.size} ${a.size}" fill="none" stroke="#000" stroke-width="${a.strokeWidth * 1.6}">${body}</svg>`;
  writeFileSync(join(out, `${a.name}.svg`), svg);
  console.log(`${a.name}.svg ${(svg.length / 1024).toFixed(0)} KB`);
}
