import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Clock3, EyeOff, Link2Off, ShieldOff, TimerOff } from "lucide-react";
import { profiles, type ProfileKey } from "@/data/profiles";
import type { Doc } from "@/data/types";
import { DocCard } from "@/components/brand/doc-card";
import { MiniSeal } from "@/components/brand/seal";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Wordmark } from "@/components/brand/wordmark";
import { Skeleton } from "@/components/ui/states";
import { openShare, shareStatus, type OpenResult } from "@/lib/backend";
import { formatDate, formatDateTime, formatDuration } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { useL, useLang } from "@/i18n";

const PROTOTYPE_NOTE = "Student prototype · fictional documents · not a real DigiLocker verification";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-paper">
      <Guilloche seed="viewer" variant="rosette" width={900} height={900} color="var(--seal)" opacity={0.06} className="pointer-events-none absolute -top-96 -right-80 size-[900px]" />
      <div className="relative mx-auto flex min-h-dvh max-w-[720px] flex-col px-4 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Wordmark size="sm" />
          <ConceptTag text="Student concept · not official" />
        </header>
        <main className="flex flex-1 flex-col pt-8">{children}</main>
        <footer className="pt-10 text-center text-caption text-ink-3">{PROTOTYPE_NOTE}</footer>
      </div>
    </div>
  );
}

function StatusPanel({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="my-auto flex flex-col items-center py-16 text-center" role="status">
      <span className="grid size-16 place-items-center rounded-[20px] bg-surface text-ink-2 shadow-1 ring-1 ring-line [&_svg]:size-7">{icon}</span>
      <h1 className="mt-6 text-title1 font-semibold tracking-tight text-balance">{title}</h1>
      <p className="mt-2 max-w-[42ch] text-body text-ink-2 text-pretty">{body}</p>
    </motion.div>
  );
}

