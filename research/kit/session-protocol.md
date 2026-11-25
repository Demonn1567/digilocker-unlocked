# Usability session protocol (Milestones 6 and 8b)

Used for **Draft 1 Testing** (Wizard-of-Oz on wireframes), **Draft 3 Testing** and **Draft 4 Testing** (interactive prototype), and the **current-app benchmark**. Test **3–5 participants per round, one at a time**, never in a group.

## Roles
Suggested rotation so everyone runs a session: Krish facilitates P1 and P4, Rhea P2 and P5, Arsh P3; Sivansh is wizard/observer throughout (swap freely).

- **Facilitator**: reads the script and the task cards, then stays silent.
- **Wizard / computer** (Wizard-of-Oz rounds only): changes the screen from `/wire/remote` as the participant "taps".
- **Observer**: takes notes on the observer sheet (or in `/wire/remote` → Observer notes) and keeps time.

## Setup
| Round | Participant sees | Team uses |
|---|---|---|
| Draft 1 Testing (Wizard-of-Oz) | `/wire/test` full screen on a laptop or tablet. One screen at a time, no links, no markup. | `/wire/remote` in another window on the same machine (BroadcastChannel). Keyboard fallback on the participant screen: ← →, `b` blank. |
| Draft 3 / 4 Testing | Prototype at `/m`, on a phone (installed from `/try`) or in the desktop frame. | `/test` → participant code → tasks → **Begin session**. Task cards, timer, SEQ and SUS appear in the side panel (desktop) or overlay (phone). |
| Current-app benchmark | The real DigiLocker app on the participant's own phone. | Stopwatch + `benchmark.schema.csv` (see `benchmark-current-app.md`). |

## Consent (read, then ask)
> We're testing a design, not you. There are no wrong answers and you can't make a mistake. It's a student prototype, not the real DigiLocker, and every document in it is made up. We'll note what you do and say, but not your name. Is it OK if we take notes? You can stop at any time.

Record: participant code (P1…), consent (yes/no), date, round. **Never** record names, phone numbers or real ID numbers.

## Script (read aloud, exactly)
> Imagine a friend sent you a new version of DigiLocker. I'll give you a few short tasks. Please **think aloud**: say what you're looking at, what you're trying to do, and what you expect to happen. Point or tap where you would tap. When you think you're done, or if you get stuck, just tell me. I won't be able to help during the task; that's on purpose, because we want to see where the design needs to help you instead. Ready?

**During tasks:** say nothing. If they go quiet for ~10 seconds, the only allowed prompt is: *"What are you thinking right now?"* Do not answer questions about the interface; reply "What would you expect?" Watch for hesitation, squinting, leaning in, sighs, repeated taps and backtracking.

**Wizard-of-Oz specifics:** for a screen we didn't draw, show the nearest wireframe and describe the result in one neutral sentence ("A message appears saying the link was copied").

## Task cards (print one per page; read aloud, then hand over)
> These wordings are deliberately non-leading: they give a goal and context, never the button names or the path. The same text is built into test mode (`apps/prototype/src/test/tasks.ts`).

| Task | Scenario | Success (auto-detected in test mode) |
|---|---|---|
| **T0 · Onboarding** | "A friend told you about this new version of DigiLocker. Set it up on this phone so you can use it. Your mobile number is 98450 12468." | Reaches the locker after discovery |
| **T1 · W1** | "It's 9 pm. A recruiter has asked you to send your identity and education documents for background verification before tomorrow morning. Send them what they need." | A share link containing ≥ 3 documents is created |
| **T2 · W2** | "Your college needs your Class XII marksheet, but it isn't in your DigiLocker. Get it into the app. You passed in 2023; your register number is 604417." | Class XII marksheet saved to the locker |
| **T3 · W3** | "A college form asks for your APAAR ID. Find it and put it on the clipboard so you can paste it into the form." | APAAR ID copied |
| **T4 · Access** | "The hackathon team lead no longer needs your documents. Make sure they can't open them any more." | A link is taken back |

After each task, ask the **SEQ**: *"Overall, how difficult or easy was this task?"* 1 (very difficult) to 7 (very easy). After all tasks, the participant fills in the **SUS** (10 items, 1–5). Both are built into test mode.

## Observer sheet (one row per noteworthy moment)

| Time | Task | Screen | What happened (verbatim if spoken) | Type | Severity 0–4 |
|---|---|---|---|---|---|
| 00:42 | T1 | Home | Looked at the Aadhaar card for 6 s, said "where's send…" | hesitation | 2 |

**Type:** hesitation · wrong path · misclick · lost · repeated action · confusion about wording · positive surprise · gave up.

## Follow-up questions (only after ALL tasks are finished)
1. "You paused on [screen]. What were you looking for at that moment?"
2. "Did you notice [element they missed]? What did you think it was for?"
3. "Why did you tap [X] rather than [Y]?"
4. "In the share task, what do you think the recruiter can see now?" *(checks H6 understanding)*
5. "In this app, how can you tell which documents are official?" *(checks H1)*
6. "What, if anything, would stop you from using this instead of the current app?"

## After the session
1. Test mode: **Export JSON** → save as `research/raw/sessions/<round>-<P#>.json` (for example `Draft 3 Testing-P2.json`). Wizard-of-Oz: download the observer notes → `deliverables/Draft 1 Testing/notes/<P#>.md`.
2. Write the participant summary within 24 h using `deliverables/Draft 1 Testing/_PARTICIPANT_TEMPLATE.md` (flow tested, observations, questions, responses, issues).
3. Run `pnpm build:docs`; metrics, heatmaps and the report's testing section update automatically.
