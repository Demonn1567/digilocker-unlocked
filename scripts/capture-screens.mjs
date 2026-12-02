// Captures every prototype screen and state at 390×844 @2x and key desktop screens at 1440×900,
// into deliverables/Draft 3/screens/{mobile,desktop}/ and apps/docs/public/shots/ (for the report
// and deck). Needs the prototype (5173) and landing (5174) dev servers running.
import { copyFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { withBrowser } from "./lib/browser.mjs";

const PROTO = process.env.BASE_URL ?? "http://localhost:5173";
const LANDING = process.env.LANDING_URL ?? "http://localhost:5174";
const OUT = join(process.cwd(), "deliverables", "Draft 3", "screens");
const DOCS = join(process.cwd(), "apps", "docs", "public", "shots");

for (const dir of [join(OUT, "mobile"), join(OUT, "desktop"), DOCS]) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

async function fresh(browser, viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, hasTouch: viewport.width < 500, reducedMotion: "no-preference" });
  const page = await context.newPage();
  return { context, page };
}

async function shot(page, dir, name, wait = 500) {
  await page.waitForTimeout(wait);
  await page.screenshot({ path: join(OUT, dir, `${name}.png`) });
  console.log(`${dir}/${name}`);
}

async function go(page, path, wait = 700) {
  await page.goto(PROTO + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(wait);
}

const M = { width: 390, height: 844 };
const D = { width: 1440, height: 900 };

await withBrowser(async function capture(browser) {
  let { context, page } = await fresh(browser, M);
  async function tap(name, opts = {}) {
    await page.getByRole(opts.role ?? "button", { name, exact: opts.exact }).first().click();
  }

  // Onboarding
  await go(page, "/m", 1500);
  await shot(page, "mobile", "m-01-splash", 0);
  await page.waitForURL("**/m/welcome");
  await shot(page, "mobile", "m-02-welcome");
  await tap("Next");
  await tap("Next");
  await shot(page, "mobile", "m-03-welcome-3");
  await tap("Get started");
  await page.getByLabel("Mobile number linked to your Aadhaar").fill("98450");
  await tap("Send code");
  await shot(page, "mobile", "m-04-signin-error", 300);
  await page.getByLabel("Mobile number linked to your Aadhaar").fill("9845012468");
  await tap("Send code");
  await shot(page, "mobile", "m-05-otp", 2200);
  await tap("Verify");
  for (const d of "48") await page.getByRole("button", { name: d, exact: true }).click();
  await shot(page, "mobile", "m-06-pin", 200);
  for (const d of "2915") await page.getByRole("button", { name: d, exact: true }).click();
  await page.waitForTimeout(300);
  for (const d of "482915") await page.getByRole("button", { name: d, exact: true }).click();
  await shot(page, "mobile", "m-07-biometric", 600);
  await tap("Turn on");
  await shot(page, "mobile", "m-08-discovery-searching", 500);
  await shot(page, "mobile", "m-09-discovery-found", 2200);

  // Locker
  await go(page, "/m/home");
  await shot(page, "mobile", "m-10-home");
  for (const state of ["loading", "empty", "offline", "error"]) {
    await go(page, `/m/home?state=${state}`);
    await shot(page, "mobile", `m-11-home-${state}`);
  }
  await go(page, "/m/doc/aadhaar");
  await shot(page, "mobile", "m-12-doc-issued");
  await tap("Show QR");
  await shot(page, "mobile", "m-13-doc-qr", 700);
  await go(page, "/m/doc/passport-scan");
  await shot(page, "mobile", "m-14-doc-uploaded");
  await go(page, "/m/search");
  await shot(page, "mobile", "m-15-search-empty");
  await page.getByRole("combobox").fill("दसवीं");
  await shot(page, "mobile", "m-16-search-hindi");
  await page.getByRole("combobox").fill("12th");
  await shot(page, "mobile", "m-17-search-12th");
  await page.getByRole("combobox").fill("placement");
  await shot(page, "mobile", "m-18-search-placement");

  // W1 share
  await go(page, "/m/home");
  await tap("Share a pack");
  await shot(page, "mobile", "m-20-share-1-pack", 700);
  await page.getByRole("button", { name: /Continue · 4 selected/ }).click();
  await shot(page, "mobile", "m-21-share-2-reveal");
  await tap("Continue");
  await shot(page, "mobile", "m-22-share-3-terms");
  await tap("Create link");
  await shot(page, "mobile", "m-23-share-4-link", 800);
  await tap("Copy link");
  await shot(page, "mobile", "m-24-share-copied", 400);

  // W2 get
  await go(page, "/m/get");
  await shot(page, "mobile", "m-30-get-1-what");
  await page.getByRole("button", { name: /Class XII marksheet/ }).click();
  await shot(page, "mobile", "m-31-get-2-who");
  await tap("Continue");
  await shot(page, "mobile", "m-32-get-3-details");
  await page.getByLabel("Register number").fill("60441");
  await page.getByLabel("Register number").blur();
  await shot(page, "mobile", "m-33-get-3-error", 300);
  await tap("2023?");
  await page.getByLabel("Register number").fill("604417");
  await tap("Continue");
  await page.getByRole("checkbox").click();
  await shot(page, "mobile", "m-34-get-4-review");
  await tap("Get document");
  await shot(page, "mobile", "m-35-get-fetching", 1100);
  await page.getByText("ANANYA S RAO").waitFor();
  await shot(page, "mobile", "m-36-get-mismatch", 500);
  await page.mouse.wheel(0, 500);
  await shot(page, "mobile", "m-37-get-mismatch-options", 500);
  await tap("Confirm with OTP");
  await shot(page, "mobile", "m-38-get-confirm-otp", 1900);
  await tap("Confirm and save");
  await shot(page, "mobile", "m-39-get-success-seal", 350);
  await shot(page, "mobile", "m-40-get-success", 1400);
  await tap("View document");
  await shot(page, "mobile", "m-41-doc-confirmed-note");
  await go(page, "/m/get?type=class12");
  await tap("Continue");
  await page.getByLabel("Year you passed").fill("2023");
  await page.getByLabel("Register number").fill("111111");
  await tap("Continue");
  await page.getByRole("checkbox").click();
  await tap("Get document");
  await page.getByText("No record matches these details").waitFor();
  await shot(page, "mobile", "m-42-get-notfound", 400);

  // Access, academic, misc
  await go(page, "/m/access");
  await shot(page, "mobile", "m-50-access-links");
  await tap("Take back");
  await shot(page, "mobile", "m-51-access-revoke-confirm", 700);
  await tap("Take back access");
  await shot(page, "mobile", "m-52-access-revoked-undo", 400);
  await go(page, "/m/access");
  await page.getByRole("radio", { name: "Apps" }).click();
  await shot(page, "mobile", "m-53-access-apps");
  await page.getByRole("radio", { name: "Activity" }).click();
  await shot(page, "mobile", "m-54-access-activity");
  await go(page, "/m/academic", 1200);
  await shot(page, "mobile", "m-60-academic");
  await tap("Copy APAAR ID");
  await shot(page, "mobile", "m-61-academic-copied", 400);
  await go(page, "/m/notifications");
  await shot(page, "mobile", "m-70-notifications");
  await go(page, "/m/settings");
  await shot(page, "mobile", "m-71-settings");
  await go(page, "/m/help");
  await page.getByText("What's the difference between issued and uploaded?").click();
  await shot(page, "mobile", "m-72-help");
  await go(page, "/m/settings");
  await tap("Lock now");
  await shot(page, "mobile", "m-73-lock", 500);

  // Language and theme
  await page.evaluate(function hindi() {
    localStorage.setItem("dlu.lang", "hi");
  });
  for (const [path, name] of [["/m/home", "m-80-home-hi"], ["/m/get?type=class12", "m-81-get-hi"], ["/m/academic", "m-82-academic-hi"]]) {
    await go(page, path);
    await shot(page, "mobile", name);
  }
  await page.evaluate(function darkEnglish() {
    localStorage.setItem("dlu.lang", "en");
    localStorage.setItem("dlu.theme", "dark");
  });
  for (const [path, name] of [["/m/home", "m-83-home-dark"], ["/m/doc/aadhaar", "m-84-doc-dark"], ["/m/academic", "m-85-academic-dark"]]) {
    await go(page, path, 1000);
    await shot(page, "mobile", name);
  }

  // Reading comfort: text size, high contrast, read aloud, large view
  await page.evaluate(function plain() {
    localStorage.setItem("dlu.theme", "light");
    localStorage.removeItem("dlu.textScale");
    localStorage.removeItem("dlu.contrast");
  });
  await go(page, "/m/welcome");
  await page.getByTestId("reading-button").click();
  await page.getByRole("radio", { name: "130%" }).click();
  await shot(page, "mobile", "m-86-welcome-reading", 800);
  await page.evaluate(function largest() {
    localStorage.setItem("dlu.textScale", "largest");
  });
  await go(page, "/m/home", 1000);
  await shot(page, "mobile", "m-87-home-largest");
  await go(page, "/m/doc/class10", 1000);
  await page.getByRole("button", { name: "View large" }).scrollIntoViewIfNeeded();
  await shot(page, "mobile", "m-88-doc-largest");
  await page.getByRole("button", { name: "View large" }).click();
  await shot(page, "mobile", "m-89-large-view", 800);
  await page.evaluate(function contrast() {
    localStorage.setItem("dlu.textScale", "default");
    localStorage.setItem("dlu.contrast", "high");
  });
  await go(page, "/m/home", 1000);
  await shot(page, "mobile", "m-91-home-contrast");
  await go(page, "/m/doc/class10", 1000);
  await page.getByRole("button", { name: "Read aloud" }).scrollIntoViewIfNeeded();
  await shot(page, "mobile", "m-92-doc-contrast");
  await page.evaluate(function normal() {
    localStorage.removeItem("dlu.contrast");
  });
  await go(page, "/m/settings", 1000);
  await page.getByText("Reading & accessibility").first().scrollIntoViewIfNeeded();
  await shot(page, "mobile", "m-93-settings-reading");
  await go(page, "/m/doc/aadhaar", 1000);
  await page.getByRole("button", { name: "Download" }).click();
  await shot(page, "mobile", "m-94-download-sheet", 800);
  await context.close();

  // Desktop
  ({ context, page } = await fresh(browser, D));
  await go(page, "/d", 1000);
  await shot(page, "desktop", "d-01-home");
  await go(page, "/d/doc/class10", 1000);
  await shot(page, "desktop", "d-02-detail");
  await page.getByRole("button", { name: "Share" }).first().click();
  await shot(page, "desktop", "d-03-share-modal", 700);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Meta+k");
  await page.getByRole("combobox").fill("12th");
  await shot(page, "desktop", "d-04-search", 500);
  await go(page, "/d/get?type=class12");
  await shot(page, "desktop", "d-05-get");
  await go(page, "/d/access");
  await shot(page, "desktop", "d-06-access");
  await go(page, "/m/home", 1200);
  await shot(page, "desktop", "d-07-mobile-in-frame");
  await go(page, "/", 1000);
  await shot(page, "desktop", "d-08-hub");
  await go(page, "/system", 1500);
  await shot(page, "desktop", "d-09-system");
  await page.goto(LANDING, { waitUntil: "networkidle" });
  await shot(page, "desktop", "d-10-landing", 1500);
  await go(page, "/wire/test", 900);
  await shot(page, "desktop", "d-11-woz-viewer");
  await go(page, "/wire/remote", 900);
  await shot(page, "desktop", "d-12-woz-remote");
  await go(page, "/test", 900);
  await shot(page, "desktop", "d-13-test-setup");
  await context.close();

  ({ context, page } = await fresh(browser, M));
  await page.goto(LANDING, { waitUntil: "networkidle" });
  await shot(page, "mobile", "m-90-landing", 1500);
  await context.close();
});

for (const dir of ["mobile", "desktop"]) {
  for (const file of readdirSync(join(OUT, dir))) copyFileSync(join(OUT, dir, file), join(DOCS, file));
}
console.log("done");
