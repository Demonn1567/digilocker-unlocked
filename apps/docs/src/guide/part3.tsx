import { B, Chapter, Code, H2, H3, M, P, Tbl, Ul, Wide } from "./kit";

export function PartStack() {
  return (
    <Chapter num="7" kicker="Engineering" title="The tech stack, A to Z, from basics to internals" intro="Every technology we used: what it is in one line, why we chose it over the alternative, and where it appears. Start with the big picture, then go piece by piece.">
      <H2>The big picture in plain words</H2>
      <P>
        The project is a <B>website that behaves like a phone app</B>. It is written in <B>TypeScript</B> using <B>React</B> (a library for building user interfaces out of components), styled with <B>Tailwind CSS</B>, bundled by <B>Vite</B>, and hosted for free on <B>GitHub Pages</B>. It installs to a phone's home screen and works offline because it is a <B>Progressive Web App</B>. Sharing works across devices because a small <B>Supabase</B> backend (a hosted PostgreSQL database with an API) stores share links. Reports, the deck and the demo video are generated from the same code by <B>Playwright</B>, a browser-automation tool.
      </P>
      <Code>{`Browser (phone / laptop)
  └─ React 19 app (TypeScript)  ← Vite build → static files on GitHub Pages (CDN)
       ├─ UI: Tailwind v4 + Radix/shadcn components + Motion animations
       ├─ State: Zustand stores (persisted to localStorage)
       ├─ Routing: React Router (/m phone, /d desktop, /wire, /test, /s/:code …)
       ├─ PWA service worker (Workbox): offline cache + auto-update
       └─ supabase-js ──HTTPS──► Supabase (Mumbai, ap-south-1)
                                  ├─ Auth: anonymous device identity (JWT)
                                  └─ Postgres: tables locked by RLS, access only via RPC functions`}</Code>
      <H2>Why code instead of Figma for the prototype?</H2>
      <Tbl
        head={["Need", "Figma prototype", "Our coded prototype"]}
        rows={[
          ["Real typing in OTP/search", "Fake; fixed hotspots", "Real inputs, validation, fuzzy search"],
          ["Share link opened on another phone", "Impossible", "Works: real URL, live view count, take back"],
          ["Hindi/English, light/dark", "Duplicate every frame", "One toggle, every screen"],
          ["Usability metrics", "External tool needed", "Built-in: success detection, timing, SEQ/SUS, heatmaps"],
          ["Developer hand-off", "Inspect mode", "The code is the spec: tokens, components, states"],
        ]}
        widths={["48mm", "55mm", "75mm"]}
      />
      <H2>The stack, A to Z</H2>
      <Tbl
        head={["Technology", "What it is", "Why we chose it / where used"]}
        rows={[
          [<B>axe-core</B>, "Automated accessibility checker (Deque)", "Runs in our tests on every screen; 0 serious/critical violations"],
          [<B>cmdk</B>, "Command-palette component", "⌘K search on desktop"],
          [<B>culori</B>, "Colour-maths library", "Computes WCAG contrast for OKLCH tokens in the token build"],
          [<B>ESLint + typescript-eslint</B>, "Code linter", "Enforces team rules, e.g. no anonymous arrow functions (named functions only, for readable stack traces)"],
          [<B>ffmpeg</B>, "Video encoder", "Converts the recorded demo to H.264 MP4"],
          [<B>Fuse.js</B>, "Fuzzy search library", "Typo-tolerant search over names + synonyms (‘marksheat’ still finds it)"],
          [<B>GitHub + Actions</B>, "Version control + CI", "Every change committed; CI runs tokens, typecheck, lint, tests"],
          [<B>GitHub Pages</B>, "Free static hosting on a CDN", "Hosts landing page + prototype (no server needed)"],
          [<B>Lenis</B>, "Smooth-scroll library", "Landing page scroll feel"],
          [<B>Lighthouse</B>, "Google's page-quality audit", "Performance/accessibility/SEO scores (Part 9)"],
          [<B>Lucide</B>, "Open-source icon set", "All icons, consistent 1.75 stroke"],
          [<><B>Motion</B> (ex-Framer Motion)</>, "Animation library for React", "Springs, page transitions, seal stamp, reduced-motion support"],
          [<B>NumberFlow</B>, "Animated number component", "Live counters (e.g. beta sign-up count)"],
          [<B>Observable Plot</B>, "Charting library", "Report charts generated from research data"],
          [<B>OKLCH</B>, "Perceptual colour space (CSS Color 4)", "All colour tokens; predictable light/dark"],
          [<B>Playwright</B>, "Browser automation (Microsoft)", "E2E tests, 75 screenshots, PDF rendering, demo video recording"],
          [<B>pnpm workspaces</B>, "Fast package manager with monorepo support", "One repo, four packages sharing the design tokens"],
          [<B>qrcode.react</B>, "QR-code generator", "Share-link QR, document verify QR, /try and /live QRs"],
          [<B>Radix UI</B>, "Unstyled accessible primitives", "Dialogs, switches, tabs with correct keyboard/ARIA behaviour"],
          [<B>React 19</B>, "UI library (Meta)", "Component model; huge ecosystem; hooks"],
          [<><B>React Flow</B> (@xyflow)</>, "Node-graph library", "Interactive sitemap and wireflows"],
          [<B>React Router</B>, "Client-side routing", "URLs for every screen; lazy-loaded routes"],
          [<><B>shadcn/ui</B> conventions</>, "Copy-in component patterns over Radix", "Our button, sheet, dialog, toast components"],
          [<B>Sonner</B>, "Toast notifications", "‘Copied’, ‘Access taken back · Undo’"],
          [<B>Supabase</B>, "Open-source Firebase alternative: Postgres + Auth + API", "Share links, sign-ups, test sessions (Part 8)"],
          [<B>Tailwind CSS v4</B>, "Utility-first CSS framework", "Styling with design tokens via @theme; no CSS drift"],
          [<B>TypeScript 6</B>, "JavaScript with static types", "Catches errors before running; strict mode on"],
          [<B>Vaul</B>, "Bottom-sheet (drawer) component", "Drag-to-dismiss sheets on mobile"],
          [<B>Vite 8</B>, "Build tool + dev server", "Instant reload; optimised, code-split production builds; SSR prerender"],
          [<B>vite-plugin-pwa / Workbox</B>, "Service-worker generator", "Offline cache, installability, auto-update"],
          [<B>Zustand</B>, "Tiny state-management library", "App store (documents, shares, settings) persisted to localStorage"],
        ]}
        widths={["36mm", "56mm", "86mm"]}
        small
      />
      <H2>Key concepts explained (basics → deep)</H2>
      <H3>Components and state (React)</H3>
      <P>
        A UI is a tree of <B>components</B>: functions that return what to draw for given inputs (<B>props</B>). When <B>state</B> changes (e.g. which documents are selected), React re-runs the component and updates only what changed. <B>Hooks</B> (<M>useState</M>, <M>useEffect</M>) give components memory and side effects. Example: the share flow keeps <M>selected</M>, <M>reveal</M> and <M>expiry</M> in state, and each step reads them.
      </P>
      <H3>Global state (Zustand)</H3>
      <P>
        Data many screens need (your documents, your shares, language, theme) lives in one store. Zustand is a hook-based store: <M>useApp(s =&gt; s.shares)</M> subscribes a component to just that slice. The <B>persist</B> middleware saves to localStorage, so a reload keeps your state. Shares are stored per persona (<M>dlu.shares.ananya</M>).
      </P>
      <H3>Routing and code-splitting</H3>
      <P>
        Each screen has a URL (<M>/m/home</M>, <M>/m/share</M>, <M>/s/ABCD-EFGH</M>), so testers and teachers can deep-link. Routes are <B>lazy-loaded</B>: the browser downloads a screen's code only when it's needed, and idle time is used to prefetch the main flows. That cut the first download from 825 KB to 331 KB.
      </P>
      <H3>Utility-first CSS (Tailwind) and design tokens</H3>
      <P>
        Instead of writing CSS files, you compose small classes (<M>rounded-card bg-surface p-4</M>). Our tokens (<M>tokens.json</M>) are compiled into CSS variables and registered in Tailwind's <M>@theme</M>, so <M>bg-seal</M> always means the token, in both themes. A developer can't invent an off-brand colour by accident.
      </P>
      <H3>Progressive Web App (PWA)</H3>
      <P>
        A PWA is a website with a <B>manifest</B> (name, icons, colours, so it can be installed) and a <B>service worker</B> (a background script that intercepts network requests and serves cached files, so it works offline). Ours precaches the app shell. We hardened updates (<M>skipWaiting</M>, <M>clientsClaim</M>, a check every 60 s) after an installed copy kept showing an old build.
      </P>
      <H3>Static hosting, SPA routing and the 404 trick</H3>
      <P>
        GitHub Pages only serves files; it has no server code. A single-page app handles URLs in the browser, but a fresh visit to <M>/app/s/K7PM-Q2RX</M> asks the server for a file that doesn't exist. Solution: we pre-generate an <M>index.html</M> for every known route, and a root <M>404.html</M> that <i>is</i> the app shell, so unknown paths (dynamic share codes) still load the app, which then reads the URL.
      </P>
      <H3>Prerendering (landing page)</H3>
      <P>The landing page is rendered to HTML at build time (Vite SSR), so the first paint arrives before JavaScript, and React then <B>hydrates</B> it (attaches interactivity). Result: Lighthouse performance 96–100 on mobile.</P>
      <H3>Internationalisation (i18n)</H3>
      <P>Every string is a key in <M>en.ts</M> / <M>hi.ts</M> (~300 keys each). <M>t("share.live")</M> returns the right language; Devanagari uses Noto Sans Devanagari. Search synonyms are bilingual. The language persists in settings.</P>
      <H2>Repository structure (monorepo)</H2>
      <Code>{`digilocker-unlocked/
├─ apps/prototype      React app: /m phone, /d desktop, /wire low-fi, /test, /system, /live, /s/:code
├─ apps/landing        Milestone-10 landing page (prerendered)
├─ apps/docs           Report, deck and this guide as React pages → PDF via Playwright
├─ packages/design-tokens  tokens.json → CSS + contrast report; guilloché engine
├─ research/           kit (guides, survey), raw (private data), synthesis (JSON the docs read)
├─ supabase/           SQL migrations + config (the backend, as code)
├─ scripts/            build-docs, capture-screens, record-demo, build-site, deploy, test-backend…
├─ tests/              Playwright: flows, a11y, reachability, test-mode, live-backend
├─ docs/               BRIEF_CHECKLIST, DATA_NEEDED, SOURCES, DECISIONS, STACK, QA, SECURITY
└─ deliverables/       Draft folders, Final, Report, Presentation, Written Answers`}</Code>
      <H2>The generation pipeline (why everything is consistent)</H2>
      <P>
        One command, <M>pnpm build:docs</M>, runs the chain: pull cloud data → ingest research → build tokens → start servers → capture all screenshots with Playwright → generate written answers → render the report and deck to PDF. Because the report reads its numbers from the synthesis JSON, the day real interview and test data lands, every chart, table and verdict updates. There is no copy-pasting, so the documents can never disagree with the data.
      </P>
      <H2>Engineering decisions log (selected)</H2>
      <Tbl
        head={["Decision", "Chosen", "Over", "Because"]}
        rows={[
          ["Prototype medium", "Code (React)", "Figma", "Live sharing, real inputs, built-in metrics"],
          ["Build tool", "Vite", "Create React App / Next.js", "Fast; static output; no server needed"],
          ["State", "Zustand", "Redux", "Tiny API, no boilerplate, persistence built in"],
          ["Styling", "Tailwind + tokens", "CSS-in-JS", "Zero runtime cost; tokens enforced"],
          ["Backend", "Supabase", "Firebase / custom Node API", "Real SQL + row-level security; open source; Mumbai region"],
          ["Hosting", "GitHub Pages", "Vercel / Netlify", "Free, public, tied to the repo; source kept private"],
          ["Charts", "Observable Plot", "Chart.js", "Grammar-of-graphics; prints crisply to PDF"],
          ["Code style", "Named functions only", "Arrow functions", "Team rule: clearer stack traces and self-documenting code"],
        ]}
        widths={["30mm", "34mm", "42mm", "72mm"]}
        small
      />
    </Chapter>
  );
}

