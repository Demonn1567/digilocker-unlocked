import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

export const BASE = process.env.BASE_URL ?? "http://localhost:5173";

export async function withBrowser(fn) {
  const browser = await chromium.launch();
  try {
    return await fn(browser);
  } finally {
    await browser.close();
  }
}

// Binds PNGs into a landscape A4 PDF, one image per page with a small caption.
export async function imagesToPdf(browser, items, outPdf, heading) {
  const page = await browser.newPage();
  const pages = items
    .map(function toPage(item) {
      const data = readFileSync(item.path).toString("base64");
      return `<section><h2>${item.caption}</h2><img src="data:image/png;base64,${data}"/></section>`;
    })
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: A4 landscape; margin: 10mm; }
    body { margin: 0; font-family: Kalam, "Comic Sans MS", sans-serif; color: #262626; }
    section { page-break-after: always; height: 188mm; display: flex; flex-direction: column; align-items: center; }
    h2 { font-size: 14pt; margin: 0 0 4mm; align-self: flex-start; }
    img { max-width: 100%; max-height: 172mm; object-fit: contain; }
    .cover { justify-content: center; align-items: flex-start; }
    .cover h1 { font-size: 30pt; margin: 0; } .cover p { font-size: 12pt; color: #8a8a8a; }
  </style></head><body><section class="cover"><h1>${heading}</h1><p>DigiLocker, Unlocked · UCT701 · Student concept redesign, not affiliated with MeitY, NeGD or DigiLocker</p></section>${pages}</body></html>`;
  await page.setContent(html, { waitUntil: "load" });
  await page.pdf({ path: outPdf, format: "A4", landscape: true, printBackground: true });
  await page.close();
}
