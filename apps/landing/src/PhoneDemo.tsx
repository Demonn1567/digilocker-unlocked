import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BadgeCheck, Clock3, EyeOff, Link2, Package, Search } from "lucide-react";
import { ananya, classTwelveForAnanya } from "@/data/profiles";
import { DocCard, DocThumb } from "@/components/brand/doc-card";
import { SealStamp } from "@/components/brand/seal";
import { Guilloche } from "@/components/brand/guilloche";
import { StepProgress } from "@/components/ui/states";

export type Moment = "find" | "get" | "share";
export const MOMENTS: Moment[] = ["find", "get", "share"];
const DURATION = 4800;

const class10 = ananya.docs.find(function isClass10(d) {
  return d.typeId === "class10";
})!;

// The scene remounts on every cycle, so the count always starts from zero.
function useTyped(text: string): string {
  const [count, setCount] = useState(0);
  useEffect(
    function type() {
      const timer = window.setInterval(function step() {
        setCount(function next(c) {
          return Math.min(text.length, c + 1);
        });
      }, 110);
      return function stop() {
        window.clearInterval(timer);
      };
    },
    [text],
  );
  return text.slice(0, count);
}

function FindScene() {
  const typed = useTyped("दसवीं marksheet");
  return (
    <div className="flex h-full flex-col gap-3 px-4 pt-3">
      <p className="text-[13px] text-ink-2">Good evening</p>
      <p className="-mt-2 text-[26px] font-semibold tracking-tight">Ananya</p>
      <div className="flex h-11 items-center gap-2 rounded-[14px] bg-surface px-3 shadow-1 ring-2 ring-focus">
        <Search aria-hidden className="size-4 text-ink-2" strokeWidth={1.75} />
        <span className="text-[14px]">{typed}</span>
        <span className="h-4 w-px animate-pulse bg-seal" />
      </div>
      <p className="mt-1 text-[12px] font-semibold text-ink-2">In your locker</p>
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="flex items-center gap-3 rounded-[14px] bg-surface p-2.5 shadow-1 ring-1 ring-line">
        <DocThumb doc={class10} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold">Class X marksheet</p>
          <p className="text-[11px] text-ink-2">CBSE · Issued & verified</p>
        </div>
        <BadgeCheck aria-hidden className="size-4 text-verified" strokeWidth={2} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2 }} className="mt-1">
        <DocCard doc={class10} />
      </motion.div>
    </div>
  );
}

