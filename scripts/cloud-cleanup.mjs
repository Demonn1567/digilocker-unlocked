// Removes rows created by automated tests (never real data): sign-ups @test.invalid, Pilot P999
// sessions, and shares created by the test suites. Uses the secret key from .secrets/service.env.
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

for (const file of ["public.env", "service.env"]) {
  const p = join(process.cwd(), ".secrets", file);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split("\n")) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const a = await admin.from("signups").delete().like("email", "%@test.invalid").select("id");
const b = await admin.from("sessions").delete().eq("participant", "P999").select("id");
const c = await admin.from("shares").delete().eq("recipient", "Test HR").select("code");
for (const r of [a, b, c]) if (r.error) throw new Error(r.error.message);
console.log(`cleaned: ${a.data.length} test sign-ups, ${b.data.length} test sessions, ${c.data.length} test shares`);
