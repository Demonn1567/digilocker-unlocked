// Converts the CSV that Google Forms exports (Responses → ⋮ → Download responses) into
// research/raw/survey.csv with the column IDs the analysis expects (Timestamp, Q1…Q15).
// Usage: node scripts/import-survey.mjs ~/Downloads/"Students & official documents….csv" [--after "2026/12/01 9:00:00 PM"] [--reason "…"]
// --after keeps only responses submitted after that time (Google's timestamp format); the excluded count
// and reason are written to research/synthesis/survey-cleaning.json and reported in the docs.
// It never edits, adds or removes answers: it only renames columns and reports what it found.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const input = process.argv[2];
function flag(name) {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : undefined;
}
const after = flag("--after");
const reason = flag("--reason") ?? "";

// "2026/12/01 9:12:01 PM GMT+5:30" → comparable epoch (all timestamps share the same zone).
function parseStamp(stamp) {
  const m = stamp.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2}) (\d{1,2}):(\d{2}):(\d{2}) (AM|PM)/);
  if (!m) return NaN;
  let hour = Number(m[4]) % 12;
  if (m[7] === "PM") hour += 12;
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), hour, Number(m[5]), Number(m[6]));
}
if (!input || !existsSync(input)) {
  console.error("Give the path of the CSV downloaded from Google Forms.");
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i += 1;
      row.push(field);
      if (row.some(hasContent)) rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  row.push(field);
  if (row.some(hasContent)) rows.push(row);
  return rows;
}

function hasContent(cell) {
  return cell.trim() !== "";
}

function quote(cell) {
  const s = cell ?? "";
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const text = readFileSync(input, "utf8").replace(new RegExp(`^${String.fromCharCode(0xfeff)}`), "");
const [header, ...body] = parseCsv(text);
const ids = ["Timestamp", ...Array.from({ length: 15 }, function id(_, i) { return `Q${i + 1}`; })];
const index = {};
header.forEach(function map(h, i) {
  const t = h.trim();
  if (t === "Timestamp") index.Timestamp = i;
  const m = t.match(/^Q(\d{1,2})\./);
  if (m) index[`Q${Number(m[1])}`] = i;
});
const missing = ids.filter(function absent(id) {
  return index[id] === undefined;
});
if (missing.length) {
  console.error(`Columns not found in the export: ${missing.join(", ")}. Was the form built with research/kit/google-form.gs?`);
  process.exit(1);
}

const cutoff = after ? parseStamp(after) : NaN;
if (after && Number.isNaN(cutoff)) {
  console.error(`Could not read --after "${after}". Use Google's format, e.g. "2026/12/01 9:00:00 PM".`);
  process.exit(1);
}
const kept = after
  ? body.filter(function recent(r) {
      return parseStamp((r[index.Timestamp] ?? "").trim()) > cutoff;
    })
  : body;
const excluded = body.length - kept.length;

const lines = [ids.join(",")];
for (const r of kept) {
  lines.push(
    ids
      .map(function cell(id) {
        return quote((r[index[id]] ?? "").trim());
      })
      .join(","),
  );
}
const out = join(process.cwd(), "research", "raw", "survey.csv");
writeFileSync(out, `${lines.join("\n")}\n`);
writeFileSync(
  join(process.cwd(), "research", "synthesis", "survey-cleaning.json"),
  `${JSON.stringify({ received: body.length, kept: kept.length, excluded, after: after ?? null, reason: excluded ? reason : "" }, null, 2)}\n`,
);

const never = kept.filter(function neverUsed(r) {
  return (r[index.Q2] ?? "").trim() === "Never";
}).length;
console.log(`survey: ${kept.length} of ${body.length} responses kept → ${out}${excluded ? ` (${excluded} excluded: ${reason})` : ""}`);
console.log(`  of which "Never used DigiLocker": ${never} (they skip Q4–Q12, by design)`);
if (kept.length < 40) console.log(`  note: target is ≥ 40; ${40 - kept.length} more to go.`);
console.log("Next: pnpm build:docs");
