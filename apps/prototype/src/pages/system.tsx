import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { motion } from "motion/react";
import { BadgeCheck, Bell, ChevronRight, Copy, Download, FilePlus2, Fingerprint, GraduationCap, KeyRound, Link2, Pin, QrCode, RefreshCw, Search, Send, ShieldOff, Wallet } from "lucide-react";
import { contrast, guillocheSvg, tokens } from "@dlu/design-tokens";
import { ananya } from "@/data/profiles";
import { Button, IconButton } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Chip } from "@/components/ui/chip";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { Sheet } from "@/components/ui/sheet";
import { EmptyState, ErrorState, OfflineBanner, StepProgress, Skeleton } from "@/components/ui/states";
import { Toaster } from "@/components/ui/toaster";
import { DocCard, DocThumb } from "@/components/brand/doc-card";
import { StatusBadge } from "@/components/brand/status";
import { MaskedId } from "@/components/brand/masked-id";
import { SealStamp } from "@/components/brand/seal";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Glyph, Wordmark } from "@/components/brand/wordmark";
import { PinPad } from "@/components/pin-pad";
import { cn } from "@/lib/cn";

const NAV = ["Principles", "Colour", "Contrast", "Type", "Space", "Motion", "Components", "Cards", "Guilloché", "States", "Icons"];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line py-14">
      <h2 className="text-display3 font-semibold tracking-tight">{title}</h2>
      {intro ? <p className="mt-3 max-w-[68ch] text-callout text-ink-2 text-pretty">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Spec({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[20px] bg-surface p-5 shadow-1 ring-1 ring-line">
      <p className="mb-4 font-mono text-caption text-ink-2">{label}</p>
      {children}
    </div>
  );
}

function Swatch({ name, value, hex }: { name: string; value: string; hex: string }) {
  return (
    <div className="overflow-hidden rounded-[16px] bg-surface ring-1 ring-line">
      <div className="h-20" style={{ background: value }} />
      <div className="p-3">
        <p className="text-footnote font-semibold">{name}</p>
        <p className="font-mono text-caption text-ink-2">{hex}</p>
        <p className="truncate font-mono text-[11px] text-ink-3">{value}</p>
      </div>
    </div>
  );
}

const TYPE_SAMPLES: Record<string, string> = {
  display1: "Your documents, finally effortless.",
  display2: "Find · Get · Share",
  display3: "Design system",
  title1: "Get a document",
  title2: "We found 8 documents",
  title3: "Class XII marksheet",
  callout: "Suggested because your address is in Karnataka",
  body: "Sent directly by UIDAI. Offices that accept DigiLocker treat it like the original.",
  footnote: "Register numbers have exactly 6 digits. You typed 5.",
  caption: "ISSUED & VERIFIED · 12 / 16",
};

export function SystemPage() {
  const [segment, setSegment] = useState<"a" | "b">("a");
  const [switchOn, setSwitchOn] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [chip, setChip] = useState("7 days");
  const [pin, setPin] = useState("48");
  const [seed, setSeed] = useState("education");
  const [variant, setVariant] = useState<"card" | "rosette" | "band">("rosette");
  const [sealKey, setSealKey] = useState(0);
  const docs = ananya.docs;
  const aadhaar = docs[0]!;
  const upload = docs.find(function isUpload(d) {
    return d.provenance === "uploaded";
  })!;

  function openSheet() {
    setSheetOpen(true);
  }
  function showToast() {
    toast("Access taken back", { action: { label: "Undo", onClick: noop } });
  }
  function replaySeal() {
    setSealKey(sealKey + 1);
  }
  function changeSeed(event: React.ChangeEvent<HTMLInputElement>) {
    setSeed(event.target.value);
  }
  function downloadSvg() {
    const svg = guillocheSvg({ seed, width: 600, height: 600, stroke: "#2b3fa0", variant, opacity: 0.6 });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `guilloche-${seed}-${variant}.svg`;
    a.click();
  }
  function renderNav(item: string) {
    return (
      <a key={item} href={`#${item.toLowerCase()}`} className="rounded-[10px] px-3 py-1.5 text-footnote text-ink-2 hover:bg-paper-2 hover:text-ink">
        {item}
      </a>
    );
  }
  function renderSwatch(mode: "light" | "dark") {
    return function swatch([name, value]: [string, string]) {
      return <Swatch key={`${mode}-${name}`} name={name} value={value} hex={contrast.hex[mode][name as keyof typeof contrast.hex.light] ?? ""} />;
    };
  }
  function renderPair(pair: (typeof contrast.pairs)[number], index: number) {
    return (
      <tr key={index} className="border-t border-line">
        <td className="py-2.5 pr-4 font-mono text-caption text-ink-2">{pair.mode}</td>
        <td className="py-2.5 pr-4">
          {pair.kind === "ui" ? (
            <span className="inline-flex items-center gap-2 font-mono text-caption text-ink">
              <span aria-hidden className="inline-block h-6 w-10 rounded-[6px] border-2" style={{ background: pair.bgHex, borderColor: pair.fgHex }} />
              {pair.fg} on {pair.bg} (boundary)
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-[8px] px-2.5 py-1 font-mono text-caption" style={{ background: pair.bgHex, color: pair.fgHex }}>
              Aa {pair.fg} / {pair.bg}
            </span>
          )}
        </td>
        <td className="py-2.5 pr-4 text-right font-mono text-footnote tabular">{pair.ratio.toFixed(2)}:1</td>
        <td className="py-2.5 pr-4 text-right font-mono text-caption text-ink-2">{pair.need}:1</td>
        <td className="py-2.5 text-right">
          <span className={cn("rounded-chip px-2 py-0.5 text-caption font-semibold", pair.pass ? "bg-verified-soft text-verified" : "bg-danger-soft text-danger")}>{pair.pass ? (pair.aaa ? "AAA" : "AA") : "Fail"}</span>
        </td>
      </tr>
    );
  }
  function renderType([name, spec]: [string, { size: number; line: number; tracking: number }]) {
    return (
      <div key={name} className="grid grid-cols-[140px_1fr] items-baseline gap-6 border-t border-line py-5">
        <div>
          <p className="font-mono text-footnote font-semibold">{name}</p>
          <p className="font-mono text-caption text-ink-2">
            {spec.size}/{spec.line} · {spec.tracking}em
          </p>
        </div>
        <p className={cn("font-semibold text-balance", `text-${name}`, (name === "body" || name === "footnote" || name === "caption" || name === "callout") && "font-normal")} style={{ fontSize: spec.size, lineHeight: `${spec.line}px`, letterSpacing: `${spec.tracking}em` }}>
          {TYPE_SAMPLES[name]}
        </p>
      </div>
    );
  }

  const categories = Object.entries(tokens.category) as [string, { stock: string; tint: string; deep: string }][];
  return (
    <div className="min-h-dvh bg-paper">
      <Toaster position="bottom-right" />
      <header className="sticky top-0 z-30 flex items-center gap-6 border-b border-line bg-paper/90 px-6 py-3 backdrop-blur-xl md:px-10">
        <Link to="/">
          <Wordmark size="sm" />
        </Link>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto">{NAV.map(renderNav)}</nav>
      </header>
      <main className="mx-auto max-w-[1200px] px-4 pb-24 md:px-10">
        <div className="relative overflow-hidden py-16">
          <Guilloche seed="system" variant="rosette" width={700} height={700} color="var(--seal)" opacity={0.12} className="pointer-events-none absolute -top-40 -right-40 size-[700px]" />
          <p className="font-mono text-footnote text-seal">Design system · v4 · developer handoff</p>
          <h1 className="relative mt-3 max-w-[16ch] text-display1 font-semibold tracking-tight text-balance">Design system</h1>
          <p className="relative mt-4 max-w-[60ch] text-callout text-ink-2 text-pretty">
            Specification for developers: colour, type, spacing, components and motion. Every token below is generated from one file (packages/design-tokens/src/tokens.json) and every text pair is contrast-checked by a script on each build.
          </p>
          <ConceptTag className="relative mt-6" text="Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker" />
        </div>

        <Section id="principles" title="Principles">
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["Proof is structural", "Issued documents carry the guilloché and seal; uploads never do. Trust is visible without reading a label."],
              ["Private by default", "Aadhaar masked, optional fields off, links expire. The safe choice is the default choice."],
              ["Say what to do next", "Every error states what happened, why, and the exact next step, in plain English or Hindi."],
            ].map(function principle([title, body]) {
              return (
                <Spec key={title} label={title ?? ""}>
                  <p className="text-body text-pretty">{body}</p>
                </Spec>
              );
            })}
          </div>
        </Section>

        <Section id="colour" title="Colour" intro="Defined in OKLCH so lightness steps are perceptually even; hex is derived. One accent (seal indigo). Green means one thing only: issued & verified.">
          <p className="mb-3 text-footnote font-semibold text-ink-2">Light</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{(Object.entries(tokens.color.light) as [string, string][]).map(renderSwatch("light"))}</div>
          <p className="mt-8 mb-3 text-footnote font-semibold text-ink-2">Dark</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">{(Object.entries(tokens.color.dark) as [string, string][]).map(renderSwatch("dark"))}</div>
          <p className="mt-8 mb-3 text-footnote font-semibold text-ink-2">Document stock (category)</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map(function renderCategory([name, c]) {
              return <Swatch key={name} name={name} value={c.stock} hex={contrast.hex.category[name as keyof typeof contrast.hex.category]?.stock ?? ""} />;
            })}
          </div>
        </Section>

        <Section id="contrast" title="Contrast proof" intro={`WCAG 2.2 AA: 4.5:1 for text, 3:1 for UI boundaries. ${contrast.pairs.length} pairs checked, ${contrast.pairs.filter(isPass).length} pass. Generated ${contrast.generated}.`}>
          <div tabIndex={0} role="region" aria-label="Contrast results" className="max-h-[560px] overflow-auto rounded-[20px] bg-surface px-5 shadow-1 ring-1 ring-line">
            <table className="w-full min-w-[620px]">
              <thead className="sticky top-0 bg-surface">
                <tr className="text-left text-caption text-ink-2">
                  <th className="py-3 font-medium">Mode</th>
                  <th className="py-3 font-medium">Pair</th>
                  <th className="py-3 text-right font-medium">Ratio</th>
                  <th className="py-3 text-right font-medium">Needs</th>
                  <th className="py-3 text-right font-medium">Result</th>
                </tr>
              </thead>
              <tbody>{contrast.pairs.map(renderPair)}</tbody>
            </table>
          </div>
        </Section>

        <Section id="type" title="Type" intro="Geist for interface, Geist Mono for IDs, dates and counts (tabular figures), Noto Sans Devanagari for Hindi. Mobile body 16/24; nothing below 12px.">
          <div>{(Object.entries(tokens.type) as [string, { size: number; line: number; tracking: number }][]).reverse().map(renderType)}</div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Spec label="Hindi · Noto Sans Devanagari">
              <p className="text-title2 font-semibold" lang="hi">
                आपके दस्तावेज़, अब बिना झंझट।
              </p>
              <p className="mt-2 text-body" lang="hi">
                हम सही बोर्ड या दफ़्तर सुझाते हैं और बताते हैं कि नंबर किस फ़ॉर्मेट में चाहिए।
              </p>
            </Spec>
            <Spec label="IDs · Geist Mono, tabular">
              <p className="font-mono text-title2 tracking-[0.05em] tabular">XXXX XXXX 4821</p>
              <p className="mt-2 font-mono text-body tabular">4521 8830 1176 · 14 Mar 2005 · 128 / 172</p>
            </Spec>
          </div>
        </Section>

        <Section id="space" title="Space, radius, elevation" intro="4/8-point spacing; every measurement divisible by 4. 12-column grid, 1200px container, 24px gutters on desktop; 390×844 phone frame. Touch targets ≥ 44×44.">
          <div className="grid gap-4 md:grid-cols-3">
            <Spec label="spacing scale (px)">
              <div className="flex flex-col gap-2">
                {tokens.space.scale.slice(1, 11).map(function bar(v) {
                  return (
                    <div key={v} className="flex items-center gap-3">
                      <span className="w-8 font-mono text-caption text-ink-2">{v}</span>
                      <span className="h-3 rounded-[3px] bg-seal" style={{ width: v * 2 }} />
                    </div>
                  );
                })}
              </div>
            </Spec>
            <Spec label="radius">
              <div className="grid grid-cols-3 gap-3">
                {(Object.entries(tokens.radius) as [string, number][]).map(function radius([name, r]) {
                  return (
                    <div key={name} className="flex flex-col items-center gap-1.5">
                      <span className="size-14 bg-seal-soft ring-1 ring-seal/30" style={{ borderRadius: Math.min(r, 28) }} />
                      <span className="font-mono text-caption">
                        {name} {r === 999 ? "full" : r}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Spec>
            <Spec label="shadows (layered)">
              <div className="grid grid-cols-2 gap-4">
                {(["1", "2", "3", "card"] as const).map(function shadow(name) {
                  return (
                    <div key={name} className="grid h-16 place-items-center rounded-[14px] bg-surface font-mono text-caption" style={{ boxShadow: tokens.shadow[name] }}>
                      shadow-{name}
                    </div>
                  );
                })}
              </div>
            </Spec>
          </div>
        </Section>

        <Section id="motion" title="Motion" intro="Purposeful, never decorative. Springs for UI (stiffness 400, damping 32), 150–300ms for small changes, press scale 0.97, list stagger 30ms. One delightful moment: the seal engraves itself on a successful fetch (< 900ms). Reduced motion swaps everything for opacity.">
          <div className="grid gap-4 md:grid-cols-3">
            <Spec label="seal stamp · 880ms">
              <div className="flex flex-col items-center gap-4">
                <SealStamp key={sealKey} seed={seed} />
                <Button variant="secondary" size="sm" onClick={replaySeal}>
                  <RefreshCw />
                  Replay
                </Button>
              </div>
            </Spec>
            <Spec label="press feedback · scale 0.97">
              <div className="flex flex-col items-start gap-3">
                <Button>Press and hold me</Button>
                <p className="text-footnote text-ink-2">All buttons and cards compress slightly while pressed.</p>
              </div>
            </Spec>
            <Spec label="stagger · 30ms">
              <div className="flex flex-col gap-2">
                {[0, 1, 2, 3].map(function item(i) {
                  return <motion.div key={`${sealKey}-${i}`} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 400, damping: 32, delay: i * 0.03 }} className="h-9 rounded-[10px] bg-paper-2" />;
                })}
              </div>
            </Spec>
          </div>
        </Section>

        <Section id="components" title="Components" intro="shadcn-style primitives on Radix and Vaul, rewritten to the team code style and restyled to these tokens. Every state is shown.">
          <div className="grid items-start gap-4 lg:grid-cols-2">
            <Spec label="Button · variants">
              <div className="flex flex-wrap gap-3">
                <Button size="md">Primary</Button>
                <Button size="md" variant="ink">
                  Ink
                </Button>
                <Button size="md" variant="secondary">
                  Secondary
                </Button>
                <Button size="md" variant="soft">
                  Soft
                </Button>
                <Button size="md" variant="ghost">
                  Ghost
                </Button>
                <Button size="md" variant="danger">
                  <ShieldOff />
                  Danger
                </Button>
                <Button size="md" variant="dangerSoft">
                  Danger soft
                </Button>
                <Button size="md" disabled>
                  Disabled
                </Button>
              </div>
            </Spec>
            <Spec label="Button · sizes + icon">
              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg">
                  <Send />
                  Large 52
                </Button>
                <Button size="md">Medium 44</Button>
                <Button size="sm">Small 36</Button>
                <IconButton label="Notifications" tone="surface">
                  <Bell />
                </IconButton>
                <IconButton label="Search">
                  <Search />
                </IconButton>
              </div>
            </Spec>
            <Spec label="Field · default / hint / error / valid">
              <div className="space-y-5">
                <Field label="Register number" placeholder="e.g. 604417" hint="6 digits, printed top-right of your marksheet" mono />
                <Field label="Register number" value="60441" readOnly error="Register numbers have exactly 6 digits. You typed 5." mono />
                <Field label="Register number" value="604417" readOnly valid mono />
              </div>
            </Spec>
            <Spec label="Chip · Segmented · Switch · Progress">
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {["1 hour", "24 hours", "7 days", "30 days"].map(function renderChip(label) {
                    function choose() {
                      setChip(label);
                    }
                    return (
                      <Chip key={label} selected={chip === label} onClick={choose}>
                        {label}
                      </Chip>
                    );
                  })}
                </div>
                <Segmented
                  label="Aadhaar"
                  value={segment}
                  onChange={setSegment}
                  options={[
                    { value: "a", label: "Masked number" },
                    { value: "b", label: "Full number" },
                  ]}
                />
                <div className="flex items-center justify-between">
                  <span className="text-footnote">Fingerprint unlock</span>
                  <Switch checked={switchOn} onCheckedChange={setSwitchOn} label="Fingerprint unlock" />
                </div>
                <StepProgress step={2} total={4} label="Step 2 of 4" />
              </div>
            </Spec>
            <Spec label="Sheet (Vaul) · Toast (Sonner)">
              <div className="flex flex-wrap gap-3">
                <Button size="md" variant="secondary" onClick={openSheet}>
                  Open bottom sheet
                </Button>
                <Button size="md" variant="secondary" onClick={showToast}>
                  Show toast with undo
                </Button>
              </div>
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen} title="Take back this link?" description="Smart India Hackathon team lead won't be able to open it again." footer={<Button block variant="danger">Take back access</Button>}>
                <p className="pb-2 text-footnote text-ink-2">One clear primary action, a visible close button, drag to dismiss.</p>
              </Sheet>
            </Spec>
            <Spec label="PIN pad">
              <PinPad value={pin} onChange={setPin} onBiometric={noop} />
            </Spec>
          </div>
        </Section>

        <Section id="cards" title="Document cards" intro="The issued / uploaded distinction is the core usability fix, so it's carried by structure (stock colour, guilloché, seal) as well as by text.">
          <div className="grid gap-5 md:grid-cols-2">
            <DocCard doc={aadhaar} />
            <DocCard doc={upload} />
            <Spec label="Status badge · thumbnails">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge doc={aadhaar} />
                <StatusBadge doc={upload} />
                {docs.slice(0, 6).map(function thumb(d) {
                  return <DocThumb key={d.id} doc={d} />;
                })}
                <DocThumb doc={upload} />
              </div>
            </Spec>
            <Spec label="Masked ID · press and hold">
              <MaskedId masked={aadhaar.idMasked} full={aadhaar.idFull} label="Aadhaar number" />
            </Spec>
          </div>
        </Section>

        <Section id="guilloché" title="Guilloché generator" intro="Deterministic SVG from parametric polar curves: the same seed always produces the same pattern, so each document type has a fingerprint. Low contrast, faded away from text, never behind body copy.">
          <div className="grid gap-5 md:grid-cols-[320px_1fr]">
            <div className="space-y-5">
              <Field label="Seed" value={seed} onChange={changeSeed} mono />
              <Segmented
                label="Variant"
                value={variant}
                onChange={setVariant}
                options={[
                  { value: "rosette", label: "Rosette" },
                  { value: "card", label: "Card" },
                  { value: "band", label: "Band" },
                ]}
              />
              <Button variant="secondary" size="md" onClick={downloadSvg}>
                <Download />
                Download SVG
              </Button>
            </div>
            <div className="grid h-[380px] place-items-center overflow-hidden rounded-[24px] bg-surface ring-1 ring-line">
              <Guilloche key={`${seed}-${variant}`} seed={seed} variant={variant} width={variant === "band" ? 640 : 360} height={variant === "band" ? 160 : 360} color="var(--seal)" opacity={0.55} strokeWidth={0.6} draw />
            </div>
          </div>
        </Section>

        <Section id="states" title="States" intro="Every screen ships with loading, empty, error, offline and success states. Any route accepts ?state=loading|empty|error|offline.">
          <div className="grid gap-4 md:grid-cols-2">
            <Spec label="loading · skeleton">
              <div className="space-y-3">
                <Skeleton className="h-13 rounded-[16px]" />
                <Skeleton className="h-28 rounded-card" />
                <div className="flex gap-3">
                  <Skeleton className="h-9 w-13" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-3/5" />
                    <Skeleton className="h-3 w-2/5" />
                  </div>
                </div>
              </div>
            </Spec>
            <Spec label="offline · banner">
              <div className="overflow-hidden rounded-[14px]">
                <OfflineBanner />
              </div>
            </Spec>
            <Spec label="empty">
              <EmptyState icon={<Wallet />} title="Your locker is empty, for now" body="Documents issued to you appear here automatically." action={<Button size="md"><FilePlus2 />Get a document</Button>} />
            </Spec>
            <Spec label="error">
              <ErrorState />
            </Spec>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["/m/home?state=loading", "/m/home?state=empty", "/m/home?state=error", "/m/home?state=offline", "/m/access?state=loading", "/m/academic?state=loading"].map(function stateLink(href) {
              return (
                <Link key={href} to={href} className="inline-flex items-center gap-1 rounded-chip bg-surface px-3 py-1.5 font-mono text-caption ring-1 ring-line hover:shadow-1">
                  {href}
                  <ChevronRight className="size-3.5" />
                </Link>
              );
            })}
          </div>
        </Section>

        <Section id="icons" title="Iconography" intro="Lucide, one stroke width (1.75) everywhere, 18–22px. Icon-only buttons always carry an aria-label.">
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {[Wallet, FilePlus2, KeyRound, GraduationCap, Search, Send, QrCode, Download, Pin, Copy, Link2, ShieldOff, Bell, Fingerprint, BadgeCheck, RefreshCw].map(function icon(Icon, i) {
              return (
                <div key={i} className="grid aspect-square place-items-center rounded-[14px] bg-surface ring-1 ring-line">
                  <Icon className="size-[22px]" strokeWidth={1.75} />
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex items-center gap-6">
            <Glyph size={64} />
            <Wordmark size="lg" />
          </div>
          <p className="mt-3 max-w-[60ch] text-footnote text-ink-2 text-pretty">
            Original glyph and wordmark. We never use the State Emblem of India, the official DigiLocker logo or any government seal.
          </p>
        </Section>
      </main>
    </div>
  );
}

function noop() {}

function isPass(pair: { pass: boolean }): boolean {
  return pair.pass;
}
