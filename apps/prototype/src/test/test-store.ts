import { create } from "zustand";
import { subscribe, type AppEvent } from "@/lib/events";
import { TASKS } from "./tasks";
import { submitSession } from "@/lib/backend";

export interface Tap {
  t: number;
  x: number;
  y: number;
  path: string;
  target: string;
  interactive: boolean;
}

export interface TaskResult {
  taskId: string;
  startedAt: number;
  endedAt?: number;
  outcome?: "success" | "gave-up";
  seq?: number;
  taps: Tap[];
  misclicks: number;
  screens: string[];
  events: { t: number; name: string }[];
}

export interface Session {
  id: string;
  participant: string;
  round: string;
  device: string;
  startedAt: number;
  endedAt?: number;
  tasks: TaskResult[];
  sus?: number[];
  notes: string;
}

type Phase = "idle" | "ready" | "running" | "seq" | "sus" | "done";

interface TestState {
  active: boolean;
  phase: Phase;
  session?: Session;
  taskIds: string[];
  index: number;
  begin: (participant: string, round: string, taskIds: string[]) => void;
  startTask: () => void;
  giveUp: () => void;
  rateSeq: (value: number) => void;
  submitSus: (answers: number[]) => void;
  logTap: (tap: Tap) => void;
  exit: () => void;
}

const STORAGE_KEY = "dlu.sessions";

export function loadSessions(): Session[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Session[]) : [];
  } catch {
    return [];
  }
}

// Every save also goes to the cloud (when configured) so sessions run on different phones end up
// in one place. Rounds are normalised to the values the database accepts.
function upload(session: Session) {
  const round = session.round === "Draft 3 Testing" || session.round === "Draft 4 Testing" ? session.round : "Pilot";
  void submitSession(session.id, round, session.participant, session);
}

export function saveSession(session: Session) {
  upload(session);
  try {
    const others = loadSessions().filter(function different(s) {
      return s.id !== session.id;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...others, session]));
  } catch {
    // Storage blocked: the facilitator can still export the JSON at the end.
  }
}

export function clearSessions() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

function currentTask(state: TestState): TaskResult | undefined {
  return state.session?.tasks[state.index];
}

export const useTest = create<TestState>(function createTestStore(set, get) {
  function updateCurrent(patch: Partial<TaskResult>) {
    const state = get();
    if (!state.session) return;
    const tasks = state.session.tasks.map(function patchTask(task, i) {
      return i === state.index ? { ...task, ...patch } : task;
    });
    const session = { ...state.session, tasks };
    saveSession(session);
    set({ session });
  }

  subscribe(function onAppEvent(event: AppEvent) {
    const state = get();
    if (!state.active || state.phase !== "running") return;
    const result = currentTask(state);
    if (!result) return;
    const path = typeof event.data.path === "string" ? event.data.path : undefined;
    updateCurrent({
      events: [...result.events, { t: event.at - result.startedAt, name: event.name }],
      screens: path && result.screens[result.screens.length - 1] !== path ? [...result.screens, path] : result.screens,
    });
    const task = TASKS.find(function byId(t) {
      return t.id === result.taskId;
    });
    if (task?.isSuccess(event)) {
      updateCurrent({ endedAt: Date.now(), outcome: "success" });
      set({ phase: "seq" });
    }
  });

  return {
    active: false,
    phase: "idle",
    taskIds: [],
    index: 0,
    begin(participant, round, taskIds) {
      const session: Session = {
        id: `${round}-${participant}-${Date.now()}`,
        participant,
        round,
        device: `${window.innerWidth}x${window.innerHeight} ${navigator.userAgent.includes("Mobile") ? "mobile" : "desktop"}`,
        startedAt: Date.now(),
        tasks: [],
        notes: "",
      };
      saveSession(session);
      set({ active: true, phase: "ready", session, taskIds, index: 0 });
    },
    startTask() {
      const state = get();
      if (!state.session) return;
      const taskId = state.taskIds[state.index];
      if (!taskId) return;
      const result: TaskResult = { taskId, startedAt: Date.now(), taps: [], misclicks: 0, screens: [], events: [] };
      const tasks = [...state.session.tasks];
      tasks[state.index] = result;
      const session = { ...state.session, tasks };
      saveSession(session);
      set({ session, phase: "running" });
    },
    giveUp() {
      updateCurrent({ endedAt: Date.now(), outcome: "gave-up" });
      set({ phase: "seq" });
    },
    rateSeq(value) {
      updateCurrent({ seq: value });
      const state = get();
      const next = state.index + 1;
      if (next < state.taskIds.length) set({ index: next, phase: "ready" });
      else set({ phase: "sus" });
    },
    submitSus(answers) {
      const state = get();
      if (!state.session) return;
      const session = { ...state.session, sus: answers, endedAt: Date.now() };
      saveSession(session);
      set({ session, phase: "done" });
    },
    logTap(tap) {
      const state = get();
      if (!state.active || state.phase !== "running") return;
      const result = currentTask(state);
      if (!result) return;
      updateCurrent({ taps: [...result.taps, tap], misclicks: result.misclicks + (tap.interactive ? 0 : 1) });
    },
    exit() {
      set({ active: false, phase: "idle", session: undefined, taskIds: [], index: 0 });
    },
  };
});

export function downloadFile(name: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function sessionsToCsv(sessions: Session[]): string {
  const rows = ["session_id,round,participant,task_id,outcome,time_ms,taps,misclicks,seq,screens"];
  for (const s of sessions) {
    for (const t of s.tasks) {
      const time = t.endedAt ? t.endedAt - t.startedAt : "";
      rows.push([s.id, s.round, s.participant, t.taskId, t.outcome ?? "", time, t.taps.length, t.misclicks, t.seq ?? "", `"${t.screens.join(" > ")}"`].join(","));
    }
  }
  return rows.join("\n");
}

export function susToCsv(sessions: Session[]): string {
  const rows = ["session_id,round,participant,q1,q2,q3,q4,q5,q6,q7,q8,q9,q10"];
  for (const s of sessions) {
    if (s.sus) rows.push([s.id, s.round, s.participant, ...s.sus].join(","));
  }
  return rows.join("\n");
}
