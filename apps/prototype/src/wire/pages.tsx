import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { Background, Handle, MarkerType, Position, ReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { HAND, INK, MARK, MID, RED, RoughFilter, WireContext } from "./kit";
import { WireFrame, findScreen, screensFor, type Area, type Draft, type WireScreen } from "./screens";
import { flows, sitemap, type Flow } from "./flows";
import { useMediaQuery } from "@/components/shell/use-media";

const AREAS: Area[] = ["Onboarding", "Locker", "Get a document", "Share", "Access", "Academic", "Settings", "Desktop"];

function draftOf(value: string | undefined): Draft {
  return value === "2" ? 2 : 1;
}

function PageChrome({ title, kicker, children, actions }: { title: string; kicker: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-[#fafafa]" style={{ fontFamily: HAND, color: INK }}>
      <RoughFilter />
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#262626] px-8 py-6">
        <div>
          <p style={{ fontFamily: MARK, color: RED, fontSize: 22, fontWeight: 700 }}>{kicker}</p>
          <h1 style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.1 }}>{title}</h1>
        </div>
        <nav className="flex flex-wrap gap-4 text-[15px]">
          {actions}
          <Link to="/" className="underline">
            ← hub
          </Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}

// ─── Board (Draft 1a / 2a) ────────────────────────────────────────────────────────────────
export function WireBoard({ draft }: { draft: Draft }) {
  const [params] = useSearchParams();
  const annotate = params.get("annotate") !== "0";
  const screens = screensFor(draft);
  function renderArea(area: Area) {
    const items = screens.filter(function inArea(s) {
      return s.area === area;
    });
    if (items.length === 0) return null;
    function renderScreen(screen: WireScreen) {
      return (
        <figure key={screen.id} className="flex flex-col gap-3" id={screen.id}>
          <WireFrame screen={screen} draft={draft} scale={screen.desktop ? 0.42 : 0.62} />
          <figcaption className="text-[15px]">
            <b>{screen.title}</b> <span style={{ color: MID }}>· {screen.desktop ? "D" : "M"}/{screen.id}</span>
          </figcaption>
        </figure>
      );
    }
    return (
      <section key={area} className="border-b-2 border-dashed border-[#d0d0d0] px-8 py-8" data-area={area}>
        <h2 className="mb-6" style={{ fontSize: 26, fontWeight: 700 }}>
          {area}
        </h2>
        <div className="flex flex-wrap gap-10">{items.map(renderScreen)}</div>
      </section>
    );
  }
  return (
    <WireContext.Provider value={{ annotate }}>
      <PageChrome
        kicker={`Draft ${draft}a · low-fidelity wireframes`}
        title={draft === 1 ? "First wireframes, before any testing" : "Revised wireframes (Draft 2a)"}
        actions={
          <>
            <Link to={`/wire/draft-${draft}?annotate=${annotate ? 0 : 1}`} className="underline">
              {annotate ? "hide markup" : "show markup"}
            </Link>
            <Link to={`/wire/flows/${draft}`} className="underline">
              flows (Draft {draft}b)
            </Link>
            <Link to="/wire/sitemap" className="underline">
              sitemap
            </Link>
          </>
        }
      >
        <p className="px-8 pt-6 text-[16px]" style={{ color: MID }}>
          Grayscale, two fonts, ✕ = image, ▷ = video, (L) = logo. Red labels are markup naming each element (Handout 03) and are hidden for testing.
        </p>
        {AREAS.map(renderArea)}
      </PageChrome>
    </WireContext.Provider>
  );
}

// ─── Wireflows (Draft 1b / 2b) ───────────────────────────────────────────────────────────
interface WireNodeData extends Record<string, unknown> {
  screenId: string;
  draft: Draft;
  note?: string;
  step: number;
}

function WireNode({ data }: NodeProps<Node<WireNodeData>>) {
  const screen = findScreen(data.screenId);
  if (!screen) return null;
  return (
    <div className="flex flex-col gap-2" style={{ fontFamily: HAND, color: INK }}>
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      <p className="text-[14px] font-bold">
        {data.step}. {screen.title}
      </p>
      <WireFrame screen={screen} draft={data.draft} scale={screen.desktop ? 0.15 : 0.34} />
      {data.note ? (
        <p className="max-w-[140px] text-[13px]" style={{ color: RED, fontFamily: MARK, fontSize: 17, fontWeight: 700 }}>
          {data.note}
        </p>
      ) : null}
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
      <Handle id="b" type="source" position={Position.Bottom} style={{ opacity: 0 }} />
      <Handle id="t" type="target" position={Position.Top} style={{ opacity: 0 }} />
    </div>
  );
}

const nodeTypes = { wire: WireNode };

function buildGraph(flow: Flow, draft: Draft): { nodes: Node<WireNodeData>[]; edges: Edge[] } {
  const nodes: Node<WireNodeData>[] = flow.nodes.map(function toNode(n, index) {
    return { id: n.id, type: "wire", position: { x: n.col * 420, y: n.row * 440 }, data: { screenId: n.screen, draft, note: n.note, step: index + 1 }, draggable: true };
  });
  const edges: Edge[] = flow.edges.map(function toEdge(e, index) {
    const downward = flow.nodes.find(function target(n) {
      return n.id === e.to;
    })?.row === 1;
    return {
      id: `e${index}`,
      source: e.from,
      target: e.to,
      sourceHandle: downward ? "b" : undefined,
      targetHandle: downward ? "t" : undefined,
      label: e.label,
      type: "smoothstep",
      animated: false,
      style: { stroke: INK, strokeWidth: 2, strokeDasharray: e.alt ? "6 5" : undefined },
      markerEnd: { type: MarkerType.ArrowClosed, color: INK, width: 18, height: 18 },
      labelStyle: { fontFamily: HAND, fontSize: 14, fontWeight: 700, fill: INK },
      labelBgStyle: { fill: "#fff8c4" },
      labelBgPadding: [6, 4] as [number, number],
      labelBgBorderRadius: 4,
    };
  });
  return { nodes, edges };
}

export function WireFlows() {
  const params = useParams();
  const draft = draftOf(params.draft);
  const [search] = useSearchParams();
  const list = flows[draft];
  const flow =
    list.find(function byId(f) {
      return f.id === search.get("flow");
    }) ?? list[1]!;
  const graph = useMemo(
    function build() {
      return buildGraph(flow, draft);
    },
    [flow, draft],
  );
  function renderTab(f: Flow) {
    return (
      <Link key={f.id} to={`/wire/flows/${draft}?flow=${f.id}`} className="rounded-full border-2 border-[#262626] px-3 py-1" style={{ background: f.id === flow.id ? INK : "white", color: f.id === flow.id ? "white" : INK }}>
        {f.id.toUpperCase()}
      </Link>
    );
  }
  return (
    <WireContext.Provider value={{ annotate: false }}>
      <PageChrome kicker={`Draft ${draft}b · user flows (wireflows)`} title={flow.name} actions={list.map(renderTab)}>
        <p className="px-8 pt-4 text-[16px]" style={{ color: MID }}>
          Goal: {flow.goal}. Solid arrow = main path, dashed = alternative / intersecting path. Labels name the user action that triggers each transition.
        </p>
        <div className="h-[calc(100dvh-160px)]" data-flow={flow.id}>
          <ReactFlow nodes={graph.nodes} edges={graph.edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: 0.12 }} proOptions={{ hideAttribution: true }} minZoom={0.2} nodesConnectable={false}>
            <Background gap={24} color="#e3e3e3" />
          </ReactFlow>
        </div>
      </PageChrome>
    </WireContext.Provider>
  );
}

