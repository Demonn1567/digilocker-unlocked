import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Download, Flag, Play, Timer, X } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { SUS_ITEMS, TASKS, susScore } from "./tasks";
import { downloadFile, sessionsToCsv, susToCsv, useTest, type Tap } from "./test-store";

const INTERACTIVE = 'button, a, input, textarea, select, label, summary, [role="button"], [role="radio"], [role="checkbox"], [role="option"], [role="switch"], [role="tab"], [data-vaul-handle], [cmdk-item]';

// Attach to the phone's screen root: records every tap in 390×844 coordinates.
export function useTapLogger(root: HTMLElement | null) {
  const logTap = useTest(function select(s) {
    return s.logTap;
  });
  const active = useTest(function select(s) {
    return s.active;
  });
  useEffect(
    function attach() {
      if (!root || !active) return;
      const element = root;
      function onPointerDown(event: PointerEvent) {
        const rect = element.getBoundingClientRect();
        const target = event.target instanceof Element ? event.target : null;
        const interactive = Boolean(target?.closest(INTERACTIVE));
        const label = target?.closest(INTERACTIVE)?.getAttribute("aria-label") ?? target?.closest(INTERACTIVE)?.textContent?.trim().slice(0, 40) ?? target?.tagName.toLowerCase() ?? "";
        const tap: Tap = {
          t: Date.now(),
          x: Math.round(((event.clientX - rect.left) / rect.width) * 390),
          y: Math.round(((event.clientY - rect.top) / rect.height) * 844),
          path: window.location.pathname,
          target: label,
          interactive,
        };
        logTap(tap);
      }
      element.addEventListener("pointerdown", onPointerDown, { capture: true });
      return function detach() {
        element.removeEventListener("pointerdown", onPointerDown, { capture: true });
      };
    },
    [root, active, logTap],
  );
}

