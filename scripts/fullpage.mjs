// node scripts/fullpage.mjs <url> <out.png> <width> [height]
import { chromium } from "@playwright/test";
const [, , url, out, w, h = "900"] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
const errors = [];
p.on("pageerror", function onError(e) { errors.push(String(e)); });
p.on("console", function onConsole(m) { if (m.type() === "error") errors.push(m.text()); });
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
for (let y = 0; y < 12000; y += 600) { await p.evaluate(function scroll(top) { window.scrollTo(0, top); }, y); await p.waitForTimeout(120); }
await p.evaluate(function top() { window.scrollTo(0, 0); });
await p.waitForTimeout(500);
await p.screenshot({ path: out, fullPage: true });
console.log(out, errors.join(" | ").slice(0, 500));
await b.close();
