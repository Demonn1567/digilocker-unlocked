import type { ReactNode } from "react";
import * as Plot from "@observablehq/plot";
import { PlotFigure } from "@local/components/kit";
import { survey } from "@local/content/data";
import { shortLabel } from "@local/content/labels";
import { cn } from "@/lib/cn";

// Survey charts for the report and deck. Every chart is drawn from research/synthesis/survey.json
// (generated from the real Google Forms export), so numbers can't drift from the data.
// Colour roles: single-series bars use one hue (seal) with the key bar at full strength and the rest
// a lighter step; agreement scales use a validated diverging pair with a neutral gray midpoint
// (adjacent ΔE ≥ 17 under deuteranopia), and every segment carries its count as a direct label.

const SEAL = "#2a43a9";
const SEAL_LIGHT = "#a9b6e6";
const INK = "#121927";
const INK2 = "#414854";
const RULE = "#c7c4bd";
export const LIKERT_COLORS = ["#b5470f", "#e8894a", "#d6d3cc", "#7f95e0", "#2a43a9"];
export const LIKERT_LABELS = [
  "Strongly disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly agree",
];

type Counts = Record<string, number>;

function countsOf(q: string): Counts {
  return survey.questions?.[q]?.counts ?? {};
}

function totalOf(counts: Counts): number {
  let t = 0;
  for (const v of Object.values(counts)) t += v;
  return t;
}

// Denominator for percentages: respondents who answered (multi-select items count people, not ticks).
function respondents(q: string): number {
  const question = survey.questions?.[q];
  if (question?.type === "multi") return question.answered ?? 0;
  return totalOf(countsOf(q));
}

interface Size {
  width: number;
  rowHeight: number;
  fontSize: number;
  marginLeft: number;
}

const PRINT: Size = { width: 330, rowHeight: 21, fontSize: 10, marginLeft: 128 };

export function HBar({
  q,
  highlight = [],
  size = PRINT,
  order,
}: {
  q: string;
  highlight?: string[];
  size?: Size;
  order?: string[];
}) {
  const counts = countsOf(q);
  const base = respondents(q);
  const keys =
    order ??
    Object.keys(counts).sort(function desc(a, b) {
      return (counts[b] ?? 0) - (counts[a] ?? 0);
    });
  const data = keys.map(function row(k) {
    const value = counts[k] ?? 0;
    return {
      key: k,
      label: shortLabel(k),
      value,
      pct: base ? Math.round((value / base) * 100) : 0,
      hot: highlight.includes(k),
    };
  });
  const max = Math.max(
    1,
    ...data.map(function v(d) {
      return d.value;
    }),
  );
  return (
    <PlotFigure
      options={{
        width: size.width,
        height: data.length * size.rowHeight + 8,
        marginLeft: size.marginLeft,
        marginRight: size.fontSize * 5.5,
        marginTop: 4,
        marginBottom: 4,
        style: { fontSize: `${size.fontSize}px`, color: INK2 },
        x: { axis: null, domain: [0, max] },
        y: {
          label: null,
          tickSize: 0,
          tickPadding: 6,
          domain: data.map(function l(d) {
            return d.label;
          }),
        },
        marks: [
          Plot.barX(data, {
            x: "value",
            y: "label",
            fill: function fill(d: { hot: boolean }) {
              return d.hot ? SEAL : SEAL_LIGHT;
            },
            insetTop: 2.5,
            insetBottom: 2.5,
            rx2: 3,
          }),
          Plot.ruleX([0], { stroke: RULE }),
          Plot.text(data, {
            x: "value",
            y: "label",
            text: function t(d: { value: number; pct: number }) {
              return `${d.value}  ·  ${d.pct}%`;
            },
            dx: 5,
            textAnchor: "start",
            fill: INK,
            fontVariant: "tabular-nums",
          }),
        ],
      }}
    />
  );
}

const LIKERT_ITEMS: [string, string, string][] = [
  ["Q7", "I can find documents quickly", "H2"],
  ["Q8", "I can tell which are genuine", "H1"],
  ["Q12", "I know who can still see it", "H7"],
];

