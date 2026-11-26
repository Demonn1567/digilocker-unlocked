import { useEffect, useState } from "react";
import { motion } from "motion/react";
import NumberFlow from "@number-flow/react";
import Lenis from "lenis";
import { ArrowRight, BadgeCheck, CircleCheck, Clock3, EyeOff, FilePlus2, Fingerprint, Languages, Search, Send, ShieldOff, Sparkles } from "lucide-react";
import { ananya } from "@/data/profiles";
import { DocCard } from "@/components/brand/doc-card";
import { ConceptTag, Glyph } from "@/components/brand/wordmark";
import { PhoneDemo, type Moment } from "./PhoneDemo";
import { SignupForm } from "./SignupForm";
import { GuillocheMask } from "./GuillocheMask";
import { betaCount } from "@/lib/backend";

const PROTOTYPE_URL = (import.meta.env.VITE_PROTOTYPE_URL as string | undefined) || "./app/m";
const DISCLAIMER = "Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker";

function useSmoothScroll() {
  useEffect(function start() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);
    return function stop() {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}

function Reveal({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ type: "spring", stiffness: 260, damping: 30, delay }} className={className}>
      {children}
    </Tag>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="DigiLocker, Unlocked home">
          <Glyph size={28} />
          <span className="text-[17px] font-semibold tracking-[-0.02em]">
            DigiLocker<span className="font-normal text-ink-3">, Unlocked</span>
          </span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-[15px] text-ink-2 md:flex">
          <a href="#how" className="hover:text-ink">
            How it works
          </a>
          <a href="#privacy" className="hover:text-ink">
            Privacy
          </a>
          <a href="#process" className="hover:text-ink">
            Built with students
          </a>
          <a href="#faq" className="hover:text-ink">
            FAQ
          </a>
        </nav>
        <a href="#join" className="inline-flex h-10 items-center gap-1.5 rounded-[12px] bg-ink px-4 text-[14px] font-semibold text-on-ink transition-opacity hover:opacity-90">
          Join the beta
        </a>
      </div>
    </header>
  );
}

const MOMENT_COPY: Record<Moment, { label: string; line: string }> = {
  find: { label: "Find", line: "Type it the way you'd say it" },
  get: { label: "Get", line: "No guessing, no dead ends" },
  share: { label: "Share", line: "Only what's needed, for as long as you choose" },
};