// ─── Sitemap ─────────────────────────────────────────────────────────────────────────────
interface BoxData extends Record<string, unknown> {
  label: string;
  level: 0 | 1 | 2;
  note?: string;
}

function BoxNode({ data }: NodeProps<Node<BoxData>>) {
  const dark = data.level === 0;
  return (
    <div
      className="rounded-[10px] border-2 border-[#262626] px-3 py-2 text-center"
      style={{ fontFamily: HAND, background: dark ? INK : data.level === 1 ? "#ececec" : "white", color: dark ? "white" : INK, width: data.level === 2 ? 200 : 210, fontSize: data.level === 2 ? 14 : 17, fontWeight: data.level === 2 ? 400 : 700 }}
    >
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      {data.label}
      {data.note ? <span className="block text-[12px] font-normal" style={{ color: dark ? "#ddd" : MID }}>{data.note}</span> : null}
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
      <Handle id="l" type="source" position={Position.Left} style={{ opacity: 0 }} />
      <Handle id="lt" type="target" position={Position.Left} style={{ opacity: 0 }} />
    </div>
  );
}

const boxTypes = { box: BoxNode };

export function Sitemap() {
  const graph = useMemo(function build() {
    const nodes: Node<BoxData>[] = [];
    const edges: Edge[] = [];
    const colWidth = 236;
    const totalWidth = sitemap.length * colWidth;
    nodes.push({ id: "root", type: "box", position: { x: totalWidth / 2 - 105, y: 0 }, data: { label: "DigiLocker, Unlocked", level: 0, note: "mobile-first + responsive web" } });
    sitemap.forEach(function addSection(section, i) {
      const sectionId = `s${i}`;
      const x = i * colWidth;
      nodes.push({ id: sectionId, type: "box", position: { x, y: 140 }, data: { label: section.section, level: 1, note: section.note } });
      edges.push({ id: `r-${sectionId}`, source: "root", target: sectionId, type: "smoothstep", style: { stroke: INK, strokeWidth: 1.6 } });
      section.children.forEach(function addChild(child, j) {
        const childId = `${sectionId}-${j}`;
        nodes.push({ id: childId, type: "box", position: { x: x + 20, y: 250 + j * 78 }, data: { label: child, level: 2 } });
        edges.push({ id: `e-${childId}`, source: j === 0 ? sectionId : `${sectionId}-${j - 1}`, target: childId, type: "smoothstep", style: { stroke: MID, strokeWidth: 1.4 } });
      });
    });
    return { nodes, edges };
  }, []);
  return (
    <PageChrome kicker="Information architecture · Draft 2a" title="Sitemap">
      <p className="px-8 pt-4 text-[16px]" style={{ color: MID }}>
        Four tabs map to the three goals (Find · Get · Share) plus the Academic hub. Share is a sheet reachable from any screen, not a destination.
      </p>
      <div className="h-[calc(100dvh-150px)]" data-sitemap>
        <ReactFlow nodes={graph.nodes} edges={graph.edges} nodeTypes={boxTypes} fitView fitViewOptions={{ padding: 0.06 }} proOptions={{ hideAttribution: true }} nodesConnectable={false} minZoom={0.2}>
          <Background gap={24} color="#ececec" />
        </ReactFlow>
      </div>
    </PageChrome>
  );
}

