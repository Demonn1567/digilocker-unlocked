// One command after the team adds research data:
//   pnpm build:docs          → ingest research, regenerate written answers, report PDF + deck PDF/PNGs
//   pnpm build:docs --full   → also re-capture prototype screens, wireframe exports and the demo video
import { spawn, execSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const full = process.argv.includes("--full");
const servers = [];

function run(cmd) {
  console.log(`\n▸ ${cmd}`);
  execSync(cmd, { cwd: root, stdio: "inherit" });
}

async function up(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function ensure(app, port) {
  const url = `http://localhost:${port}/`;
  if (await up(url)) return;
  console.log(`starting ${app} on ${port}`);
  const child = spawn("npx", ["vite", "--port", String(port), "--strictPort"], { cwd: join(root, "apps", app), stdio: "ignore" });
  servers.push(child);
  for (let i = 0; i < 60; i += 1) {
    if (await up(url)) return;
    await new Promise(function wait(r) {
      setTimeout(r, 500);
    });
  }
  throw new Error(`${app} did not start`);
}

try {
  run("node scripts/pull-cloud.mjs");
  run("node scripts/ingest-research.mjs");
  run("node packages/design-tokens/scripts/build-tokens.mjs > /dev/null");
  await ensure("prototype", 5173);
  await ensure("landing", 5174);
  await ensure("docs", 5175);
  if (full) {
    run("node scripts/export-wireframes.mjs");
    run("node scripts/capture-screens.mjs");
  }
  run("node scripts/sync-doc-assets.mjs");
  if (full) run("node scripts/record-demo.mjs");
  run("node scripts/generate-written.mjs");
  run("node scripts/render-docs.mjs");
  console.log("\n✓ docs rebuilt: deliverables/Report, deliverables/Presentation, deliverables/Written Answers");
} finally {
  for (const s of servers) s.kill();
}
