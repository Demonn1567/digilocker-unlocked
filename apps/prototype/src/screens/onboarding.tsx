import { useEffect, useMemo, useRef, useState } from "react";
import { ReadingButton } from "@/components/a11y/reading";
import { useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowRight, BadgeCheck, Clock3, EyeOff, Fingerprint, Search, ShieldCheck } from "lucide-react";
import { useApp } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { PinPad } from "@/components/pin-pad";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Glyph, Wordmark } from "@/components/brand/wordmark";
import { DocThumb } from "@/components/brand/doc-card";
import { bundles, catalogue } from "@/data/catalogue";
import { MiniSeal } from "@/components/brand/seal";
import { TopBar } from "@/components/shell/page";
import { useL, useT, type MessageKey } from "@/i18n";
import { cn } from "@/lib/cn";
import { spring, staggerDelay } from "@/lib/motion";
import { emit } from "@/lib/events";

// ─── Splash ────────────────────────────────────────────────────────────────────────────────
export function SplashScreen() {
  const navigate = useNavigate();
  const t = useT();
  const reset = useApp(function selectReset(s) {
    return s.reset;
  });
  useEffect(
    function advance() {
      reset(undefined, "fresh");
      const timer = window.setTimeout(function goWelcome() {
        navigate("/m/welcome", { replace: true });
      }, 2200);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [navigate, reset],
  );
  function skip() {
    navigate("/m/welcome", { replace: true });
  }
  return (
    <button type="button" onClick={skip} className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-paper px-8 text-center" aria-label={t("common.continue")}>
      <div className="relative grid size-[260px] place-items-center">
        <Guilloche seed="splash" variant="rosette" width={260} height={260} color="var(--seal)" opacity={0.32} strokeWidth={0.6} rings={18} draw className="absolute inset-0 size-full" />
        <motion.div initial={{ scale: 0.86, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...spring, delay: 0.25 }}>
          <Glyph size={72} />
        </motion.div>
      </div>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.4 }} className="mt-2">
        <Wordmark size="lg" />
        <p className="mt-3 text-body text-ink-2">{t("splash.tagline")}</p>
      </motion.div>
      <div className="absolute inset-x-0 bottom-10 flex justify-center px-6">
        <ConceptTag text={t("app.concept")} />
      </div>
    </button>
  );
}

// ─── Welcome (3 value panels) ─────────────────────────────────────────────────────────────
const panels: { title: MessageKey; body: MessageKey }[] = [
  { title: "welcome.1.title", body: "welcome.1.body" },
  { title: "welcome.2.title", body: "welcome.2.body" },
  { title: "welcome.3.title", body: "welcome.3.body" },
];

