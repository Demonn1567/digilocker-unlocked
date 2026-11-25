// Exports Draft 1a/1b/2a/2b: every wireframe (with and without markup), every wireflow and the
// sitemap, as PNGs plus one bound PDF per folder. Needs the prototype dev server running.
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { BASE, imagesToPdf, withBrowser } from "./lib/browser.mjs";

const root = join(process.cwd(), "deliverables");
const SCREENS = {
  1: ["splash", "welcome", "signin", "otp", "pin", "discovery", "home", "doc", "search", "get-form", "fetching", "mismatch", "success", "share-d1", "share-result", "access", "settings", "d-home", "d-share"],
  2: ["splash", "welcome", "signin", "otp", "pin", "discovery", "home", "home-empty", "doc", "search", "get-what", "get-who", "get-details", "get-review", "fetching", "mismatch", "success", "share-pick", "share-reveal", "share-terms", "share-result", "access", "revoke", "academic", "settings", "notifications", "d-home", "d-doc", "d-share"],
};
const FLOWS = ["onboarding", "w1", "w2", "w3"];

await withBrowser(async function run(browser) {
  for (const draft of [1, 2]) {
    const designDir = join(root, `Draft ${draft}a`);
    const flowDir = join(root, `Draft ${draft}b`);
    for (const dir of [join(designDir, "screens"), join(designDir, "testing-copy"), flowDir]) {
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(dir, { recursive: true });
    }
    const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1600, height: 1000 } });
    const annotated = [];
    for (const [index, id] of SCREENS[draft].entries()) {
      const name = `${String(index + 1).padStart(2, "0")}-${id}.png`;
      for (const [annotate, dir] of [[1, "screens"], [0, "testing-copy"]]) {
        await page.goto(`${BASE}/wire/screen/${draft}/${id}?annotate=${annotate}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(250);
        const target = join(designDir, dir, name);
        await page.locator("[data-wire-single]").screenshot({ path: target });
        if (annotate) annotated.push({ path: target, caption: `Draft ${draft}a · ${id.startsWith("d-") ? "D" : "M"}/${id}` });
      }
    }
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(`${BASE}/wire/sitemap`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const sitemapPath = join(designDir, "00-sitemap.png");
    await page.locator("[data-sitemap]").screenshot({ path: sitemapPath });
    await imagesToPdf(browser, [{ path: sitemapPath, caption: "Sitemap" }, ...annotated], join(designDir, `Draft ${draft}a - wireframes.pdf`), `Draft ${draft}a · Wireframes`);

    const flowShots = [];
    for (const flow of FLOWS) {
      await page.goto(`${BASE}/wire/flows/${draft}?flow=${flow}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(900);
      const target = join(flowDir, `${flow}.png`);
      await page.screenshot({ path: target });
      flowShots.push({ path: target, caption: `Draft ${draft}b · ${flow.toUpperCase()}` });
    }
    await imagesToPdf(browser, flowShots, join(flowDir, `Draft ${draft}b - user flows.pdf`), `Draft ${draft}b · User flows (wireflows)`);
    await page.close();
    console.log(`Draft ${draft}: ${annotated.length} screens, ${flowShots.length} flows`);
  }
});
