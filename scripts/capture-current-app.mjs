import { chromium } from "@playwright/test";
const out = process.argv[2];
const browser = await chromium.launch();
const results = [];
for (const [name, url, mobile] of [
  ["web-home", "https://www.digilocker.gov.in/", false],
  ["m-home", "https://www.digilocker.gov.in/", true],
  ["m-signin", "https://accounts.digilocker.gov.in/signin_oauth_partner/", true],
]) {
  const ctx = await browser.newContext(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  try {
    const r = await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${out}/${name}.png` });
    results.push(`${name} ${r?.status()} ${page.url()}`);
  } catch (e) {
    results.push(`${name} FAILED ${String(e).slice(0, 120)}`);
  }
  await ctx.close();
}
await browser.close();
console.log(results.join("\n"));
