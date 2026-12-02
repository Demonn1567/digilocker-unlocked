import { test, expect, type Page } from "@playwright/test";

// Every interactive element must be on screen or inside a scrollable ancestor; otherwise a phone
// user can never reach it (Playwright's own clicks scroll programmatically and would hide this).
async function unreachable(page: Page): Promise<string[]> {
  await page.waitForTimeout(900);
  return page.evaluate(function check() {
    const bad: string[] = [];
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    function scrollable(el: Element | null): boolean {
      for (let n = el?.parentElement ?? null; n; n = n.parentElement) {
        const s = getComputedStyle(n);
        if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight + 1) return true;
      }
      return false;
    }
    for (const el of Array.from(document.querySelectorAll("button, a[href], input, textarea, select, [role=radio], [role=checkbox]"))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.visibility === "hidden" || style.opacity === "0") continue;
      if (el.closest("[aria-hidden=true]") || el.closest(".sr-only") || el.closest("[data-vaul-drawer][data-state=closed]")) continue;
      const off = r.bottom > vh + 1 || r.right > vw + 1 || r.top < -1;
      if (off && !scrollable(el)) bad.push(`${el.tagName} "${(el.getAttribute("aria-label") ?? el.textContent ?? "").trim().slice(0, 40)}" @${Math.round(r.top)}`);
    }
    return bad;
  });
}

const ROUTES = ["/m/welcome", "/m/signin", "/m/otp", "/m/pin", "/m/biometric", "/m/home", "/m/search", "/m/get", "/m/get?type=class12", "/m/access", "/m/academic", "/m/settings", "/m/notifications", "/m/help", "/m/doc/aadhaar", "/m/doc/passport-scan", "/m/home?state=empty", "/m/home?state=loading", "/m/home?state=error"];
const SIZES = [
  { width: 390, height: 844 },
  { width: 375, height: 667 },
  { width: 360, height: 640 },
];

for (const size of SIZES) {
  test(`every control is reachable at ${size.width}×${size.height}`, async function run({ browser }) {
    const context = await browser.newContext({ viewport: size, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    const failures: string[] = [];
    async function audit(label: string) {
      for (const f of await unreachable(page)) failures.push(`${label}: ${f}`);
    }
    for (const route of ROUTES) {
      await page.goto(route);
      await audit(route);
    }
    await page.goto("/m/discovery");
    await page.waitForTimeout(2600);
    await audit("discovery (found)");
    await page.goto("/m/home");
    await page.getByRole("button", { name: "Share a pack" }).click();
    await audit("share 1");
    await page.getByRole("button", { name: /Continue · 4 selected/ }).click();
    await audit("share 2");
    await page.getByRole("button", { name: "Continue" }).click();
    await audit("share 3");
    await page.getByRole("button", { name: "Create link" }).click();
    await audit("share 4");
    await page.goto("/m/get?type=class12");
    await page.getByRole("button", { name: "Continue" }).click();
    await audit("get 3");
    await page.getByLabel("Year you passed").fill("2023");
    await page.getByLabel("Register number").fill("604417");
    await page.getByRole("button", { name: "Continue" }).click();
    await audit("get 4");
    await page.getByRole("checkbox").click();
    await page.getByRole("button", { name: "Get document" }).click();
    await page.getByText("ANANYA S RAO").waitFor();
    await audit("resolver");
    await page.getByRole("button", { name: "Confirm with OTP" }).click();
    await audit("resolver otp sheet");
    await page.getByRole("button", { name: "Confirm and save" }).click({ timeout: 5000 });
    await page.waitForTimeout(1500);
    await audit("success");
    await context.close();
    expect(failures, failures.join("\n")).toHaveLength(0);
  });
}

// Older users and low-vision readers: with the largest text size (150%), every route must still
// keep every control reachable on the smallest common phone.
test("every control is reachable with the largest text size", async function run({ browser }) {
  const context = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true });
  await context.addInitScript(function largest() {
    localStorage.setItem("dlu.textScale", "largest");
  });
  const page = await context.newPage();
  const failures: string[] = [];
  for (const route of ROUTES) {
    await page.goto(route);
    for (const f of await unreachable(page)) failures.push(`${route}: ${f}`);
  }
  await page.goto("/m/doc/class10");
  await page.getByRole("button", { name: "View large" }).click();
  for (const f of await unreachable(page)) failures.push(`large view: ${f}`);
  await context.close();
  expect(failures, failures.join("\n")).toHaveLength(0);
});
