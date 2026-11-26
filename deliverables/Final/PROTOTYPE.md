# Final prototype (Milestone 9)

**Live (install on a phone from this link):** https://demonn1567.github.io/digilocker-unlocked-site/app/m
**Hub of every artefact:** https://demonn1567.github.io/digilocker-unlocked-site/app/
**Tester QR page:** https://demonn1567.github.io/digilocker-unlocked-site/app/try
**Desktop web:** https://demonn1567.github.io/digilocker-unlocked-site/app/d
**Design system (developer hand-off):** https://demonn1567.github.io/digilocker-unlocked-site/app/system

Run locally: `pnpm install && pnpm dev` → http://localhost:5173

**Live demo for the seminar (projector):** https://demonn1567.github.io/digilocker-unlocked-site/app/live

## Live backend
Share links are real: they open on any phone, expire, count views live in Access, and **Take back** flips an already-open page to “revoked” within seconds. Sign-ups (landing page) and test sessions are stored in Supabase. Security model: `docs/SECURITY.md`.

## What's in it
- **Onboarding, first use and login:** splash (student-concept notice) → three value panels → sign in (mobile or Aadhaar) → OTP with SMS autofill and resend timer → PIN (weak-PIN guard, confirm) → fingerprint → auto-discovery → locker; re-lock with PIN after 5 min idle.
- **W1 Share with control:** packs, masked by default, expiry + purpose, link + QR, Access centre with take back + undo.
- **W2 Get what's missing:** everyday/Hindi search, suggested issuer, format hints + inline validation, consent, 3-stage fetching, mismatch resolver, "no record" checklist, seal on success.
- **W3 Academic hub:** APAAR copy, ABC credits, "Which ID goes where?".
- Notifications, Settings (EN/हिन्दी, light/dark, PIN, fingerprint, devices, sign out), Help.
- Every screen: loading, empty, error, offline states (`?state=`), keyboard + screen-reader labels.
- Prototype personas: Ananya (default) and Priyanshu, switchable from the hub. To trigger the mismatch, use register number **604417** (Ananya) and year 2023; any other 6 digits shows the "no record" path.

## Demo
`demo.mp4`: 2:45, 1080p H.264, includes the recruiter's-phone view and the live take-back,, intro to the problem, then every happy path. Narration script and captions: `DEMO_SCRIPT.md`, `demo.srt`.

**Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker.** All people and documents are fictional.
