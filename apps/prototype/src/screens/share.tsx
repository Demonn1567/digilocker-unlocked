import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { ArrowRight, Check, Clock3, Copy, EyeOff, FilePlus2, Link2, Mail, MessageCircle, Package, Share2, ShieldCheck } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { bundles, purposePresets } from "@/data/catalogue";
import type { Bundle, Doc, ExpiryKey, RevealLevel, Share } from "@/data/types";
import { DocThumb } from "@/components/brand/doc-card";
import { Guilloche } from "@/components/brand/guilloche";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Field } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { Sheet } from "@/components/ui/sheet";
import { Modal } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { StepProgress } from "@/components/ui/states";
import { useIsPhone } from "@/components/shell/use-media";
import { useL, useLang, useT, type MessageKey } from "@/i18n";
import { formatDate, formatDateTime } from "@/lib/format";
import { purposeLabel } from "@/lib/purpose";
import { appUrl, backendEnabled, shortLink } from "@/lib/backend";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/use-now";
import { spring } from "@/lib/motion";

const EXPIRIES: { key: ExpiryKey; label: MessageKey; hours: number }[] = [
  { key: "1h", label: "share.e1h", hours: 1 },
  { key: "24h", label: "share.e24h", hours: 24 },
  { key: "7d", label: "share.e7d", hours: 168 },
  { key: "30d", label: "share.e30d", hours: 720 },
];

type Step = 1 | 2 | 3 | 4;

function latestOfType(docs: Doc[], typeId: string): Doc | undefined {
  let best: Doc | undefined;
  for (const doc of docs) {
    if (doc.typeId !== typeId) continue;
    if (!best || doc.issuedOn > best.issuedOn) best = doc;
  }
  return best;
}

export function bundleContents(bundle: Bundle, docs: Doc[]) {
  const present: Doc[] = [];
  const missing: string[] = [];
  for (const typeId of bundle.typeIds) {
    const doc = latestOfType(docs, typeId);
    if (doc) present.push(doc);
    else missing.push(typeId);
  }
  return { present, missing };
}

function defaultHidden(doc: Doc): string[] {
  const hidden: string[] = [];
  for (const field of doc.fields) {
    if (field.shareable === "optional") hidden.push(field.key);
  }
  return hidden;
}

const MISSING_TITLES: Record<string, { en: string; hi: string }> = {
  class12: { en: "Class XII marksheet", hi: "कक्षा 12 की अंकतालिका" },
  class10: { en: "Class X marksheet", hi: "कक्षा 10 की अंकतालिका" },
  pan: { en: "PAN card", hi: "पैन कार्ड" },
  semgrade: { en: "Semester grade card", hi: "सेमेस्टर ग्रेड कार्ड" },
  apaar: { en: "APAAR ID card", hi: "अपार आईडी कार्ड" },
  aadhaar: { en: "Aadhaar card", hi: "आधार कार्ड" },
};

