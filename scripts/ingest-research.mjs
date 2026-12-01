// Turns raw research data into synthesis JSON used by the report, deck and written answers.
//   research/raw/survey.csv          → research/synthesis/survey.json
//   research/raw/interviews/I*.md    → research/synthesis/affinity.json
//   research/raw/sessions/*.json     → research/synthesis/metrics.json
//   research/raw/benchmark.csv       → research/synthesis/benchmark.json
// Files and folders starting with "_" (templates, the developer dry run) are always ignored.
// Nothing is invented: when a source is missing, the output says { available: false }.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RAW = join(process.cwd(), "research", "raw");
const OUT = join(process.cwd(), "research", "synthesis");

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

function toObjects(rows) {
  const [header = [], ...body] = rows;
  return body.map(function toObject(r) {
    const o = {};
    header.forEach(function assign(h, i) {
      o[h.trim()] = (r[i] ?? "").trim();
    });
    return o;
  });
}

function median(values) {
  if (values.length === 0) return null;
  const s = [...values].sort(function asc(a, b) {
    return a - b;
  });
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

function mean(values) {
  if (values.length === 0) return null;
  let sum = 0;
  for (const v of values) sum += v;
  return sum / values.length;
}

function round(value, digits = 1) {
  if (value === null || value === undefined || Number.isNaN(value)) return null;
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

// ─── Survey ─────────────────────────────────────────────────────────────────────────────
const SURVEY = {
  single: ["Q1", "Q2", "Q3", "Q4", "Q6", "Q9", "Q13"],
  multi: ["Q5", "Q11"],
  likert5: ["Q7", "Q8", "Q12"],
  scale10: ["Q14"],
  open: ["Q10", "Q15"],
};

function ingestSurvey() {
  const file = join(RAW, "survey.csv");
  if (!existsSync(file)) return { available: false, n: 0, reason: "research/raw/survey.csv not found" };
  const rows = toObjects(parseCsv(readFileSync(file, "utf8")));
  const result = { available: true, n: rows.length, questions: {} };
  for (const q of SURVEY.single) {
    const counts = {};
    for (const r of rows) if (r[q]) counts[r[q]] = (counts[r[q]] ?? 0) + 1;
    result.questions[q] = { type: "single", counts };
  }
  for (const q of SURVEY.multi) {
    const counts = {};
    let answered = 0;
    for (const r of rows) {
      if (!r[q]) continue;
      answered += 1;
      // Google Forms exports checkbox answers joined by ";" (CSV download) or ", " (Sheets export).
      const parts = r[q].includes(";") ? r[q].split(";") : r[q].split(/,\s+(?=[A-Z])/);
      for (const raw of parts) {
        const part = raw.trim();
        if (part) counts[part] = (counts[part] ?? 0) + 1;
      }
    }
    result.questions[q] = { type: "multi", counts, answered };
  }
  for (const q of [...SURVEY.likert5, ...SURVEY.scale10]) {
    // Skipped questions export as empty cells; Number("") is 0, so drop blanks before converting.
    const values = rows
      .filter(function answered(r) {
        return r[q] !== undefined && String(r[q]).trim() !== "";
      })
      .map(function value(r) {
        return Number(r[q]);
      })
      .filter(Number.isFinite);
    const max = SURVEY.scale10.includes(q) ? 10 : 5;
    const counts = {};
    for (let v = 1; v <= max; v += 1) counts[v] = 0;
    for (const v of values) counts[v] = (counts[v] ?? 0) + 1;
    result.questions[q] = { type: max === 10 ? "scale10" : "likert5", counts, mean: round(mean(values), 2), median: median(values), answered: values.length };
  }
  for (const q of SURVEY.open) {
    result.questions[q] = { type: "open", answers: rows.map(function text(r) { return r[q]; }).filter(Boolean) };
  }
  return result;
}

// ─── Interviews → affinity ────────────────────────────────────────────────────────────────
function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  const meta = {};
  if (!match) return meta;
  for (const line of match[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*([^#]*)/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  return meta;
}

function ingestInterviews() {
  const dir = join(RAW, "interviews");
  const files = existsSync(dir)
    ? readdirSync(dir).filter(function isNote(f) {
        return /^I\d+\.md$/.test(f);
      })
    : [];
  if (files.length === 0) return { available: false, participants: 0, reason: "No research/raw/interviews/I<n>.md files yet" };
  const themes = {};
  const hypotheses = {};
  const participants = [];
  for (const f of files) {
    const text = readFileSync(join(dir, f), "utf8");
    const meta = parseFrontmatter(text);
    const code = meta.participant || f.replace(".md", "");
    participants.push({ code, persona: meta.persona_fit ?? "", year: meta.year ?? "", board: meta.board_xii ?? "", rating: meta.rating_10 ? Number(meta.rating_10) : null });
    for (const line of text.split("\n")) {
      const m = line.match(/^- \[([^\]]+)\]\s*"(.+?)"\s*(?:\((.*?)\))?\s*$/);
      if (!m) continue;
      const [, theme, quote, tags = ""] = m;
      const t = (themes[theme] ??= { theme, participants: new Set(), quotes: [] });
      t.participants.add(code);
      t.quotes.push({ participant: code, text: quote });
      for (const tag of tags.match(/#H\d+-?/g) ?? []) {
        const id = tag.replace("#", "").replace("-", "");
        const against = tag.endsWith("-");
        const h = (hypotheses[id] ??= { for: new Set(), against: new Set(), quotes: [] });
        (against ? h.against : h.for).add(code);
        h.quotes.push({ participant: code, text: quote, against });
      }
    }
  }
  const themeList = Object.values(themes)
    .map(function serialise(t) {
      return { theme: t.theme, participants: [...t.participants], frequency: t.participants.size, quotes: t.quotes };
    })
    .sort(function byFrequency(a, b) {
      return b.frequency - a.frequency;
    });
  const hypothesisList = {};
  for (const [id, h] of Object.entries(hypotheses)) {
    const support = h.for.size;
    const contra = h.against.size;
    hypothesisList[id] = { support, contra, verdict: support >= Math.ceil(files.length / 2) && contra === 0 ? "validated" : support > contra ? "partly" : contra > 0 ? "rejected" : "untested", quotes: h.quotes };
  }
  return { available: true, participants: files.length, people: participants, themes: themeList, hypotheses: hypothesisList };
}

// ─── Sessions → metrics ───────────────────────────────────────────────────────────────────
function listSessionFiles(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name.startsWith("_")) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listSessionFiles(full));
    else if (name.endsWith(".json")) out.push(full);
  }
  return out;
}

function susScore(answers) {
  if (!Array.isArray(answers) || answers.length !== 10) return null;
  let sum = 0;
  answers.forEach(function add(v, i) {
    sum += i % 2 === 0 ? v - 1 : 5 - v;
  });
  return sum * 2.5;
}

function ingestSessions() {
  const files = listSessionFiles(join(RAW, "sessions"));
  if (files.length === 0) return { available: false, sessions: 0, reason: "No research/raw/sessions/*.json exports yet (the _dryrun folder is ignored)" };
  const sessions = [];
  for (const file of files) {
    const data = JSON.parse(readFileSync(file, "utf8"));
    for (const s of Array.isArray(data) ? data : [data]) if (s && Array.isArray(s.tasks)) sessions.push(s);
  }
  const rounds = {};
  for (const s of sessions) {
    const r = (rounds[s.round] ??= { round: s.round, participants: new Set(), tasks: {}, sus: [], taps: [] });
    r.participants.add(s.participant);
    const score = susScore(s.sus);
    if (score !== null) r.sus.push({ participant: s.participant, score });
    for (const t of s.tasks) {
      if (!t.endedAt) continue;
      const k = (r.tasks[t.taskId] ??= { attempts: 0, successes: 0, times: [], misclicks: [], seq: [] });
      k.attempts += 1;
      if (t.outcome === "success") {
        k.successes += 1;
        k.times.push((t.endedAt - t.startedAt) / 1000);
      }
      k.misclicks.push(t.misclicks ?? 0);
      if (t.seq) k.seq.push(t.seq);
      t.taps?.forEach(function addTap(tap, i) {
        r.taps.push({ task: t.taskId, participant: s.participant, path: tap.path, x: tap.x, y: tap.y, interactive: tap.interactive, first: i === 0 || t.taps[i - 1]?.path !== tap.path });
      });
    }
  }
  const out = {};
  for (const r of Object.values(rounds)) {
    const tasks = {};
    for (const [id, k] of Object.entries(r.tasks)) {
      tasks[id] = { attempts: k.attempts, successRate: round(k.successes / k.attempts, 3), medianTimeSec: round(median(k.times)), meanMisclicks: round(mean(k.misclicks)), meanSeq: round(mean(k.seq)) };
    }
    out[r.round] = { participants: [...r.participants], n: r.participants.size, tasks, sus: r.sus, meanSus: round(mean(r.sus.map(function value(x) { return x.score; }))), taps: r.taps };
  }
  return { available: true, sessions: sessions.length, rounds: out };
}

// ─── Benchmark ─────────────────────────────────────────────────────────────────────────────
function seconds(value) {
  if (!value) return null;
  const hms = value.match(/^(\d{1,2}):(\d{2}):(\d{2})$/);
  if (hms) return Number(hms[1]) * 3600 + Number(hms[2]) * 60 + Number(hms[3]);
  const t = Date.parse(value);
  return Number.isFinite(t) ? t / 1000 : null;
}

function ingestBenchmark() {
  const file = join(RAW, "benchmark.csv");
  if (!existsSync(file)) return { available: false, reason: "research/raw/benchmark.csv not found" };
  const rows = toObjects(parseCsv(readFileSync(file, "utf8")));
  const groups = {};
  for (const r of rows) {
    const key = `${r.task}|${r.app}`;
    const g = (groups[key] ??= { task: r.task, app: r.app, attempts: 0, successes: 0, times: [], seq: [] });
    g.attempts += 1;
    if (r.outcome === "success") {
      g.successes += 1;
      const start = seconds(r.start_iso);
      const end = seconds(r.end_iso);
      if (start !== null && end !== null) g.times.push(end - start);
    }
    if (r.seq) g.seq.push(Number(r.seq));
  }
  return {
    available: true,
    rows: rows.length,
    groups: Object.values(groups).map(function summarise(g) {
      return { task: g.task, app: g.app, attempts: g.attempts, successRate: round(g.successes / g.attempts, 3), medianTimeSec: round(median(g.times)), meanSeq: round(mean(g.seq)) };
    }),
  };
}

const survey = ingestSurvey();
const affinity = ingestInterviews();
const metrics = ingestSessions();
const benchmark = ingestBenchmark();
writeFileSync(join(OUT, "survey.json"), JSON.stringify(survey, null, 2));
writeFileSync(join(OUT, "affinity.json"), JSON.stringify(affinity, null, 2));
writeFileSync(join(OUT, "metrics.json"), JSON.stringify(metrics, null, 2));
writeFileSync(join(OUT, "benchmark.json"), JSON.stringify(benchmark, null, 2));
console.log(`survey: ${survey.available ? `${survey.n} responses` : "none"} · interviews: ${affinity.available ? affinity.participants : "none"} · sessions: ${metrics.available ? metrics.sessions : "none"} · benchmark: ${benchmark.available ? benchmark.rows : "none"}`);