function PanelArt({ index }: { index: number }) {
  const l = useL();
  const t = useT();
  const twelve = catalogue[0]!;
  const roll = twelve.fields[1]!;
  const docs = useApp(function selectDocs(s) {
    return s.profile.docs;
  });
  const class10 = docs.find(function isClass10(d) {
    return d.typeId === "class10";
  });
  if (index === 0) {
    return (
      <div className="w-full max-w-[300px] space-y-3">
        <div className="flex h-12 items-center gap-2.5 rounded-[14px] bg-surface px-4 shadow-2 ring-1 ring-line">
          <Search aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
          <span className="text-body text-ink">दसवीं marksheet</span>
          <span className="ml-0.5 h-5 w-px animate-pulse bg-seal" />
        </div>
        {class10 ? (
          <div className="flex items-center gap-3 rounded-[16px] bg-surface p-3 shadow-1 ring-1 ring-line">
            <DocThumb doc={class10} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-footnote font-semibold">{l(class10.title)}</p>
              <p className="truncate text-caption text-ink-2">{class10.issuerShort} · 2021</p>
            </div>
            <BadgeCheck aria-hidden className="size-5 text-verified" strokeWidth={1.75} />
          </div>
        ) : null}
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="w-full max-w-[300px] space-y-3">
        <div className="rounded-[16px] bg-surface p-4 shadow-2 ring-1 ring-line">
          <p className="text-caption font-medium text-seal">{t("get.suggested")}</p>
          <p className="mt-1 text-footnote font-semibold">{twelve.issuers[0]!.short}</p>
          <p className="text-caption text-ink-2">{l(twelve.issuers[0]!.hint)}</p>
        </div>
        <div className="rounded-[16px] bg-surface p-4 shadow-1 ring-1 ring-line">
          <p className="text-caption text-ink-2">{l(roll.label)}</p>
          <p className="mt-1 font-mono text-callout tracking-[0.12em]">604 417</p>
          <p className="mt-1 text-caption text-verified">{l(roll.hint)}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full max-w-[300px] space-y-2.5 rounded-[20px] bg-surface p-4 shadow-2 ring-1 ring-line">
      <div className="flex items-center justify-between">
        <span className="text-footnote font-semibold">{l(bundles[0]!.name)}</span>
        <span className="rounded-chip bg-seal-soft px-2.5 py-0.5 text-caption font-medium text-seal">{t("common.documents", { n: 4 })}</span>
      </div>
      <div className="flex items-center gap-2 text-footnote text-ink-2">
        <EyeOff aria-hidden className="size-4 text-verified" strokeWidth={1.75} />
        Aadhaar <span className="font-mono text-ink">XXXX XXXX 4821</span>
      </div>
      <div className="flex items-center gap-2 text-footnote text-ink-2">
        <Clock3 aria-hidden className="size-4 text-verified" strokeWidth={1.75} />
        {t("share.expiry")} {t("share.e7d")}
      </div>
      <div className="flex items-center gap-2 text-footnote text-ink-2">
        <ShieldCheck aria-hidden className="size-4 text-verified" strokeWidth={1.75} />
        {t("welcome.art.revoke")}
      </div>
    </div>
  );
}

export function WelcomeScreen() {
  const t = useT();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  function goSignIn() {
    navigate("/m/signin");
  }
  function next() {
    if (index < panels.length - 1) setIndex(index + 1);
    else goSignIn();
  }
  function handleDragEnd(_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) {
    if (info.offset.x < -60 && index < panels.length - 1) setIndex(index + 1);
    if (info.offset.x > 60 && index > 0) setIndex(index - 1);
  }
  const panel = panels[index] ?? panels[0]!;
  const dots = [];
  for (let i = 0; i < panels.length; i += 1) {
    const go = setIndex.bind(null, i);
    dots.push(
      <button key={i} type="button" onClick={go} aria-label={`${i + 1} / ${panels.length}`} aria-current={i === index} className="grid h-11 w-6 place-items-center">
        <span className={cn("block h-2 rounded-full transition-all duration-300", i === index ? "w-6 bg-ink" : "w-2 bg-line-strong")} />
      </button>,
    );
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="flex h-13 items-center justify-between px-5">
        <Wordmark size="sm" />
        <div className="flex items-center gap-1">
          <ReadingButton withLabel />
          <Button variant="ghost" size="sm" onClick={goSignIn}>
            {t("common.skip")}
          </Button>
        </div>
      </div>
      <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18} onDragEnd={handleDragEnd} className="flex flex-1 flex-col">
        <div className="relative mx-5 mt-2 flex h-[330px] items-center justify-center overflow-hidden rounded-panel bg-paper-2">
          <Guilloche seed={`welcome-${index}`} variant="rosette" width={520} height={520} rings={10} color="var(--seal)" opacity={0.14} className="absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="relative flex w-full justify-center px-6">
              <PanelArt index={index} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-7 pt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
              <h1 className="text-title1 font-semibold tracking-tight text-balance">{t(panel.title)}</h1>
              <p className="mt-3 text-body text-ink-2 text-pretty">{t(panel.body)}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <div className="flex flex-col gap-3 px-5 pb-8">
        <div className="flex justify-center">{dots}</div>
        <Button block onClick={next}>
          {index < panels.length - 1 ? t("common.next") : t("welcome.start")}
          <ArrowRight />
        </Button>
        <Button block variant="ghost" onClick={goSignIn}>
          {t("welcome.signin")}
        </Button>
      </div>
    </div>
  );
}

