// Records the happy-path demo (Milestone 9) at 1920×1080 and converts it to H.264 MP4.
// Needs: prototype dev server (5173) and docs server (5175). Output: deliverables/Final/demo.mp4
//   node scripts/record-demo.mjs
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROTO = process.env.BASE_URL ?? "http://localhost:5173";
const DOCS = process.env.DOCS_URL ?? "http://localhost:5175";
const OUT = join(process.cwd(), "deliverables", "Final");
const RAW = join(OUT, ".raw-video");
rmSync(RAW, { recursive: true, force: true });
mkdirSync(RAW, { recursive: true });

const chapters = [];
let clockStart = 0;

// Visible cursor, tap ripple and a chapter caption, injected into every page.
const OVERLAY = `
document.addEventListener('DOMContentLoaded', () => {
  if (window.__demoOverlay) return; window.__demoOverlay = true;
  const style = document.createElement('style');
  style.textContent = \`
    #demo-cursor{position:fixed;z-index:2147483647;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:rgba(20,26,43,.28);border:2px solid rgba(255,255,255,.9);box-shadow:0 2px 8px rgba(0,0,0,.25);pointer-events:none;transition:transform .12s}
    .demo-ripple{position:fixed;z-index:2147483646;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:3px solid #2a43a9;pointer-events:none;animation:demo-r .55s ease-out forwards}
    @keyframes demo-r{from{transform:scale(.3);opacity:.9}to{transform:scale(1.4);opacity:0}}
    #demo-caption{position:fixed;z-index:2147483645;left:96px;top:50%;transform:translateY(-50%);width:440px;font-family:'Geist Variable',system-ui,sans-serif;color:#141a2b;pointer-events:none;transition:opacity .4s}
    #demo-caption .k{font:600 18px 'Geist Mono Variable',monospace;letter-spacing:.14em;text-transform:uppercase;color:#2a43a9}
    #demo-caption .t{margin-top:12px;font-size:44px;line-height:1.05;font-weight:600;letter-spacing:-.03em}
    #demo-caption .s{margin-top:16px;font-size:22px;line-height:1.4;color:#414854}
  \`;
  document.documentElement.appendChild(style);
  const c = document.createElement('div'); c.id = 'demo-cursor'; document.documentElement.appendChild(c);
  window.addEventListener('mousemove', e => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true);
  window.addEventListener('mousedown', e => { c.style.transform = 'scale(.8)'; const r = document.createElement('div'); r.className = 'demo-ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; document.documentElement.appendChild(r); setTimeout(() => r.remove(), 600); }, true);
  window.addEventListener('mouseup', () => { c.style.transform = ''; }, true);
});
`;

async function caption(page, kicker, title, sub = "") {
  chapters.push({ at: (Date.now() - clockStart) / 1000, kicker, title });
  await page.evaluate(
    function show([k, t, s]) {
      let el = document.getElementById("demo-caption");
      if (!el) {
        el = document.createElement("div");
        el.id = "demo-caption";
        document.documentElement.appendChild(el);
      }
      el.innerHTML = `<div class="k">${k}</div><div class="t">${t}</div>${s ? `<div class="s">${s}</div>` : ""}`;
    },
    [kicker, title, sub],
  );
}

async function pause(page, ms) {
  await page.waitForTimeout(ms);
}

async function tap(page, locator, wait = 900) {
  const target = locator.first();
  await target.scrollIntoViewIfNeeded();
  const box = await target.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 18 });
    await pause(page, 220);
  }
  await target.click();
  await pause(page, wait);
}

async function type(page, locator, text, delay = 110) {
  await tap(page, locator, 200);
  await locator.first().pressSequentially(text, { delay });
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, recordVideo: { dir: RAW, size: { width: 1920, height: 1080 } } });
await context.addInitScript(OVERLAY);
await context.addInitScript(function reset() {
  try {
    localStorage.setItem("dlu.lang", "en");
    localStorage.setItem("dlu.theme", "light");
  } catch {
    // ignore
  }
});
const page = await context.newPage();
clockStart = Date.now();