function Elapsed({ since }: { since: number }) {
  const [now, setNow] = useState(since);
  useEffect(function tick() {
    const timer = window.setInterval(function update() {
      setNow(Date.now());
    }, 1000);
    return function stop() {
      window.clearInterval(timer);
    };
  }, []);
  const seconds = Math.max(0, Math.floor((now - since) / 1000));
  return (
    <span className="font-mono tabular">
      {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
    </span>
  );
}

const SEQ_LABELS = ["Very difficult", "", "", "", "", "", "Very easy"];

function SeqQuestion() {
  const rate = useTest(function select(s) {
    return s.rateSeq;
  });
  function renderOption(value: number) {
    function choose() {
      rate(value);
    }
    return (
      <button key={value} type="button" onClick={choose} className="flex flex-col items-center gap-1">
        <span className="grid size-10 place-items-center rounded-full bg-surface font-mono text-body font-semibold ring-1 ring-line hover:bg-seal hover:text-on-seal">{value}</span>
        <span className="h-8 w-12 text-center text-[10px] leading-tight text-ink-2">{SEQ_LABELS[value - 1]}</span>
      </button>
    );
  }
  return (
    <div>
      <p className="text-footnote font-semibold">Overall, how difficult or easy was this task?</p>
      <p className="mt-1 text-caption text-ink-2">Single Ease Question · 1–7</p>
      <div className="mt-4 flex justify-between">{[1, 2, 3, 4, 5, 6, 7].map(renderOption)}</div>
    </div>
  );
}

function SusForm() {
  const submit = useTest(function select(s) {
    return s.submitSus;
  });
  const [answers, setAnswers] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const complete = susScore(answers) !== null;
  function renderItem(item: string, index: number) {
    function renderValue(value: number) {
      function choose() {
        const next = [...answers];
        next[index] = value;
        setAnswers(next);
      }
      const on = answers[index] === value;
      return (
        <button key={value} type="button" role="radio" aria-checked={on} aria-label={`${value}`} onClick={choose} className={cn("grid size-8 place-items-center rounded-full font-mono text-caption ring-1 ring-line", on ? "bg-ink text-on-ink" : "bg-surface")}>
          {value}
        </button>
      );
    }
    return (
      <li key={item} className="py-2.5">
        <p className="text-caption text-pretty">
          {index + 1}. {item}
        </p>
        <div role="radiogroup" aria-label={item} className="mt-2 flex items-center gap-1.5">
          <span className="w-14 text-[10px] text-ink-2">Strongly disagree</span>
          {[1, 2, 3, 4, 5].map(renderValue)}
          <span className="w-12 text-[10px] text-ink-2">Strongly agree</span>
        </div>
      </li>
    );
  }
  function send() {
    submit(answers);
  }
  return (
    <div>
      <p className="text-footnote font-semibold">System Usability Scale</p>
      <p className="mt-1 text-caption text-ink-2">Ask the participant to answer honestly; there are no right answers.</p>
      <ol className="mt-2 divide-y divide-line">{SUS_ITEMS.map(renderItem)}</ol>
      <Button block size="md" className="mt-3" disabled={!complete} onClick={send}>
        Save answers
      </Button>
    </div>
  );
}

export function TestPanelBody({ compact }: { compact?: boolean }) {
  const navigate = useNavigate();
  const test = useTest();
  const reset = useApp(function select(s) {
    return s.reset;
  });
  const closeShare = useUi(function select(s) {
    return s.closeShare;
  });
  const phase = test.phase;
  useEffect(
    function releaseOverlays() {
      if (phase !== "seq") return;
      // Modal sheets block the facilitator's panel; let the participant see the result, then close.
      const timer = window.setTimeout(closeShare, 1500);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [phase, closeShare],
  );
  if (!test.active || !test.session) return null;
  const taskId = test.taskIds[test.index];
  const task = TASKS.find(function byId(t) {
    return t.id === taskId;
  });
  const result = test.session.tasks[test.index];

  function start() {
    if (!task) return;
    closeShare();
    reset(task.profile, task.workflow === "Onboarding" ? "fresh" : "ready");
    navigate(task.start);
    test.startTask();
  }
  function exportJson() {
    if (test.session) downloadFile(`${test.session.round}-${test.session.participant}.json`, JSON.stringify(test.session, null, 2), "application/json");
  }
  function exportCsv() {
    if (!test.session) return;
    downloadFile(`${test.session.round}-${test.session.participant}-tasks.csv`, sessionsToCsv([test.session]), "text/csv");
    downloadFile(`${test.session.round}-${test.session.participant}-sus.csv`, susToCsv([test.session]), "text/csv");
  }
  function exit() {
    test.exit();
    navigate("/test/results");
  }

  return (
    <div className={cn("rounded-[22px] bg-surface p-5 shadow-2 ring-1 ring-line", compact && "rounded-[18px] p-4")}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-caption font-semibold tracking-[0.06em] text-ink-2 uppercase">
          Test mode · {test.session.participant} · {test.session.round}
        </p>
        <button type="button" onClick={exit} aria-label="Exit test mode" className="grid size-8 place-items-center rounded-full hover:bg-paper-2">
          <X className="size-4" />
        </button>
      </div>
      {test.phase === "ready" || test.phase === "running" ? (
        <div className="mt-3">
          <p className="text-caption text-ink-2">
            Task {test.index + 1} of {test.taskIds.length} · {task?.workflow}
          </p>
          <p className={cn("mt-2 font-medium text-pretty", compact ? "text-footnote" : "text-callout")}>{task?.scenario}</p>
          {test.phase === "ready" ? (
            <Button block size="md" className="mt-4" onClick={start}>
              <Play />
              Start task
            </Button>
          ) : (
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-footnote text-ink-2">
                <Timer className="size-4" />
                {result ? <Elapsed since={result.startedAt} /> : null}
              </span>
              <Button variant="secondary" size="sm" onClick={test.giveUp}>
                <Flag />
                I'm stuck / give up
              </Button>
            </div>
          )}
        </div>
      ) : null}
      {test.phase === "seq" ? (
        <div className="mt-3">
          <p className={cn("mb-3 text-footnote font-semibold", result?.outcome === "success" ? "text-verified" : "text-warn")}>{result?.outcome === "success" ? "✓ Task complete" : "Task ended"}</p>
          <SeqQuestion />
        </div>
      ) : null}
      {test.phase === "sus" ? (
        <div className="mt-3 max-h-[70vh] overflow-y-auto">
          <SusForm />
        </div>
      ) : null}
      {test.phase === "done" ? (
        <div className="mt-3 space-y-3">
          <p className="text-footnote">
            Session saved on this device. SUS score: <b className="font-mono">{susScore(test.session.sus ?? []) ?? "—"}</b>
          </p>
          <Button block size="md" onClick={exportJson}>
            <Download />
            Export JSON
          </Button>
          <Button block size="md" variant="secondary" onClick={exportCsv}>
            Export CSV
          </Button>
          <p className="text-caption text-ink-2">Save the files into research/raw/sessions/ and run pnpm build:docs.</p>
        </div>
      ) : null}
    </div>
  );
}

export function TestSidePanel() {
  const active = useTest(function select(s) {
    return s.active;
  });
  if (!active) return null;
  return <TestPanelBody />;
}

// On a real phone (installed PWA) the panel floats over the app between tasks and shrinks to a
// small pill while the participant works.
export function TestPhoneOverlay() {
  const active = useTest(function select(s) {
    return s.active;
  });
  const phase = useTest(function select(s) {
    return s.phase;
  });
  const [open, setOpen] = useState(false);
  if (!active) return null;
  function toggle() {
    setOpen(!open);
  }
  if (phase === "running" && !open) {
    return (
      <button type="button" onClick={toggle} className="absolute right-3 bottom-24 z-[70] rounded-chip bg-ink px-3 py-2 text-caption font-semibold text-on-ink shadow-3">
        Task
      </button>
    );
  }
  return (
    <div className="absolute inset-0 z-[70] flex items-end bg-black/30 p-3" onClick={phase === "running" ? toggle : undefined}>
      <div className="w-full" onClick={stopPropagation}>
        <TestPanelBody compact />
      </div>
    </div>
  );
}

function stopPropagation(event: React.MouseEvent) {
  event.stopPropagation();
}
