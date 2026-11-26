import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FileUp, FlaskConical, Play, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Chip } from "@/components/ui/chip";
import { Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/cn";
import { TASKS, susScore } from "./tasks";
import { clearSessions, downloadFile, loadSessions, sessionsToCsv, susToCsv, useTest, type Session, type Tap } from "./test-store";
import { backendEnabled, teamSessions } from "@/lib/backend";

function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-paper">
      <header className="flex items-center justify-between border-b border-line px-6 py-4 md:px-10">
        <Link to="/">
          <Wordmark size="sm" />
        </Link>
        <nav className="flex gap-4 text-footnote">
          <Link to="/test" className="hover:underline">
            New session
          </Link>
          <Link to="/test/results" className="hover:underline">
            Results & heatmaps
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-[1200px] px-4 py-10 md:px-10">
        <h1 className="flex items-center gap-3 text-display3 font-semibold tracking-tight">
          <FlaskConical aria-hidden className="size-9 text-seal" strokeWidth={1.5} />
          {title}
        </h1>
        {children}
      </main>
    </div>
  );
}

export function TestSetup() {
  const navigate = useNavigate();
  const begin = useTest(function select(s) {
    return s.begin;
  });
  const [participant, setParticipant] = useState(`P${loadSessions().length + 1}`);
  const [round, setRound] = useState("Draft 3 Testing");
  const [selected, setSelected] = useState<string[]>(["T1", "T2", "T3", "T4"]);
  const valid = /^P\d{1,3}$/.test(participant);
  function changeParticipant(event: React.ChangeEvent<HTMLInputElement>) {
    setParticipant(event.target.value.toUpperCase().replace(/[^P0-9]/g, ""));
  }
  function start() {
    begin(participant, round, selected);
    navigate("/m/home");
  }
  function renderTask(task: (typeof TASKS)[number]) {
    const on = selected.includes(task.id);
    function toggle() {
      setSelected(
        on
          ? selected.filter(function other(id) {
              return id !== task.id;
            })
          : [...selected, task.id].sort(),
      );
    }
    return (
      <li key={task.id}>
        <button type="button" role="checkbox" aria-checked={on} onClick={toggle} className={cn("flex w-full gap-4 rounded-[16px] p-4 text-left ring-1 ring-inset", on ? "bg-surface shadow-1 ring-seal" : "bg-paper-2 ring-line")}>
          <span className="font-mono text-footnote font-semibold text-seal">{task.id}</span>
          <span className="min-w-0">
            <span className="block text-footnote font-semibold">{task.workflow}</span>
            <span className="block text-footnote text-ink-2 text-pretty">{task.scenario}</span>
          </span>
        </button>
      </li>
    );
  }
  return (
    <Shell title="Start a usability session">
      <p className="mt-3 max-w-[70ch] text-body text-ink-2 text-pretty">
        One participant at a time. Use a participant code, never a name. Read each scenario aloud exactly as written, ask them to think aloud, and say nothing else until the session ends (protocol: research/kit/session-protocol.md).
      </p>
      <div className="mt-8 grid gap-8 md:grid-cols-[320px_1fr]">
        <div className="space-y-6">
          <Field label="Participant code" hint="P1, P2… Letters other than P are removed." value={participant} onChange={changeParticipant} mono error={valid ? undefined : "Use the form P1, P2, …"} />
          <div>
            <p className="mb-2 text-footnote font-medium">Round</p>
            <div className="flex flex-wrap gap-2">
              {["Draft 3 Testing", "Draft 4 Testing"].map(function renderRound(r) {
                function choose() {
                  setRound(r);
                }
                return (
                  <Chip key={r} selected={round === r} onClick={choose}>
                    {r}
                  </Chip>
                );
              })}
            </div>
          </div>
          <Button block onClick={start} disabled={!valid || selected.length === 0}>
            <Play />
            Begin session
          </Button>
        </div>
        <ul className="space-y-2.5">{TASKS.map(renderTask)}</ul>
      </div>
    </Shell>
  );
}

// ─── Results ─────────────────────────────────────────────────────────────────────────────
function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort(function asc(a, b) {
    return a - b;
  });
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? (sorted[mid] ?? null) : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  let sum = 0;
  for (const v of values) sum += v;
  return sum / values.length;
}

