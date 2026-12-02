import type { ReactNode } from "react";
import { Guilloche } from "@/components/brand/guilloche";
import { cn } from "@/lib/cn";

// Flowing A4 document primitives for the project guide. Page breaks are automatic; chapters start
// on a new page; tables, figures and Q&A cards never split across pages.

export function Chapter({ num, kicker, title, intro, children }: { num: string; kicker: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="guide-chapter" id={`ch-${num}`}>
      <header className="relative mb-[7mm] overflow-hidden rounded-[4mm] bg-ink px-[9mm] py-[8mm] text-on-ink">
        <Guilloche seed={`guide-${num}`} variant="rosette" width={600} height={600} color="var(--on-ink)" opacity={0.12} className="absolute -top-[40mm] -right-[40mm] size-[120mm]" />
        <p className="relative font-mono text-[8.5pt] font-semibold tracking-[0.16em] text-on-ink/70 uppercase">
          Part {num} · {kicker}
        </p>
        <h1 className="relative mt-[2mm] text-[26pt] leading-[1.05] font-semibold tracking-[-0.025em] text-balance">{title}</h1>
        {intro ? <p className="relative mt-[3mm] max-w-[150mm] text-[10.5pt] leading-[1.55] text-on-ink/80 text-pretty">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}

export function H2({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2 id={id} className="guide-h2 mt-[7mm] mb-[2.5mm] flex items-baseline gap-[2.5mm] text-[14pt] font-semibold tracking-[-0.015em] text-ink">
      <span aria-hidden className="inline-block h-[3.2mm] w-[1.2mm] translate-y-[0.3mm] rounded-full bg-seal" />
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="guide-h3 mt-[5mm] mb-[1.5mm] text-[11pt] font-semibold text-ink">{children}</h3>;
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("my-[2mm] text-[9.8pt] leading-[1.62] text-ink text-pretty", className)}>{children}</p>;
}

export function Ul({ items, ordered }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={cn("my-[2mm] space-y-[1.2mm] pl-[5mm] text-[9.8pt] leading-[1.55]", ordered ? "list-decimal" : "list-disc marker:text-seal")}>
      {items.map(function item(it, i) {
        return (
          <li key={i} className="pl-[1mm] text-pretty">
            {it}
          </li>
        );
      })}
    </Tag>
  );
}

export function Tbl({ head, rows, widths, small }: { head: ReactNode[]; rows: ReactNode[][]; widths?: string[]; small?: boolean }) {
  return (
    <table className={cn("guide-avoid my-[3mm] w-full border-collapse", small ? "text-[7.8pt]" : "text-[8.6pt]")}>
      {widths ? (
        <colgroup>
          {widths.map(function col(w, i) {
            return <col key={i} style={{ width: w }} />;
          })}
        </colgroup>
      ) : null}
      <thead>
        <tr className="bg-ink text-on-ink">
          {head.map(function th(h, i) {
            return (
              <th key={i} className="px-[2.5mm] py-[1.8mm] text-left align-bottom font-semibold first:rounded-tl-[2mm] last:rounded-tr-[2mm]">
                {h}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map(function tr(row, r) {
          return (
            <tr key={r} className={r % 2 ? "bg-paper-2" : "bg-surface"}>
              {row.map(function td(cell, c) {
                return (
                  <td key={c} className="px-[2.5mm] py-[1.5mm] align-top leading-[1.45] text-pretty">
                    {cell}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function Note({ title, children, tone = "seal" }: { title: string; children: ReactNode; tone?: "seal" | "warn" | "verified" | "ink" | "danger" }) {
  const tones = {
    seal: "bg-seal-soft border-seal",
    warn: "bg-warn-soft border-warn",
    verified: "bg-verified-soft border-verified",
    ink: "bg-ink text-on-ink border-ink",
    danger: "bg-danger-soft border-danger",
  };
  return (
    <div className={cn("guide-avoid my-[3mm] rounded-[3mm] border-l-[1.2mm] px-[5mm] py-[3mm]", tones[tone])}>
      <p className={cn("text-[9.5pt] font-semibold", tone === "ink" ? "text-on-ink" : "text-ink")}>{title}</p>
      <div className={cn("mt-[1mm] text-[9pt] leading-[1.55] text-pretty", tone === "ink" ? "text-on-ink/85" : "text-ink-2")}>{children}</div>
    </div>
  );
}

export function shotUrl(name: string): string {
  return `/shots/${name}.png`;
}

export function Phones({ items, width = 34 }: { items: [string, string][]; width?: number }) {
  return (
    <div className="guide-avoid my-[4mm] flex flex-wrap justify-center gap-[5mm]">
      {items.map(function phone([file, label]) {
        return (
          <figure key={file} className="flex flex-col items-center gap-[1.5mm]">
            <div className="overflow-hidden rounded-[2.4mm] bg-white shadow-[0_0.6mm_2mm_-0.6mm_rgb(20_25_40/0.18)] ring-[0.3mm] ring-line-strong" style={{ width: `${width}mm` }}>
              <img src={shotUrl(file)} alt={label} className="block w-full" />
            </div>
            <figcaption className="max-w-[40mm] text-center text-[7.5pt] leading-tight text-ink-2">{label}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

export function Wide({ src, caption, height }: { src: string; caption: string; height?: number }) {
  return (
    <figure className="guide-avoid my-[4mm]">
      <div className="overflow-hidden rounded-[2.5mm] ring-1 ring-line" style={height ? { height: `${height}mm` } : undefined}>
        <img src={src} alt={caption} className="block w-full" />
      </div>
      <figcaption className="mt-[1.5mm] text-[7.8pt] text-ink-2">{caption}</figcaption>
    </figure>
  );
}

export function QA({ q, children, tag }: { q: string; children: ReactNode; tag?: string }) {
  return (
    <div className="guide-avoid my-[2.5mm] rounded-[3mm] bg-surface px-[5mm] py-[3mm] ring-1 ring-line">
      <p className="flex items-start gap-[2mm] text-[9.6pt] font-semibold text-ink">
        <span className="mt-[0.2mm] shrink-0 rounded-[1.2mm] bg-seal px-[1.6mm] py-[0.3mm] font-mono text-[7.5pt] text-on-seal">Q</span>
        <span className="text-pretty">{q}</span>
        {tag ? <span className="ml-auto shrink-0 rounded-full bg-paper-2 px-[2mm] py-[0.3mm] text-[7pt] font-medium text-ink-2">{tag}</span> : null}
      </p>
      <div className="mt-[1.5mm] pl-[7.5mm] text-[9.2pt] leading-[1.58] text-ink-2 text-pretty">{children}</div>
    </div>
  );
}

export function KeyNums({ items }: { items: [string, string][] }) {
  return (
    <div className="guide-avoid my-[3mm] grid grid-cols-4 gap-[3mm]">
      {items.map(function k([v, l]) {
        return (
          <div key={l} className="rounded-[3mm] bg-surface p-[3.5mm] ring-1 ring-line">
            <p className="font-mono text-[15pt] leading-none font-semibold tracking-[-0.02em] tabular">{v}</p>
            <p className="mt-[1.5mm] text-[7.8pt] leading-snug text-ink-2">{l}</p>
          </div>
        );
      })}
    </div>
  );
}

export function Code({ children }: { children: string }) {
  return <pre className="guide-avoid my-[3mm] overflow-hidden rounded-[2.5mm] bg-ink px-[5mm] py-[3.5mm] font-mono text-[7.8pt] leading-[1.6] whitespace-pre-wrap text-on-ink">{children}</pre>;
}

export function B({ children }: { children: ReactNode }) {
  return <b className="font-semibold text-ink">{children}</b>;
}

export function M({ children }: { children: ReactNode }) {
  return <code className="rounded-[1mm] bg-paper-2 px-[1mm] font-mono text-[8.6pt]">{children}</code>;
}
