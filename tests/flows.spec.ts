import { test, expect, type Page } from "@playwright/test";

async function typePin(page: Page, pin: string) {
  for (const digit of pin) {
    await page.getByRole("button", { name: digit, exact: true }).click();
  }
}

test("onboarding: splash → welcome → sign-in → OTP → PIN → biometric → discovery → locker", async function run1({ page }) {
  await page.goto("/m");
  await expect(page.getByText("Student concept redesign")).toBeVisible();
  await page.waitForURL("**/m/welcome");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Get started" }).click();
  await page.getByLabel("Mobile number linked to your Aadhaar").fill("98450");
  await page.getByRole("button", { name: "Send code" }).click();
  await expect(page.getByRole("alert")).toContainText("10 digits");
  await page.getByLabel("Mobile number linked to your Aadhaar").fill("9845012468");
  await page.getByRole("button", { name: "Send code" }).click();
  await expect(page.getByText("Filled from your SMS")).toBeVisible();
  await page.getByRole("button", { name: "Verify" }).click();
  await typePin(page, "482915");
  await expect(page.getByText("Enter the PIN again")).toBeVisible();
  await typePin(page, "482915");
  await page.getByRole("button", { name: "Turn on" }).click();
  await expect(page.getByText(/We found \d+ documents issued to you/)).toBeVisible({ timeout: 5000 });
  await page.getByRole("button", { name: "Open my locker" }).click();
  await expect(page).toHaveURL(/\/m\/home$/);
  await expect(page.getByText("Pinned")).toBeVisible();
});

test("W2: Class XII — name mismatch → resolver → confirm → seal", async function run2({ page }) {
  await page.goto("/m/home");
  await page.getByRole("button", { name: "Get a document" }).first().click();
  await page.getByRole("button", { name: /Class XII marksheet/ }).click();
  await expect(page.getByRole("radio", { name: /KSEAB/ })).toHaveAttribute("aria-checked", "true");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "2023?" }).click();
  await page.getByLabel("Register number").fill("60441");
  await page.getByLabel("Register number").blur();
  await expect(page.getByRole("alert")).toContainText("exactly 6 digits");
  await page.getByLabel("Register number").fill("604417");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("checkbox").click();
  await page.getByRole("button", { name: "Get document" }).click();
  await expect(page.getByText("Found your record, but the name is written differently")).toBeVisible({ timeout: 6000 });
  await expect(page.getByText("ANANYA S RAO")).toBeVisible();
  await page.getByRole("button", { name: "Confirm with OTP" }).click();
  await expect(page.getByRole("button", { name: "Confirm and save" })).toBeEnabled({ timeout: 4000 });
  await page.getByRole("button", { name: "Confirm and save" }).click();
  await expect(page.getByText("Added to your locker")).toBeVisible();
  await page.getByRole("button", { name: "View document" }).click();
  await expect(page.getByText(/You confirmed it's you/)).toBeVisible();
});

test("W2 alt: wrong register number → plain-language 'no record' with next steps", async function run3({ page }) {
  await page.goto("/m/get?type=class12");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Year you passed").fill("2023");
  await page.getByLabel("Register number").fill("111111");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("checkbox").click();
  await page.getByRole("button", { name: "Get document" }).click();
  await expect(page.getByText("No record matches these details")).toBeVisible({ timeout: 6000 });
  await page.getByRole("button", { name: "Edit details" }).click();
  await expect(page.getByLabel("Register number")).toHaveValue("111111");
});

test("W1: Placement pack → masked Aadhaar → 7-day link → copy", async function run4({ page }) {
  await page.goto("/m/home");
  await page.getByRole("button", { name: "Share a pack" }).click();
  const sheet = page.getByTestId("share-sheet");
  await expect(sheet.getByRole("button", { name: /Placement pack/ })).toHaveAttribute("aria-pressed", "true");
  await expect(sheet.getByText("isn't in your locker yet")).toBeVisible();
  await sheet.getByRole("button", { name: /Continue · 4 selected/ }).click();
  await expect(sheet.getByRole("radio", { name: "Masked number" })).toHaveAttribute("aria-checked", "true");
  await expect(sheet.getByText("XXXX XXXX 4821")).toBeVisible();
  await sheet.getByRole("button", { name: "Continue" }).click();
  await expect(sheet.getByRole("button", { name: "7 days" })).toHaveAttribute("aria-pressed", "true");
  await sheet.getByRole("button", { name: "Create link" }).click();
  await expect(sheet.getByTestId("share-link")).toHaveText(/\/s\/[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/);
  await expect(sheet.getByText("Aadhaar masked")).toBeVisible();
  await sheet.getByRole("button", { name: "Copy link" }).click();
  await expect(page.getByText("Link copied")).toBeVisible();
  await sheet.getByRole("button", { name: "Done" }).click();
  await page.goto("/m/access");
});

test("Access: revoke with confirmation, then undo", async function run5({ page }) {
  await page.goto("/m/access");
  await page.getByRole("button", { name: "Take back" }).first().click();
  await page.getByRole("button", { name: "Take back access" }).click();
  await expect(page.getByText("Access taken back")).toBeVisible();
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(page.getByRole("button", { name: "Take back" }).first()).toBeVisible();
});

test("W3: Academic hub → copy APAAR ID", async function run6({ page }) {
  await page.goto("/m/academic");
  await expect(page.getByText("4521 8830 1176").first()).toBeVisible();
  await page.getByRole("button", { name: "Copy APAAR ID" }).click();
  await expect(page.getByText("APAAR ID copied")).toBeVisible();
  await expect(page.getByText("Which ID goes where?")).toBeVisible();
});

test("Search understands Hindi and everyday words, and offers what you can get", async function run7({ page }) {
  await page.goto("/m/search");
  await page.getByPlaceholder("Search, e.g. 12th, licence").fill("दसवीं");
  await expect(page.getByRole("option", { name: /Class X marksheet/ })).toBeVisible();
  await page.getByPlaceholder("Search, e.g. 12th, licence").fill("12th");
  await expect(page.getByText("You can get")).toBeVisible();
  await page.getByPlaceholder("Search, e.g. 12th, licence").fill("licence");
  await expect(page.getByRole("option", { name: /Driving licence/ })).toBeVisible();
  await page.getByPlaceholder("Search, e.g. 12th, licence").fill("placement");
  await expect(page.getByRole("option", { name: /Placement pack/ })).toBeVisible();
});

test("Language switch to Hindi changes the whole UI", async function run8({ page }) {
  await page.goto("/m/settings");
  await page.getByRole("radio", { name: "हिन्दी" }).click();
  await page.goto("/m/home");
  await expect(page.getByText("पिन किए गए")).toBeVisible();
  await page.goto("/m/settings");
  await page.getByRole("radio", { name: "English" }).click();
});
