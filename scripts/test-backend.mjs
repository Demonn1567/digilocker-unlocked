// End-to-end backend tests (functions + security). Runs against local or cloud Supabase:
//   SUPABASE_URL=… SUPABASE_ANON_KEY=… TEAM_PASSCODE=… node scripts/test-backend.mjs
// Creates clearly-labelled test rows (emails @test.invalid, participant P999, round Pilot).
import { createClient } from "@supabase/supabase-js";

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_ANON_KEY;
const PASS = process.env.TEAM_PASSCODE;
if (!URL_ || !KEY) throw new Error("SUPABASE_URL and SUPABASE_ANON_KEY are required");

let failed = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "✓" : "✗"} ${name}${ok ? "" : `  ${detail}`}`);
  if (!ok) failed += 1;
}

function fresh() {
  return createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });
}

function code() {
  const a = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  let c = "";
  for (let i = 0; i < 8; i += 1) {
    c += a[Math.floor(Math.random() * a.length)];
    if (i === 3) c += "-";
  }
  return c;
}

const anon = fresh();

// ── Sign-ups ────────────────────────────────────────────────────────────────────────────
const email = `test-${Date.now()}@test.invalid`;
const j1 = await anon.rpc("join_beta", { p_name: "Test Student", p_email: email, p_college: "Test College", p_year: "4th year", p_frustration: "automated test", p_utm: { utm_source: "test" } });
check("join_beta returns a position", !j1.error && j1.data?.position > 0, JSON.stringify(j1.error));
const j2 = await anon.rpc("join_beta", { p_name: "Test Student", p_email: email.toUpperCase(), p_college: "Test College", p_year: "4th year" });
check("re-joining (any case) returns the same position, no duplicate", j2.data?.existing === true && j2.data?.position === j1.data?.position, JSON.stringify(j2));
const bad = await anon.rpc("join_beta", { p_name: "X", p_email: "not-an-email", p_college: "C", p_year: "1" });
check("invalid sign-up is rejected", Boolean(bad.error));
const count = await anon.rpc("beta_count");
check("beta_count is public", typeof count.data === "number" && count.data >= 1, JSON.stringify(count.error));
const leak = await anon.from("signups").select("*");
check("public cannot read sign-ups", Boolean(leak.error) || (leak.data ?? []).length === 0, `${leak.data?.length} rows visible`);

// ── Shares ──────────────────────────────────────────────────────────────────────────────
const owner = fresh();
const other = fresh();
const s1 = await owner.auth.signInAnonymously();
const s2 = await other.auth.signInAnonymously();
check("anonymous sign-in works", !s1.error && !s2.error, JSON.stringify(s1.error ?? s2.error));
const c1 = code();
const payload = { profile: "ananya", docIds: ["aadhaar", "pan"], reveal: { aadhaar: "masked" }, hidden: { aadhaar: ["address"] } };
const cr = await owner.rpc("create_share", { p_code: c1, p_purpose: "Placement background verification", p_recipient: "Test HR", p_expires_at: new Date(Date.now() + 3600e3).toISOString(), p_payload: payload });
check("create_share", !cr.error, JSON.stringify(cr.error));
const forged = await owner.rpc("create_share", { p_code: code(), p_purpose: "x x", p_recipient: "Test HR", p_expires_at: new Date(Date.now() + 3600e3).toISOString(), p_payload: { profile: "evil", docIds: ["<script>"], html: "<h1>fake</h1>" } });
check("forged share content is rejected", Boolean(forged.error));
const longExpiry = await owner.rpc("create_share", { p_code: code(), p_purpose: "Too long", p_recipient: "Test HR", p_expires_at: new Date(Date.now() + 90 * 864e5).toISOString(), p_payload: payload });
check("expiry over 31 days is rejected", Boolean(longExpiry.error));
const anonCreate = await anon.rpc("create_share", { p_code: code(), p_purpose: "Anon", p_recipient: "", p_expires_at: new Date(Date.now() + 3600e3).toISOString(), p_payload: payload });
check("signed-out clients cannot create shares", Boolean(anonCreate.error));

const o1 = await anon.rpc("open_share", { p_code: c1 });
check("recipient can open a valid link", o1.data?.status === "ok" && o1.data?.views === 1, JSON.stringify(o1));
await anon.rpc("open_share", { p_code: c1.toLowerCase() });
const mine = await owner.from("shares").select("code, views");
check("owner sees live view count (2)", mine.data?.find(function byCode(r) { return r.code === c1; })?.views === 2, JSON.stringify(mine));
const theirs = await other.from("shares").select("code").eq("code", c1);
check("other devices cannot read someone else's share", (theirs.data ?? []).length === 0);
const hijack = await other.rpc("set_share_revoked", { p_code: c1, p_revoked: true });
check("another device cannot revoke it", Boolean(hijack.error));
const rv = await owner.rpc("set_share_revoked", { p_code: c1, p_revoked: true });
check("owner can take it back", !rv.error, JSON.stringify(rv.error));
const st = await anon.rpc("share_status", { p_code: c1 });
check("status reports revoked (open pages flip within seconds)", st.data?.status === "revoked", JSON.stringify(st));
const o2 = await anon.rpc("open_share", { p_code: c1 });
check("revoked link no longer opens", o2.data?.status === "revoked");
await owner.rpc("set_share_revoked", { p_code: c1, p_revoked: false });
const o3 = await anon.rpc("open_share", { p_code: c1 });
check("undo restores the link", o3.data?.status === "ok");
const nf = await anon.rpc("open_share", { p_code: "ZZZZ-ZZZZ" });
check("unknown code → not_found", nf.data?.status === "not_found");

// ── Sessions ────────────────────────────────────────────────────────────────────────────
const sid = `Pilot-P999-${Date.now()}`;
const ss = await anon.rpc("submit_session", { p_id: sid, p_round: "Pilot", p_participant: "P999", p_payload: { id: sid, test: true, tasks: [] } });
check("test session upload", !ss.error, JSON.stringify(ss.error));
const badP = await anon.rpc("submit_session", { p_id: "x", p_round: "Pilot", p_participant: "Rahul", p_payload: {} });
check("names are refused as participant codes", Boolean(badP.error));
const readS = await anon.from("sessions").select("*");
check("public cannot read sessions", Boolean(readS.error) || (readS.data ?? []).length === 0);
const wrong = await anon.rpc("team_sessions", { p_passcode: "wrong-passcode" });
check("wrong team passcode is refused", Boolean(wrong.error));
if (PASS) {
  const team = await anon.rpc("team_sessions", { p_passcode: PASS });
  check("team passcode reads sessions", Array.isArray(team.data) && team.data.some(function bySid(r) { return r.id === sid; }), JSON.stringify(team.error));
  const ts = await anon.rpc("team_signups", { p_passcode: PASS });
  check("team passcode reads sign-ups", Array.isArray(ts.data) && ts.data.some(function byEmail(r) { return r.email === email.toLowerCase(); }), JSON.stringify(ts.error));
}

console.log(failed ? `\n${failed} FAILED` : "\nall backend checks passed");
process.exitCode = failed ? 1 : 0;