function Hero() {
  const [moment, setMoment] = useState<Moment>("find");
  function renderTab(m: Moment) {
    function choose() {
      setMoment(m);
    }
    const on = m === moment;
    return (
      <button key={m} type="button" onClick={choose} aria-pressed={on} className={`h-9 flex-1 rounded-[10px] text-[14px] font-semibold transition-colors ${on ? "bg-surface text-seal shadow-1 ring-1 ring-line" : "text-ink-2 hover:text-ink"}`}>
        {MOMENT_COPY[m].label}
      </button>
    );
  }
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-[62%] hidden size-[1100px] -translate-x-1/2 -translate-y-1/2 lg:block">
        <div className="slow-spin size-full will-change-transform">
          <GuillocheMask name="landing-hero" color="var(--seal)" opacity={0.11} className="size-full" />
        </div>
      </div>
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 pt-12 pb-16 md:px-6 lg:min-h-[800px] lg:grid-cols-12 lg:pt-0 lg:pb-0">
        <div className="lg:col-span-7">
          <ConceptTag text={DISCLAIMER} />
          <h1 className="mt-6 text-[44px] leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-[56px] lg:text-[64px]">Your documents, finally effortless.</h1>
          <p className="mt-6 max-w-[34ch] text-[19px] leading-[1.5] text-ink-2 text-pretty sm:text-[20px]">Find any document in seconds. Get missing ones without guesswork. Share only what's needed, for as long as you choose.</p>
          <div className="mt-9 flex flex-wrap gap-3">
              <a href="#join" className="inline-flex h-13 items-center gap-2 rounded-[14px] bg-seal px-6 text-[16px] font-semibold text-on-seal shadow-2 transition-[background-color,transform] hover:bg-seal-strong active:scale-[0.97]">
                Join the beta
                <ArrowRight aria-hidden className="size-[18px]" strokeWidth={2} />
              </a>
              <a href={PROTOTYPE_URL} className="inline-flex h-13 items-center gap-2 rounded-[14px] bg-surface px-6 text-[16px] font-semibold text-ink shadow-1 ring-1 ring-line transition-transform hover:bg-paper-2 active:scale-[0.97]">
                Try the prototype
              </a>
            </div>
            <p className="mt-4 text-[14px] text-ink-2">First 500 sign-ups get early beta access and a Founding Tester badge.</p>
        </div>
        <div className="flex flex-col items-center gap-5 lg:col-span-5">
          <PhoneDemo moment={moment} onMoment={setMoment} />
          <div className="flex w-[300px] flex-col items-center gap-2.5">
            <div className="flex w-full gap-1 rounded-[14px] bg-paper-2 p-1">{(["find", "get", "share"] as Moment[]).map(renderTab)}</div>
            <p className="text-center text-[14px] text-ink-2" aria-live="polite">
              {MOMENT_COPY[moment].line}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, label, source, display }: { value: number; suffix: string; label: string; source: string; display?: string }) {
  const [shown, setShown] = useState(0);
  return (
    <motion.div onViewportEnter={function count() { setShown(value); }} viewport={{ once: true }} className="rounded-[24px] bg-surface p-7 shadow-1 ring-1 ring-line">
      <p className="font-mono text-[48px] leading-none font-semibold tracking-[-0.03em] tabular">
        {display ? (
          display
        ) : (
          <>
            <NumberFlow value={shown} />
            <span className="text-ink-3">{suffix}</span>
          </>
        )}
      </p>
      <p className="mt-3 text-[17px] font-medium text-pretty">{label}</p>
      <p className="mt-3 text-[13px] text-ink-2 text-pretty">{source}</p>
    </motion.div>
  );
}

const PAINS = [
  { title: "Is this the real one?", body: "Issued documents (sent by the board or department) and files you uploaded yourself look almost the same. Only one kind counts as the original." },
  { title: "\"Record not found.\" Now what?", body: "Getting a missing marksheet means guessing the issuer and the ID format. When a name is written differently from Aadhaar, the app doesn't say so." },
  { title: "Share once, exposed forever", body: "The easy way to share is to download a PDF and forward it: full Aadhaar number, no expiry, no way to take it back." },
];

function Problem() {
  function renderPain(pain: (typeof PAINS)[number], i: number) {
    return (
      <Reveal key={pain.title} delay={i * 0.06}>
        <div className="h-full rounded-[24px] border border-line p-7">
          <p className="font-mono text-[13px] text-ink-3">0{i + 1}</p>
          <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.015em] text-balance">{pain.title}</h3>
          <p className="mt-3 text-[16px] leading-relaxed text-ink-2 text-pretty">{pain.body}</p>
        </div>
      </Reveal>
    );
  }
  return (
    <section className="border-t border-line bg-paper-2/60 py-24" aria-labelledby="problem-title">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <Reveal>
          <p className="text-[14px] font-semibold tracking-[0.08em] text-seal uppercase">The problem</p>
          <h2 id="problem-title" className="mt-3 max-w-[22ch] text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-[48px]">
            DigiLocker is everywhere. Using it shouldn't be hard.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Stat value={70} suffix=" cr+" label="registered users" source="DigiLocker home page, accessed 25 Nov 2026" />
          <Stat value={5437} suffix="" label="document types and services available" source="MeitY reply in the Rajya Sabha, as on 31 Jul 2026 (reported by IANS, 12 Aug 2026)" />
          <Stat value={0} suffix="" display="Rule 9A" label="Issued documents can be accepted at par with physical originals" source="IT (Digital Locker) Rules, 2016, amended 8 Feb 2017" />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">{PAINS.map(renderPain)}</div>
      </div>
    </section>
  );
}

