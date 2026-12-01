// Converts the CSV that Google Forms exports (Responses → ⋮ → Download responses) into
// research/raw/survey.csv with the column IDs the analysis expects (Timestamp, Q1…Q15).
// Usage: node scripts/import-survey.mjs ~/Downloads/"Students & official documents….csv"
// It never edits, adds or removes answers: it only renames columns and reports what it found.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const input = process.argv[2];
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

const lines = [ids.join(",")];
for (const r of body) {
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

const never = body.filter(function neverUsed(r) {
  return (r[index.Q2] ?? "").trim() === "Never";
}).length;
console.log(`survey: ${body.length} responses → ${out}`);
console.log(`  of which "Never used DigiLocker": ${never} (they skip Q4–Q12, by design)`);
if (body.length < 40) console.log(`  note: target is ≥ 40; ${40 - body.length} more to go.`);
console.log("Next: pnpm build:docs");
