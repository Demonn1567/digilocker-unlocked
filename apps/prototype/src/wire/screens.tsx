import type { ReactNode } from "react";
import { MID, Mark, WBox, WButton, WCard, WChip, WDesktop, WH, WIcon, WImage, WInput, WLines, WLogo, WP, WPhone, WProgress, WRow, WSheet, WStatus, WTabs, WText, WTop, WVideo } from "./kit";

export type Draft = 1 | 2;
export type Area = "Onboarding" | "Locker" | "Get a document" | "Share" | "Access" | "Academic" | "Settings" | "Desktop";

export interface WireScreen {
  id: string;
  title: string;
  area: Area;
  drafts: Draft[];
  desktop?: boolean;
  render: (draft: Draft) => ReactNode;
}

const TABS: Record<Draft, string[]> = { 1: ["Home", "Search", "Shared", "Profile"], 2: ["Locker", "Get", "Access", "Academic"] };

function Tabs({ draft, active }: { draft: Draft; active: number }) {
  return (
    <Mark label="Tab bar" place="top" className="mt-auto">
      <WTabs items={TABS[draft]} active={active} />
    </Mark>
  );
}

function Body({ children }: { children: ReactNode }) {
  return <div className="flex min-h-0 flex-1 flex-col gap-4 px-5 pt-2">{children}</div>;
}

function Footer({ children }: { children: ReactNode }) {
  return <div className="mt-auto flex flex-col gap-3 px-5 pt-3 pb-7">{children}</div>;
}