// ── Intro: the problem ────────────────────────────────────────────────────────────────
await page.goto(`${DOCS}/deck`, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "body{background:#141a2b!important}.slide{margin:0!important;box-shadow:none!important}" });
async function slide(n, ms) {
  await page.evaluate(function to(i) {
    document.querySelectorAll(".slide")[i - 1].scrollIntoView();
  }, n);
  await pause(page, ms);
}
chapters.push({ at: 0, kicker: "Intro", title: "Title" });
await slide(1, 4500);
chapters.push({ at: (Date.now() - clockStart) / 1000, kicker: "Intro", title: "The problem" });
await slide(2, 9000);
await slide(4, 6500);

// ── Onboarding, first use, sign-in ────────────────────────────────────────────────────
await page.goto(`${PROTO}/m`, { waitUntil: "networkidle" });
await caption(page, "Onboarding", "First use, in under a minute", "Sign in with mobile or Aadhaar, set a PIN, and see what's already yours.");
await pause(page, 2600);
await page.waitForURL("**/m/welcome");
await pause(page, 1600);
await tap(page, page.getByRole("button", { name: "Next" }), 1600);
await tap(page, page.getByRole("button", { name: "Next" }), 1600);
await tap(page, page.getByRole("button", { name: "Get started" }), 900);
await type(page, page.getByLabel("Mobile number linked to your Aadhaar"), "9845012468", 90);
await pause(page, 600);
await tap(page, page.getByRole("button", { name: "Send code" }), 2400);
await tap(page, page.getByRole("button", { name: "Verify" }), 900);
for (const pass of [0, 1]) {
  for (const d of "482915") {
    await tap(page, page.getByRole("button", { name: d, exact: true }), 140);
  }
  await pause(page, pass === 0 ? 700 : 900);
}
await tap(page, page.getByRole("button", { name: "Turn on" }), 900);
await caption(page, "First use", "“We found 8 documents issued to you”", "No empty locker: documents issuers already sent appear automatically.");
await pause(page, 3800);
await tap(page, page.getByRole("button", { name: "Open my locker" }), 2200);
await caption(page, "Find", "Issued or uploaded, at a glance", "Issuer-sent documents carry the fine-line seal. Uploads never do.");
await pause(page, 2500);
await page.mouse.wheel(0, 420);
await pause(page, 1800);
await page.mouse.wheel(0, -420);
await pause(page, 1000);

// ── W1: share with control ─────────────────────────────────────────────────────────────
await caption(page, "W1 · Share with control", "Recruiter needs your documents tonight", "One pack. Aadhaar masked. Seven days. Take it back anytime.");
await tap(page, page.getByRole("button", { name: "Share a pack" }), 1800);
await tap(page, page.getByRole("button", { name: /Continue · 4 selected/ }), 2200);
await tap(page, page.getByRole("button", { name: "Continue" }), 2000);
await tap(page, page.getByRole("button", { name: "Create link" }), 2600);
await page.getByText("Live link").waitFor({ timeout: 15000 }).catch(function offline() {});
const shareCode = ((await page.getByTestId("share-link").textContent()) ?? "").trim().slice(-9);
await tap(page, page.getByRole("button", { name: "Copy link" }), 1800);
await tap(page, page.getByRole("button", { name: "Done" }), 800);

// What the recruiter sees, on their own device.
await page.goto(`${PROTO}/s/${shareCode}`, { waitUntil: "networkidle" });
await caption(page, "W1 · On the recruiter's phone", "Only what you chose to show", "Aadhaar masked, date of birth and address hidden, expiry counting down.");
await pause(page, 3200);
await page.mouse.move(960, 600);
await page.mouse.wheel(0, 520);
await pause(page, 2600);

// ── W2: get what's missing ─────────────────────────────────────────────────────────────
await caption(page, "W2 · Get what's missing", "Class XII isn't in DigiLocker", "Everyday words, a suggested board, the exact format, and a real explanation when it fails.");
await page.goto(`${PROTO}/m/search`, { waitUntil: "networkidle" });
await pause(page, 800);
await type(page, page.getByRole("combobox"), "12th", 160);
await pause(page, 1400);
await tap(page, page.getByRole("option", { name: /Class XII marksheet/ }), 1800);
await tap(page, page.getByRole("button", { name: "Continue" }), 1200);
await tap(page, page.getByRole("button", { name: "2023?" }), 900);
await type(page, page.getByLabel("Register number"), "60441", 140);
await page.getByLabel("Register number").blur();
await pause(page, 1800);
await type(page, page.getByLabel("Register number"), "7", 140);
await pause(page, 800);
await tap(page, page.getByRole("button", { name: "Continue" }), 1200);
await tap(page, page.getByRole("checkbox"), 700);
await tap(page, page.getByRole("button", { name: "Get document" }), 2600);
await page.getByText("ANANYA S RAO").waitFor();
await caption(page, "W2 · Mismatch resolver", "“Record not found” becomes a next step", "What happened, why, and what to do: ranked.");
await pause(page, 3500);
await page.mouse.move(960, 600);
await page.mouse.wheel(0, 380);
await pause(page, 2600);
await tap(page, page.getByRole("button", { name: "Confirm with OTP" }), 2200);
await tap(page, page.getByRole("button", { name: "Confirm and save" }), 3000);
await tap(page, page.getByRole("button", { name: "View document" }), 2600);