function MomentCard({ icon, kicker, title, body, children }: { icon: React.ReactNode; kicker: string; title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-surface shadow-2 ring-1 ring-line">
      <div className="p-8">
        <div className="flex items-center gap-2.5 text-seal [&_svg]:size-5">
          {icon}
          <span className="text-[14px] font-semibold tracking-[0.06em] uppercase">{kicker}</span>
        </div>
        <h3 className="mt-4 text-[26px] leading-tight font-semibold tracking-[-0.02em] text-balance">{title}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-2 text-pretty">{body}</p>
      </div>
      <div className="mt-auto border-t border-line bg-paper-2/70 p-6">{children}</div>
    </div>
  );
}

function Moments() {
  const aadhaar = ananya.docs[0]!;
  return (
    <section id="how" className="py-24" aria-labelledby="how-title">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <Reveal>
          <p className="text-[14px] font-semibold tracking-[0.08em] text-seal uppercase">Three moments, redesigned</p>
          <h2 id="how-title" className="mt-3 max-w-[20ch] text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-[48px]">
            Find. Get. Share.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <MomentCard icon={<Search strokeWidth={1.75} />} kicker="Find" title="Ask for it the way you'd say it" body="'10th marksheet', 'licence', 'दसवीं': search understands everyday words in English and Hindi, and shows what you have next to what you can get.">
              <DocCard doc={aadhaar} />
            </MomentCard>
          </Reveal>
          <Reveal delay={0.06}>
            <MomentCard icon={<FilePlus2 strokeWidth={1.75} />} kicker="Get" title="No guessing, no dead ends" body="We suggest the right board, show the exact ID format and where it's printed, and when a record doesn't match, we tell you why and what to do.">
              <div className="space-y-2 rounded-[18px] bg-surface p-4 ring-1 ring-line">
                <p className="text-[12px] font-semibold text-warn">Name written differently</p>
                <div className="grid grid-cols-2 gap-2 font-mono text-[13px]">
                  <span className="text-warn">ANANYA S RAO</span>
                  <span>Ananya Rao</span>
                  <span className="text-ink-2">14 Mar 2005 ✓</span>
                  <span className="text-ink-2">604417 ✓</span>
                </div>
                <div className="mt-2 grid h-10 place-items-center rounded-[12px] bg-seal text-[14px] font-semibold text-on-seal">Confirm it's you</div>
              </div>
            </MomentCard>
          </Reveal>
          <Reveal delay={0.12}>
            <MomentCard icon={<Send strokeWidth={1.75} />} kicker="Share" title="Only what's needed, for as long as you choose" body="Send a whole placement pack in one go. Aadhaar is masked by default, links expire, and you can take access back with one tap.">
              <div className="space-y-2">
                {[
                  { icon: <EyeOff className="size-4" />, text: "Aadhaar masked · XXXX XXXX 4821" },
                  { icon: <Clock3 className="size-4" />, text: "Link works for 7 days" },
                  { icon: <ShieldOff className="size-4" />, text: "Take back anytime" },
                ].map(function row(r) {
                  return (
                    <div key={r.text} className="flex items-center gap-2.5 rounded-[14px] bg-surface px-4 py-3 text-[14px] ring-1 ring-line">
                      <span className="text-verified">{r.icon}</span>
                      {r.text}
                    </div>
                  );
                })}
              </div>
            </MomentCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const GUARANTEES = [
  { icon: <EyeOff strokeWidth={1.75} />, title: "Masked by default", body: "Your Aadhaar is shared in UIDAI's masked format (last 4 digits) unless you choose otherwise. Date of birth and address start hidden." },
  { icon: <Clock3 strokeWidth={1.75} />, title: "Links that expire", body: "Every share has an expiry and a purpose label. When it's over, it stops opening, for everyone." },
  { icon: <ShieldOff strokeWidth={1.75} />, title: "Take it back", body: "One place shows every link and every app with access, with views and time left. Revoke with one tap, and undo if you slipped." },
  { icon: <BadgeCheck strokeWidth={1.75} />, title: "Proof you can see", body: "Documents sent by an issuer carry a fine-line seal. Files you uploaded yourself never do, so you always know which copy counts." },
  { icon: <Fingerprint strokeWidth={1.75} />, title: "Locks itself", body: "PIN or fingerprint to open, and it re-locks after five minutes away, which matters on a shared phone." },
  { icon: <Languages strokeWidth={1.75} />, title: "English or हिन्दी", body: "Every screen in both languages, written the way people speak, not translated word for word." },
];

function Privacy() {
  function renderItem(item: (typeof GUARANTEES)[number], i: number) {
    return (
      <Reveal key={item.title} delay={(i % 3) * 0.05}>
        <div className="h-full rounded-[22px] bg-white/[0.06] p-7 ring-1 ring-white/10">
          <span className="grid size-11 place-items-center rounded-[14px] bg-white/10 text-on-ink [&_svg]:size-5">{item.icon}</span>
          <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.01em]">{item.title}</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-on-ink/75 text-pretty">{item.body}</p>
        </div>
      </Reveal>
    );
  }
  return (
    <section id="privacy" className="relative overflow-hidden bg-ink py-24 text-on-ink" aria-labelledby="privacy-title">
      <GuillocheMask name="privacy" color="var(--on-ink)" opacity={0.07} className="pointer-events-none absolute -top-72 -left-72 size-[900px]" />
      <div className="relative mx-auto max-w-[1200px] px-4 md:px-6">
        <Reveal>
          <p className="text-[14px] font-semibold tracking-[0.08em] text-on-ink/70 uppercase">Privacy by design</p>
          <h2 id="privacy-title" className="mt-3 max-w-[20ch] text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-[48px]">
            The safe choice is the default choice.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{GUARANTEES.map(renderItem)}</div>
      </div>
    </section>
  );
}

const PROCESS = [
  { step: "Interviews", body: "Students in placement season and first-years fresh from admission tell us how documents actually go wrong." },
  { step: "Wireframes", body: "Paper-rough screens tested one at a time with the Wizard-of-Oz method: we play the computer." },
  { step: "Prototype", body: "A real, installable app on testers' own phones, with tasks timed and first clicks mapped." },
  { step: "Iterate", body: "Every change is traced to something we saw a student struggle with." },
];

function Process() {
  function renderStep(item: (typeof PROCESS)[number], i: number) {
    return (
      <Reveal key={item.step} delay={i * 0.05} as="li" className="relative h-full rounded-[22px] bg-surface p-7 shadow-1 ring-1 ring-line">
        <span className="font-mono text-[13px] text-seal">Step {i + 1}</span>
        <h3 className="mt-2 text-[20px] font-semibold">{item.step}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2 text-pretty">{item.body}</p>
      </Reveal>
    );
  }
  return (
    <section id="process" className="py-24" aria-labelledby="process-title">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <Reveal>
          <p className="text-[14px] font-semibold tracking-[0.08em] text-seal uppercase">Built with students</p>
          <h2 id="process-title" className="mt-3 max-w-[22ch] text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-[48px]">
            Designed by testing, not by guessing.
          </h2>
          <p className="mt-4 max-w-[60ch] text-[18px] text-ink-2 text-pretty">A Usability Design project at Thapar Institute of Engineering &amp; Technology. Join the beta and you can be one of the students who shape it.</p>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{PROCESS.map(renderStep)}</ol>
      </div>
    </section>
  );
}

const FAQ = [
  { q: "Is this the official DigiLocker app?", a: "No. DigiLocker, Unlocked is a student concept redesign made for a university course. It isn't affiliated with MeitY, NeGD or DigiLocker, and the prototype uses only made-up documents." },
  { q: "Will you ask for my Aadhaar, DigiLocker login or OTP?", a: "Never. The sign-up below asks only for your name, email, college and year. If anyone claiming to be us asks for an ID number or OTP, it isn't us." },
  { q: "What do I get for signing up?", a: "The first 500 sign-ups get early access to the beta prototype and a Founding Tester badge. You may be invited to a 15-minute test session (always optional)." },
  { q: "What happens to my email?", a: "We use it only to invite you to the beta and testing, and delete the list when the project ends. No marketing, no sharing." },
  { q: "Can I try it right now?", a: "Yes: the interactive prototype runs in your browser and installs on your phone. Everything in it is fictional." },
];

function Faq() {
  function renderItem(item: (typeof FAQ)[number]) {
    return (
      <details key={item.q} className="group border-b border-line py-2 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium">
          {item.q}
          <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-[18px] transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <p className="max-w-[62ch] pb-5 text-[16px] leading-relaxed text-ink-2 text-pretty">{item.a}</p>
      </details>
    );
  }
  return (
    <section id="faq" className="border-t border-line py-24" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-[40px] leading-[1.08] font-semibold tracking-[-0.03em]">
            Questions
          </h2>
        </div>
        <div className="lg:col-span-8">{FAQ.map(renderItem)}</div>
      </div>
    </section>
  );
}

function JoinedCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(function load() {
    void betaCount().then(setCount);
  }, []);
  if (!count) return null;
  return (
    <p className="mt-6 text-[15px] text-ink-2">
      <span className="font-mono font-semibold text-ink tabular">
        <NumberFlow value={count} />
      </span>{" "}
      {count === 1 ? "student has" : "students have"} joined · {Math.max(0, 500 - count)} founding places left
    </p>
  );
}