// ─── Single screen (export) ──────────────────────────────────────────────────────────────
export function WireSingle() {
  const params = useParams();
  const [search] = useSearchParams();
  const draft = draftOf(params.draft);
  const screen = findScreen(params.id ?? "");
  if (!screen) return <p>Unknown screen</p>;
  return (
    <WireContext.Provider value={{ annotate: search.get("annotate") !== "0" }}>
      <RoughFilter />
      <div className="inline-block bg-white p-6" data-wire-single>
        <WireFrame screen={screen} draft={draft} />
      </div>
    </WireContext.Provider>
  );
}

// ─── Wizard-of-Oz: participant view + facilitator remote ────────────────────────────────
const CHANNEL = "dlu-woz";

interface WozMessage {
  screen: string | null;
  draft: Draft;
}

function useWozChannel(onMessage?: (message: WozMessage) => void) {
  const [channel] = useState(function open() {
    try {
      return new BroadcastChannel(CHANNEL);
    } catch {
      return null;
    }
  });
  useEffect(
    function listen() {
      if (!channel || !onMessage) return;
      function handle(event: MessageEvent<WozMessage>) {
        onMessage?.(event.data);
      }
      channel.addEventListener("message", handle);
      return function stop() {
        channel.removeEventListener("message", handle);
      };
    },
    [channel, onMessage],
  );
  return channel;
}

// What the participant sees: one wireframe, full height, no markup, no links, nothing else.
export function WozViewer() {
  const [state, setState] = useState<WozMessage>({ screen: "home", draft: 1 });
  const [help, setHelp] = useState(false);
  const fitsPhone = useMediaQuery("(max-width: 519px)");
  useWozChannel(setState);
  const sequence = useMemo(
    function allScreens() {
      return screensFor(state.draft).filter(function mobileOnly(s) {
        return !s.desktop;
      });
    },
    [state.draft],
  );
  useEffect(
    function keyboard() {
      function onKey(event: KeyboardEvent) {
        const index = sequence.findIndex(function current(s) {
          return s.id === state.screen;
        });
        if (event.key === "ArrowRight") setState({ ...state, screen: sequence[Math.min(sequence.length - 1, index + 1)]?.id ?? state.screen });
        if (event.key === "ArrowLeft") setState({ ...state, screen: sequence[Math.max(0, index - 1)]?.id ?? state.screen });
        if (event.key === "b") setState({ ...state, screen: null });
        if (event.key === "1" || event.key === "2") setState({ screen: state.screen, draft: draftOf(event.key) });
        if (event.key === "h") setHelp(!help);
      }
      window.addEventListener("keydown", onKey);
      return function stop() {
        window.removeEventListener("keydown", onKey);
      };
    },
    [state, sequence, help],
  );
  const screen = state.screen ? findScreen(state.screen) : undefined;
  const scale = fitsPhone ? Math.min(1, window.innerWidth / 400) : Math.min(1, (window.innerHeight - 32) / 844);
  return (
    <WireContext.Provider value={{ annotate: false }}>
      <RoughFilter />
      <div className="grid min-h-dvh place-items-center bg-[#d9d9d9]" data-woz-viewer>
        {screen ? <WireFrame screen={screen} draft={state.draft} scale={screen.desktop ? scale * 0.6 : scale} /> : <div className="h-[80vh] w-[360px] rounded-[36px] bg-[#c9c9c9]" />}
        {help ? (
          <div className="fixed right-3 bottom-3 rounded bg-white/90 p-3 text-[12px]" style={{ fontFamily: "monospace" }}>
            ←/→ screen · b blank · 1/2 draft · h hide · remote: /wire/remote
          </div>
        ) : null}
      </div>
    </WireContext.Provider>
  );
}

