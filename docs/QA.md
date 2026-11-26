# Quality record

Measured 26 Nov 2026 on the production build (`node scripts/build-site.mjs`), served with gzip like GitHub Pages. Lighthouse 13.6, default mobile (simulated slow 4G, 4× CPU) unless marked desktop. Scores vary ±5 between runs on mobile.

| Page | Perf | A11y | Best practices | SEO |
|---|---|---|---|---|
| Landing, mobile | 96–100 | 100 | 100 | 100 |
| Landing, desktop | 100 | 100 | 100 | 100 |
| Prototype hub | 94–99 | 100 | 100 | 100 |
| /m/home | 99 | 100 | 100 | 100 |
| /m/get | 98 | 100 | 100 | 100 |
| /m/access | 96 | 100 | 100 | 100 |
| /m/search | 95 | 100 | 100 | 100 |
| /m/settings, /m/academic | 92 | 100 | 100 | 100 |
| /m/welcome | 92 | 100 | 100 | 100 |
| /m/doc/aadhaar | 76 (hero card pattern; desktop 100) | 100 | 100 | 100 |
| /d (desktop) | 100 | 100 | 100 | 100 |
| /system (desktop) | 100 | 100 after on-danger fix | 100 | 100 |
| /wire/draft-2 (desktop) | 74 (hand-drawn SVG filter on 29 screens; a deliverable viewer, not product) | 100 after fix | 100 | 100 |

**axe-core (WCAG 2.2 AA tags):** 0 serious/critical on all 17 audited routes, plus interactive states (share sheet steps, Get validation error, resolver, revoke confirmation, lock screen): `tests/a11y.spec.ts`.

**Backend:** 25/25 checks against the live Supabase project (`pnpm test:backend`), and 3/3 cross-device browser tests on the public site (`tests/live-backend.spec.ts`): share → open on another device → live views → take back flips the open page; real sign-up; presenter mode.

**Reachability:** every button, link and input on 20+ screens/states is on-screen or scrollable at 390×844, 375×667 and 360×640 (`tests/reachability.spec.ts`; added after the discovery-screen overflow bug).

**End-to-end:** 11/11 Playwright tests pass (`pnpm test:e2e`): onboarding, W1, W2 (mismatch + no-record), W3, revoke + undo, Hindi search, language switch, test-mode dry run, accessibility.

**Colour:** 66/66 token pairs pass WCAG 2.2 AA in light and dark (`pnpm tokens:check`).

**Code:** `tsc --noEmit` clean in all apps; ESLint clean, including the team rule banning arrow functions.

**Honesty:** `grep -r "lorem" apps` returns nothing. Every unfinished data point is a visible ⟦DATA NEEDED⟧ registered in docs/DATA_NEEDED.md.