// ─── Step 1: what ─────────────────────────────────────────────────────────────────────────
function PickStep({ selected, setSelected, bundleId, setBundleId, onGetMissing }: { selected: string[]; setSelected: (ids: string[]) => void; bundleId?: string; setBundleId: (id?: string) => void; onGetMissing: (typeId: string) => void }) {
  const t = useT();
  const l = useL();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });

  function renderBundle(bundle: Bundle) {
    const { present, missing } = bundleContents(bundle, docs);
    const active = bundleId === bundle.id;
    function choose() {
      setBundleId(bundle.id);
      setSelected(
        present.map(function idOf(d) {
          return d.id;
        }),
      );
    }
    function renderMissing(typeId: string) {
      function get() {
        onGetMissing(typeId);
      }
      const title = MISSING_TITLES[typeId] ?? { en: typeId, hi: typeId };
      return (
        <div key={typeId} className="flex items-center justify-between gap-3">
          <p className="text-footnote text-ink text-pretty">{t("share.missingInPack", { doc: l(title) })}</p>
          <Button size="sm" variant="secondary" onClick={get} className="shrink-0">
            <FilePlus2 />
            {t("share.getIt")}
          </Button>
        </div>
      );
    }
    return (
      <div key={bundle.id} className={cn("rounded-[18px] bg-surface ring-inset transition-shadow", active ? "shadow-2 ring-2 ring-seal" : "shadow-1 ring-1 ring-line")}>
        <button type="button" onClick={choose} aria-pressed={active} className="flex w-full items-center gap-3.5 p-4 text-left">
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-[12px]", active ? "bg-seal text-on-seal" : "bg-seal-soft text-seal")}>
            <Package aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-body font-semibold">{l(bundle.name)}</span>
            <span className="block truncate text-caption text-ink-2">{l(bundle.description)}</span>
          </span>
          <span className="shrink-0 font-mono text-caption text-ink-2 tabular">
            {present.length}/{bundle.typeIds.length}
          </span>
        </button>
        {active && missing.length > 0 ? <div className="mx-4 mb-4 space-y-2 rounded-[14px] bg-warn-soft p-3">{missing.map(renderMissing)}</div> : null}
      </div>
    );
  }

  function renderDoc(doc: Doc) {
    const checked = selected.includes(doc.id);
    function toggle() {
      setBundleId(undefined);
      setSelected(
        checked
          ? selected.filter(function other(id) {
              return id !== doc.id;
            })
          : [...selected, doc.id],
      );
    }
    return (
      <li key={doc.id}>
        <button type="button" role="checkbox" aria-checked={checked} onClick={toggle} className="flex min-h-16 w-full items-center gap-3.5 rounded-[14px] px-2 py-2 text-left hover:bg-paper-2">
          <DocThumb doc={doc} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-body font-medium">{l(doc.title)}</span>
            <span className="block truncate text-caption text-ink-2">{doc.issuerShort}</span>
          </span>
          <span className={cn("grid size-6 shrink-0 place-items-center rounded-[7px] ring-[1.5px] ring-inset transition-colors", checked ? "bg-seal ring-seal" : "ring-outline")}>{checked ? <Check aria-hidden className="size-4 text-white" strokeWidth={2.5} /> : null}</span>
        </button>
      </li>
    );
  }

  return (
    <div>
      <p className="mb-3 text-footnote font-semibold text-ink-2">{t("share.packs")}</p>
      <div className="space-y-2.5">{bundles.map(renderBundle)}</div>
      <p className="mt-6 mb-1 text-footnote font-semibold text-ink-2">{t("share.single")}</p>
      <ul>{docs.map(renderDoc)}</ul>
    </div>
  );
}

// ─── Step 2: what they see ─────────────────────────────────────────────────────────────────
interface RevealProps {
  docs: Doc[];
  reveal: Record<string, RevealLevel>;
  setReveal: (r: Record<string, RevealLevel>) => void;
  hidden: Record<string, string[]>;
  setHidden: (h: Record<string, string[]>) => void;
}

