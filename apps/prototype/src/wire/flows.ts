import type { Draft } from "./screens";

export interface FlowNode {
  id: string;
  screen: string;
  col: number;
  row: number;
  note?: string;
}

export interface FlowEdge {
  from: string;
  to: string;
  label: string;
  alt?: boolean;
}

export interface Flow {
  id: "onboarding" | "w1" | "w2" | "w3";
  name: string;
  goal: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}

function chain(screens: string[], labels: string[]): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];
  screens.forEach(function addNode(screen, index) {
    nodes.push({ id: `${screen}-${index}`, screen, col: index, row: 0 });
    if (index > 0) edges.push({ from: `${screens[index - 1]}-${index - 1}`, to: `${screen}-${index}`, label: labels[index - 1] ?? "" });
  });
  return { nodes, edges };
}

const onboarding = chain(["splash", "welcome", "signin", "otp", "pin", "discovery", "home"], ["auto after 2s / tap", "Get started", "Send code", "Verify (SMS autofill)", "PIN ×2 → fingerprint", "Open my locker"]);

const w1d2 = chain(["home", "share-pick", "share-reveal", "share-terms", "share-result"], ["Tap 'Share a pack'", "Continue · 4 selected", "Aadhaar stays masked → Continue", "7 days · Placement → Create link"]);
w1d2.nodes.push({ id: "get-who-b", screen: "get-who", col: 1, row: 1, note: "Joins W2" });
w1d2.edges.push({ from: "share-pick-1", to: "get-who-b", label: "Class XII missing → Get it now", alt: true });
w1d2.nodes.push({ id: "access-b", screen: "access", col: 4, row: 1 });
w1d2.edges.push({ from: "share-result-4", to: "access-b", label: "Later: views, expiry, Take back", alt: true });

const w1d1 = chain(["home", "doc", "share-d1", "share-result"], ["Tap Aadhaar card", "Share", "Share link (expiry hidden in Advanced)"]);
w1d1.nodes.push({ id: "home-again", screen: "home", col: 3, row: 1, note: "Repeat for PAN, Class X, Class XII…" });
w1d1.edges.push({ from: "share-result-3", to: "home-again", label: "Back, next document", alt: true });

const w2d2 = chain(["search", "get-who", "get-details", "get-review", "fetching", "mismatch", "success"], ["'12th' → You can get → Get", "Suggested KSEAB → Continue", "Year 2023? · Register no. → Continue", "Agree → Get document", "Name differs", "Confirm with OTP"]);
w2d2.nodes.push({ id: "details-again", screen: "get-details", col: 5, row: 1, note: "No record → check list → Edit details" });
w2d2.edges.push({ from: "fetching-4", to: "details-again", label: "No record found", alt: true });

const w2d1 = chain(["search", "get-form", "fetching", "mismatch"], ["No result → 'Pull document'", "Pick issuer from long list · fill all", "Name mismatch"]);
w2d1.nodes.push({ id: "dead-end", screen: "home", col: 3, row: 1, note: "Dead end: user leaves app" });
w2d1.edges.push({ from: "mismatch-3", to: "dead-end", label: "OK", alt: true });

const w3d2 = chain(["home", "academic", "share-reveal", "share-result"], ["Academic tab", "Copy APAAR ID ✓ · Share APAAR card", "Continue → Create link"]);
const w3d1 = chain(["home", "search", "doc"], ["Search 'apaar'", "Open APAAR card (no explainer)"]);

export const flows: Record<Draft, Flow[]> = {
  1: [
    { id: "onboarding", name: "Onboarding · first use · sign in", goal: "Reach a useful locker on day one", ...onboarding },
    { id: "w1", name: "W1 · Recruiter needs documents tonight", goal: "G3 Share with control", ...w1d1 },
    { id: "w2", name: "W2 · Class XII isn't in DigiLocker", goal: "G2 Get what's missing", ...w2d1 },
    { id: "w3", name: "W3 · College asks for APAAR ID", goal: "G1 Find & show", ...w3d1 },
  ],
  2: [
    { id: "onboarding", name: "Onboarding · first use · sign in", goal: "Reach a useful locker on day one", ...onboarding },
    { id: "w1", name: "W1 · Recruiter needs documents tonight", goal: "G3 Share with control", ...w1d2 },
    { id: "w2", name: "W2 · Class XII isn't in DigiLocker", goal: "G2 Get what's missing", ...w2d2 },
    { id: "w3", name: "W3 · College asks for APAAR ID", goal: "G1 Find & show", ...w3d2 },
  ],
};

// Sitemap (information architecture). Level 1 = sections, level 2 = screens.
export const sitemap: { section: string; note?: string; children: string[] }[] = [
  { section: "Onboarding", children: ["Splash", "Welcome ×3", "Sign in (mobile / Aadhaar)", "OTP", "Set PIN", "Fingerprint", "First-use discovery"] },
  { section: "Locker", note: "tab 1", children: ["Home (pinned + all)", "Search (ask anything)", "Document detail", "Show QR", "Notifications"] },
  { section: "Get a document", note: "tab 2", children: ["1 · What do you need?", "2 · Who issued it?", "3 · Your details", "4 · Check & consent", "Fetching", "Mismatch resolver", "Success (seal)"] },
  { section: "Access", note: "tab 3", children: ["Links (active / expired)", "Apps with access", "Activity timeline", "Take back + undo"] },
  { section: "Academic", note: "tab 4", children: ["APAAR ID + copy", "ABC credits", "Which ID goes where?"] },
  { section: "Settings", note: "avatar", children: ["Language EN / हिन्दी", "Appearance", "Security (PIN, fingerprint, auto-lock)", "Devices", "Help", "Sign out"] },
  { section: "Share (sheet)", note: "from anywhere", children: ["1 · Pack or documents", "2 · What they see", "3 · Expiry & purpose", "Link + QR"] },
];
