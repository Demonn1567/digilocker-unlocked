import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

// Download → JSON / XML: real files, valid syntax, and nothing hidden in the app leaks into the file.
for (const format of ["JSON data", "XML data"] as const) {
  test(`exports a document as ${format}`, async function run({ page }) {
    await page.goto("/m/doc/aadhaar");
    await page.getByRole("button", { name: "Download" }).click();
    const sheet = page.getByTestId("download-sheet");
    await expect(sheet.getByText("PDF", { exact: true })).toBeVisible();
    const [download] = await Promise.all([page.waitForEvent("download"), sheet.getByRole("button", { name: new RegExp(format) }).click()]);
    const file = await download.path();
    const text = readFileSync(file, "utf8");
    const fullId = await page.evaluate(async function full() {
      const mod = await import("/src/data/profiles.ts");
      return (mod.profiles.ananya.docs as { id: string; idFull: string }[]).find(function a(d) {
        return d.id === "aadhaar";
      })?.idFull;
    });
    expect(fullId, "fixture has a full ID").toBeTruthy();
    expect(text.replace(/\s/g, "")).not.toContain(String(fullId).replace(/\s/g, ""));
    if (format === "JSON data") {
      expect(download.suggestedFilename()).toMatch(/^aadhaar-\d{4}-\d{2}-\d{2}\.json$/);
      const data = JSON.parse(text) as { format: string; document: { identifier: { masked: boolean }; verification: { status: string } } };
      expect(data.format).toBe("dlu-document/1");
      expect(data.document.identifier.masked).toBe(true);
      expect(data.document.verification.status).toBe("issuer-verified");
    } else {
      expect(download.suggestedFilename()).toMatch(/^aadhaar-\d{4}-\d{2}-\d{2}\.xml$/);
      const ok = await page.evaluate(function parse(xml) {
        const doc = new DOMParser().parseFromString(xml, "application/xml");
        return doc.getElementsByTagName("parsererror").length === 0 && doc.documentElement.tagName === "Document";
      }, text);
      expect(ok, "well-formed XML").toBe(true);
    }
  });
}
