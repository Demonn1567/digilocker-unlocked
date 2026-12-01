// Renders the complete project guide (A4): a full-bleed cover + a flowing body with page numbers,
// merged into deliverables/Guide/DigiLocker-Unlocked-Project-Guide.pdf. Needs the docs app on DOCS_URL.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { withBrowser } from "./lib/browser.mjs";

const DOCS = process.env.DOCS_URL ?? "http://localhost:5175";
const outDir = join(process.cwd(), "deliverables", "Guide");
const tmp = process.env.TMP_DIR ?? outDir;
mkdirSync(outDir, { recursive: true });

async function settle(page) {
  await page.evaluate(async function ready() {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map(function load(img) {
        return img.complete ? null : new Promise(function wait(resolve) {
          img.onload = resolve;
          img.onerror = resolve;
        });
      }),
    );
  });
  await page.waitForTimeout(1500);
}

const footer = `<div style="width:100%;font-family:Helvetica,Arial,sans-serif;font-size:7px;color:#6b6f7a;padding:0 16mm;display:flex;justify-content:space-between">
<span>DigiLocker, Unlocked · Complete project guide · Team CSBS2 · UCT701</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

await withBrowser(async function render(browser) {
  const page = await browser.newPage({ viewport: { width: 1000, height: 1400 } });
  await page.emulateMedia({ media: "print" });
  const coverPdf = join(tmp, "guide-cover.pdf");
  const bodyPdf = join(tmp, "guide-body.pdf");
  await page.goto(`${DOCS}/guide?part=cover`, { waitUntil: "networkidle" });
  await settle(page);
  await page.pdf({ path: coverPdf, format: "A4", printBackground: true, pageRanges: "1", margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.goto(`${DOCS}/guide?part=body`, { waitUntil: "networkidle" });
  await settle(page);
  await page.pdf({ path: bodyPdf, format: "A4", printBackground: true, displayHeaderFooter: true, headerTemplate: "<span></span>", footerTemplate: footer, margin: { top: "14mm", right: "16mm", bottom: "16mm", left: "16mm" } });
  const out = join(outDir, "DigiLocker-Unlocked-Project-Guide.pdf");
  execFileSync("pdfunite", [coverPdf, bodyPdf, out]);
  console.log(`guide → ${out}`);
});