function Heatmap({ sessions }: { sessions: Session[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"first" | "all">("first");
  const paths = useMemo(
    function collectPaths() {
      const set = new Set<string>();
      for (const s of sessions) for (const t of s.tasks) for (const tap of t.taps) set.add(tap.path);
      return [...set];
    },
    [sessions],
  );
  const [path, setPath] = useState<string>("/m/home");
  const taps = useMemo(
    function collectTaps() {
      const list: Tap[] = [];
      for (const s of sessions) {
        for (const t of s.tasks) {
          const onScreen = t.taps.filter(function samePath(tap) {
            return tap.path === path;
          });
          if (mode === "first") {
            if (onScreen[0]) list.push(onScreen[0]);
          } else list.push(...onScreen);
        }
      }
      return list;
    },
    [sessions, path, mode],
  );
  useEffect(
    function draw() {
      const el = canvas.current;
      const ctx = el?.getContext("2d");
      if (!el || !ctx) return;
      ctx.clearRect(0, 0, 390, 844);
      for (const tap of taps) {
        const gradient = ctx.createRadialGradient(tap.x, tap.y, 0, tap.x, tap.y, 34);
        gradient.addColorStop(0, tap.interactive ? "rgba(214, 40, 40, 0.55)" : "rgba(40, 40, 214, 0.55)");
        gradient.addColorStop(1, "rgba(214, 40, 40, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(tap.x, tap.y, 34, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [taps],
  );
  function renderPath(p: string) {
    function choose() {
      setPath(p);
    }
    return (
      <Chip key={p} selected={p === path} onClick={choose}>
        {p}
      </Chip>
    );
  }
  function first() {
    setMode("first");
  }
  function all() {
    setMode("all");
  }
  return (
    <section className="mt-12">
      <h2 className="text-title2 font-semibold">First-click heatmap</h2>
      <p className="mt-1 text-footnote text-ink-2">Red = tap on something interactive, blue = tap on nothing (a misclick). {taps.length} taps shown.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Chip selected={mode === "first"} onClick={first}>
          First click per task
        </Chip>
        <Chip selected={mode === "all"} onClick={all}>
          All taps
        </Chip>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">{(paths.length > 0 ? paths : ["/m/home"]).map(renderPath)}</div>
      <div className="relative mt-6 h-[844px] w-[390px] overflow-hidden rounded-[40px] ring-8 ring-ink" data-heatmap>
        <iframe title="Screen" src={`${path}?heatmap=1`} className="pointer-events-none size-full border-0" />
        <canvas ref={canvas} width={390} height={844} className="pointer-events-none absolute inset-0" />
      </div>
    </section>
  );
}

export function TestResults() {
  const [sessions, setSessions] = useState<Session[]>(loadSessions);
  const fileInput = useRef<HTMLInputElement>(null);
  const rows = TASKS.map(function summarise(task) {
    const results = sessions.flatMap(function tasksOf(s) {
      return s.tasks.filter(function sameTask(t) {
        return t.taskId === task.id;
      });
    });
    const done = results.filter(function finished(r) {
      return r.endedAt;
    });
    const successes = done.filter(function ok(r) {
      return r.outcome === "success";
    });
    return {
      task,
      n: done.length,
      success: done.length ? successes.length / done.length : null,
      medianSec: median(
        successes.map(function seconds(r) {
          return ((r.endedAt ?? r.startedAt) - r.startedAt) / 1000;
        }),
      ),
      misclicks: mean(
        done.map(function misses(r) {
          return r.misclicks;
        }),
      ),
      seq: mean(
        done
          .map(function rating(r) {
            return r.seq ?? 0;
          })
          .filter(Boolean),
      ),
    };
  });
  const susScores = sessions
    .map(function score(s) {
      return susScore(s.sus ?? []);
    })
    .filter(function present(v): v is number {
      return v !== null;
    });
  async function importFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files) return;
    const imported: Session[] = [];
    for (const file of files) {
      try {
        imported.push(JSON.parse(await file.text()) as Session);
      } catch {
        // Skip unreadable files.
      }
    }
    setSessions([...sessions, ...imported]);
  }
  function pick() {
    fileInput.current?.click();
  }
  function exportAll() {
    downloadFile("sessions.json", JSON.stringify(sessions, null, 2), "application/json");
    downloadFile("tasks.csv", sessionsToCsv(sessions), "text/csv");
    downloadFile("sus.csv", susToCsv(sessions), "text/csv");
  }
  function clearAll() {
    clearSessions();
    setSessions([]);
  }
  const [passcode, setPasscode] = useState("");
  const [cloud, setCloud] = useState<"idle" | "loading" | "error" | "done">("idle");
  function changePasscode(event: React.ChangeEvent<HTMLInputElement>) {
    setPasscode(event.target.value);
  }
  async function loadCloud(event: React.FormEvent) {
    event.preventDefault();
    setCloud("loading");
    const rows = (await teamSessions(passcode)) as { payload: Session }[] | null;
    if (!rows) {
      setCloud("error");
      return;
    }
    const byId = new Map<string, Session>();
    for (const s of sessions) byId.set(s.id, s);
    for (const r of rows) byId.set(r.payload.id, r.payload);
    setSessions([...byId.values()]);
    setCloud("done");
  }
  function renderRow(row: (typeof rows)[number]) {
    return (
      <tr key={row.task.id} className="border-t border-line">
        <td className="py-3 pr-4 font-mono text-footnote font-semibold text-seal">{row.task.id}</td>
        <td className="py-3 pr-4 text-footnote">{row.task.workflow}</td>
        <td className="py-3 pr-4 text-right font-mono text-footnote tabular">{row.n}</td>
        <td className="py-3 pr-4 text-right font-mono text-footnote tabular">{row.success === null ? "—" : `${Math.round(row.success * 100)}%`}</td>
        <td className="py-3 pr-4 text-right font-mono text-footnote tabular">{row.medianSec === null ? "—" : `${row.medianSec.toFixed(0)} s`}</td>
        <td className="py-3 pr-4 text-right font-mono text-footnote tabular">{row.misclicks === null ? "—" : row.misclicks.toFixed(1)}</td>
        <td className="py-3 text-right font-mono text-footnote tabular">{row.seq === null ? "—" : row.seq.toFixed(1)}</td>
      </tr>
    );
  }
  return (
    <Shell title="Results">
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="secondary" size="md" onClick={pick}>
          <FileUp />
          Import session JSON
        </Button>
        <input ref={fileInput} type="file" accept="application/json" multiple className="hidden" onChange={importFiles} />
        <Button size="md" onClick={exportAll} disabled={sessions.length === 0}>
          Export all (JSON + CSV)
        </Button>
        <Button variant="dangerSoft" size="md" onClick={clearAll} disabled={sessions.length === 0}>
          <Trash2 />
          Clear this device
        </Button>
      </div>
      {backendEnabled() ? (
        <form onSubmit={loadCloud} className="mt-6 flex flex-wrap items-end gap-3 rounded-[18px] bg-surface p-4 ring-1 ring-line">
          <label className="flex flex-col gap-1.5 text-footnote font-medium">
            Team passcode
            <input type="password" value={passcode} onChange={changePasscode} autoComplete="off" className="h-11 w-56 rounded-[12px] bg-paper px-3 ring-1 ring-outline ring-inset outline-none focus:ring-2 focus:ring-focus" />
          </label>
          <Button size="md" type="submit" disabled={!passcode || cloud === "loading"}>
            {cloud === "loading" ? "Loading…" : "Load every session from the cloud"}
          </Button>
          <p className="text-footnote text-ink-2" role="status">
            {cloud === "error" ? "Wrong passcode, or the service is unreachable." : cloud === "done" ? "Cloud sessions merged." : "Sessions upload automatically from every phone."}
          </p>
        </form>
      ) : null}
      <p className="mt-4 text-footnote text-ink-2">
        {sessions.length} {sessions.length === 1 ? "session" : "sessions"} on this device. SUS: {susScores.length ? `mean ${mean(susScores)?.toFixed(1)} (n=${susScores.length}); 68 is the commonly cited average` : "no responses yet"}.
      </p>
      <div className="mt-6 overflow-x-auto rounded-[20px] bg-surface px-5 shadow-1 ring-1 ring-line">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="text-left text-caption text-ink-2">
              <th className="py-3 pr-4 font-medium">Task</th>
              <th className="py-3 pr-4 font-medium">Workflow</th>
              <th className="py-3 pr-4 text-right font-medium">n</th>
              <th className="py-3 pr-4 text-right font-medium">Success</th>
              <th className="py-3 pr-4 text-right font-medium">Median time</th>
              <th className="py-3 pr-4 text-right font-medium">Misclicks</th>
              <th className="py-3 text-right font-medium">SEQ (1–7)</th>
            </tr>
          </thead>
          <tbody>{rows.map(renderRow)}</tbody>
        </table>
      </div>
      <Heatmap sessions={sessions} />
    </Shell>
  );
}
