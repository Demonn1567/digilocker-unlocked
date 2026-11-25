import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useApp } from "@/store/app-store";
import { PinPad } from "@/components/pin-pad";
import { Glyph } from "@/components/brand/wordmark";
import { useLang, useT } from "@/i18n";

// Session re-lock after 5 minutes idle (or "Lock now" in Settings). Any 6 digits except 000000
// unlock in the prototype; fingerprint unlocks immediately.
export function LockScreen() {
  const t = useT();
  const lang = useLang();
  const locked = useApp(function select(s) {
    return s.locked;
  });
  const unlock = useApp(function select(s) {
    return s.unlock;
  });
  const biometric = useApp(function select(s) {
    return s.biometric;
  });
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(5);
  const [error, setError] = useState<string | undefined>();
  const [shake, setShake] = useState(0);

  function handleChange(next: string) {
    setError(undefined);
    setValue(next);
    if (next.length < 6) return;
    window.setTimeout(function check() {
      if (next === "000000") {
        const left = tries - 1;
        setTries(left);
        setError(t("lock.wrong", { n: left }));
        setShake(shake + 1);
        setValue("");
        return;
      }
      setValue("");
      unlock();
    }, 140);
  }
  function useBiometric() {
    unlock();
  }

  return (
    <AnimatePresence>
      {locked ? (
        <motion.div key="lock" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-[55] flex flex-col bg-paper/96 pt-16 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label={t("lock.enterPin")}>
          <div className="flex flex-col items-center px-8 text-center">
            <Glyph size={48} />
            <h1 className="mt-5 text-title2 font-semibold tracking-tight">{t("lock.greeting", { name: lang === "hi" ? profile.nameHi : profile.firstName })}</h1>
            <p className="mt-1.5 text-footnote text-ink-2">{t("lock.enterPin")}</p>
          </div>
          <div className="mt-auto pb-8">
            <PinPad value={value} onChange={handleChange} error={error} shakeKey={shake} onBiometric={biometric ? useBiometric : undefined} />
            <p className="mt-4 px-8 text-center text-caption text-ink-3 text-pretty">{t("lock.timeout")}</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