// ─── Sign in ────────────────────────────────────────────────────────────────────────────────
function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function groupDigits(value: string, groups: number[]): string {
  const parts: string[] = [];
  let index = 0;
  for (const size of groups) {
    if (index >= value.length) break;
    parts.push(value.slice(index, index + size));
    index += size;
  }
  return parts.join(" ");
}

export function SignInScreen() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useApp(function selectProfile(s) {
    return s.profile;
  });
  const [mode, setMode] = useState<"mobile" | "aadhaar">("mobile");
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const required = mode === "mobile" ? 10 : 12;
  const valid = value.length === required;
  const error = touched && !valid ? t(mode === "mobile" ? "signin.mobileError" : "signin.aadhaarError", { n: value.length }) : undefined;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setValue(digitsOnly(event.target.value).slice(0, required));
  }
  function handleMode(next: "mobile" | "aadhaar") {
    setMode(next);
    setValue("");
    setTouched(false);
  }
  function markTouched() {
    if (value.length > 0) setTouched(true);
  }
  function fillDemo() {
    setValue(mode === "mobile" ? digitsOnly(profile.mobile) : "730291644821");
  }
  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (!valid) return;
    navigate("/m/otp");
  }
  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <TopBar />
      <div className="flex-1 px-6 pt-2">
        <h1 className="text-title1 font-semibold tracking-tight">{t("signin.title")}</h1>
        <p className="mt-2 text-body text-ink-2">{t("signin.subtitle")}</p>
        <Segmented
          className="mt-7"
          label={t("signin.title")}
          value={mode}
          onChange={handleMode}
          options={[
            { value: "mobile", label: t("signin.mobile") },
            { value: "aadhaar", label: t("signin.aadhaar") },
          ]}
        />
        <Field
          className="mt-6"
          label={t(mode === "mobile" ? "signin.mobileLabel" : "signin.aadhaarLabel")}
          hint={t(mode === "mobile" ? "signin.mobileHint" : "signin.aadhaarHint")}
          error={error}
          valid={valid}
          prefix={mode === "mobile" ? "+91" : undefined}
          mono
          inputMode="numeric"
          autoComplete={mode === "mobile" ? "tel-national" : "off"}
          value={mode === "mobile" ? groupDigits(value, [5, 5]) : groupDigits(value, [4, 4, 4])}
          onChange={handleChange}
          onBlur={markTouched}
          placeholder={mode === "mobile" ? "98450 12468" : "0000 0000 0000"}
          onDoubleClick={fillDemo}
        />
      </div>
      <div className="space-y-4 px-6 pb-8">
        <p className="text-caption text-ink-2 text-pretty">{t("signin.terms")}</p>
        <Button type="submit" block>
          {t("signin.send")}
        </Button>
      </div>
    </form>
  );
}

