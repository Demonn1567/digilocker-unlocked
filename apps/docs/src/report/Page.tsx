import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const REPORT_TITLE = "DigiLocker, Unlocked";
export const COURSE = "Usability Design of Software Applications";

export function Page({
  number,
  children,
  className,
  bare,
}: {
  number: number;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <section className={cn("page", className)} data-page={number}>
      {bare ? (
        children
      ) : (
        <>
          <div className="absolute inset-x-[18mm] top-[16mm] bottom-[22mm] flex flex-col">
            {children}
          </div>
          <footer className="absolute inset-x-[18mm] bottom-[10mm] flex items-center justify-between border-t border-line pt-[2.5mm] text-[7.5pt] text-ink-2">
            <span>
              {REPORT_TITLE} <span className="text-ink-3">•</span> {COURSE}
            </span>
            <span className="font-mono tabular">{number}</span>
          </footer>
        </>
      )}
    </section>
  );
}

export function SectionHead({
  num,
  kicker,
  title,
  intro,
}: {
  num: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <header className="mb-[6mm]">
      <p className="font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        {num} <span className="text-ink-3">•</span> {kicker}
      </p>
      <h1 className="mt-[1.5mm] text-[24pt] leading-[1.08] font-semibold tracking-[-0.025em] text-balance">
        {title}
      </h1>
      <div className="mt-[3mm] h-[0.6mm] w-[22mm] rounded-full bg-seal" />
      {intro ? (
        <p className="mt-[4mm] max-w-[150mm] text-[10pt] leading-[1.55] text-ink-2 text-pretty">
          {intro}
        </p>
      ) : null}
    </header>
  );
}

export function SubHead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn("mt-[5mm] mb-[2.5mm] text-[12pt] font-semibold tracking-[-0.01em]", className)}
    >
      {children}
    </h2>
  );
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[9.5pt] leading-[1.6] text-ink text-pretty", className)}>{children}</p>
  );
}

export function Callout({
  title,
  children,
  tone = "seal",
  className,
}: {
  title: string;
  children: ReactNode;
  tone?: "seal" | "warn" | "verified" | "ink";
  className?: string;
}) {
  const tones = {
    seal: "bg-seal-soft border-seal",
    warn: "bg-warn-soft border-warn",
    verified: "bg-verified-soft border-verified",
    ink: "bg-ink text-on-ink border-ink",
  };
  return (
    <div
      className={cn("rounded-[3mm] border-l-[1.2mm] px-[5mm] py-[3.5mm]", tones[tone], className)}
    >
      <p className={cn("text-[9.5pt] font-semibold", tone === "ink" ? "text-on-ink" : "text-ink")}>
        {title}
      </p>
      <div
        className={cn(
          "mt-[1mm] text-[9pt] leading-[1.55] text-pretty",
          tone === "ink" ? "text-on-ink/80" : "text-ink-2",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Table({
  head,
  rows,
  className,
  widths,
  small,
  dense,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  className?: string;
  widths?: string[];
  small?: boolean;
  dense?: boolean;
}) {
  return (
    <table
      className={cn(
        "w-full border-collapse",
        dense ? "text-[7.1pt]" : small ? "text-[7.8pt]" : "text-[8.5pt]",
        className,
      )}
    >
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
              <th
                key={i}
                className="px-[2.5mm] py-[2mm] text-left align-bottom font-semibold first:rounded-tl-[2mm] last:rounded-tr-[2mm]"
              >
                {h}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {rows.map(function tr(row, r) {
          return (
            <tr key={r} className={r % 2 === 1 ? "bg-paper-2" : "bg-surface"}>
              {row.map(function td(cell, c) {
                return (
                  <td
                    key={c}
                    className={cn(
                      "px-[2.5mm] align-top leading-[1.42] text-pretty",
                      dense ? "py-[1.2mm]" : "py-[1.8mm]",
                    )}
                  >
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
