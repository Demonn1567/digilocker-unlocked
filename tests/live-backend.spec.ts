import { test, expect } from "@playwright/test";

// Cross-device test of the real backend on a production build. Opt-in:
//   LIVE_URL=http://localhost:8091/digilocker-unlocked npx playwright test tests/live-backend.spec.ts
const LIVE = process.env.LIVE_URL;
test.skip(!LIVE, "set LIVE_URL to a production build to run backend tests");

test("share link works across devices: open, live views, take back flips the open page", async function run({ browser }) {
  test.setTimeout(120_000);
  const owner = await (await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true })).newPage();
  await owner.goto(`${LIVE}/app/m/home`);
  await owner.getByRole("button", { name: "Share a pack" }).click();
  await owner.getByRole("button", { name: /Continue · 4 selected/ }).click();
  await owner.getByRole("button", { name: "Continue" }).click();
  await owner.getByRole("button", { name: "Create link" }).click();
  await expect(owner.getByText("Live link")).toBeVisible({ timeout: 15000 });
  const code = ((await owner.getByTestId("share-link").textContent()) ?? "").trim().slice(-9);
  expect(code).toMatch(/^[2-9A-Z]{4}-[2-9A-Z]{4}$/);

  const recipient = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await recipient.goto(`${LIVE}/app/s/${code}`);
  await expect(recipient.getByText(/Ananya Rao shared 4 documents/)).toBeVisible({ timeout: 15000 });
  await expect(recipient.getByText("XXXX XXXX 4821").first()).toBeVisible();
  await expect(recipient.getByText("Hidden by the sender").first()).toBeVisible();
  await expect(recipient.getByText("Jayanagar")).toHaveCount(0);
  await recipient.screenshot({ path: "test-results/live-recipient.png", fullPage: true });

  await owner.getByRole("button", { name: "Done" }).click();
  await owner.goto(`${LIVE}/app/m/access`);
  await expect(owner.getByText("1 view").first()).toBeVisible({ timeout: 15000 });
  await owner.getByRole("button", { name: "Take back" }).first().click();
  await owner.getByRole("button", { name: "Take back access" }).click();
  await expect(recipient.getByText("The sender just took this link back")).toBeVisible({ timeout: 15000 });
  await recipient.screenshot({ path: "test-results/live-recipient-revoked.png" });
});

test("landing sign-up stores the person and returns their Founding Tester number", async function run({ page }) {
  await page.goto(`${LIVE}/`);
  await page.getByLabel("Name").fill("Automated Test");
  await page.getByLabel("Email").fill(`e2e-${Date.now()}@test.invalid`);
  await page.getByLabel("College").fill("Test College");
  await page.getByLabel("Year").selectOption("4th year");
  await page.getByRole("button", { name: "Join the beta" }).last().click();
  await expect(page.getByText(/Founding Tester #\d+/)).toBeVisible({ timeout: 15000 });
});

test("presenter /live page: audience scan increments the projector count; take back revokes", async function run({ browser }) {
  test.setTimeout(90_000);
  const projector = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await projector.goto(`${LIVE}/app/live`);
  const codeText = projector.getByText(/^[2-9A-Z]{4}-[2-9A-Z]{4}$/);
  await expect(codeText).toBeVisible({ timeout: 15000 });
  const code = ((await codeText.textContent()) ?? "").trim();
  const phone = await (await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true })).newPage();
  await phone.goto(`${LIVE}/app/s/${code}`);
  await expect(phone.getByText(/Ananya Rao shared 4 documents/)).toBeVisible({ timeout: 15000 });
  await expect(projector.getByText("time", { exact: true })).toBeVisible({ timeout: 10000 });
  await projector.screenshot({ path: "test-results/live-projector.png" });
  await projector.getByRole("button", { name: "Take back access" }).click();
  await expect(phone.getByText("The sender just took this link back")).toBeVisible({ timeout: 15000 });
});