// ─── OTP ───────────────────────────────────────────────────────────────────────────────────
export function OtpScreen({ next = "/m/pin" }: { next?: string }) {
  const t = useT();
  const navigate = useNavigate();
  const profile = useApp(function selectProfile(s) {
    return s.profile;
  });
  const [code, setCode] = useState("");
  const [autofilled, setAutofilled] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [tries, setTries] = useState(3);
  const [seconds, setSeconds] = useState(30);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(function simulateSmsAutofill() {
    const timer = window.setTimeout(function fill() {
      setCode(function keepTyped(current) {
        if (current.length > 0) return current;
        setAutofilled(true);
        return "482916";
      });
    }, 1800);
    return function cancel() {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(
    function countdown() {
      if (seconds <= 0) return;
      const timer = window.setTimeout(function tick() {
        setSeconds(seconds - 1);
      }, 1000);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [seconds],
  );

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setAutofilled(false);
    setError(undefined);
    setCode(digitsOnly(event.target.value).slice(0, 6));
  }
  function resend() {
    setSeconds(30);
    setCode("");
    setError(undefined);
  }
  function focusInput() {
    inputRef.current?.focus();
  }
  function verify(event: React.FormEvent) {
    event.preventDefault();
    if (code.length < 6) return;
    if (code === "000000") {
      const left = tries - 1;
      setTries(left);
      setError(t("otp.wrong", { n: left }));
      setCode("");
      return;
    }
    navigate(next);
  }

  const boxes = [];
  for (let i = 0; i < 6; i += 1) {
    const char = code[i];
    const active = i === code.length;
    boxes.push(
      <span
        key={i}
        className={cn(
          "grid h-15 w-12 place-items-center rounded-[14px] bg-surface font-mono text-[26px] font-medium tabular ring-1 ring-inset transition-shadow",
          error ? "ring-2 ring-danger" : active ? "ring-2 ring-focus" : char ? "ring-outline" : "ring-line",
        )}
      >
        {char ?? ""}
      </span>,
    );
  }

  return (
    <form onSubmit={verify} className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <TopBar />
      <div className="flex-1 px-6 pt-2">
        <h1 className="text-title1 font-semibold tracking-tight">{t("otp.title")}</h1>
        <p className="mt-2 text-body text-ink-2">
          {t("otp.sentTo", { mobile: profile.mobileMasked })}{" "}
          <button type="button" className="font-medium text-seal underline-offset-4 hover:underline" onClick={function back() { navigate(-1); }}>
            {t("otp.change")}
          </button>
        </p>
        <div className="relative mt-8" onClick={focusInput}>
          <div aria-hidden className="flex justify-between gap-2">
            {boxes}
          </div>
          <input
            ref={inputRef}
            aria-label={t("otp.title")}
            autoFocus
            autoComplete="one-time-code"
            inputMode="numeric"
            value={code}
            onChange={handleChange}
            className="absolute inset-0 opacity-0"
          />
        </div>
        <div className="mt-4 min-h-6">
          {error ? (
            <p role="alert" className="text-footnote text-danger">
              {error}
            </p>
          ) : autofilled ? (
            <p className="flex items-center gap-1.5 text-footnote text-verified">
              <BadgeCheck aria-hidden className="size-4" strokeWidth={1.75} />
              {t("otp.autofilled")}
            </p>
          ) : null}
        </div>
        <div className="mt-6">
          {seconds > 0 ? (
            <p className="text-footnote text-ink-2 tabular">{t("otp.resendIn", { s: seconds })}</p>
          ) : (
            <Button variant="link" size="sm" onClick={resend}>
              {t("otp.resend")}
            </Button>
          )}
        </div>
      </div>
      <div className="space-y-3 px-6 pb-8">
        <p className="text-center text-caption text-ink-3">{t("otp.demoHint")}</p>
        <Button type="submit" block disabled={code.length < 6}>
          {t("otp.verify")}
        </Button>
      </div>
    </form>
  );
}

// ─── PIN ───────────────────────────────────────────────────────────────────────────────────
function isWeakPin(pin: string): boolean {
  if (/^(\d)\1{5}$/.test(pin)) return true;
  return ["123456", "654321", "012345", "123123", "111222"].includes(pin);
}

export function SetPinScreen() {
  const t = useT();
  const navigate = useNavigate();
  const setPinSet = useApp(function select(s) {
    return s.setPinSet;
  });
  const [first, setFirst] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [shake, setShake] = useState(0);

  function handleChange(next: string) {
    setError(undefined);
    setValue(next);
    if (next.length < 6) return;
    window.setTimeout(function evaluate() {
      if (first === null) {
        if (isWeakPin(next)) {
          setError(t("pin.weak"));
          setShake(shake + 1);
          setValue("");
          return;
        }
        setFirst(next);
        setValue("");
        return;
      }
      if (next !== first) {
        setError(t("pin.mismatch"));
        setShake(shake + 1);
        setFirst(null);
        setValue("");
        return;
      }
      setPinSet(true);
      navigate("/m/biometric");
    }, 160);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <TopBar />
      <div className="px-6 pt-2 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={first === null ? "set" : "confirm"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
            <h1 className="text-title1 font-semibold tracking-tight">{t(first === null ? "pin.title" : "pin.confirmTitle")}</h1>
            <p className="mt-2 text-body text-ink-2">{t("pin.body")}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-auto pb-10">
        <PinPad value={value} onChange={handleChange} error={error} shakeKey={shake} />
      </div>
    </div>
  );
}

// ─── Biometric ────────────────────────────────────────────────────────────────────────────
export function BiometricScreen() {
  const t = useT();
  const navigate = useNavigate();
  const setBiometric = useApp(function select(s) {
    return s.setBiometric;
  });
  function enable() {
    setBiometric(true);
    navigate("/m/discovery");
  }
  function later() {
    setBiometric(false);
    navigate("/m/discovery");
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <div className="relative grid size-40 place-items-center">
          <Guilloche seed="bio" variant="rosette" width={160} height={160} color="var(--seal)" opacity={0.3} rings={12} className="absolute inset-0 size-full" />
          <span className="grid size-20 place-items-center rounded-[24px] bg-surface text-seal shadow-2 ring-1 ring-line">
            <Fingerprint aria-hidden className="size-10" strokeWidth={1.5} />
          </span>
        </div>
        <h1 className="mt-8 text-title1 font-semibold tracking-tight text-balance">{t("bio.title")}</h1>
        <p className="mt-3 max-w-[30ch] text-body text-ink-2 text-pretty">{t("bio.body")}</p>
      </div>
      <div className="space-y-3 px-6 pb-8">
        <Button block onClick={enable}>
          {t("bio.on")}
        </Button>
        <Button block variant="ghost" onClick={later}>
          {t("bio.later")}
        </Button>
      </div>
    </div>
  );
}

// ─── First-use auto-discovery ─────────────────────────────────────────────────────────────
export function DiscoveryScreen() {
  const t = useT();
  const l = useL();
  const navigate = useNavigate();
  const profile = useApp(function selectProfile(s) {
    return s.profile;
  });
  const setStage = useApp(function select(s) {
    return s.setStage;
  });
  const [found, setFound] = useState(false);
  const issued = useMemo(
    function pickIssued() {
      return profile.docs.filter(function isIssued(d) {
        return d.provenance === "issued";
      });
    },
    [profile.docs],
  );

  useEffect(function reveal() {
    const timer = window.setTimeout(function show() {
      setFound(true);
    }, 1700);
    return function cancel() {
      window.clearTimeout(timer);
    };
  }, []);

  function open() {
    setStage("ready");
    emit("screen.view", { screen: "discovery-complete" });
    navigate("/m/home", { replace: true });
  }

  function renderDoc(doc: (typeof issued)[number], index: number) {
    return (
      <motion.li key={doc.id} initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ ...spring, delay: 0.15 + staggerDelay(index) * 2 }} className="flex items-center gap-3 rounded-[16px] bg-surface p-3 shadow-1 ring-1 ring-line">
        <DocThumb doc={doc} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-footnote font-semibold">{l(doc.title)}</p>
          <p className="truncate text-caption text-ink-2">{doc.issuerShort}</p>
        </div>
        <MiniSeal className="text-verified" />
      </motion.li>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <AnimatePresence mode="wait">
        {!found ? (
          <motion.div key="searching" exit={{ opacity: 0 }} className="flex flex-1 flex-col items-center justify-center px-8 text-center" aria-live="polite">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }} className="size-44">
              <Guilloche seed="discovery" variant="rosette" width={176} height={176} color="var(--seal)" opacity={0.45} rings={16} draw className="size-full" />
            </motion.div>
            <p className="mt-8 text-body text-ink-2">{t("discovery.searching")}</p>
          </motion.div>
        ) : (
          <motion.div key="found" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex min-h-0 flex-1 flex-col">
            <div className="px-6 pt-6">
              <span className="inline-grid size-12 place-items-center rounded-full bg-verified-soft text-verified">
                <BadgeCheck aria-hidden className="size-6" strokeWidth={1.75} />
              </span>
              <h1 className="mt-4 text-title1 font-semibold tracking-tight text-balance" aria-live="polite">
                {issued.length > 0 ? t("discovery.found", { n: issued.length }) : t("discovery.none")}
              </h1>
              <p className="mt-2 text-body text-ink-2">{issued.length > 0 ? t("discovery.body") : t("discovery.noneBody")}</p>
            </div>
            <ul className="mt-6 min-h-0 flex-1 space-y-2.5 overflow-y-auto px-6 pb-4">{issued.map(renderDoc)}</ul>
            <div className="px-6 pt-2 pb-8">
              <Button block onClick={open}>
                {t("discovery.open")}
                <ArrowRight />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
