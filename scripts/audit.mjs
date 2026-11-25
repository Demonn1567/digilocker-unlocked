// Accessibility audit with axe-core on key pages. node scripts/audit.mjs <baseUrl> <path>...
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const [, , base, ...paths] = process.argv;
const browser = await chromium.launch();
let serious = 0;
for (const entry of paths) {
  const [path, size = "390x844"] = entry.split("@");
  const [w, h] = size.split("x").map(Number);
  const context = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", function onError(e) { errors.push(String(e)); });
  page.on("console", function onConsole(m) { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  const bad = result.violations.filter(function isBad(v) { return v.impact === "serious" || v.impact === "critical"; });
  serious += bad.length;
  console.log(`${path} @${size}: ${result.violations.length} violations, ${bad.length} serious/critical${errors.length ? " · console errors: " + errors.join(" | ").slice(0, 300) : ""}`);
  for (const v of result.violations) console.log(`   - [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length}) e.g. ${v.nodes[0]?.target.join(" ")}`);
  await page.close();
}
await browser.close();
process.exitCode = serious > 0 ? 1 : 0;