export function PartBackend() {
  return (
    <Chapter num="8" kicker="Backend & security" title="The live backend, and how real DigiLocker would do it" intro="Most prototypes fake sharing. Ours is real: a link made on one phone opens on any other, counts views, and dies the moment you take it back. Here is exactly how, and why it's safe.">
      <H2>What the backend does</H2>
      <Tbl
        head={["Feature", "What happens", "Where you see it"]}
        rows={[
          ["Real share links", "Creating a share stores it on the server; the short link opens on any device", "/m/share → result ‘Live link’; recipient page /app/s/CODE"],
          ["Live view counts", "Each open is logged; the sender's Access centre polls every 5 s", "Access centre; /live counter"],
          ["Take back", "Owner revokes → server marks revoked → open pages poll every 4 s and flip", "Recipient page turns ‘Access taken back’"],
          ["Beta sign-ups", "Landing form → server; duplicate emails get their original number", "‘Founding Tester #N’, live count"],
          ["Test sessions", "Every hi-fi test session uploads (participant codes only)", "Team results page with passcode"],
        ]}
        widths={["32mm", "84mm", "62mm"]}
        small
      />
      <H2>Supabase basics</H2>
      <P>
        Supabase gives you a <B>PostgreSQL</B> database, an <B>auto-generated REST API</B> (PostgREST) and an <B>Auth</B> service. The browser talks to it directly with a <B>publishable (anon) key</B>. That key is <i>meant</i> to be public: it says “this is a client of project X”, not “I am allowed to read everything”. What a client can do is controlled inside the database by <B>Row Level Security (RLS)</B> and <B>grants</B>. Our project is in the Mumbai region (ap-south-1), close to users.
      </P>
      <H2>The data model</H2>
      <Tbl
        head={["Table", "Columns (key ones)", "Who can access"]}
        rows={[
          ["shares", "code (PK, XXXX-XXXX), owner (= device's auth uid), purpose, recipient, expires_at, revoked, payload (JSON, < 4 KB), created_at", "Owner reads own rows (RLS); others only via open_share()"],
          ["share_views", "code, viewed_at", "Written by open_share(); count returned to owner"],
          ["signups", "name, email (unique, case-insensitive), college, year, frustration, utm, created_at", "Nobody reads directly; team via passcode function"],
          ["sessions", "id, round, participant (P1–P999 only), payload, created_at", "Write via submit_session(); team reads via passcode"],
          ["team_secret", "bcrypt hash of the team passcode", "No one; checked inside functions only"],
        ]}
        widths={["26mm", "92mm", "60mm"]}
        small
      />
      <H2>Security design (be ready to defend each line)</H2>
      <Ul
        items={[
          <>
            <B>Deny by default:</B> RLS is enabled on every table and all default grants are revoked. The public can't <M>select</M> anything directly.
          </>,
          <>
            <B>Access only through functions (RPCs):</B> e.g. <M>open_share(code)</M>, <M>create_share(…)</M>, <M>set_share_revoked(code, bool)</M>. They are <M>SECURITY DEFINER</M> (run with the owner's rights, so they can read the locked table) with a <B>pinned search_path</B> (prevents a function-hijacking attack), and each validates its input.
          </>,
          <>
            <B>Ownership without accounts:</B> each device signs in <B>anonymously</B> and gets a stable user id (JWT). A share's owner column defaults to <M>auth.uid()</M>; only that id can revoke it. Tested: “another device cannot revoke it”.
          </>,
          <>
            <B>No personal data on the server:</B> the share payload holds only <i>references</i>: <M>{"{profile, docIds, reveal, hidden}"}</M>. The recipient page rebuilds the documents from the fictional catalogue. Even if the database leaked, it contains no document contents.
          </>,
          <>
            <B>Strict validation:</B> code format by regex; document ids by regex; profile must be one of the two personas; expiry ≤ 31 days; text lengths capped; payload &lt; 4000 bytes; participant codes must match <M>P1–P999</M> (names refused).
          </>,
          <>
            <B>Flood limits:</B> 60 sign-ups/min overall, 40 shares/hour per device, 120 sessions/min; a wrong team passcode costs a 1-second sleep (slows brute force). Anonymous sign-ins are capped at 300/hour.
          </>,
          <>
            <B>Unguessable codes:</B> 8 characters from a 31-symbol alphabet without look-alikes (no 0/O, 1/I/L) → 31⁸ ≈ 8.5 × 10¹¹ combinations.
          </>,
          <>
            <B>Secrets:</B> the service-role key, DB password and team passcode live in a git-ignored, permission-600 folder; never in the repo or the browser. The source repo is private; only built files are public.
          </>,
          <>
            <B>Supabase security advisor:</B> run after the migration; its one finding (re-evaluating <M>auth.uid()</M> per row) was fixed with <M>(select auth.uid())</M>.
          </>,
        ]}
      />
      <H2>Lifecycle of one share link (step by step)</H2>
      <Code>{`1. Sender taps "Create link"  → app generates code K7PM-Q2RX, saves locally (instant UI)
2. app → supabase.rpc('create_share', {code, purpose, recipient, expires_at, payload})
      server checks: signed-in? valid code/ids/profile? expiry ≤ 31 d? under 40/h?  → insert
3. Badge flips "Publishing…" → "Live link"; QR encodes https://…/app/s/K7PM-Q2RX
4. Recipient opens link → GitHub Pages 404.html app shell → route /s/:code
      → rpc('open_share', {code}) → inserts a view, returns payload + status ok|revoked|expired|not_found
5. Recipient page shows only revealed fields; polls share_status every 4 s
6. Sender's Access centre polls every 5 s → views: 1, 2, 3…
7. Sender taps Take back → rpc('set_share_revoked', {code, true})  (only owner passes)
8. Within ≤ 4 s the recipient's page flips to "Access taken back". Undo → revoked = false.`}</Code>
      <H2>The /live presenter page (the “wow” moment)</H2>
      <P>
        Built for the seminar: it creates a real 2-hour placement-pack share and shows a giant QR. The class scans it, everyone sees the masked recipient view, and the projector shows the view counter climbing live (refreshed every 1.5 s). Then we press <B>Take back</B>, and every phone in the room flips to “Access taken back”. This demonstrates G3 (share with control) better than any slide.
      </P>
      <Wide src="/shots/d-14-live-projector.png" caption="/live presenter view: QR, live view count, take-back control." height={82} />
      <H2>How real DigiLocker would implement this (seminar point ⑤)</H2>
      <Tbl
        head={["Our prototype", "Production equivalent"]}
        rows={[
          ["Anonymous device id", "Citizen login (mobile/Aadhaar OTP) + device binding"],
          ["Fictional catalogue", "Issuer APIs: documents identified by URI (IssuerId-DocType-DocId), fetched from issuer repositories"],
          ["Share payload (refs)", "Short-lived signed token referencing URIs + field-level disclosure rules"],
          ["Masked fields in UI", "Server-side redaction / selective disclosure (e.g. Aadhaar offline e-KYC masked format; verifiable credentials)"],
          ["Recipient web page", "Requester portal / API with OAuth 2.0 consent (DigiLocker already offers partner APIs)"],
          ["Take back (revoked flag)", "Consent-artefact revocation and token invalidation; audit log for the citizen"],
          ["Mismatch resolver", "Issuer-side name-matching rules + a correction request workflow"],
        ]}
        widths={["58mm", "120mm"]}
        small
      />
      <H2>Legal and ethical frame</H2>
      <Ul
        items={[
          <>
            <B>IT Act 2000 + Digital Locker Rules 2016, Rule 9A (2017):</B> issued documents shared from a locker are at par with originals.
          </>,
          <>
            <B>Digital Personal Data Protection Act 2023 + DPDP Rules (notified 14 Nov 2025):</B> consent, purpose limitation and data minimisation. Our design embodies these: a purpose field on every share, masked by default, expiry, revocation, an access log.
          </>,
          <>
            <B>Aadhaar:</B> UIDAI encourages sharing masked Aadhaar (only the last 4 digits); our default.
          </>,
          <>
            <B>State Emblem of India (Prohibition of Improper Use) Act 2005:</B> we never use the emblem or official logos.
          </>,
          <>
            <B>Research ethics:</B> informed consent script, participant codes instead of names, raw data kept private (git-ignored), right to stop at any time.
          </>,
        ]}
      />
    </Chapter>
  );
}

export function PartQuality() {
  return (
    <Chapter num="9" kicker="Proof" title="How we know it works: tests, accessibility, performance" intro="Claims are cheap; evidence is what wins a viva. Everything below is automated and re-runnable.">
      <H2>Automated tests</H2>
      <Tbl
        head={["Suite", "What it checks", "Result"]}
        rows={[
          ["flows.spec (Playwright)", "Onboarding, W1 share, W2 get + mismatch, W3 copy APAAR, revoke + undo, search, Hindi, desktop", "Passing"],
          ["test-mode.spec", "Full usability session: task auto-success, SEQ, SUS scoring (known answers → 85)", "Passing"],
          ["reachability.spec", "Every onboarding CTA visible + clickable at 3 phone sizes", "Passing (proven to catch the Discovery bug)"],
          ["a11y.spec (axe-core)", "Every main screen, light + dark", "0 serious / critical"],
          ["test-backend (25 checks)", "Sign-ups, duplicate handling, RLS leaks, forged content, expiry limit, cross-device open/revoke/undo, passcode", "25 / 25"],
          ["live-backend.spec (3)", "Against the public site: two separate browsers share, view, revoke", "3 / 3"],
          ["Token contrast build", "66 colour pairs, light + dark, WCAG 2.2 AA", "66 / 66"],
          ["CI (GitHub Actions)", "Tokens, typecheck, lint, e2e on every push", "Green"],
        ]}
        widths={["38mm", "100mm", "40mm"]}
        small
      />
      <H2>Accessibility (WCAG 2.2 AA)</H2>
      <Ul
        items={[
          "Contrast: every text/background pair ≥ 4.5:1 (≥ 3:1 large text and UI parts), enforced at build time.",
          "Keyboard: all actions reachable; visible focus rings; Radix handles focus traps in dialogs.",
          "Screen readers: semantic landmarks (main, nav), labelled buttons and QR codes, lists marked as lists.",
          "Touch targets ≥ 44 px; text scales with the OS; reduced motion respected.",
          "Language: Hindi UI and search for users more comfortable in Hindi (inclusion, not just compliance).",
          "Fixes made because of axe: list semantics, a definition-list structure, a combobox list, focusable scroll regions, the dark-mode danger button (new token).",
        ]}
      />
      <H2>Performance (Lighthouse 13, mobile, slow 4G)</H2>
      <Tbl
        head={["Page", "Performance", "Accessibility", "Best practices", "SEO"]}
        rows={[
          ["Landing (mobile)", "96–100", "100", "100", "100"],
          ["Landing (desktop)", "100", "100", "100", "100"],
          ["Prototype hub", "94–99", "100", "100", "100"],
          ["/m/home", "99", "100", "100", "100"],
          ["/m/get · /m/access", "98 · 96", "100", "100", "100"],
          ["/d desktop", "100", "100", "100", "100"],
        ]}
        widths={["50mm", "32mm", "32mm", "34mm", "30mm"]}
      />
      <P>
        How we got there: the landing score went from 65 → 96–100 through pre-rendered SVG masks instead of computing guilloché in JavaScript, SSR prerendering, deferring decorative patterns to idle time, and preloading the hero only on desktop. The app bundle shrank from 825 → 331 KB with route code-splitting, CSS-only pills and no backdrop blur. One honest exception: the Aadhaar detail page scores 76 on mobile because of its large security pattern (100 on desktop).
      </P>
      <H2>Honesty checks</H2>
      <Ul items={["A search for ‘lorem’ finds 0 occurrences.", "Every number in the report is linked to a source in docs/SOURCES.md, with a reliability grade (primary vs secondary).", "Studies not yet run appear as protocols with pre-set pass criteria (tracked in docs/DATA_NEEDED.md), never as invented values.", "Dry-run and automated-test data are labelled and excluded from analysis; cloud test rows are deleted by a cleanup script."]} />
    </Chapter>
  );
}
