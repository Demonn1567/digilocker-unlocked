# Stack

Versions checked with `npm view <pkg> version` on **25 Nov 2026** and installed with pnpm 10.20 / Node 22.17. Exact resolutions are in `pnpm-lock.yaml`.

| Package | Version | Why we use it |
|---|---|---|
| **vite** | 8.3.8 | Dev server and build for all three apps; instant reloads while iterating screens with testers. |
| **react / react-dom** | 19.3.1 | Component model for the prototype, landing page and the report/deck pages. |
| **typescript** | **6.0.3** (latest is 7.0.2) | Strict typing. *Pinned to 6.0.x because typescript-eslint 8.74 supports `<6.1`; TS 7 (the native compiler) would break linting.* |
| **tailwindcss + @tailwindcss/vite** | 4.3.5 | CSS-first `@theme` tokens generated from our OKLCH token file. |
| **radix-ui** | 1.8.1 | Accessible primitives (Dialog, Switch). Unified package replaces the per-primitive `@radix-ui/*` packages. |
| **class-variance-authority, clsx, tailwind-merge** | 0.7.1 / 2.1.1 / 3.7.1 | shadcn/ui pattern for variants. tailwind-merge is extended with our custom type scale (otherwise it drops colour classes; see DECISIONS D-09). |
| **motion** | 14.14.0 | `motion/react`: shared-element card → detail, springs, the seal animation, stagger. Honors reduced motion via `MotionConfig`. |
| **vaul** | 1.1.2 | Draggable bottom sheets (share, confirmations, QR). |
| **sonner** | 2.0.8 | Toasts with Undo ("Access taken back · Undo"). |
| **cmdk** | 1.1.1 | Search / command surface (mobile search and desktop ⌘K). |
| **fuse.js** | 7.5.0 | Fuzzy matching under the hand-written synonym map (EN + हिंदी). |
| **lucide-react** | 1.80.0 | One icon family, stroke 1.75 everywhere. |
| **zustand** | 5.1.0 | Prototype state (profile, documents, shares, language, theme) and test-mode sessions. |
| **react-router** | 8.5.3 | Routes for `/m`, `/d`, `/wire`, `/system`, `/try`, `/test`. |
| **qrcode.react** | 4.2.0 | Share and verification QR codes, tester QR on `/try`. |
| **@number-flow/react** | 0.6.2 | Animated numbers (credits, landing-page stats). |
| **@xyflow/react** | 13.0.3 | Sitemap and wireflows (Draft 1b/2b) as live, exportable diagrams. |
| **vite-plugin-pwa** | 2.0.0 | Installable prototype so testers use their own phones. |
| **@fontsource-variable/geist, geist-mono, noto-sans-devanagari** | 5.3.0 | Self-hosted UI, ID and Hindi fonts (no external font requests). |
| **@fontsource/kalam, caveat** | 5.3.0 | The two (and only two) wireframe fonts: content and red markup. |
| **lenis** | 1.3.28 | Subtle smooth scrolling on the landing page, disabled under reduced motion. |
| **@observablehq/plot** | 0.6.19 | Report and deck charts rendered from `research/synthesis/*.json`. |
| **culori** | 4.0.2 | OKLCH → hex conversion and WCAG contrast checks in the token build. |
| **@playwright/test** | 1.65.1 | End-to-end flow tests, screenshots, PDF rendering (report, deck, wireframe books) and demo-video capture. |
| **@axe-core/playwright** | 4.14.1 | Accessibility audits (target: zero serious/critical). |
| **lighthouse** | 13.6.0 | Performance / a11y / best-practice / SEO scores. |
| **eslint, typescript-eslint, eslint-plugin-react-hooks** | 10.15.0 / 8.74.0 / 7.1.1 | Lint, including the team rule *no arrow functions* (`no-restricted-syntax`) and React Compiler purity rules. |
| **prettier** | 3.10.1 | Formatting. |
| **ffmpeg** | Homebrew | Converts the Playwright recording to H.264 MP4 for the demo. |

## Substitutions
- **shadcn/ui** components are not pulled in with its CLI. They are written by hand in the same cva + Radix pattern, because the CLI output uses arrow functions everywhere, which our team code style forbids. The look, API and accessibility match the shadcn approach.
- **DiceBear** is not installed. Persona avatars in the report are generated SVG monograms in our own style, which keeps the visual language consistent and avoids implying a real face.