// ── W3: APAAR ──────────────────────────────────────────────────────────────────────────
await caption(page, "W3 · Find & show", "Your college asks for your APAAR ID", "One tap to copy, with a plain answer to “which ID goes where?”");
await page.goto(`${PROTO}/m/home`, { waitUntil: "networkidle" });
await pause(page, 900);
await tap(page, page.getByRole("link", { name: "Academic" }), 1600);
await tap(page, page.getByRole("button", { name: "Copy APAAR ID" }), 2000);
await page.mouse.move(960, 600);
await page.mouse.wheel(0, 520);
await pause(page, 2600);

// ── Control: take it back ─────────────────────────────────────────────────────────────
await caption(page, "Control", "Take it back, anytime", "Every link with its views and time left. Revoke, with undo.");
await tap(page, page.getByRole("link", { name: "Access" }), 1600);
await tap(page, page.getByRole("button", { name: "Take back" }), 1600);
await tap(page, page.getByRole("button", { name: "Take back access" }), 1600);
await page.goto(`${PROTO}/s/${shareCode}`, { waitUntil: "networkidle" });
await caption(page, "Control", "Their link stops working, everywhere", "Even a page that is already open switches to this within seconds.");
await pause(page, 3400);

// ── Hindi ──────────────────────────────────────────────────────────────────────────────
await caption(page, "हिन्दी", "Every screen, in English or Hindi", "Written the way people speak, not translated word for word.");
await page.goto(`${PROTO}/m/settings`, { waitUntil: "networkidle" });
await tap(page, page.getByRole("radio", { name: "हिन्दी" }), 900);
await page.goto(`${PROTO}/m/home`, { waitUntil: "networkidle" });
await pause(page, 3200);
await page.evaluate(function english() {
  localStorage.setItem("dlu.lang", "en");
});

// ── Desktop web ────────────────────────────────────────────────────────────────────────
await page.goto(`${PROTO}/d/doc/class10`, { waitUntil: "networkidle" });
await page.evaluate(function hide() {
  const el = document.getElementById("demo-caption");
  if (el) el.style.opacity = "0";
});
chapters.push({ at: (Date.now() - clockStart) / 1000, kicker: "Desktop", title: "Web for portal uploads" });
await pause(page, 3800);
await tap(page, page.getByRole("button", { name: "Share" }).first(), 2600);
await page.keyboard.press("Escape");
await pause(page, 900);

// ── Close ──────────────────────────────────────────────────────────────────────────────
await page.goto(`${DOCS}/deck`, { waitUntil: "networkidle" });
await page.addStyleTag({ content: "body{background:#141a2b!important}.slide{margin:0!important;box-shadow:none!important}" });
chapters.push({ at: (Date.now() - clockStart) / 1000, kicker: "Close", title: "Thank you" });
const total = await page.evaluate(function count() {
  return document.querySelectorAll(".slide").length;
});
await slide(total, 5000);

const duration = (Date.now() - clockStart) / 1000;
await context.close();
await browser.close();

const webm = readdirSync(RAW).find(function isWebm(f) {
  return f.endsWith(".webm");
});
renameSync(join(RAW, webm), join(RAW, "demo.webm"));
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(RAW, "demo.webm"), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-r", "30", join(OUT, "demo.mp4")]);
rmSync(RAW, { recursive: true, force: true });
writeFileSync(join(OUT, "demo-chapters.json"), JSON.stringify({ durationSec: Math.round(duration), chapters }, null, 2));
console.log(`demo.mp4 written · ${Math.round(duration)} s · ${chapters.length} chapters`);
