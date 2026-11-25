// Quick visual check: node scripts/snap.mjs <width> <height> <out-dir> <path> [<path>...]
// Captures each path at 2x and prints any console errors / page errors.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [, , w, h, outDir, ...paths] = process.argv;
const base = process.env.BASE_URL ?? "http://localhost:5173";
mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 2, reducedMotion: process.env.REDUCED ? "reduce" : "no-preference" });
for (const entry of paths) {
  const [path, wait = "900"] = entry.split("@");
  const page = await context.newPage();
  const errors = [];
  page.on("console", function onConsole(msg) {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", function onError(err) {
    errors.push(String(err));
  });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(Number(wait));
  const name = path.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "") || "root";
  await page.screenshot({ path: join(outDir, `${name}.png`) });
  console.log(`${name}.png${errors.length ? "  ERRORS: " + errors.join(" | ").slice(0, 600) : ""}`);
  await page.close();
}
await browser.close();
