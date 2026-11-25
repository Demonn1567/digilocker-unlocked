import { Link } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Wordmark } from "@/components/brand/wordmark";

function appUrl(): string {
  const configured = import.meta.env.VITE_PUBLIC_PROTOTYPE_URL as string | undefined;
  if (configured) return configured;
  return `${window.location.origin}${import.meta.env.BASE_URL}m`;
}

const STEPS: { title: string; body: string }[] = [
  { title: "Scan", body: "Point your phone camera at the code. It opens the prototype in your browser." },
  { title: "Install", body: "iPhone: Share → Add to Home Screen. Android (Chrome): ⋮ → Install app." },
  { title: "Open from your home screen", body: "It runs full-screen like a real app. Nothing you type leaves your phone." },
];

export function TryPage() {
  const url = appUrl();
  function renderStep(step: (typeof STEPS)[number], index: number) {
    return (
      <li key={step.title} className="flex gap-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-mono text-footnote font-semibold text-on-ink">{index + 1}</span>
        <div>
          <p className="text-body font-semibold">{step.title}</p>
          <p className="text-footnote text-ink-2 text-pretty">{step.body}</p>
        </div>
      </li>
    );
  }
  return (
    <div className="relative min-h-dvh overflow-hidden bg-paper">
      <Guilloche seed="try" variant="rosette" width={900} height={900} color="var(--seal)" opacity={0.08} className="pointer-events-none absolute -bottom-80 -left-60 size-[900px]" />
      <main className="relative mx-auto grid max-w-[1000px] gap-12 px-4 py-14 md:grid-cols-[1fr_380px] md:px-10 md:py-20">
        <div>
          <Link to="/">
            <Wordmark />
          </Link>
          <h1 className="mt-10 text-display3 font-semibold tracking-tight text-balance md:text-display2">Try it on your own phone</h1>
          <p className="mt-4 max-w-[48ch] text-callout text-ink-2 text-pretty">Thanks for helping us test. Everything in this prototype is fictional: no real documents, no real accounts.</p>
          <ol className="mt-10 space-y-6">{STEPS.map(renderStep)}</ol>
          <ConceptTag className="mt-10" text="Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker" />
        </div>
        <div className="flex flex-col items-center self-start rounded-[28px] bg-surface p-8 shadow-3 ring-1 ring-line">
          <div className="rounded-[20px] bg-white p-4 ring-1 ring-line">
            <QRCodeSVG title="QR code" value={url} size={260} level="M" fgColor="#141a2b" />
          </div>
          <p className="mt-5 text-center font-mono text-caption break-all text-ink-2">{url}</p>
        </div>
      </main>
    </div>
  );
}