function RevealStep({ docs, reveal, setReveal, hidden, setHidden }: RevealProps) {
  const t = useT();
  const l = useL();
  function renderDoc(doc: Doc) {
    const optional = doc.fields.filter(function isOptional(f) {
      return f.shareable === "optional";
    });
    const isAadhaar = doc.typeId === "aadhaar";
    const level = reveal[doc.id] ?? "masked";
    function setLevel(next: RevealLevel) {
      setReveal({ ...reveal, [doc.id]: next });
    }
    function renderField(field: Doc["fields"][number]) {
      const isHidden = (hidden[doc.id] ?? []).includes(field.key);
      function toggle(on: boolean) {
        const current = hidden[doc.id] ?? [];
        setHidden({
          ...hidden,
          [doc.id]: on
            ? current.filter(function other(k) {
                return k !== field.key;
              })
            : [...current, field.key],
        });
      }
      return (
        <div key={field.key} className="flex items-center justify-between gap-3 py-2.5">
          <div className="min-w-0">
            <p className="text-footnote font-medium">{l(field.label)}</p>
            <p className={cn("truncate text-caption", isHidden ? "text-ink-3" : "text-ink-2")}>{isHidden ? t("doc.hidden") : (field.masked ?? field.value)}</p>
          </div>
          <Switch checked={!isHidden} onCheckedChange={toggle} label={t("share.showField", { field: l(field.label) })} />
        </div>
      );
    }
    return (
      <div key={doc.id} className="rounded-[18px] bg-surface p-4 shadow-1 ring-1 ring-line">
        <div className="flex items-center gap-3">
          <DocThumb doc={doc} />
          <p className="min-w-0 flex-1 truncate text-body font-semibold">{l(doc.title)}</p>
        </div>
        {isAadhaar ? (
          <div className="mt-4">
            <Segmented
              label={l(doc.idLabel)}
              value={level}
              onChange={setLevel}
              options={[
                { value: "masked", label: t("share.aadhaarMasked") },
                { value: "full", label: t("share.aadhaarFull") },
              ]}
            />
            <p className="mt-2 flex items-center gap-1.5 font-mono text-footnote text-ink-2">
              {level === "masked" ? <EyeOff aria-hidden className="size-4 text-verified" strokeWidth={1.75} /> : null}
              {level === "masked" ? doc.idMasked : doc.idFull}
            </p>
          </div>
        ) : null}
        {optional.length > 0 ? <div className="mt-2 divide-y divide-line">{optional.map(renderField)}</div> : null}
      </div>
    );
  }
  return (
    <div>
      <p className="mb-4 text-footnote text-ink-2 text-pretty">{t("share.s2Body")}</p>
      <div className="space-y-3">{docs.map(renderDoc)}</div>
    </div>
  );
}

// ─── Step 3: how long and why ─────────────────────────────────────────────────────────────
interface TermsProps {
  expiry: ExpiryKey;
  setExpiry: (e: ExpiryKey) => void;
  purpose: string;
  setPurpose: (p: string) => void;
  recipient: string;
  setRecipient: (r: string) => void;
}

function TermsStep({ expiry, setExpiry, purpose, setPurpose, recipient, setRecipient }: TermsProps) {
  const t = useT();
  const lang = useLang();
  const now = useNow();
  const hours =
    EXPIRIES.find(function byKey(e) {
      return e.key === expiry;
    })?.hours ?? 168;
  function renderExpiry(option: (typeof EXPIRIES)[number]) {
    function select() {
      setExpiry(option.key);
    }
    return (
      <Chip key={option.key} selected={expiry === option.key} onClick={select}>
        {t(option.label)}
      </Chip>
    );
  }
  function renderPurpose(preset: { en: string; hi: string }) {
    function select() {
      setPurpose(preset.en);
    }
    return (
      <Chip key={preset.en} selected={purpose === preset.en} onClick={select}>
        {preset[lang]}
      </Chip>
    );
  }
  function changeRecipient(event: React.ChangeEvent<HTMLInputElement>) {
    setRecipient(event.target.value);
  }
  return (
    <div>
      <p className="mb-3 text-footnote font-semibold">{t("share.expiry")}</p>
      <div className="flex flex-wrap gap-2">{EXPIRIES.map(renderExpiry)}</div>
      <p className="mt-3 flex items-center gap-1.5 text-footnote text-ink-2">
        <Clock3 aria-hidden className="size-4" strokeWidth={1.75} />
        {t("share.until", { date: formatDateTime(now + hours * 3600 * 1000, lang) })}
      </p>
      <p className="mt-7 mb-3 text-footnote font-semibold">{t("share.purpose")}</p>
      <div className="flex flex-wrap gap-2">{purposePresets.map(renderPurpose)}</div>
      <Field className="mt-7" label={`${t("share.recipient")} (${t("common.optional")})`} placeholder={t("share.recipientPh")} value={recipient} onChange={changeRecipient} />
    </div>
  );
}