export function LikertChart({ size = PRINT }: { size?: Size }) {
  const segs: { item: string; k: number; x1: number; x2: number; n: number }[] = [];
  const rows = LIKERT_ITEMS.map(function item([q, text, h]) {
    const c = countsOf(q);
    const total = totalOf(c) || 1;
    const pct = [1, 2, 3, 4, 5].map(function p(k) {
      return ((c[String(k)] ?? 0) / total) * 100;
    });
    let x = -(pct[0]! + pct[1]! + pct[2]! / 2);
    const label = `${q} · ${text} (${h})`;
    pct.forEach(function seg(w, i) {
      segs.push({ item: label, k: i + 1, x1: x, x2: x + w, n: c[String(i + 1)] ?? 0 });
      x += w;
    });
    return { label, mean: survey.questions?.[q]?.mean ?? null };
  });
  return (
    <div>
      <PlotFigure
        options={{
          width: size.width * 2 + 12,
          height: rows.length * (size.rowHeight + 9) + 30,
          marginLeft: size.marginLeft + 70,
          marginRight: size.fontSize * 6,
          marginTop: 6,
          marginBottom: 22,
          style: { fontSize: `${size.fontSize}px`, color: INK2 },
          x: {
            domain: [-100, 100],
            ticks: [-100, -50, 0, 50, 100],
            tickFormat: function f(v: number) {
              return `${Math.abs(v)}%`;
            },
            label: null,
            tickSize: 0,
          },
          y: {
            label: null,
            tickSize: 0,
            tickPadding: 6,
            domain: rows.map(function l(r) {
              return r.label;
            }),
          },
          color: { domain: [1, 2, 3, 4, 5], range: LIKERT_COLORS },
          marks: [
            Plot.gridX([-50, 50], { stroke: RULE, strokeDasharray: "2,3" }),
            Plot.barX(segs, {
              x1: "x1",
              x2: "x2",
              y: "item",
              fill: "k",
              inset: 1,
              insetTop: 3,
              insetBottom: 3,
            }),
            Plot.ruleX([0], { stroke: INK2, strokeWidth: 1 }),
            Plot.text(
              segs.filter(function shown(s) {
                return s.n > 0 && s.x2 - s.x1 >= 6;
              }),
              {
                x: function mid(s: { x1: number; x2: number }) {
                  return (s.x1 + s.x2) / 2;
                },
                y: "item",
                text: "n",
                fill: function ink(s: { k: number }) {
                  return s.k === 1 || s.k === 5 ? "#ffffff" : INK;
                },
                stroke: function halo(s: { k: number }) {
                  return LIKERT_COLORS[s.k - 1];
                },
                strokeWidth: 4,
                fontWeight: 600,
              },
            ),
            Plot.text(rows, {
              x: 100,
              y: "label",
              text: function m(r: { mean: number | null }) {
                return r.mean === null ? "" : `mean ${r.mean.toFixed(1)}`;
              },
              dx: 6,
              textAnchor: "start",
              fill: INK,
            }),
          ],
        }}
      />
      <LikertLegend fontSize={size.fontSize} />
    </div>
  );
}

export function LikertLegend({
  fontSize = 10,
  className,
}: {
  fontSize?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("mt-[1mm] flex flex-wrap justify-center gap-x-[4mm] gap-y-[1mm]", className)}
      style={{ fontSize: `${fontSize * 0.8}pt` }}
    >
      {LIKERT_LABELS.map(function key(label, i) {
        return (
          <span key={label} className="inline-flex items-center gap-[1.5mm] text-ink-2">
            <span
              className="inline-block size-[2.6mm] rounded-[0.6mm]"
              style={{ background: LIKERT_COLORS[i] }}
            />
            {label}
          </span>
        );
      })}
    </div>
  );
}