function SharedDoc({ doc, masked, hidden }: { doc: Doc; masked: boolean; hidden: string[] }) {
  const l = useL();
  const lang = useLang();
  const id = doc.typeId === "aadhaar" && !masked ? doc.idFull : doc.idMasked;
  return (
    <article className="overflow-hidden rounded-[24px] bg-surface shadow-2 ring-1 ring-line">
      <div className="p-4 pb-0">
        <DocCard doc={{ ...doc, idMasked: id, isNew: false }} />
      </div>
      <div className="p-5">
        {doc.provenance === "issued" ? (
          <p className="flex items-start gap-2 rounded-[14px] bg-verified-soft p-3 text-footnote text-verified">
            <MiniSeal className="mt-0.5 shrink-0 text-verified" />
            <span>
              Issued by <b>{doc.issuerShort}</b>. In a real deployment this is checked with the issuer when the link opens.
            </span>
          </p>
        ) : (
          <p className="rounded-[14px] bg-self-soft p-3 text-footnote text-self">Uploaded by the holder, not verified by an issuer.</p>
        )}
        <dl className="mt-3 divide-y divide-line">
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-footnote text-ink-2">{l(doc.idLabel)}</dt>
            <dd className="font-mono text-footnote font-medium tabular">{id}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2.5">
            <dt className="text-footnote text-ink-2">Issued on</dt>
            <dd className="font-mono text-footnote tabular">{formatDate(doc.issuedOn, lang)}</dd>
          </div>
          {doc.fields.map(function field(f) {
            const isHidden = hidden.includes(f.key);
            return (
              <div key={f.key} className="flex justify-between gap-4 py-2.5">
                <dt className="text-footnote text-ink-2">{l(f.label)}</dt>
                <dd className={isHidden ? "flex items-center gap-1.5 text-footnote text-ink-3" : "text-right text-footnote font-medium"}>
                  {isHidden ? (
                    <>
                      <EyeOff aria-hidden className="size-4" strokeWidth={1.75} />
                      Hidden by the sender
                    </>
                  ) : (
                    (f.masked ?? f.value)
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </article>
  );
}

// What a recruiter or college sees when they open a shared link.
export function ShareViewer() {
  const { code = "" } = useParams();
  const now = useNow(1000);
  const [result, setResult] = useState<OpenResult | null>(null);
  const [live, setLive] = useState<string>("ok");

  useEffect(
    function load() {
      let alive = true;
      void openShare(code).then(function done(r) {
        if (alive) setResult(r);
      });
      return function cancel() {
        alive = false;
      };
    },
    [code],
  );

  useEffect(
    function watch() {
      if (result?.status !== "ok") return;
      const timer = window.setInterval(function poll() {
        void shareStatus(code).then(setLive);
      }, 4000);
      return function stop() {
        window.clearInterval(timer);
      };
    },
    [code, result],
  );

  if (!result) {
    return (
      <Frame>
        <div className="space-y-4" aria-busy="true">
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-[260px] rounded-[24px]" />
        </div>
      </Frame>
    );
  }
  if (result.status === "unavailable") return <Frame><StatusPanel icon={<Link2Off />} title="This link can't be checked right now" body="The prototype's link service isn't reachable. Check your connection and refresh." /></Frame>;
  if (result.status === "not_found") return <Frame><StatusPanel icon={<Link2Off />} title="No share with this code" body={`“${code.toUpperCase()}” doesn't match any link. Check that the whole link was copied.`} /></Frame>;
  if (result.status === "expired") return <Frame><StatusPanel icon={<TimerOff />} title="This link has expired" body={`It stopped working on ${formatDateTime(Date.parse(result.expires_at), "en")}. Ask the sender for a new one.`} /></Frame>;
  if (result.status === "revoked") return <Frame><StatusPanel icon={<ShieldOff />} title="The sender took this link back" body="These documents are no longer shared with you." /></Frame>;

  const profileKey = (result.payload.profile in profiles ? result.payload.profile : "ananya") as ProfileKey;
  const profile = profiles[profileKey];
  const docs = result.payload.docIds
    .map(function find(id) {
      return profile.docs.find(function byId(d) {
        return d.id === id;
      });
    })
    .filter(function present(d): d is Doc {
      return Boolean(d);
    });
  const expiresAt = Date.parse(result.expires_at);
  const expiredNow = expiresAt <= now;

  return (
    <Frame>
      <AnimatePresence mode="wait">
        {live === "revoked" || expiredNow ? (
          <StatusPanel key="gone" icon={live === "revoked" ? <ShieldOff /> : <TimerOff />} title={live === "revoked" ? "The sender just took this link back" : "This link just expired"} body="These documents are no longer shared with you. Anything you didn't download is gone from this page." />
        ) : (
          <motion.div key="docs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
            <p className="font-mono text-caption font-semibold tracking-[0.12em] text-seal uppercase">Shared with you</p>
            <h1 className="mt-2 text-title1 font-semibold tracking-tight text-balance">{profile.name} shared {docs.length === 1 ? "1 document" : `${docs.length} documents`}</h1>
            <div className="mt-4 flex flex-wrap gap-2 text-footnote">
              <span className="inline-flex items-center gap-1.5 rounded-chip bg-surface px-3 py-1.5 ring-1 ring-line">
                <BadgeCheck aria-hidden className="size-4 text-seal" strokeWidth={1.75} />
                {result.purpose}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-chip bg-warn-soft px-3 py-1.5 font-medium text-warn tabular">
                <Clock3 aria-hidden className="size-4" strokeWidth={1.75} />
                Expires in {formatDuration(expiresAt - now, "en")}
              </span>
              {result.recipient && result.recipient !== result.purpose ? <span className="rounded-chip bg-surface px-3 py-1.5 ring-1 ring-line">For: {result.recipient}</span> : null}
            </div>
            <p className="mt-4 text-footnote text-ink-2 text-pretty">
              Only what the sender chose is visible. They can see that this link was opened, and can take it back at any time; this page updates within seconds if they do.
            </p>
            <div className="mt-6 space-y-5">
              {docs.map(function render(doc) {
                return <SharedDoc key={doc.id} doc={doc} masked={(result.payload.reveal[doc.id] ?? "masked") === "masked"} hidden={result.payload.hidden[doc.id] ?? []} />;
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Frame>
  );
}

// The page behind a document's "Show QR": confirms a single document, minimal fields only.
export function DocVerifier() {
  const { profile: key = "ananya", id = "" } = useParams();
  const profile = profiles[(key in profiles ? key : "ananya") as ProfileKey];
  const doc = profile.docs.find(function byId(d) {
    return d.id === id;
  });
  if (!doc) return <Frame><StatusPanel icon={<Link2Off />} title="Document not found" body="This QR doesn't match a document in the prototype." /></Frame>;
  return (
    <Frame>
      <p className="font-mono text-caption font-semibold tracking-[0.12em] text-seal uppercase">Verification</p>
      <h1 className="mt-2 text-title1 font-semibold tracking-tight">{doc.provenance === "issued" ? "Genuine document" : "Uploaded copy"}</h1>
      <p className="mt-2 text-body text-ink-2">Only the name, document type and masked number are shown. Nothing else leaves the holder's phone.</p>
      <div className="mt-6">
        <SharedDoc doc={{ ...doc, fields: doc.fields.filter(function nameOnly(f) { return f.key === "name"; }) }} masked hidden={[]} />
      </div>
      <Link to="/" className="mt-8 text-center text-footnote text-seal underline-offset-4 hover:underline">
        What is DigiLocker, Unlocked?
      </Link>
    </Frame>
  );
}
