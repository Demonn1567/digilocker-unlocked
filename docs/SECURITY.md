# Backend & security

**Stack:** Supabase (managed Postgres 17, Mumbai region `ap-south-1`) · project `vhtvgmpegrapuxnigqnz` · schema in `supabase/migrations/`.

## What the backend does
| Feature | Function(s) | Who can call |
|---|---|---|
| Real share links (W1/F6): open on any device, expiry enforced | `create_share`, `open_share`, `share_status` | create: signed-in device (anonymous auth); open/status: anyone with the link |
| Live view counts + take back / undo (F7) | `shares` (owner-only row-level select), `set_share_revoked` | the device that created the link |
| Beta sign-ups (M10) with Founding Tester number | `join_beta`, `beta_count` | anyone (count is aggregate only) |
| Usability-test sessions from any phone (M6/M8b) | `submit_session` | anyone (participant codes only) |
| Team exports | `team_sessions`, `team_signups` | team passcode (bcrypt-hashed in the DB) |
| Presenter live demo | `/app/live` page using the functions above | presenter |

## Design rules
1. **No direct table access.** `anon` and `authenticated` have no table privileges except an owner-only `select` on `shares`. Every read/write is a `SECURITY DEFINER` function with `search_path` pinned and input validated. Supabase's advisor flags these functions as "executable by anon/authenticated": that is the intended public API, reviewed item by item here.
2. **No content injection.** A share stores *references* only (`{profile, docIds, reveal, hidden}`, ≤ 4 KB, allow-listed profiles and ID patterns). The viewer renders the prototype's built-in fictional documents, so the link service cannot be used to host fake "verified" documents.
3. **Privacy.** The only personal data stored is the voluntary beta sign-up (name, email, college, year). No ID numbers, phone numbers, OTPs or credentials anywhere. Sign-ups and sessions are readable only with the team passcode; exports go to the git-ignored `research/raw/private/`. Delete all sign-ups when the project ends.
4. **Abuse limits.** ≤ 60 new sign-ups/min (global), ≤ 40 links/hour/device, ≤ 120 sessions/min, ≤ 300 anonymous sign-ins/hour/IP, one-second delay on wrong passcodes, 31-day maximum link expiry.
5. **Sign-in stays simulated** in the prototype on purpose: real SMS OTP would require collecting real phone numbers. Each device gets an anonymous account solely so it "owns" the links it creates.

## Advisor review (26 Nov 2026)
| Advisor finding | Decision |
|---|---|
| `anon/authenticated_security_definer_function_executable` (×16) | Intended public API (rule 1). |
| `auth_allow_anonymous_sign_ins` on `shares` | Intended: anonymous devices read only their own rows (`owner = (select auth.uid())`). |
| `auth_rls_initplan` | **Fixed** in `20261126010000_hardening.sql`. |
| Leaked-password protection, MFA options | Not applicable: no password or MFA sign-in exists. |

## Verification
- `pnpm test:backend`: 25 checks against the live project (functions + every security rule), then removes its own test rows.
- `LIVE_URL=… npx playwright test tests/live-backend.spec.ts`: cross-device browser tests (share → open elsewhere → live views → take back flips the open page; landing sign-up; presenter page).

## Secrets
Kept only in `.secrets/` (git-ignored): DB password, service-role key, team passcode. The publishable key in `apps/*/.env.production` is public by design.
