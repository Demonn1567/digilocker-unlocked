// Low-fidelity wireframe kit (Handouts 02 & 03): grayscale only, two fonts (Kalam for content,
// Caveat for red markup), X-boxes for images, ▷ for video, a circle-L for the logo, lines for
// text. A displacement filter makes every stroke look hand-drawn so nobody mistakes it for UI.
import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import "@fontsource/kalam/400.css";
import "@fontsource/kalam/700.css";
import "@fontsource/caveat/700.css";

export const INK = "#262626";
export const MID = "#6b6b6b";
export const FILL = "#e9e9e9";
export const RED = "#d0021b";
export const HAND = "'Kalam', 'Comic Sans MS', cursive";
export const MARK = "'Caveat', 'Kalam', cursive";

interface WireOptions {
  annotate: boolean;
}

export const WireContext = createContext<WireOptions>({ annotate: true });

export function useWire(): WireOptions {
  return useContext(WireContext);
}

export function RoughFilter() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

// ─── Screen frame ─────────────────────────────────────────────────────────────────────────
export function WPhone({ children, scale = 1, width = 390, height = 844 }: { children: ReactNode; scale?: number; width?: number; height?: number }) {
  return (
    <div style={{ width: width * scale, height: height * scale }} className="shrink-0">
      <div
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left", fontFamily: HAND, color: INK, filter: "url(#rough) grayscale(1)" }}
        className="relative flex flex-col overflow-hidden rounded-[36px] border-[2.5px] border-[#262626] bg-white"
      >
        {children}
      </div>
    </div>
  );
}

export function WDesktop({ children, scale = 1 }: { children: ReactNode; scale?: number }) {
  return (
    <WPhone scale={scale} width={1440} height={900}>
      {children}
    </WPhone>
  );
}

// ─── Primitives ──────────────────────────────────────────────────────────────────────────
export function WStatus() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between px-7 text-[13px]" style={{ color: MID }}>
      <span>9:41</span>
      <span>▮▮▮ ◔</span>
    </div>
  );
}

export function WText({ w = "100%", h = 10, dark }: { w?: number | string; h?: number; dark?: boolean }) {
  return <div style={{ width: w, height: h, background: dark ? "#bdbdbd" : FILL }} className="rounded-full" />;
}

export function WLines({ n = 3, widths }: { n?: number; widths?: (number | string)[] }) {
  const items = [];
  for (let i = 0; i < n; i += 1) items.push(<WText key={i} w={widths?.[i] ?? `${92 - (i % 3) * 14}%`} />);
  return <div className="flex flex-col gap-2">{items}</div>;
}

export function WH({ children, size = 26, style }: { children: ReactNode; size?: number; style?: CSSProperties }) {
  return (
    <p style={{ fontSize: size, lineHeight: 1.15, fontWeight: 700, ...style }} className="text-balance">
      {children}
    </p>
  );
}

export function WP({ children, size = 15, muted }: { children: ReactNode; size?: number; muted?: boolean }) {
  return (
    <p style={{ fontSize: size, lineHeight: 1.35, color: muted ? MID : INK }} className="text-pretty">
      {children}
    </p>
  );
}

export function WBox({ children, h, className = "", dashed, fill, style }: { children?: ReactNode; h?: number; className?: string; dashed?: boolean; fill?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ height: h, borderStyle: dashed ? "dashed" : "solid", background: fill ? FILL : "white", ...style }} className={`rounded-[14px] border-2 border-[#262626] ${className}`}>
      {children}
    </div>
  );
}

export function WImage({ h = 120, w = "100%", label }: { h?: number; w?: number | string; label?: string }) {
  return (
    <div style={{ height: h, width: w }} className="relative overflow-hidden rounded-[10px] border-2 border-[#262626] bg-white">
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" stroke={INK} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke={INK} strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {label ? (
        <span className="absolute bottom-1 left-2 bg-white px-1 text-[12px]" style={{ color: MID }}>
          {label}
        </span>
      ) : null}
    </div>
  );
}

export function WVideo({ h = 120 }: { h?: number }) {
  return (
    <div style={{ height: h }} className="grid place-items-center rounded-[10px] border-2 border-[#262626] bg-white">
      <span style={{ fontSize: 36 }}>▷</span>
    </div>
  );
}

export function WLogo({ size = 40 }: { size?: number }) {
  return (
    <span style={{ width: size, height: size, fontSize: size * 0.5 }} className="grid shrink-0 place-items-center rounded-full border-2 border-[#262626] font-bold">
      L
    </span>
  );
}

export function WIcon({ size = 26, glyph = "" }: { size?: number; glyph?: string }) {
  return (
    <span style={{ width: size, height: size, fontSize: size * 0.55 }} className="grid shrink-0 place-items-center rounded-full border-2 border-[#262626]">
      {glyph}
    </span>
  );
}

export function WButton({ children, primary, small, full = true }: { children: ReactNode; primary?: boolean; small?: boolean; full?: boolean }) {
  return (
    <div
      style={{ height: small ? 38 : 50, background: primary ? INK : "white", color: primary ? "white" : INK, fontSize: small ? 14 : 17, width: full ? "100%" : undefined }}
      className="grid shrink-0 place-items-center rounded-[12px] border-2 border-[#262626] px-4 font-bold"
    >
      {children}
    </div>
  );
}