// The facilitator's controller, in another tab or window on the same machine.
export function WozRemote() {
  const channel = useWozChannel();
  const [draft, setDraft] = useState<Draft>(1);
  const [current, setCurrent] = useState<string | null>("home");
  const [notes, setNotes] = useState("");
  function send(screen: string | null) {
    setCurrent(screen);
    channel?.postMessage({ screen, draft } satisfies WozMessage);
  }
  function blank() {
    send(null);
  }
  function setDraftOne() {
    setDraft(1);
  }
  function setDraftTwo() {
    setDraft(2);
  }
  function changeNotes(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setNotes(event.target.value);
  }
  function downloadNotes() {
    const blob = new Blob([`# Wizard-of-Oz observer notes (draft ${draft})\n\n${notes}\n`], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `woz-notes-${new Date().toISOString().slice(0, 16)}.md`;
    a.click();
  }
  function renderFlow(flow: Flow) {
    function renderStep(node: Flow["nodes"][number], index: number) {
      const screen = findScreen(node.screen);
      function show() {
        send(node.screen);
      }
      return (
        <button key={node.id} type="button" onClick={show} className="rounded-[10px] border-2 border-[#262626] px-3 py-2 text-left text-[14px]" style={{ background: current === node.screen ? INK : "white", color: current === node.screen ? "white" : INK }}>
          {index + 1}. {screen?.title ?? node.screen}
        </button>
      );
    }
    return (
      <section key={flow.id} className="rounded-[14px] border-2 border-[#262626] bg-white p-4">
        <h2 className="mb-1 text-[18px] font-bold">{flow.name}</h2>
        <p className="mb-3 text-[13px]" style={{ color: MID }}>
          {flow.goal}
        </p>
        <div className="flex flex-wrap gap-2">{flow.nodes.map(renderStep)}</div>
      </section>
    );
  }
  return (
    <PageChrome
      kicker="Facilitator remote · keep this screen away from the participant"
      title="Wizard-of-Oz controller"
      actions={
        <>
          <button type="button" onClick={setDraftOne} className="underline" style={{ fontWeight: draft === 1 ? 700 : 400 }}>
            Draft 1
          </button>
          <button type="button" onClick={setDraftTwo} className="underline" style={{ fontWeight: draft === 2 ? 700 : 400 }}>
            Draft 2
          </button>
          <button type="button" onClick={blank} className="underline">
            blank screen
          </button>
        </>
      }
    >
      <div className="grid gap-6 p-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">{flows[draft].map(renderFlow)}</div>
        <aside className="flex flex-col gap-3">
          <p className="text-[15px]">
            Open <b>/wire/test</b> in another window on the participant's screen. Clicks here change what they see. Say nothing; let them think aloud.
          </p>
          <label className="text-[15px] font-bold" htmlFor="woz-notes">
            Observer notes (hesitation, squinting, misclicks, lost moments)
          </label>
          <textarea id="woz-notes" value={notes} onChange={changeNotes} className="h-80 rounded-[10px] border-2 border-[#262626] p-3 text-[15px]" placeholder="P1 · W1 · 00:42 hesitated on home, looked for 'share' in the card…" />
          <button type="button" onClick={downloadNotes} className="rounded-[10px] border-2 border-[#262626] bg-[#262626] px-3 py-2 text-white">
            Download notes (.md)
          </button>
        </aside>
      </div>
    </PageChrome>
  );
}
