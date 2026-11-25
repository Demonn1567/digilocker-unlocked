// Everything the report and deck say about research comes from these files. When the team adds
// raw data and runs `pnpm build:docs`, the synthesis JSON changes and every page updates.
import assumptions from "@research/synthesis/assumptions.json";
import personas from "@research/synthesis/personas.json";
import heuristics from "@research/synthesis/heuristics.json";
import traceability from "@research/synthesis/traceability.json";
import changelog from "@research/synthesis/changelog-draft2.json";
import surveyJson from "@research/synthesis/survey.json";
import affinityJson from "@research/synthesis/affinity.json";
import metricsJson from "@research/synthesis/metrics.json";
import benchmarkJson from "@research/synthesis/benchmark.json";
import team from "./team.json";
import sourcesMd from "@repo-docs/SOURCES.md?raw";
import { contrast, tokens } from "@dlu/design-tokens";

// Synthesis files change shape as data arrives, so they are typed by contract, not inference.
export interface SurveyData {
  available: boolean;
  n?: number;
  questions?: Record<string, { type: string; counts?: Record<string, number>; mean?: number | null; median?: number | null; answered?: number; answers?: string[] }>;
}
export interface AffinityData {
  available: boolean;
  participants?: number;
  themes?: { theme: string; frequency: number; participants: string[]; quotes: { participant: string; text: string }[] }[];
  hypotheses?: Record<string, { support: number; contra: number; verdict: string; quotes: { participant: string; text: string; against: boolean }[] }>;
}
export interface TaskMetrics {
  attempts: number;
  successRate: number;
  medianTimeSec: number | null;
  meanMisclicks: number | null;
  meanSeq: number | null;
}
export interface RoundMetrics {
  participants: string[];
  n: number;
  tasks: Record<string, TaskMetrics>;
  sus: { participant: string; score: number }[];
  meanSus: number | null;
  taps: { task: string; participant: string; path: string; x: number; y: number; interactive: boolean; first: boolean }[];
}
export interface MetricsData {
  available: boolean;
  sessions?: number;
  rounds?: Record<string, RoundMetrics>;
}
export interface BenchmarkData {
  available: boolean;
  rows?: number;
  groups?: { task: string; app: string; attempts: number; successRate: number; medianTimeSec: number | null; meanSeq: number | null }[];
}

const survey = surveyJson as unknown as SurveyData;
const affinity = affinityJson as unknown as AffinityData;
const metrics = metricsJson as unknown as MetricsData;
const benchmark = benchmarkJson as unknown as BenchmarkData;

export { assumptions, personas, heuristics, traceability, changelog, survey, affinity, metrics, benchmark, team, contrast, tokens };

export interface Source {
  id: string;
  fact: string;
  grade: string;
  source: string;
  accessed: string;
}

function parseSources(md: string): Source[] {
  const rows: Source[] = [];
  for (const line of md.split("\n")) {
    if (!/^\| S\d+ \|/.test(line)) continue;
    const cells = line.split("|").slice(1, -1).map(function trim(c) {
      return c.trim();
    });
    rows.push({ id: cells[0] ?? "", fact: cells[1] ?? "", grade: cells[2] ?? "", source: cells[3] ?? "", accessed: cells[4] ?? "" });
  }
  return rows;
}

export const sources = parseSources(sourcesMd);

export function shot(name: string): string {
  return `/shots/${name}.png`;
}

export interface ResearchStatus {
  interviews: number;
  surveyN: number;
  sessions: number;
  benchmark: boolean;
}

export const status: ResearchStatus = {
  interviews: affinity.participants ?? 0,
  surveyN: survey.n ?? 0,
  sessions: metrics.sessions ?? 0,
  benchmark: Boolean(benchmark.available),
};

export function teamNames(): string {
  const members = team.members as { name: string }[];
  return members
    .map(function name(m) {
      return m.name;
    })
    .join(" · ");
}

export function teamLine(): string | null {
  const members = team.members as { name: string; roll: string }[];
  if (!members || members.length === 0) return null;
  return members
    .map(function format(m) {
      return `${m.name} (${m.roll})`;
    })
    .join(" · ");
}