export function WInput({ label, value, hint, error }: { label: string; value?: string; hint?: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span style={{ fontSize: 14, fontWeight: 700 }}>{label}</span>
      <div className="flex h-12 items-center rounded-[10px] border-2 border-[#262626] px-3" style={{ borderWidth: error ? 3 : 2 }}>
        <span style={{ color: value ? INK : MID, fontSize: 16 }}>{value ?? "_ _ _ _ _ _"}</span>
      </div>
      {error ? <span style={{ fontSize: 13, fontWeight: 700 }}>⚠ {error}</span> : hint ? <span style={{ fontSize: 13, color: MID }}>{hint}</span> : null}
    </div>
  );
}

export function WChip({ children, on }: { children: ReactNode; on?: boolean }) {
  return (
    <span style={{ background: on ? INK : "white", color: on ? "white" : INK, fontSize: 13 }} className="inline-flex h-8 items-center rounded-full border-2 border-[#262626] px-3">
      {children}
    </span>
  );
}

export function WCard({ title, sub, h = 150, verified, uploaded }: { title: string; sub?: string; h?: number; verified?: boolean; uploaded?: boolean }) {
  return (
    <div style={{ height: h, borderStyle: uploaded ? "dashed" : "solid", background: uploaded ? "white" : "#f3f3f3" }} className="relative flex flex-col justify-between rounded-[16px] border-2 border-[#262626] p-4">
      <div>
        <WText w={60} h={8} dark />
        <p style={{ fontSize: 19, fontWeight: 700, marginTop: 6 }}>{title}</p>
      </div>
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1.5">
          <WText w={70} h={7} />
          <span style={{ fontSize: 14, letterSpacing: 2 }}>{sub ?? "XXXX XXXX ____"}</span>
        </div>
        {verified ? <WIcon size={30} glyph="✓" /> : null}
      </div>
    </div>
  );
}

export function WRow({ title, sub, trailing = "›", thumb = true }: { title: string; sub?: string; trailing?: string; thumb?: boolean }) {
  return (
    <div className="flex items-center gap-3 border-b-2 border-[#e2e2e2] py-2.5">
      {thumb ? <div className="h-8 w-11 shrink-0 rounded-[6px] border-2 border-[#262626]" /> : null}
      <div className="min-w-0 flex-1">
        <p style={{ fontSize: 16, fontWeight: 700 }}>{title}</p>
        {sub ? <p style={{ fontSize: 13, color: MID }}>{sub}</p> : <WText w="50%" h={7} />}
      </div>
      <span style={{ fontSize: 20 }}>{trailing}</span>
    </div>
  );
}

export function WTop({ title, back = true, right }: { title?: string; back?: boolean; right?: string }) {
  return (
    <div className="flex h-12 shrink-0 items-center justify-between px-4">
      <span style={{ fontSize: 22, width: 28 }}>{back ? "‹" : ""}</span>
      <span style={{ fontSize: 17, fontWeight: 700 }}>{title}</span>
      <span style={{ fontSize: 15, width: 28, textAlign: "right" }}>{right ?? ""}</span>
    </div>
  );
}

export function WTabs({ items, active = 0 }: { items: string[]; active?: number }) {
  function renderItem(label: string, index: number) {
    return (
      <div key={label} className="flex flex-1 flex-col items-center gap-1" style={{ fontWeight: index === active ? 700 : 400 }}>
        <WIcon size={24} glyph={index === active ? "●" : ""} />
        <span style={{ fontSize: 12 }}>{label}</span>
      </div>
    );
  }
  return <div className="mt-auto flex h-[78px] shrink-0 border-t-2 border-[#262626] px-2 pt-2">{items.map(renderItem)}</div>;
}

export function WProgress({ step, total }: { step: number; total: number }) {
  const bars = [];
  for (let i = 1; i <= total; i += 1) bars.push(<div key={i} className="h-1.5 flex-1 rounded-full" style={{ background: i <= step ? INK : FILL }} />);
  return <div className="flex gap-1.5">{bars}</div>;
}

export function WSheet({ children, top = 220 }: { children: ReactNode; top?: number }) {
  return (
    <>
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.18)" }} />
      <div className="absolute inset-x-0 bottom-0 flex flex-col rounded-t-[28px] border-t-[2.5px] border-[#262626] bg-white px-5 pt-3 pb-6" style={{ top }}>
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full" style={{ background: MID }} />
        {children}
      </div>
    </>
  );
}

// ─── Red markup (hidden when annotate=false, e.g. during Wizard-of-Oz tests) ─────────────
export function Mark({ label, children, className = "", place = "top" }: { label: string; children: ReactNode; className?: string; place?: "top" | "bottom" | "inside" }) {
  const { annotate } = useWire();
  if (!annotate) return <div className={className}>{children}</div>;
  return (
    <div className={`relative ${className}`}>
      <div className="pointer-events-none absolute -inset-1.5 z-10 rounded-[12px] border-[1.5px] border-dashed" style={{ borderColor: RED }} />
      <span
        className="absolute z-20 rounded-[4px] bg-white px-1 leading-none whitespace-nowrap"
        style={{ fontFamily: MARK, fontSize: 18, fontWeight: 700, color: RED, left: 4, ...(place === "top" ? { top: -16 } : place === "bottom" ? { bottom: -16 } : { top: 4 }) }}
      >
        {label}
      </span>
      {children}
    </div>
  );
}
