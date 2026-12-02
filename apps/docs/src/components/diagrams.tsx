// Vector diagrams for the report and deck. Plain SVG with the design tokens, so they print crisply
// and stay consistent with the rest of the document.

const INK = "var(--ink)";
const INK2 = "var(--ink-2)";
const LINE = "var(--line-strong)";
const SEAL = "var(--seal)";
const SOFT = "var(--seal-soft)";
const SURFACE = "var(--surface)";
const PAPER2 = "var(--paper-2)";
const FONT = "Geist Variable, sans-serif";

function Arrowheads({ id }: { id: string }) {
  return (
    <defs>
      <marker
        id={`${id}-a`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" fill={INK2} />
      </marker>
      <marker
        id={`${id}-s`}
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 0 L10 5 L0 10 z" fill={SEAL} />
      </marker>
    </defs>
  );
}

function Lines({
  x,
  y,
  lines,
  size = 10.5,
  weight = 400,
  fill = INK,
  anchor = "middle",
  gap = 13,
}: {
  x: number;
  y: number;
  lines: string[];
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  gap?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily={FONT}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
    >
      {lines.map(function line(l, i) {
        return (
          <tspan key={i} x={x} dy={i === 0 ? 0 : gap}>
            {l}
          </tspan>
        );
      })}
    </text>
  );
}

// 1 · Design process: the UCD cycle as delivered, milestone by milestone, with the two test loops.
export function ProcessDiagram({ className }: { className?: string }) {
  const stages: { m: string; title: string[]; phase: number }[] = [
    { m: "M1–M3", title: ["Research", "hypotheses, personas,", "interviews, survey"], phase: 0 },
    { m: "M4 · W · H", title: ["Requirements", "3 goals, 8 features,", "10 heuristics"], phase: 1 },
    { m: "M5", title: ["Draft 1", "sitemap, wireframes,", "user flows"], phase: 2 },
    { m: "M6", title: ["Wizard-of-Oz", "3–5 users,", "think-aloud"], phase: 3 },
    { m: "M7", title: ["Draft 2", "revised wireframes", "and flows"], phase: 2 },
    { m: "M8a", title: ["Draft 3", "interactive", "prototype"], phase: 2 },
    { m: "M8b", title: ["Usability tests", "two rounds, SEQ,", "SUS, benchmark"], phase: 3 },
    { m: "M9", title: ["Draft 4 → Final", "fixes, demo", "video"], phase: 4 },
  ];
  const phaseNames = ["Understand", "Specify", "Design", "Evaluate", "Deliver"];
  const fills = [PAPER2, PAPER2, SOFT, SURFACE, PAPER2];
  const w = 80;
  const gap = 10;
  const x0 = 6;
  const y = 46;
  const h = 74;
  function cx(i: number) {
    return x0 + i * (w + gap) + w / 2;
  }
  return (
    <svg
      viewBox="0 0 732 200"
      className={className}
      role="img"
      aria-label="Design process from research to final prototype, with two testing loops"
    >
      <Arrowheads id="proc" />
      {stages.map(function stage(s, i) {
        const x = x0 + i * (w + gap);
        return (
          <g key={s.m}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={9}
              fill={fills[s.phase]}
              stroke={s.phase === 3 ? SEAL : LINE}
              strokeWidth={s.phase === 3 ? 1.6 : 1}
            />
            <Lines x={x + w / 2} y={y + 18} lines={[s.title[0]!]} size={10.5} weight={650} />
            <Lines
              x={x + w / 2}
              y={y + 35}
              lines={s.title.slice(1)}
              size={8.6}
              fill={INK2}
              gap={11}
            />
            <text
              x={x + w / 2}
              y={y - 9}
              fontFamily={FONT}
              fontSize={8.6}
              fontWeight={600}
              fill={SEAL}
              textAnchor="middle"
            >
              {s.m}
            </text>
            {i < stages.length - 1 ? (
              <line
                x1={x + w + 1}
                y1={y + h / 2}
                x2={x + w + gap - 1}
                y2={y + h / 2}
                stroke={INK2}
                strokeWidth={1.2}
                markerEnd="url(#proc-a)"
              />
            ) : null}
          </g>
        );
      })}
      {/* test loops back into design */}
      <path
        d={`M ${cx(3)} ${y + h + 2} C ${cx(3)} ${y + h + 40}, ${cx(2)} ${y + h + 40}, ${cx(2)} ${y + h + 4}`}
        fill="none"
        stroke={SEAL}
        strokeWidth={1.4}
        strokeDasharray="4 3"
        markerEnd="url(#proc-s)"
      />
      <text
        x={(cx(2) + cx(3)) / 2}
        y={y + h + 44}
        fontFamily={FONT}
        fontSize={8.6}
        fill={SEAL}
        textAnchor="middle"
      >
        findings drive Draft 2
      </text>
      <path
        d={`M ${cx(6)} ${y + h + 2} C ${cx(6)} ${y + h + 40}, ${cx(5)} ${y + h + 40}, ${cx(5)} ${y + h + 4}`}
        fill="none"
        stroke={SEAL}
        strokeWidth={1.4}
        strokeDasharray="4 3"
        markerEnd="url(#proc-s)"
      />
      <text
        x={(cx(5) + cx(6)) / 2}
        y={y + h + 44}
        fontFamily={FONT}
        fontSize={8.6}
        fill={SEAL}
        textAnchor="middle"
      >
        fixes → Draft 4, retest
      </text>
      <g>
        {phaseNames.map(function legend(name, i) {
          return (
            <g key={name} transform={`translate(${6 + i * 120}, 186)`}>
              <rect
                width={11}
                height={11}
                rx={2.5}
                y={-9}
                fill={fills[i]}
                stroke={i === 3 ? SEAL : LINE}
              />
              <text x={16} fontFamily={FONT} fontSize={9} fill={INK2}>
                {name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

// 2 · Traceability chain with a worked example (H4 → F5 → T2).
export function TraceDiagram({ className }: { className?: string }) {
  const nodes: { k: string; v: string[] }[] = [
    { k: "Hypothesis", v: ["H4 'Record not found'", "is an unexplained", "dead end"] },
    { k: "Heuristic", v: ["N9 Recognise, diagnose,", "recover from errors", "(severity 4)"] },
    { k: "Feature", v: ["F5 Mismatch", "resolver"] },
    { k: "Screen", v: ["Get › Mismatch:", "side-by-side, why,", "ranked next steps"] },
    { k: "Test task", v: ["T2 Get the", "Class XII marksheet"] },
    { k: "Pass criterion", v: ["≥ 4 of 5 can say", "what went wrong and", "what to do next"] },
  ];
  const w = 108;
  const gap = 14;
  return (
    <svg
      viewBox="0 0 732 112"
      className={className}
      role="img"
      aria-label="Traceability chain from hypothesis H4 to its pass criterion"
    >
      <Arrowheads id="trace" />
      {nodes.map(function node(n, i) {
        const x = 3 + i * (w + gap);
        return (
          <g key={n.k}>
            <rect
              x={x}
              y={22}
              width={w}
              height={78}
              rx={9}
              fill={i === 2 ? SOFT : SURFACE}
              stroke={i === 2 ? SEAL : LINE}
            />
            <text
              x={x + w / 2}
              y={14}
              fontFamily={FONT}
              fontSize={8.8}
              fontWeight={650}
              fill={SEAL}
              textAnchor="middle"
              letterSpacing={0.6}
            >
              {n.k.toUpperCase()}
            </text>
            <Lines
              x={x + w / 2}
              y={22 + 39 - ((n.v.length - 1) * 12) / 2 + 3}
              lines={n.v}
              size={9.6}
              gap={12}
            />
            {i < nodes.length - 1 ? (
              <line
                x1={x + w + 1}
                y1={61}
                x2={x + w + gap - 1}
                y2={61}
                stroke={INK2}
                strokeWidth={1.2}
                markerEnd="url(#trace-a)"
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

// 3 · Sequence diagram: one share link, from creation to take back.
export function ShareSequence({ className }: { className?: string }) {
  const lanes = [
    { x: 110, title: "Sender's app", sub: "phone (owner)" },
    { x: 366, title: "Backend", sub: "Postgres + RLS, RPC only" },
    { x: 622, title: "Recipient's browser", sub: "any device" },
  ];
  const msgs: {
    from: number;
    to: number;
    y: number;
    label: string;
    note?: string;
    strong?: boolean;
  }[] = [
    {
      from: 0,
      to: 1,
      y: 92,
      label: "create_share(code, document refs, expiry, purpose)",
      note: "validated: owner, ids, expiry ≤ 31 days",
    },
    { from: 1, to: 0, y: 128, label: "ok → badge shows “Live link”, QR ready" },
    { from: 2, to: 1, y: 170, label: "open_share(code)", note: "view logged" },
    { from: 1, to: 2, y: 206, label: "status ok + references only (no document content)" },
    { from: 0, to: 1, y: 248, label: "poll views every 5 s → views: 1, 2, 3 …" },
    {
      from: 0,
      to: 1,
      y: 290,
      label: "set_share_revoked(code)",
      note: "owner only; others rejected",
      strong: true,
    },
    { from: 2, to: 1, y: 332, label: "share_status(code) every 4 s → revoked", strong: true },
  ];
  return (
    <svg
      viewBox="0 0 732 392"
      className={className}
      role="img"
      aria-label="Sequence of a share link from creation to take back"
    >
      <Arrowheads id="seq" />
      {lanes.map(function lane(l) {
        return (
          <g key={l.title}>
            <rect x={l.x - 92} y={8} width={184} height={46} rx={10} fill={PAPER2} stroke={LINE} />
            <Lines x={l.x} y={28} lines={[l.title]} size={11} weight={650} />
            <Lines x={l.x} y={44} lines={[l.sub]} size={8.8} fill={INK2} />
            <line
              x1={l.x}
              y1={56}
              x2={l.x}
              y2={372}
              stroke={LINE}
              strokeWidth={1.2}
              strokeDasharray="3 4"
            />
          </g>
        );
      })}
      {msgs.map(function msg(m) {
        const a = lanes[m.from]!.x;
        const b = lanes[m.to]!.x;
        const left = Math.min(a, b);
        const right = Math.max(a, b);
        const mid = (a + b) / 2;
        return (
          <g key={m.y}>
            <line
              x1={a}
              y1={m.y}
              x2={b + (b > a ? -3 : 3)}
              y2={m.y}
              stroke={m.strong ? SEAL : INK2}
              strokeWidth={m.strong ? 1.6 : 1.2}
              markerEnd={m.strong ? "url(#seq-s)" : "url(#seq-a)"}
            />
            <text
              x={mid}
              y={m.y - 7}
              fontFamily={FONT}
              fontSize={9.4}
              fill={m.strong ? SEAL : INK}
              textAnchor="middle"
              fontWeight={m.strong ? 600 : 400}
            >
              {m.label}
            </text>
            {m.note ? (
              <text
                x={mid}
                y={m.y + 14}
                fontFamily={FONT}
                fontSize={8.4}
                fill={INK2}
                textAnchor="middle"
              >
                {m.note}
              </text>
            ) : null}
            <rect x={left} y={m.y - 1} width={right - left} height={0} fill="none" />
          </g>
        );
      })}
      <rect x={530} y={350} width={184} height={30} rx={8} fill={SOFT} stroke={SEAL} />
      <Lines
        x={622}
        y={369}
        lines={["Page shows “Access taken back”"]}
        size={9.4}
        weight={600}
        fill={SEAL}
      />
    </svg>
  );
}