export function RatingHistogram({ size = PRINT }: { size?: Size }) {
  const c = countsOf("Q14");
  const data = Array.from({ length: 10 }, function bin(_, i) {
    return { v: i + 1, n: c[String(i + 1)] ?? 0 };
  });
  const mean = survey.questions?.Q14?.mean ?? null;
  const median = survey.questions?.Q14?.median ?? null;
  const max = Math.max(
    1,
    ...data.map(function n(d) {
      return d.n;
    }),
  );
  return (
    <PlotFigure
      options={{
        width: size.width,
        height: 150,
        marginLeft: 8,
        marginRight: 8,
        marginTop: 22,
        marginBottom: 24,
        style: { fontSize: `${size.fontSize}px`, color: INK2 },
        x: {
          domain: [0.5, 10.5],
          ticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
          tickFormat: "d",
          tickSize: 0,
          label: null,
        },
        y: { axis: null, domain: [0, max * 1.15] },
        marks: [
          Plot.rectY(data, {
            x1: function a(d: { v: number }) {
              return d.v - 0.42;
            },
            x2: function b(d: { v: number }) {
              return d.v + 0.42;
            },
            y: "n",
            fill: SEAL,
            ry1: 3,
          }),
          Plot.ruleY([0], { stroke: RULE }),
          Plot.text(
            data.filter(function some(d) {
              return d.n > 0;
            }),
            { x: "v", y: "n", text: "n", dy: -7, fill: INK, stroke: "#ffffff", strokeWidth: 4, fontWeight: 600 },
          ),
          ...(mean === null
            ? []
            : [
                Plot.ruleX([mean], { stroke: INK, strokeDasharray: "3,3" }),
                Plot.text([mean], {
                  x: function x(v: number) {
                    return v;
                  },
                  frameAnchor: "top",
                  text: function t() {
                    return `mean ${mean.toFixed(1)} · median ${median}`;
                  },
                  dy: -16,
                  fill: INK,
                  fontWeight: 600,
                }),
              ]),
        ],
      }}
    />
  );
}

// Respondent profile: one 100% bar per question, segments in one hue (largest darkest), labelled below.
export function ProfileTile({ q, title }: { q: string; title: string }) {
  const counts = countsOf(q);
  const total = totalOf(counts) || 1;
  const keys = Object.keys(counts).sort(function desc(a, b) {
    return (counts[b] ?? 0) - (counts[a] ?? 0);
  });
  const steps = [SEAL, "#5a70c8", "#8fa1e3", "#c3cdf1", "#dfe5f8"];
  return (
    <div className="rounded-[2.5mm] bg-surface p-[3mm] ring-1 ring-line">
      <p className="text-[7pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">{title}</p>
      <div className="mt-[1.8mm] flex h-[3mm] gap-[0.5mm] overflow-hidden rounded-[0.8mm]">
        {keys.map(function seg(k, i) {
          return (
            <span
              key={k}
              style={{
                width: `${((counts[k] ?? 0) / total) * 100}%`,
                background: steps[Math.min(i, steps.length - 1)],
              }}
            />
          );
        })}
      </div>
      <p className="mt-[1.8mm] text-[7.2pt] leading-[1.45] text-ink">
        {keys.map(function lab(k, i) {
          return (
            <span
              key={k}
              className="mr-[2.5mm] inline-flex items-center gap-[1mm] whitespace-nowrap"
            >
              <span
                className="inline-block size-[1.8mm] rounded-[0.4mm]"
                style={{ background: steps[Math.min(i, steps.length - 1)] }}
              />
              {shortLabel(k)} <b className="tabular">{counts[k]}</b>
            </span>
          );
        })}
      </p>
    </div>
  );
}

export function ChartCard({
  title,
  note,
  children,
  className,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "rounded-[3mm] bg-surface px-[4mm] pt-[3mm] pb-[2.5mm] ring-1 ring-line",
        className,
      )}
    >
      <figcaption className="mb-[1.5mm]">
        <span className="text-[8.8pt] font-semibold text-ink">{title}</span>
        {note ? <span className="mt-[0.4mm] block text-[7.2pt] text-ink-2">{note}</span> : null}
      </figcaption>
      {children}
    </figure>
  );
}

export const DECK: Size = { width: 760, rowHeight: 50, fontSize: 22, marginLeft: 300 };
