// Downloads cloud data for analysis (team passcode required):
//   test sessions → research/raw/sessions/cloud/<round>-<participant>-<id>.json  (feeds the report)
//   beta sign-ups → research/raw/private/signups.csv (git-ignored; personal data never committed)
// Reads SUPABASE_URL / SUPABASE_ANON_KEY / TEAM_PASSCODE from env or .secrets/*.env.
import { createClient } from "@supabase/supabase-js";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
for (const file of ["public.env", "team.env"]) {
  const p = join(root, ".secrets", file);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const { SUPABASE_URL, SUPABASE_ANON_KEY, TEAM_PASSCODE } = process.env;
if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !TEAM_PASSCODE) {
  console.log("cloud pull skipped (set SUPABASE_URL, SUPABASE_ANON_KEY and TEAM_PASSCODE, or add .secrets/*.env)");
  process.exit(0);
}
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } });

const sessions = await db.rpc("team_sessions", { p_passcode: TEAM_PASSCODE });
if (sessions.error) throw new Error(`sessions: ${sessions.error.message}`);
const dir = join(root, "research", "raw", "sessions", "cloud");
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
let kept = 0;
for (const row of sessions.data) {
  // Pilot rounds are rehearsals and automated checks; only real rounds feed the analysis.
  if (row.round === "Pilot") continue;
  writeFileSync(join(dir, `${row.round}-${row.participant}-${row.id.replace(/[^\w-]/g, "")}.json`), JSON.stringify(row.payload, null, 2));
  kept += 1;
}

const signups = await db.rpc("team_signups", { p_passcode: TEAM_PASSCODE });
if (signups.error) throw new Error(`signups: ${signups.error.message}`);
const real = signups.data.filter(function notTest(s) {
  return !s.email.endsWith("@test.invalid");
});
const priv = join(root, "research", "raw", "private");
mkdirSync(priv, { recursive: true });
function cell(v) {
  return `"${String(v ?? "").replace(/"/g, '""')}"`;
}
const header = "position,created_at,name,email,college,year,frustration,utm_source,utm_medium,utm_campaign,utm_content";
const rows = real.map(function row(s, i) {
  return [i + 1, s.created_at, s.name, s.email, s.college, s.year, s.frustration, s.utm_source, s.utm_medium, s.utm_campaign, s.utm_content].map(cell).join(",");
});
writeFileSync(join(priv, "signups.csv"), [header, ...rows].join("\n"));
// Aggregate, non-personal sign-up stats can be committed and used in the report (M10/M11).
const bySource = {};
for (const s of real) bySource[s.utm_source || "direct"] = (bySource[s.utm_source || "direct"] ?? 0) + 1;
writeFileSync(join(root, "research", "synthesis", "signups-summary.json"), JSON.stringify({ total: real.length, bySource, pulledAt: new Date().toISOString() }, null, 2));
console.log(`cloud pull: ${kept} test sessions (Pilot excluded), ${real.length} sign-ups (test rows excluded)`);