// ─── Step 4: result ────────────────────────────────────────────────────────────────────────
function ResultStep({ share: created }: { share: Share }) {
  const t = useT();
  // Read the live copy so the "Live link" badge (set when the backend confirms) updates in place.
  const share =
    useApp(function select(s) {
      return s.profile.shares.find(function byId(x) {
        return x.id === created.id;
      });
    }) ?? created;
  const lang = useLang();
  const url = appUrl(`s/${share.code}`);
  let hiddenCount = 0;
  for (const keys of Object.values(share.hiddenFields)) hiddenCount += keys.length;
  const aadhaarMasked = Object.values(share.reveal).includes("masked");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard can be blocked; the toast still confirms the intent in the prototype.
    }
    toast(t("share.linkCopied"), { icon: <Check className="size-5" /> });
  }
  function sendVia(channel: string) {
    toast(`${channel} →`, { description: url });
  }
  function whatsapp() {
    sendVia(t("share.whatsapp"));
  }
  function email() {
    sendVia(t("share.email"));
  }
  async function more() {
    try {
      if (typeof navigator.share === "function") await navigator.share({ title: share.purpose, url });
      else sendVia(t("share.more"));
    } catch {
      // The user dismissed the native share sheet.
    }
  }
  const actions = [
    { label: t("share.copyLink"), icon: <Copy />, onClick: copy, primary: true },
    { label: t("share.whatsapp"), icon: <MessageCircle />, onClick: whatsapp, primary: false },
    { label: t("share.email"), icon: <Mail />, onClick: email, primary: false },
    { label: t("share.more"), icon: <Share2 />, onClick: more, primary: false },
  ];
  function renderAction(action: (typeof actions)[number]) {
    return (
      <button key={action.label} type="button" onClick={action.onClick} className="flex flex-col items-center gap-2 rounded-[14px] py-2 transition-transform active:scale-[0.96]">
        <span className={cn("grid size-13 place-items-center rounded-full [&_svg]:size-[22px] [&_svg]:stroke-[1.75]", action.primary ? "bg-seal text-on-seal shadow-2" : "bg-surface text-ink shadow-1 ring-1 ring-line")}>{action.icon}</span>
        <span className="text-center text-caption leading-tight font-medium">{action.label}</span>
      </button>
    );
  }
  return (
    <div className="pb-2">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={spring} className="relative overflow-hidden rounded-[22px] bg-ink p-5 text-on-ink">
        <Guilloche seed={share.code} variant="rosette" width={280} height={280} color="var(--on-ink)" opacity={0.14} className="absolute -top-20 -right-20 size-[280px]" />
        <p className="relative flex items-center gap-1.5 text-caption text-on-ink/75">
          <Link2 aria-hidden className="size-3.5" strokeWidth={2} />
          {purposeLabel(share.purpose, lang)}
        </p>
        <p className="relative mt-2 font-mono text-callout tracking-[0.02em] break-all" data-testid="share-link">
          {shortLink(share.code)}
        </p>
        <div className="relative mt-4 flex flex-wrap gap-2">
          {aadhaarMasked ? (
            <span className="inline-flex items-center gap-1 rounded-chip bg-white/12 px-2.5 py-1 text-caption">
              <EyeOff aria-hidden className="size-3.5" strokeWidth={2} />
              {t("share.summaryMasked")}
            </span>
          ) : null}
          {hiddenCount > 0 ? <span className="rounded-chip bg-white/12 px-2.5 py-1 text-caption">{t("share.summaryHidden", { n: hiddenCount })}</span> : null}
          {backendEnabled() ? (
            <span className="inline-flex items-center gap-1.5 rounded-chip bg-white/12 px-2.5 py-1 text-caption">
              <span aria-hidden className={share.remote ? "size-2 rounded-full bg-[oklch(0.78_0.16_150)]" : "size-2 animate-pulse rounded-full bg-white/60"} />
              {share.remote ? t("share.live") : t("share.publishing")}
            </span>
          ) : null}
          <span className="inline-flex items-center gap-1 rounded-chip bg-white/12 px-2.5 py-1 text-caption">
            <Clock3 aria-hidden className="size-3.5" strokeWidth={2} />
            {formatDate(share.expiresAt, lang)}
          </span>
        </div>
      </motion.div>

      <div className="mt-4 grid grid-cols-4 gap-2">{actions.map(renderAction)}</div>

      <div className="mt-5 flex items-center gap-4 rounded-[18px] bg-surface p-4 shadow-1 ring-1 ring-line">
        <div className="shrink-0 rounded-[12px] bg-white p-2 ring-1 ring-line">
          <QRCodeSVG title="QR code" value={url} size={96} level="M" fgColor="#141a2b" />
        </div>
        <div className="min-w-0">
          <p className="text-footnote font-semibold">{t("share.qr")}</p>
          <p className="mt-1 text-caption text-ink-2 text-pretty">{t("share.readyBody", { n: share.docIds.length, date: formatDateTime(share.expiresAt, lang) })}</p>
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-caption text-ink-2">
        <ShieldCheck aria-hidden className="size-4 text-verified" strokeWidth={1.75} />
        {t("access.title")} → {t("access.revoke")}
      </p>
    </div>
  );
}