export const wireScreens: WireScreen[] = [
  // ─── Onboarding ────────────────────────────────────────────────────────────────────────
  {
    id: "splash",
    title: "Splash",
    area: "Onboarding",
    drafts: [1, 2],
    render() {
      return (
        <>
          <WStatus />
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <Mark label="Logo">
              <WLogo size={88} />
            </Mark>
            <Mark label="App name + tagline">
              <div className="flex flex-col items-center gap-2 p-1">
                <WH size={28}>DigiLocker</WH>
                <WText w={180} />
              </div>
            </Mark>
          </div>
          <Footer>
            <Mark label="'Student concept' disclaimer">
              <WBox fill className="grid h-10 place-items-center">
                <WP size={13}>Student concept · not affiliated</WP>
              </WBox>
            </Mark>
          </Footer>
        </>
      );
    },
  },
  {
    id: "welcome",
    title: "Welcome (3 panels)",
    area: "Onboarding",
    drafts: [1, 2],
    render() {
      return (
        <>
          <WStatus />
          <div className="flex justify-between px-5">
            <WLogo size={30} />
            <WP muted>Skip</WP>
          </div>
          <Body>
            <Mark label="Illustration / animation">
              <WVideo h={300} />
            </Mark>
            <Mark label="Value headline">
              <WH size={30}>Find any document in seconds</WH>
            </Mark>
            <WLines n={2} />
          </Body>
          <Footer>
            <div className="flex justify-center gap-2">
              <WText w={22} h={8} dark />
              <WText w={8} h={8} />
              <WText w={8} h={8} />
            </div>
            <Mark label="Primary CTA">
              <WButton primary>Next →</WButton>
            </Mark>
            <WButton>I already use DigiLocker</WButton>
          </Footer>
        </>
      );
    },
  },
  {
    id: "signin",
    title: "Sign in",
    area: "Onboarding",
    drafts: [1, 2],
    render() {
      return (
        <>
          <WStatus />
          <WTop />
          <Body>
            <WH size={32}>Sign in</WH>
            <WP muted>New or returning, it's the same step.</WP>
            <Mark label="Mobile / Aadhaar toggle">
              <div className="flex gap-2 rounded-[12px] border-2 border-[#262626] p-1">
                <WChip on>Mobile number</WChip>
                <WChip>Aadhaar number</WChip>
              </div>
            </Mark>
            <Mark label="Input with format hint">
              <WInput label="Mobile number linked to Aadhaar" value="+91 _____ _____" hint="We'll send a 6-digit code" />
            </Mark>
          </Body>
          <Footer>
            <WP size={12} muted>
              Consent line
            </WP>
            <WButton primary>Send code</WButton>
          </Footer>
        </>
      );
    },
  },
  {
    id: "otp",
    title: "OTP",
    area: "Onboarding",
    drafts: [1, 2],
    render() {
      const boxes = [];
      for (let i = 0; i < 6; i += 1) boxes.push(<div key={i} className="h-14 w-11 rounded-[10px] border-2 border-[#262626]" />);
      return (
        <>
          <WStatus />
          <WTop />
          <Body>
            <WH size={30}>Enter the 6-digit code</WH>
            <WP muted>Sent to +91 ••••• •2468 · Change</WP>
            <Mark label="6 boxes, SMS autofill">
              <div className="flex justify-between p-1">{boxes}</div>
            </Mark>
            <Mark label="Resend timer">
              <WP muted>Resend code in 24s</WP>
            </Mark>
          </Body>
          <Footer>
            <WButton primary>Verify</WButton>
          </Footer>
        </>
      );
    },
  },
  {
    id: "pin",
    title: "Set PIN (+ biometric)",
    area: "Onboarding",
    drafts: [1, 2],
    render() {
      const keys = [];
      for (const k of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "☝", "0", "⌫"]) keys.push(<div key={k} className="grid h-14 place-items-center text-[24px]">{k}</div>);
      return (
        <>
          <WStatus />
          <WTop />
          <Body>
            <div className="text-center">
              <WH size={28}>Set a 6-digit PIN</WH>
              <WP muted>Then: unlock with fingerprint? (Turn on / Not now)</WP>
            </div>
            <Mark label="PIN dots">
              <div className="flex justify-center gap-4 p-2">
                {[0, 1, 2, 3, 4, 5].map(function dot(i) {
                  return <span key={i} className="size-3.5 rounded-full border-2 border-[#262626]" />;
                })}
              </div>
            </Mark>
          </Body>
          <Footer>
            <Mark label="Custom keypad, 72px keys">
              <div className="grid grid-cols-3">{keys}</div>
            </Mark>
          </Footer>
        </>
      );
    },
  },
  {
    id: "discovery",
    title: "First use: auto-discovery",
    area: "Onboarding",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <Body>
            <WIcon size={44} glyph="✓" />
            <Mark label={draft === 1 ? "Count of found documents" : "Found documents (not an empty locker)"}>
              <WH size={30}>We found 8 documents issued to you</WH>
            </Mark>
            <WP muted>Straight from the issuers. Nothing to upload.</WP>
            <Mark label="Staggered list of found docs">
              <div className="flex flex-col gap-2">
                <WRow title="Aadhaar card" sub="UIDAI" trailing="✓" />
                <WRow title="PAN card" sub="Income Tax Dept." trailing="✓" />
                <WRow title="Class X marksheet" sub="CBSE" trailing="✓" />
                <WRow title="Driving licence" sub="Transport Dept." trailing="✓" />
              </div>
            </Mark>
          </Body>
          <Footer>
            <WButton primary>Open my locker →</WButton>
          </Footer>
        </>
      );
    },
  },

  // ─── Locker ────────────────────────────────────────────────────────────────────────────
  {
    id: "home",
    title: "Wallet home",
    area: "Locker",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <div className="flex items-center justify-between px-5 pb-2">
            <Mark label="Greeting">
              <div>
                <WP muted>Good evening</WP>
                <WH size={30}>Ananya</WH>
              </div>
            </Mark>
            <div className="flex gap-2">
              <WIcon size={34} glyph="🔔" />
              <WIcon size={34} glyph="A" />
            </div>
          </div>
          <Body>
            <Mark label="Search bar (ask anything)">
              <WBox className="flex h-12 items-center gap-2 px-3">
                <WP muted>⌕ Search or ask: '10th marksheet'</WP>
              </WBox>
            </Mark>
            {draft === 2 ? (
              <Mark label="Quick actions: Share a pack / Get">
                <div className="grid grid-cols-2 gap-3">
                  <WButton primary small>
                    Share a pack
                  </WButton>
                  <WButton small>Get a document</WButton>
                </div>
              </Mark>
            ) : null}
            <Mark label="Pinned cards (stacked wallet)">
              <div className="flex flex-col">
                <div className="-mb-[94px]">
                  <WCard title="Aadhaar card" verified />
                </div>
                <div className="-mb-[94px]">
                  <WCard title="PAN card" verified />
                </div>
                <WCard title="Driving licence" verified />
              </div>
            </Mark>
            <Mark label={draft === 1 ? "All documents (label: 'Uploaded')" : "Category chips + list"}>
              <div className="flex flex-col gap-1">
                <div className="flex gap-2">
                  <WChip on>All</WChip>
                  <WChip>Identity</WChip>
                  <WChip>Education</WChip>
                </div>
                <WRow title="Class X marksheet" sub={draft === 1 ? "CBSE" : "CBSE · ✓ Issued & verified"} />
              </div>
            </Mark>
          </Body>
          <Tabs draft={draft} active={0} />
        </>
      );
    },
  },
  {
    id: "home-empty",
    title: "Wallet: empty state",
    area: "Locker",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <Body>
            <WH size={30}>Ananya</WH>
            <WBox className="flex h-12 items-center px-3">
              <WP muted>⌕ Search or ask</WP>
            </WBox>
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
              <WImage h={80} w={80} />
              <Mark label="Empty state explains + one CTA">
                <div className="flex flex-col items-center gap-2 p-1">
                  <WH size={22}>Your locker is empty, for now</WH>
                  <WLines n={2} />
                  <WButton primary small full={false}>
                    Get a document
                  </WButton>
                </div>
              </Mark>
            </div>
          </Body>
          <Tabs draft={draft} active={0} />
        </>
      );
    },
  },
  {
    id: "doc",
    title: "Document detail",
    area: "Locker",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Aadhaar" right="📌" />
          <Body>
            <Mark label="Card expands from wallet">
              <WCard title="Aadhaar card" verified h={170} />
            </Mark>
            {draft === 2 ? (
              <Mark label="Issued vs uploaded, explained in 1 line">
                <WBox fill className="p-3">
                  <WP size={14}>✓ Issued by UIDAI. Offices that accept DigiLocker treat it like the original.</WP>
                </WBox>
              </Mark>
            ) : null}
            <Mark label="Actions">
              <div className="flex justify-between px-2">
                {["Share", "QR", "Download", "Pin"].map(function action(label) {
                  return (
                    <div key={label} className="flex flex-col items-center gap-1">
                      <WIcon size={46} />
                      <span className="text-[12px]">{label}</span>
                    </div>
                  );
                })}
              </div>
            </Mark>
            <Mark label="Masked ID · hold to reveal">
              <WBox className="flex items-center justify-between p-3">
                <span className="text-[18px] tracking-[2px]">XXXX XXXX 4821</span>
                <WChip>Hold</WChip>
              </WBox>
            </Mark>
            <WRow title="Issued by" sub="UIDAI" thumb={false} trailing="" />
            <WRow title="Shared 2 times · 1 active" thumb={false} />
          </Body>
        </>
      );
    },
  },
  {
    id: "search",
    title: "Search",
    area: "Locker",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <Body>
            <Mark label="Search field (autofocus)">
              <div className="flex items-center gap-3">
                <WBox className="flex h-12 flex-1 items-center px-3">
                  <WP>12th|</WP>
                </WBox>
                <WP>Cancel</WP>
              </div>
            </Mark>
            <Mark label="Results: in your locker">
              <div className="flex flex-col gap-1">
                <WP muted>In your locker</WP>
                <WRow title="Class X marksheet" sub="CBSE" />
              </div>
            </Mark>
            {draft === 2 ? (
              <Mark label="Results: you can get (new)">
                <div className="flex flex-col gap-1">
                  <WP muted>You can get</WP>
                  <WRow title="Class XII marksheet" sub="KSEAB · CBSE · BSEB" trailing="Get" />
                </div>
              </Mark>
            ) : (
              <Mark label="No result → dead end">
                <WP muted>No documents found.</WP>
              </Mark>
            )}
          </Body>
        </>
      );
    },
  },

  // ─── Get a document ────────────────────────────────────────────────────────────────────
  {
    id: "get-form",
    title: "Get: single long form",
    area: "Get a document",
    drafts: [1],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Pull document" />
          <Body>
            <Mark label="Issuer dropdown (long list)">
              <WInput label="Issuer" value="Select issuer ▾" />
            </Mark>
            <WInput label="Document type" value="Select ▾" />
            <WInput label="Roll number" />
            <WInput label="Year" />
            <WInput label="Name" value="Ananya Rao" />
          </Body>
          <Footer>
            <WButton primary>Get document</WButton>
          </Footer>
          <Tabs draft={draft} active={0} />
        </>
      );
    },
  },
  {
    id: "get-what",
    title: "Get 1/4: what do you need?",
    area: "Get a document",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Step 1 of 4" />
          <Body>
            <Mark label="Progress bar">
              <WProgress step={1} total={4} />
            </Mark>
            <WH size={30}>What do you need?</WH>
            <WBox className="flex h-12 items-center px-3">
              <WP muted>⌕ 12th, PUC, degree…</WP>
            </WBox>
            <Mark label="Popular for students">
              <div className="flex flex-col gap-2">
                <WRow title="Class XII marksheet" sub="KSEAB · CBSE · BSEB" />
                <WRow title="Degree certificate" sub="Your university" />
                <WRow title="Income certificate" sub="Revenue dept." />
              </div>
            </Mark>
          </Body>
          <Tabs draft={draft} active={1} />
        </>
      );
    },
  },
  {
    id: "get-who",
    title: "Get 2/4: who issued it?",
    area: "Get a document",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Step 2 of 4" />
          <Body>
            <WProgress step={2} total={4} />
            <WH size={30}>Who issued it?</WH>
            <Mark label="Suggested issuer + why">
              <WBox className="p-3" style={{ borderWidth: 3 }}>
                <WP>◉ KSEAB (2nd PUC)</WP>
                <WP size={13} muted>
                  Suggested: your address is in Karnataka
                </WP>
              </WBox>
            </Mark>
            <WP muted>Other boards</WP>
            <WBox className="p-3">
              <WP>○ CBSE</WP>
            </WBox>
            <WBox className="p-3">
              <WP>○ BSEB</WP>
            </WBox>
          </Body>
          <Footer>
            <WButton primary>Continue →</WButton>
          </Footer>
          <Tabs draft={draft} active={1} />
        </>
      );
    },
  },
  {
    id: "get-details",
    title: "Get 3/4: your details",
    area: "Get a document",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Step 3 of 4" />
          <Body>
            <WProgress step={3} total={4} />
            <WH size={28}>Your details</WH>
            <Mark label="Prefilled from Aadhaar (read-only)">
              <WBox fill className="p-3">
                <WP size={14}>Name: Ananya Rao · DOB: 14 Mar 2005</WP>
              </WBox>
            </Mark>
            <Mark label="Easy field first + smart default">
              <WInput label="Year you passed" value="2023" hint="Suggestion: 2023? (Class X + 2)" />
            </Mark>
            <Mark label="Inline validation + format hint">
              <WInput label="Register number" value="60441" error="Register numbers have 6 digits. You typed 5." />
            </Mark>
            <WP muted>ⓘ Where do I find this?</WP>
          </Body>
          <Footer>
            <WButton primary>Continue →</WButton>
          </Footer>
          <Tabs draft={draft} active={1} />
        </>
      );
    },
  },
  {
    id: "get-review",
    title: "Get 4/4: check and get",
    area: "Get a document",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title="Step 4 of 4" />
          <Body>
            <WProgress step={4} total={4} />
            <WH size={28}>Check and get</WH>
            <WP muted>We'll ask KSEAB for your marksheet. They'll see:</WP>
            <Mark label="Summary of what is sent">
              <WBox className="flex flex-col gap-2 p-3">
                <WLines n={4} />
              </WBox>
            </Mark>
            <Mark label="Explicit consent">
              <div className="flex items-center gap-2 p-1">
                <span className="size-6 rounded-[6px] border-2 border-[#262626]" />
                <WP size={14}>I agree to share these details with KSEAB</WP>
              </div>
            </Mark>
          </Body>
          <Footer>
            <WButton primary>Get document</WButton>
          </Footer>
          <Tabs draft={draft} active={1} />
        </>
      );
    },
  },
  {
    id: "fetching",
    title: "Fetching",
    area: "Get a document",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8">
            <WImage h={130} w={130} label="seal animation" />
            {draft === 2 ? (
              <Mark label="Visible system status (3 steps)">
                <div className="flex flex-col gap-3 p-1">
                  <WP>✓ Connecting to KSEAB</WP>
                  <WP>◌ Matching your details</WP>
                  <WP muted>○ Saving to your locker</WP>
                </div>
              </Mark>
            ) : (
              <Mark label="Spinner only">
                <WP>Loading…</WP>
              </Mark>
            )}
          </div>
        </>
      );
    },
  },
  {
    id: "mismatch",
    title: "Mismatch resolver",
    area: "Get a document",
    drafts: [1, 2],
    render(draft) {
      if (draft === 1) {
        return (
          <>
            <WStatus />
            <WTop />
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <WIcon size={60} glyph="!" />
              <Mark label="Error message (draft 1)">
                <WH size={24}>Name mismatch. Please contact the issuer.</WH>
              </Mark>
              <WButton>OK</WButton>
            </div>
          </>
        );
      }
      return (
        <>
          <WStatus />
          <WTop />
          <Body>
            <WChip>Written differently</WChip>
            <WH size={26}>Found your record, but the name is written differently</WH>
            <Mark label="What happened: side-by-side">
              <WBox className="p-3">
                <WP size={14}>Record: ANANYA S RAO · Aadhaar: Ananya Rao</WP>
                <WP size={14}>DOB ✓ · Register no. ✓</WP>
              </WBox>
            </Mark>
            <Mark label="Why (one line)">
              <WLines n={2} />
            </Mark>
            <Mark label="What you can do (ranked)">
              <div className="flex flex-col gap-2">
                <WBox className="p-3" style={{ borderWidth: 3 }}>
                  <WP>1. Confirm it's you (OTP)</WP>
                </WBox>
                <WBox className="p-3">
                  <WP>2. Ask board to correct · Remind me</WP>
                </WBox>
              </div>
            </Mark>
          </Body>
        </>
      );
    },
  },
  {
    id: "success",
    title: "Success (seal)",
    area: "Get a document",
    drafts: [1, 2],
    render() {
      return (
        <>
          <WStatus />
          <div className="flex flex-col items-center gap-3 px-6 pt-8 text-center">
            <Mark label="Seal draws itself (delight)">
              <WImage h={120} w={120} />
            </Mark>
            <WH size={28}>Added to your locker</WH>
            <WP muted>Issued & verified by KSEAB.</WP>
          </div>
          <Body>
            <WCard title="Class XII marksheet" verified />
          </Body>
          <Footer>
            <WButton primary>View document</WButton>
            <WButton>Share it</WButton>
          </Footer>
        </>
      );
    },
  },

  // ─── Share ─────────────────────────────────────────────────────────────────────────────
  {
    id: "share-d1",
    title: "Share sheet (single step)",
    area: "Share",
    drafts: [1],
    render() {
      return (
        <>
          <WStatus />
          <WTop title="Aadhaar" />
          <Body>
            <WCard title="Aadhaar card" verified />
          </Body>
          <WSheet top={300}>
            <WH size={24}>Share</WH>
            <div className="mt-3 flex flex-col gap-3">
              <WRow title="Aadhaar card" sub="Selected" trailing="☑" />
              <Mark label="Expiry + masking hidden in 'Advanced'">
                <WRow title="Advanced options" thumb={false} trailing="▾" />
              </Mark>
              <WButton primary>Share link</WButton>
              <WButton>Download PDF</WButton>
            </div>
          </WSheet>
        </>
      );
    },
  },
  {
    id: "share-pick",
    title: "Share 1/3: what",
    area: "Share",
    drafts: [2],
    render() {
      return (
        <>
          <WStatus />
          <WSheet top={70}>
            <WH size={24}>What are you sharing?</WH>
            <div className="mt-3 flex flex-col gap-3">
              <WProgress step={1} total={3} />
              <Mark label="Packs (bundles) first">
                <WBox className="p-3" style={{ borderWidth: 3 }}>
                  <WP>▣ Placement pack · 4/5</WP>
                  <WP size={13} muted>
                    Class XII missing → Get it now
                  </WP>
                </WBox>
              </Mark>
              <WBox className="p-3">
                <WP>▣ Admission pack · 3/4</WP>
              </WBox>
              <Mark label="Or pick documents">
                <div>
                  <WRow title="Aadhaar card" trailing="☑" />
                  <WRow title="PAN card" trailing="☑" />
                </div>
              </Mark>
              <WButton primary>Continue · 4 selected</WButton>
            </div>
          </WSheet>
        </>
      );
    },
  },
  {
    id: "share-reveal",
    title: "Share 2/3: what they see",
    area: "Share",
    drafts: [2],
    render() {
      return (
        <>
          <WStatus />
          <WSheet top={70}>
            <WH size={24}>Choose what they see</WH>
            <div className="mt-3 flex flex-col gap-3">
              <WProgress step={2} total={3} />
              <Mark label="Masked by default">
                <WBox className="p-3">
                  <WP>Aadhaar: [Masked ●] [Full ○]</WP>
                  <WP size={14} muted>
                    XXXX XXXX 4821
                  </WP>
                </WBox>
              </Mark>
              <Mark label="Optional fields OFF by default">
                <WBox className="flex flex-col gap-2 p-3">
                  <WP>Date of birth ⏻ off</WP>
                  <WP>Address ⏻ off</WP>
                </WBox>
              </Mark>
              <WButton primary>Continue →</WButton>
            </div>
          </WSheet>
        </>
      );
    },
  },
  {
    id: "share-terms",
    title: "Share 3/3: how long & why",
    area: "Share",
    drafts: [2],
    render() {
      return (
        <>
          <WStatus />
          <WSheet top={70}>
            <WH size={24}>For how long, and why?</WH>
            <div className="mt-3 flex flex-col gap-4">
              <WProgress step={3} total={3} />
              <Mark label="Expiry chips">
                <div className="flex flex-wrap gap-2 p-1">
                  <WChip>1 hour</WChip>
                  <WChip>24 hours</WChip>
                  <WChip on>7 days</WChip>
                  <WChip>30 days</WChip>
                </div>
              </Mark>
              <Mark label="Purpose label">
                <div className="flex flex-wrap gap-2 p-1">
                  <WChip on>Placement BGV</WChip>
                  <WChip>Admission</WChip>
                  <WChip>Scholarship</WChip>
                </div>
              </Mark>
              <WInput label="Who is it for? (optional)" />
              <WButton primary>Create link</WButton>
            </div>
          </WSheet>
        </>
      );
    },
  },
  {
    id: "share-result",
    title: "Share: link ready",
    area: "Share",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WSheet top={70}>
            <WH size={24}>Your link is ready</WH>
            <div className="mt-3 flex flex-col gap-4">
              <Mark label={draft === 2 ? "Link + what's revealed + expiry" : "Link"}>
                <WBox fill className="flex flex-col gap-2 p-4">
                  <WP>dlu.example/s/H7SN-VV7E</WP>
                  {draft === 2 ? <WP size={13}>Aadhaar masked · 8 fields hidden · until 2 Dec</WP> : null}
                </WBox>
              </Mark>
              <Mark label="Share targets">
                <div className="flex justify-between px-2">
                  {["Copy", "WhatsApp", "Email", "More"].map(function target(label) {
                    return (
                      <div key={label} className="flex flex-col items-center gap-1">
                        <WIcon size={44} />
                        <span className="text-[12px]">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </Mark>
              <Mark label="QR for in-person">
                <WImage h={110} w={110} label="QR" />
              </Mark>
              <WButton>Done</WButton>
            </div>
          </WSheet>
        </>
      );
    },
  },

  // ─── Access ────────────────────────────────────────────────────────────────────────────
  {
    id: "access",
    title: "Access & consent centre",
    area: "Access",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <Body>
            <WH size={32}>{draft === 1 ? "Shared" : "Access"}</WH>
            <Mark label="Links / Apps / Activity">
              <div className="flex gap-2 rounded-[12px] border-2 border-[#262626] p-1">
                <WChip on>Links</WChip>
                <WChip>Apps</WChip>
                <WChip>Activity</WChip>
              </div>
            </Mark>
            <Mark label="Active link: views + countdown">
              <WBox className="flex flex-col gap-2 p-3">
                <WP>Placement BGV · 4 docs</WP>
                <WP size={13} muted>
                  👁 3 views · ⏱ expires in 5d 3h
                </WP>
                <WText w="70%" h={6} dark />
                {draft === 2 ? (
                  <div className="flex justify-end">
                    <WChip>Take back</WChip>
                  </div>
                ) : null}
              </WBox>
            </Mark>
            <WP muted>Expired or taken back</WP>
            <WBox fill className="p-3">
              <WP>Hostel verification · expired</WP>
            </WBox>
          </Body>
          <Tabs draft={draft} active={2} />
        </>
      );
    },
  },
  {
    id: "revoke",
    title: "Revoke: confirm + undo",
    area: "Access",
    drafts: [2],
    render() {
      return (
        <>
          <WStatus />
          <Body>
            <WH size={32}>Access</WH>
            <WBox className="h-32" />
          </Body>
          <WSheet top={420}>
            <Mark label="Consequence stated plainly">
              <div className="flex flex-col gap-2 p-1">
                <WH size={22}>Take back this link?</WH>
                <WLines n={2} />
              </div>
            </Mark>
            <div className="mt-4">
              <Mark label="One destructive CTA">
                <WButton primary>Take back access</WButton>
              </Mark>
            </div>
            <div className="mt-4">
              <Mark label="Toast with Undo afterwards">
                <WBox fill className="flex justify-between p-3">
                  <WP size={14}>Access taken back</WP>
                  <WP size={14}>Undo</WP>
                </WBox>
              </Mark>
            </div>
          </WSheet>
        </>
      );
    },
  },

  // ─── Academic ──────────────────────────────────────────────────────────────────────────
  {
    id: "academic",
    title: "Academic hub (APAAR / ABC)",
    area: "Academic",
    drafts: [2],
    render(draft) {
      return (
        <>
          <WStatus />
          <Body>
            <WH size={32}>Academic</WH>
            <Mark label="APAAR card + copy ID">
              <WBox fill className="flex flex-col gap-3 p-4">
                <WP muted>APAAR ID</WP>
                <WH size={26}>4521 8830 1176</WH>
                <WButton small>⧉ Copy APAAR ID</WButton>
              </WBox>
            </Mark>
            <Mark label="Credits (ABC) chart">
              <WBox className="flex items-end gap-2 p-3" h={110}>
                {[60, 70, 65, 72, 68, 74].map(function bar(h, i) {
                  return <div key={i} className="flex-1 rounded-t-[4px] bg-[#cfcfcf]" style={{ height: h }} />;
                })}
              </WBox>
            </Mark>
            <Mark label="'Which ID goes where?' explainer">
              <WBox className="flex flex-col gap-2 p-3">
                <WP size={14}>APAAR · ABC · DigiLocker · Roll no.</WP>
                <WLines n={2} />
              </WBox>
            </Mark>
          </Body>
          <Tabs draft={draft} active={3} />
        </>
      );
    },
  },

  // ─── Settings ──────────────────────────────────────────────────────────────────────────
  {
    id: "settings",
    title: "Settings",
    area: "Settings",
    drafts: [1, 2],
    render(draft) {
      return (
        <>
          <WStatus />
          <WTop title={draft === 1 ? "Profile" : "Settings"} />
          <Body>
            <div className="flex items-center gap-3">
              <WIcon size={52} glyph="A" />
              <div>
                <WP>Ananya Rao</WP>
                <WP size={13} muted>
                  +91 ••••• •2468
                </WP>
              </div>
            </div>
            <Mark label="Language EN / हिन्दी">
              <div className="flex gap-2 rounded-[12px] border-2 border-[#262626] p-1">
                <WChip on>English</WChip>
                <WChip>हिन्दी</WChip>
              </div>
            </Mark>
            <Mark label="Security">
              <WBox className="flex flex-col px-3">
                <WRow title="Change PIN" thumb={false} />
                <WRow title="Fingerprint unlock" thumb={false} trailing="⏻" />
                <WRow title="Signed-in devices" thumb={false} />
              </WBox>
            </Mark>
            <WRow title="Help" thumb={false} />
            <WRow title="Sign out" thumb={false} trailing="" />
          </Body>
        </>
      );
    },
  },
  {
    id: "notifications",
    title: "Notifications",
    area: "Settings",
    drafts: [2],
    render() {
      return (
        <>
          <WStatus />
          <WTop title="Notifications" right="✓✓" />
          <Body>
            <Mark label="Unread dot + plain sentence">
              <div className="flex flex-col">
                <WRow title="● Semester 6 grade card issued" sub="2 days ago" thumb={false} />
                <WRow title="● Your hackathon link was opened" sub="yesterday" thumb={false} />
              </div>
            </Mark>
            <WRow title="Hostel link expired" sub="30 days ago" thumb={false} />
          </Body>
        </>
      );
    },
  },

  // ─── Desktop ───────────────────────────────────────────────────────────────────────────
  {
    id: "d-home",
    title: "Desktop: wallet grid",
    area: "Desktop",
    drafts: [1, 2],
    desktop: true,
    render(draft) {
      return (
        <div className="flex h-full">
          <Mark label="Sidebar navigation" className="h-full">
            <div className="flex h-full w-[240px] flex-col gap-4 border-r-2 border-[#262626] p-6">
              <WLogo size={36} />
              {["Locker", "Get a document", "Access", draft === 2 ? "Academic" : "Profile", "Settings"].map(function nav(label) {
                return <WP key={label}>{label}</WP>;
              })}
            </div>
          </Mark>
          <div className="flex flex-1 flex-col">
            <div className="flex items-center gap-4 border-b-2 border-[#262626] px-10 py-4">
              <Mark label="Search (⌘K)">
                <WBox className="flex h-11 w-[460px] items-center px-3">
                  <WP muted>⌕ Search or ask</WP>
                </WBox>
              </Mark>
              <div className="ml-auto w-[120px]">
                <WButton primary small>
                  Share
                </WButton>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-8 px-10 pt-8">
              <div className="col-span-7 flex flex-col gap-4">
                <WH size={48}>Ananya</WH>
                <Mark label="12-col grid: cards span 7 columns">
                  <div className="grid grid-cols-2 gap-5">
                    <WCard title="Aadhaar card" verified />
                    <WCard title="PAN card" verified />
                    <WCard title="Class X marksheet" verified />
                    <WCard title="Passport scan" uploaded sub="file.pdf" />
                  </div>
                </Mark>
              </div>
              <div className="col-span-5">
                <Mark label="Overview / detail pane (5 cols)">
                  <div className="flex flex-col gap-3">
                    <WBox className="p-4">
                      <WP>▣ Placement pack</WP>
                    </WBox>
                    <WBox className="p-4">
                      <WP>1 active link</WP>
                    </WBox>
                    <WBox fill className="p-4" h={160}>
                      <WP>Missing a document?</WP>
                    </WBox>
                  </div>
                </Mark>
              </div>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: "d-doc",
    title: "Desktop: detail pane",
    area: "Desktop",
    drafts: [2],
    desktop: true,
    render() {
      return (
        <div className="flex h-full">
          <div className="flex h-full w-[240px] flex-col gap-4 border-r-2 border-[#262626] p-6">
            <WLogo size={36} />
            <WLines n={5} />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-8 px-10 pt-24">
            <div className="col-span-7 grid grid-cols-2 gap-5">
              <WCard title="Aadhaar card" verified />
              <Mark label="Selected card (drag to upload)">
                <WCard title="Class X" verified />
              </Mark>
            </div>
            <div className="col-span-5 flex flex-col gap-3">
              <Mark label="Detail pane beside list">
                <WCard title="Class X marksheet" verified h={190} />
              </Mark>
              <WBox fill className="p-3">
                <WP size={14}>✓ Issued by CBSE</WP>
              </WBox>
              <WBox className="flex flex-col p-3">
                <WRow title="Roll number" sub="2134 ••••" thumb={false} trailing="Hold" />
                <WRow title="Issued on" sub="3 Aug 2021" thumb={false} trailing="" />
              </WBox>
            </div>
          </div>
        </div>
      );
    },
  },
  {
    id: "d-share",
    title: "Desktop: share modal",
    area: "Desktop",
    drafts: [1, 2],
    desktop: true,
    render() {
      return (
        <div className="relative h-full">
          <div className="absolute inset-0 grid grid-cols-12 gap-8 p-16 opacity-40">
            <div className="col-span-7 grid grid-cols-2 gap-5">
              <WCard title="Aadhaar card" />
              <WCard title="PAN card" />
            </div>
          </div>
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }} />
          <div className="absolute top-1/2 left-1/2 w-[620px] -translate-x-1/2 -translate-y-1/2">
            <Mark label="Modal: one CTA + visible close">
              <WBox className="flex flex-col gap-4 p-8">
                <div className="flex justify-between">
                  <WH size={28}>What are you sharing?</WH>
                  <WIcon size={40} glyph="✕" />
                </div>
                <WProgress step={1} total={3} />
                <WBox className="p-3">
                  <WP>▣ Placement pack · 4/5</WP>
                </WBox>
                <WRow title="Aadhaar card" trailing="☑" />
                <WRow title="PAN card" trailing="☑" />
                <div className="flex justify-end">
                  <div className="w-[220px]">
                    <WButton primary>Continue →</WButton>
                  </div>
                </div>
              </WBox>
            </Mark>
          </div>
        </div>
      );
    },
  },
];

export function screensFor(draft: Draft): WireScreen[] {
  return wireScreens.filter(function inDraft(s) {
    return s.drafts.includes(draft);
  });
}

export function findScreen(id: string): WireScreen | undefined {
  return wireScreens.find(function byId(s) {
    return s.id === id;
  });
}

export function WireFrame({ screen, draft, scale = 1 }: { screen: WireScreen; draft: Draft; scale?: number }) {
  if (screen.desktop) return <WDesktop scale={scale}>{screen.render(draft)}</WDesktop>;
  return <WPhone scale={scale}>{screen.render(draft)}</WPhone>;
}

export { MID };
