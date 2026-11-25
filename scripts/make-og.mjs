import { chromium } from "@playwright/test";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.goto("http://localhost:5174/", { waitUntil: "networkidle" }); await p.waitForTimeout(2500);
await p.addStyleTag({ content: "header{display:none!important} #top>div:last-child{min-height:630px!important;padding-top:0!important}" });
await p.waitForTimeout(400);
await p.screenshot({ path: process.argv[2] }); await b.close();