// ─── Flow state ───────────────────────────────────────────────────────────────────────────
interface FlowInit {
  bundleId?: string;
  selected: string[];
  expiry: ExpiryKey;
  purpose: string;
}

function initialFlow(preset: { bundleId?: string; docIds?: string[] }, docs: Doc[]): FlowInit {
  const bundle = bundles.find(function byId(b) {
    return b.id === preset.bundleId;
  });
  if (bundle) {
    return {
      bundleId: bundle.id,
      selected: bundleContents(bundle, docs).present.map(function idOf(d) {
        return d.id;
      }),
      expiry: bundle.suggestedExpiry,
      purpose: bundle.suggestedPurpose,
    };
  }
  return { selected: preset.docIds ?? [], expiry: "7d", purpose: purposePresets[0]?.en ?? "" };
}

// State lives in a component that is remounted (keyed by a nonce) every time the sheet opens,
// so each share starts clean without resetting state inside an effect.
function useShareFlow() {
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const createShare = useApp(function select(s) {
    return s.createShare;
  });
  const preset = useUi(function select(s) {
    return s.sharePreset;
  });
  const [init] = useState(function computeInit() {
    return initialFlow(preset, docs);
  });
  const [step, setStep] = useState<Step>(1);
  const [bundleId, setBundleId] = useState<string | undefined>(init.bundleId);
  const [selected, setSelected] = useState<string[]>(init.selected);
  const [reveal, setReveal] = useState<Record<string, RevealLevel>>({});
  const [hidden, setHidden] = useState<Record<string, string[]>>({});
  const [expiry, setExpiry] = useState<ExpiryKey>(init.expiry);
  const [purpose, setPurpose] = useState(init.purpose);
  const [recipient, setRecipient] = useState("");
  const [created, setCreated] = useState<Share | undefined>();

  const selectedDocs = useMemo(
    function pick() {
      return docs.filter(function isSelected(d) {
        return selected.includes(d.id);
      });
    },
    [docs, selected],
  );

  function next() {
    if (step === 1) {
      const nextHidden: Record<string, string[]> = {};
      const nextReveal: Record<string, RevealLevel> = {};
      for (const doc of selectedDocs) {
        nextHidden[doc.id] = hidden[doc.id] ?? defaultHidden(doc);
        if (doc.typeId === "aadhaar") nextReveal[doc.id] = reveal[doc.id] ?? "masked";
      }
      setHidden(nextHidden);
      setReveal(nextReveal);
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      const share = createShare({ docIds: selected, reveal, hiddenFields: hidden, purpose, recipient: recipient || purpose, expiry, bundleId });
      setCreated(share);
      setStep(4);
    }
  }
  function back() {
    if (step > 1 && step < 4) setStep((step - 1) as Step);
  }

  return { step, next, back, bundleId, setBundleId, selected, setSelected, selectedDocs, reveal, setReveal, hidden, setHidden, expiry, setExpiry, purpose, setPurpose, recipient, setRecipient, created };
}

