// Captures public pages of the current DigiLocker website (no login, normal browser, no spoofing)
// for the Before → After comparison. Output: research/current-app/raw/ (redacted copies are made
// separately; government emblems are blurred before use).
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const out = process.argv[2] ?? join(process.cwd(), "research", "current-app", "raw");
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const mobile = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const log = [];

async function capture(name, fn, options) {
  const ctx = await browser.newContext(options);
  const page = await ctx.newPage();
  try {
    await fn(page);
    await page.screenshot({ path: join(out, `${name}.png`) });
    log.push(`${name} ok ${page.url()}`);
  } catch (e) {
    log.push(`${name} FAILED ${String(e).slice(0, 140)}`);
  }
  await ctx.close();
}

async function home(page) {
  await page.goto("https://www.digilocker.gov.in/", { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(2500);
}

await capture("web-home", home, { viewport: { width: 1440, height: 900 } });
await capture("m-home", home, mobile);
await capture("m-home-scrolled", async function scrolled(page) {
  await home(page);
  await page.mouse.wheel(0, 900);
  await page.waitForTimeout(1500);
}, mobile);
await capture("m-signin", async function signin(page) {
  await home(page);
  await page.getByRole("link", { name: /Login/i }).or(page.getByRole("button", { name: /Login/i })).first().click();
  await page.waitForLoadState("networkidle", { timeout: 45000 });
  await page.waitForTimeout(2500);
}, mobile);
await browser.close();
console.log(log.join("\n"));
