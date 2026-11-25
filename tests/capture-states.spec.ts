import { test, expect } from "@playwright/test";
const out = process.env.SHOT_DIR ?? "test-results/states";

test("capture interactive states", async function run1({ page }) {
  await page.goto("/m/home");
  await page.getByRole("button", { name: "Share a pack" }).click();
  const sheet = page.getByTestId("share-sheet");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/share-1.png` });
  await sheet.getByRole("button", { name: /Continue · 4 selected/ }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/share-2.png` });
  await sheet.getByRole("button", { name: "Continue" }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/share-3.png` });
  await sheet.getByRole("button", { name: "Create link" }).click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/share-4.png` });

  await page.goto("/m/get?type=class12");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Register number").fill("60441");
  await page.getByLabel("Register number").blur();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/get-3-error.png` });
  await page.getByRole("button", { name: "2023?" }).click();
  await page.getByLabel("Register number").fill("604417");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("checkbox").click();
  await page.screenshot({ path: `${out}/get-4.png` });
  await page.getByRole("button", { name: "Get document" }).click();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/get-fetching.png` });
  await expect(page.getByText("ANANYA S RAO")).toBeVisible({ timeout: 6000 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/resolver.png`, fullPage: false });
  await page.getByRole("button", { name: "Confirm with OTP" }).click();
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${out}/resolver-otp.png` });
  await page.getByRole("button", { name: "Confirm and save" }).click();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${out}/get-success.png` });

  await page.goto("/m/doc/aadhaar");
  await page.getByRole("button", { name: "Show QR" }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/doc-qr.png` });

  await page.goto("/m/access");
  await page.getByRole("button", { name: "Take back" }).first().click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/revoke-confirm.png` });

  await page.goto("/m/settings");
  await page.getByRole("radio", { name: "हिन्दी" }).click();
  await page.goto("/m/home");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/home-hi.png` });
  await page.goto("/m/get?type=class12");
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/get-hi.png` });
  await page.goto("/m/settings");
  await page.getByRole("radio", { name: "English" }).click();
  await page.getByRole("radio", { name: "Dark" }).click();
  await page.goto("/m/home");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/home-dark.png` });
});