type ShareFlowState = ReturnType<typeof useShareFlow>;

const TITLES: Record<Step, MessageKey> = { 1: "share.s1", 2: "share.s2", 3: "share.s3", 4: "share.s4" };

function ShareBody({ flow, onGetMissing }: { flow: ShareFlowState; onGetMissing: (typeId: string) => void }) {
  const t = useT();
  return (
    <div>
      {flow.step < 4 ? (
        <div className="mb-5">
          <StepProgress step={flow.step} total={3} label={t("common.step", { n: flow.step, total: 3 })} />
        </div>
      ) : null}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={flow.step} initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: 0.16 }}>
          {flow.step === 1 ? <PickStep selected={flow.selected} setSelected={flow.setSelected} bundleId={flow.bundleId} setBundleId={flow.setBundleId} onGetMissing={onGetMissing} /> : null}
          {flow.step === 2 ? <RevealStep docs={flow.selectedDocs} reveal={flow.reveal} setReveal={flow.setReveal} hidden={flow.hidden} setHidden={flow.setHidden} /> : null}
          {flow.step === 3 ? <TermsStep expiry={flow.expiry} setExpiry={flow.setExpiry} purpose={flow.purpose} setPurpose={flow.setPurpose} recipient={flow.recipient} setRecipient={flow.setRecipient} /> : null}
          {flow.step === 4 && flow.created ? <ResultStep share={flow.created} /> : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ShareFooter({ flow, onDone }: { flow: ShareFlowState; onDone: () => void }) {
  const t = useT();
  if (flow.step === 4) {
    return (
      <Button block variant="secondary" onClick={onDone}>
        {t("common.done")}
      </Button>
    );
  }
  const label = flow.step === 3 ? t("share.create") : flow.step === 1 && flow.selected.length > 0 ? `${t("common.continue")} · ${t("share.selected", { n: flow.selected.length })}` : t("common.continue");
  return (
    <div className="flex gap-3">
      {flow.step > 1 ? (
        <Button variant="secondary" onClick={flow.back} className="px-5">
          {t("common.back")}
        </Button>
      ) : null}
      <Button className="flex-1" onClick={flow.next} disabled={flow.selected.length === 0}>
        {label}
        {flow.step === 3 ? <Link2 /> : <ArrowRight />}
      </Button>
    </div>
  );
}

function ShareHost({ basePath }: { basePath: string }) {
  const t = useT();
  const navigate = useNavigate();
  const phone = useIsPhone();
  const open = useUi(function select(s) {
    return s.shareOpen;
  });
  const close = useUi(function select(s) {
    return s.closeShare;
  });
  const flow = useShareFlow();
  function handleOpenChange(next: boolean) {
    if (!next) close();
  }
  function getMissing(typeId: string) {
    close();
    navigate(`${basePath}/get?type=${typeId}`);
  }
  if (basePath === "/d" && !phone) {
    return (
      <Modal open={open} onOpenChange={handleOpenChange} title={t(TITLES[flow.step])} width={620} footer={<ShareFooter flow={flow} onDone={close} />}>
        <ShareBody flow={flow} onGetMissing={getMissing} />
      </Modal>
    );
  }
  return (
    <Sheet open={open} onOpenChange={handleOpenChange} title={t(TITLES[flow.step])} tall footer={<ShareFooter flow={flow} onDone={close} />} testId="share-sheet">
      <ShareBody flow={flow} onGetMissing={getMissing} />
    </Sheet>
  );
}

export function ShareSheet({ basePath = "/m" }: { basePath?: string }) {
  const nonce = useUi(function select(s) {
    return s.shareNonce;
  });
  return <ShareHost key={nonce} basePath={basePath} />;
}