function Join() {
  return (
    <section id="join" className="relative overflow-hidden border-t border-line bg-paper-2/60 py-24" aria-labelledby="join-title">
      <GuillocheMask name="join" color="var(--seal)" opacity={0.08} className="pointer-events-none absolute -right-64 -bottom-64 size-[800px]" />
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-4 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-seal-soft px-3 py-1 text-[13px] font-semibold text-seal">
            <Sparkles aria-hidden className="size-3.5" strokeWidth={2} />
            First 500 sign-ups
          </p>
          <h2 id="join-title" className="mt-4 text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-balance md:text-[48px]">
            Join the beta.
          </h2>
          <p className="mt-4 text-[18px] text-ink-2 text-pretty">Early access to the prototype and a Founding Tester badge. Help make DigiLocker feel as good as it is important.</p>
          <JoinedCount />
          <ul className="mt-6 space-y-2.5 text-[16px]">
            {["Early beta access", "Founding Tester badge", "Optional 15-minute test sessions"].map(function perk(p) {
              return (
                <li key={p} className="flex items-center gap-2.5">
                  <CircleCheck aria-hidden className="size-5 text-verified" strokeWidth={1.75} />
                  {p}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <SignupForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="max-w-[46ch] space-y-3">
          <div className="flex items-center gap-2.5">
            <Glyph size={24} />
            <span className="font-semibold">DigiLocker, Unlocked</span>
          </div>
          <p className="text-[14px] text-ink-2 text-pretty">{DISCLAIMER}. DigiLocker is a platform of the Government of India; this is an independent student concept for the UCT701 Usability Design of Software Applications course, Thapar Institute of Engineering &amp; Technology.</p>
        </div>
        <div className="space-y-1 text-[14px] text-ink-2">
          <p className="font-semibold text-ink">Team CSBS2</p>
          <p>Krish Sharma · Rhea Singhal</p>
          <p>Arsh Chatrath · Sivansh Satpathy</p>
          <p>
            <a href={PROTOTYPE_URL} className="underline underline-offset-4 hover:text-ink">
              Interactive prototype
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function App() {
  useSmoothScroll();
  return (
    <>
      <a href="#join" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink">
        Skip to sign-up
      </a>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Moments />
        <Privacy />
        <Process />
        <Faq />
        <Join />
      </main>
      <Footer />
    </>
  );
}
