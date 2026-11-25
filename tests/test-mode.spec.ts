import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";

// Dry run of a full usability session with the developer as a stand-in participant.
// Output goes to research/raw/sessions/_dryrun/ which the analysis pipeline ignores: it proves
// the harness works, it is NOT research data.
test("dry run: test mode records tasks, SEQ, SUS and exports a session", async function run1({ page }) {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/test");
  await page.getByLabel("Participant code").fill("P99");
  await page.getByRole("checkbox", { name: /T2/ }).click();
  await page.getByRole("checkbox", { name: /T4/ }).click();
  await page.getByRole("button", { name: "Begin session" }).click();

  await page.getByRole("button", { name: "Start task" }).click();
  await page.locator("[data-screen-root]").getByRole("button", { name: "Share a pack" }).click();
  await page.getByTestId("share-sheet").getByRole("button", { name: /Continue · 4 selected/ }).click();
  await page.getByTestId("share-sheet").getByRole("button", { name: "Continue" }).click();
  await page.getByTestId("share-sheet").getByRole("button", { name: "Create link" }).click();
  await expect(page.getByText("✓ Task complete")).toBeVisible();
  await page.getByRole("button", { name: "6" }).first().click();

  await page.getByRole("button", { name: "Start task" }).click();
  await page.locator("[data-screen-root]").getByRole("link", { name: "Academic" }).click();
  await page.getByRole("button", { name: "Copy APAAR ID" }).click();
  await expect(page.getByText("✓ Task complete")).toBeVisible();
  await page.getByRole("button", { name: "7" }).first().click();

  const answers = [4, 2, 5, 1, 4, 2, 5, 1, 4, 2];
  const groups = page.getByRole("radiogroup");
  for (let i = 0; i < answers.length; i += 1) {
    await groups.nth(i).getByRole("radio", { name: String(answers[i]) }).click();
  }
  await page.getByRole("button", { name: "Save answers" }).click();
  await expect(page.getByText("SUS score:")).toContainText("85");

  const session = await page.evaluate(function read() {
    return localStorage.getItem("dlu.sessions");
  });
  const parsed = JSON.parse(session ?? "[]");
  const last = parsed[parsed.length - 1];
  expect(last.tasks).toHaveLength(2);
  expect(last.tasks[0].outcome).toBe("success");
  expect(last.tasks[0].taps.length).toBeGreaterThan(0);
  mkdirSync("research/raw/sessions/_dryrun", { recursive: true });
  writeFileSync("research/raw/sessions/_dryrun/dry-run-P99.json", JSON.stringify({ _note: "DRY RUN by the developer to verify the harness. Not research data. Excluded from all analysis.", ...last }, null, 2));

  await page.goto("/test/results");
  await expect(page.getByText(/sessions? on this device/)).toBeVisible();
  await page.waitForTimeout(1200);
  await page.screenshot({ path: "test-results/test-results-page.png", fullPage: true });
});
