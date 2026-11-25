import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function audit(page: Page, label: string) {
  await page.waitForTimeout(700);
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  const bad = result.violations.filter(function isBad(v) {
    return v.impact === "serious" || v.impact === "critical";
  });
  for (const v of bad) console.log(`${label}: [${v.impact}] ${v.id} ${v.nodes[0]?.target.join(" ")}`);
  expect(bad, label).toHaveLength(0);
}

test("interactive states have no serious accessibility violations", async function run({ page }) {
  await page.goto("/m/home");
  await page.getByRole("button", { name: "Share a pack" }).click();
  await page.waitForTimeout(500);
  await audit(page, "share step 1");
  await page.getByRole("button", { name: /Continue · 4 selected/ }).click();
  await audit(page, "share step 2");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Create link" }).click();
  await page.waitForTimeout(500);
  await audit(page, "share result");

  await page.goto("/m/get?type=class12");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Register number").fill("60441");
  await page.getByLabel("Register number").blur();
  await audit(page, "get error");
  await page.getByRole("button", { name: "2023?" }).click();
  await page.getByLabel("Register number").fill("604417");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("checkbox").click();
  await page.getByRole("button", { name: "Get document" }).click();
  await page.getByText("ANANYA S RAO").waitFor();
  await audit(page, "resolver");

  await page.goto("/m/access");
  await page.getByRole("button", { name: "Take back" }).first().click();
  await page.waitForTimeout(500);
  await audit(page, "revoke confirm");

  await page.goto("/m/settings");
  await page.getByRole("button", { name: "Lock now" }).click();
  await audit(page, "lock");
});
