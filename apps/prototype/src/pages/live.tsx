import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "motion/react";
import { Eye, RotateCcw, ShieldOff } from "lucide-react";
import { profiles } from "@/data/profiles";
import { Button } from "@/components/ui/button";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Wordmark } from "@/components/brand/wordmark";
import { appUrl, backendEnabled, createRemoteShare, setRemoteRevoked, shareViews } from "@/lib/backend";

function newCode(): string {
  const alphabet = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 8; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
    if (i === 3) code += "-";
  }
  return code;
}

const PACK = ["aadhaar", "pan", "class10", "sem6"];

// Presenter mode for the seminar: the audience scans, documents open on their phones, the view
// count climbs on the projector, and "Take back" flips every open phone to "revoked".
export function LivePage() {
  const [code, setCode] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [views, setViews] = useState(0);
  const [revoked, setRevoked] = useState(false);
  const [busy, setBusy] = useState(false);

  // State is only set after the network call resolves, so this is safe to start from an effect.
  async function start() {
    const next = newCode();
    const ann = profiles.ananya;
    const hidden: Record<string, string[]> = {};
    for (const id of PACK) {
      const doc = ann.docs.find(function byId(d) {
        return d.id === id;
      });
      hidden[id] = (doc?.fields ?? [])
        .filter(function optional(f) {
          return f.shareable === "optional";
        })
        .map(function key(f) {
          return f.key;
        });
    }
    const ok = await createRemoteShare({ code: next, purpose: "Seminar demo: placement verification", recipient: "", expiresAt: Date.now() + 2 * 3600 * 1000, payload: { profile: "ananya", docIds: PACK, reveal: { aadhaar: "masked" }, hidden } });
    if (ok) {
      setViews(0);
      setRevoked(false);
      setFailed(false);
      setCode(next);
    } else setFailed(true);
  }

  useEffect(function begin() {
    // start() only sets state after an awaited network call (not synchronously).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (backendEnabled()) void start();
  }, []);

  useEffect(
    function poll() {
      if (!code) return;
      const timer = window.setInterval(function check() {
        void shareViews(code).then(function update(r) {
          if (r) setViews(r.views);
        });
      }, 1500);
      return function stop() {
        window.clearInterval(timer);
      };
    },
    [code],
  );

  async function toggle() {
    if (!code) return;
    setBusy(true);
    const ok = await setRemoteRevoked(code, !revoked);
    if (ok) setRevoked(!revoked);
    setBusy(false);
  }
  function restart() {
    void start();
  }

  const url = code ? appUrl(`s/${code}`) : "";
  return (
    <div className="relative grid min-h-dvh overflow-hidden bg-ink text-on-ink">
      <Guilloche seed="live" variant="rosette" width={1200} height={1200} color="var(--on-ink)" opacity={0.08} className="pointer-events-none absolute top-1/2 left-1/2 size-[1200px] -translate-x-1/2 -translate-y-1/2" />
      <main className="relative mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 py-10 lg:grid-cols-[1fr_420px] lg:px-12">
        <div>
          <div className="[&_span]:!text-on-ink">
            <Wordmark />
          </div>
          <p className="mt-12 font-mono text-[18px] tracking-[0.14em] text-on-ink/60 uppercase">Live demo · scan with your phone</p>
          <h1 className="mt-4 max-w-[13ch] text-[60px] leading-[1.03] font-semibold tracking-[-0.04em] text-balance">I'm sharing my placement pack with&nbsp;you.</h1>
          <p className="mt-6 max-w-[46ch] text-[22px] leading-[1.45] text-on-ink/75">Aadhaar masked, date of birth and address hidden, valid for two hours. Watch the count, then I'll take it back.</p>
          <div className="mt-10 flex items-end gap-6">
            <div>
              <p className="flex items-center gap-2 text-[18px] text-on-ink/60">
                <Eye aria-hidden className="size-5" strokeWidth={1.75} />
                Opened
              </p>
              <p className="mt-2 overflow-hidden font-mono text-[120px] leading-[1] font-semibold tracking-[-0.04em] tabular" aria-live="polite">
                <motion.span key={views} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 30 }} className="inline-block">
                  {views}
                </motion.span>
              </p>
            </div>
            <p className="pb-4 text-[22px] text-on-ink/60">{views === 1 ? "time" : "times"}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" variant={revoked ? "secondary" : "danger"} onClick={toggle} disabled={!code || busy}>
              {revoked ? <RotateCcw /> : <ShieldOff />}
              {revoked ? "Share it again" : "Take back access"}
            </Button>
            <Button size="lg" variant="ghost" className="text-on-ink hover:bg-white/10" onClick={restart}>
              New link
            </Button>
          </div>
          <ConceptTag className="mt-10" tone="onStock" text="Student concept · fictional documents · not affiliated with MeitY, NeGD or DigiLocker" />
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center rounded-[36px] bg-white p-8 text-ink shadow-3">
          {code ? (
            <>
              <div className={revoked ? "opacity-20 grayscale transition" : "transition"}>
                <QRCodeSVG title="Scan to open the shared documents" value={url} size={340} level="M" fgColor="#141a2b" />
              </div>
              <p className="mt-5 font-mono text-[22px] font-semibold tracking-[0.06em]">{code}</p>
              <p className={revoked ? "mt-2 text-[16px] font-semibold text-danger" : "mt-2 text-[16px] text-ink-2"}>{revoked ? "Access taken back: open pages now show “revoked”" : "Expires in 2 hours"}</p>
            </>
          ) : (
            <p className="grid size-[360px] place-items-center text-center text-[18px] text-ink-2">{failed || !backendEnabled() ? "The live link service isn't reachable. Check the internet connection, then press New link." : "Creating a live link…"}</p>
          )}
        </motion.div>
      </main>
    </div>
  );
}