function GetScene() {
  const [done, setDone] = useState(false);
  useEffect(function finish() {
    const timer = window.setTimeout(setDone, 1900, true);
    return function cancel() {
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div className="flex h-full flex-col px-4 pt-3">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key="form" exit={{ opacity: 0 }} className="flex flex-col gap-3">
            <StepProgress step={3} total={4} label="Step 3 of 4" />
            <p className="text-[22px] font-semibold tracking-tight">Your details</p>
            <div className="rounded-[12px] bg-paper-2 p-3 text-[12px]">
              <p className="font-semibold">From your Aadhaar</p>
              <p className="text-ink-2">Ananya Rao · 14 Mar 2005</p>
            </div>
            <p className="text-[12px] font-medium">Register number</p>
            <div className="flex h-11 items-center justify-between rounded-[12px] bg-surface px-3 ring-2 ring-verified">
              <span className="font-mono text-[15px] tracking-[0.08em]">604417</span>
              <BadgeCheck aria-hidden className="size-4 text-verified" strokeWidth={2} />
            </div>
            <p className="text-[11px] text-ink-2">6 digits, printed top-right of your marksheet</p>
            <div className="mt-2 grid h-11 place-items-center rounded-[14px] bg-seal text-[14px] font-semibold text-on-seal">Get document</div>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center pt-4 text-center">
            <SealStamp seed="kseab" size={112} />
            <p className="mt-3 text-[22px] font-semibold tracking-tight">Added to your locker</p>
            <p className="text-[12px] text-ink-2">Issued & verified by KSEAB</p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-4 w-full text-left">
              <DocCard doc={classTwelveForAnanya} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShareScene() {
  return (
    <div className="flex h-full flex-col gap-3 px-4 pt-3">
      <p className="text-[22px] font-semibold tracking-tight">Your link is ready</p>
      <div className="flex items-center gap-3 rounded-[14px] bg-surface p-3 shadow-1 ring-2 ring-seal">
        <span className="grid size-9 place-items-center rounded-[10px] bg-seal text-on-seal">
          <Package aria-hidden className="size-4" strokeWidth={1.75} />
        </span>
        <div>
          <p className="text-[14px] font-semibold">Placement pack</p>
          <p className="text-[11px] text-ink-2">Aadhaar · PAN · Class X · Class XII · Sem 6</p>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: "spring", stiffness: 400, damping: 32 }} className="relative overflow-hidden rounded-[18px] bg-ink p-4 text-on-ink">
        <Guilloche seed="share-demo" variant="rosette" width={240} height={240} color="var(--on-ink)" opacity={0.14} className="absolute -top-16 -right-16 size-[240px]" />
        <p className="relative flex items-center gap-1.5 text-[11px] text-on-ink/75">
          <Link2 aria-hidden className="size-3.5" strokeWidth={2} />
          Placement background verification
        </p>
        <p className="relative mt-1.5 font-mono text-[15px]">dlu.example/s/H7SN-VV7E</p>
        <div className="relative mt-3 flex flex-wrap gap-1.5 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5">
            <EyeOff aria-hidden className="size-3" strokeWidth={2} />
            Aadhaar masked
          </span>
          <span className="rounded-full bg-white/12 px-2 py-0.5">8 fields hidden</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2 py-0.5">
            <Clock3 aria-hidden className="size-3" strokeWidth={2} />7 days
          </span>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="rounded-[14px] bg-surface p-3 ring-1 ring-line">
        <p className="text-[12px] font-semibold">They will see</p>
        <p className="mt-1 font-mono text-[13px]">XXXX XXXX 4821</p>
        <p className="text-[11px] text-ink-2">Date of birth, address, marks: hidden</p>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }} className="flex items-center justify-between rounded-[14px] bg-verified-soft px-3 py-2.5 text-[12px] text-verified">
        <span className="font-medium">Take it back anytime</span>
        <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-semibold text-danger">Take back</span>
      </motion.div>
    </div>
  );
}

export function PhoneDemo({ moment, onMoment }: { moment: Moment; onMoment: (m: Moment) => void }) {
  const reduce = useReducedMotion();
  useEffect(
    function cycle() {
      if (reduce) return;
      const timer = window.setTimeout(function next() {
        const i = MOMENTS.indexOf(moment);
        onMoment(MOMENTS[(i + 1) % MOMENTS.length] ?? "find");
      }, DURATION);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [moment, onMoment, reduce],
  );
  return (
    <div className="relative h-[620px] w-[300px] rounded-[48px] bg-[oklch(0.17_0.01_262)] p-2.5 shadow-[0_0_0_1.5px_oklch(0.34_0.01_262),0_50px_100px_-30px_oklch(0.2_0.02_262/0.5)]" role="img" aria-label="Animated preview of the redesigned app: finding, getting and sharing a document">
      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-paper">
        <div aria-hidden className="absolute top-2.5 left-1/2 z-10 h-6 w-[92px] -translate-x-1/2 rounded-full bg-black" />
        <div className="flex h-10 items-end justify-between px-6 pb-1 text-[12px] font-semibold">
          <span>9:41</span>
          <span>●●●</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={moment} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.25 }} className="h-[calc(100%-40px)]">
            {moment === "find" ? <FindScene /> : moment === "get" ? <GetScene /> : <ShareScene />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
