// Renders the report (A4 PDF + page PNGs) and the deck (1920×1080 PDF + slide PNGs).
// Needs the docs app served on DOCS_URL (default http://localhost:5175).
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { withBrowser } from "./lib/browser.mjs";

const DOCS = process.env.DOCS_URL ?? "http://localhost:5175";
const root = process.cwd();
const reportDir = join(root, "deliverables", "Report");
const deckDir = join(root, "deliverables", "Presentation");
const previews = process.env.PREVIEW_DIR;

async function settle(page) {
  await page.evaluate(async function ready() {
    await document.fonts.ready;
    const images = Array.from(document.images);
    await Promise.all(
      images.map(function load(img) {
        return img.complete ? null : new Promise(function wait(resolve) {
          img.onload = resolve;
          img.onerror = resolve;
        });
      }),
    );
  });
  await page.waitForTimeout(1200);
}

await withBrowser(async function render(browser) {
  const only = process.env.ONLY;
  if (!only || only === "report") {
    rmSync(join(reportDir, "pages"), { recursive: true, force: true });
    mkdirSync(join(reportDir, "pages"), { recursive: true });
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
    await page.goto(`${DOCS}/report`, { waitUntil: "networkidle" });
    await settle(page);
    const pages = page.locator(".page");
    const count = await pages.count();
    for (let i = 0; i < count; i += 1) {
      const target = join(previews ?? join(reportDir, "pages"), `page-${String(i + 1).padStart(2, "0")}.png`);
      await pages.nth(i).screenshot({ path: target });
    }
    await page.emulateMedia({ media: "print" });
    await page.pdf({ path: join(reportDir, "DigiLocker-Unlocked-Report.pdf"), preferCSSPageSize: false, format: "A4", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log(`report: ${count} pages`);
    await page.close();
  }
  if (!only || only === "deck") {
    rmSync(join(deckDir, "slides"), { recursive: true, force: true });
    mkdirSync(join(deckDir, "slides"), { recursive: true });
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    await page.goto(`${DOCS}/deck`, { waitUntil: "networkidle" });
    await settle(page);
    const slides = page.locator(".slide");
    const count = await slides.count();
    for (let i = 0; i < count; i += 1) {
      await slides.nth(i).screenshot({ path: join(deckDir, "slides", `slide-${String(i + 1).padStart(2, "0")}.png`) });
    }
    await page.emulateMedia({ media: "print" });
    await page.pdf({ path: join(deckDir, "DigiLocker-Unlocked-Deck.pdf"), width: "1920px", height: "1080px", printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    console.log(`deck: ${count} slides`);
    await page.close();
  }
});
