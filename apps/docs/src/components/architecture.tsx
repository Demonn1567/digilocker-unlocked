// Logic-flow diagram: who talks to whom when a student finds, gets and shares a document.
// Roles and mechanisms follow DigiLocker's published model (issuers, requesters, URIs, OAuth
// consent; SOURCES S4, S8). Boxes in seal colour are what our redesign adds or changes.

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: string[];
  accent?: boolean;
  dark?: boolean;
}

const BOXES: Box[] = [
  { x: 10, y: 120, w: 170, h: 130, title: "Student", lines: ["Phone app (PWA) · web", "EN / हिंदी", "PIN · fingerprint"], dark: true },
  { x: 250, y: 20, w: 250, h: 110, title: "Redesign layer", lines: ["Ask-anything search + synonyms", "Guided Get + mismatch resolver", "Share builder · Access centre"], accent: true },
  { x: 250, y: 165, w: 250, h: 170, title: "DigiLocker platform", lines: ["Auth: OTP · OAuth 2.0 (+PKCE)", "Locker: issued URIs + uploads", "Consent & share links (expiry)", "Activity log · notifications"] },
  { x: 600, y: 20, w: 175, h: 140, title: "Issuers", lines: ["UIDAI · Income Tax", "CBSE · state boards", "Universities · RTOs", "Pull URI / Pull Doc APIs"] },
  { x: 600, y: 200, w: 175, h: 135, title: "Requesters", lines: ["Employers · BGV firms", "Colleges · banks", "Open link / QR, or", "OAuth partner consent"] },
];

const ARROWS: { from: [number, number]; to: [number, number]; label: string; dy?: number }[] = [
  { from: [180, 150], to: [250, 85], label: "find · get · share" },
  { from: [375, 130], to: [375, 165], label: "API" },
  { from: [500, 190], to: [600, 95], label: "fetch → URI" },
  { from: [600, 140], to: [500, 245], label: "mismatch reason*" },
  { from: [500, 300], to: [600, 285], label: "masked · expiring" },
];

function BoxView({ box }: { box: Box }) {
  const fill = box.dark ? "var(--ink)" : box.accent ? "var(--seal-soft)" : "var(--surface)";
  const stroke = box.accent ? "var(--seal)" : box.dark ? "var(--ink)" : "var(--line-strong)";
  const text = box.dark ? "var(--on-ink)" : "var(--ink)";
  return (
    <g>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={14} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text x={box.x + 14} y={box.y + 26} fontSize={14} fontWeight={600} fill={box.accent ? "var(--seal)" : text}>
        {box.title}
      </text>
      {box.lines.map(function line(l, i) {
        return (
          <text key={l} x={box.x + 14} y={box.y + 50 + i * 20} fontSize={11.5} fill={box.dark ? "var(--on-ink)" : "var(--ink-2)"}>
            {l}
          </text>
        );
      })}
    </g>
  );
}

export function Architecture() {
  return (
    <svg viewBox="0 0 780 360" className="w-full" style={{ fontFamily: "Geist Variable, sans-serif" }} role="img" aria-label="Architecture: student app, redesign layer, DigiLocker platform, issuers and requesters">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="var(--ink-2)" />
        </marker>
      </defs>
      {ARROWS.map(function arrowLine(a) {
        return <line key={a.label} x1={a.from[0]} y1={a.from[1]} x2={a.to[0]} y2={a.to[1]} stroke="var(--ink-2)" strokeWidth={1.4} markerEnd="url(#arrow)" />;
      })}
      {BOXES.map(function box(b) {
        return <BoxView key={b.title} box={b} />;
      })}
      {ARROWS.map(function arrowLabel(a) {
        const mx = (a.from[0] + a.to[0]) / 2;
        const my = (a.from[1] + a.to[1]) / 2;
        return (
          <g key={a.label}>
            <rect x={mx - a.label.length * 3.1} y={my - 10} width={a.label.length * 6.2} height={18} rx={9} fill="var(--paper)" stroke="var(--line)" />
            <text x={mx} y={my + 3} fontSize={10} textAnchor="middle" fill="var(--ink)">
              {a.label}
            </text>
          </g>
        );
      })}
      <text x={10} y={352} fontSize={10} fill="var(--ink-3)">
        * Structured mismatch reasons (which field failed) are a requirement of our design, not a confirmed existing API. Seal-coloured box = what the redesign adds.
      </text>
    </svg>
  );
}
