# Benchmark: current DigiLocker vs redesign

So the report can say "the redesign is faster / more successful" **with evidence**, the same participants (or a matched group) attempt the same tasks on the **current DigiLocker app** before trying our prototype.

## Design
- **Within-subjects**, counterbalanced: odd participants (P1, P3, P5) do current app → prototype; even participants do prototype → current app. This controls for learning effects.
- Tasks: T1 (share for verification), T3 (find APAAR ID), and a feasible version of T2: *"Find out whether your Class XII marksheet can be fetched into DigiLocker, and if so, start fetching it."* Stop at the point where the real app would need a real roll number. Do not submit anything to a real issuer on someone's behalf.
- Same scenario wording as `session-protocol.md`. Same SEQ after each task.
- The participant uses **their own** DigiLocker account on their own phone. The facilitator never touches the phone and never records personal data.

## What to record (one row per task attempt → `research/raw/benchmark.csv`)
Columns are in `research/raw/benchmark.schema.csv`:

| column | meaning |
|---|---|
| session_id | e.g. `B-P1` |
| participant | P1… (same code as the prototype session) |
| task | T1 / T2b / T3 |
| app | `current` or `redesign` |
| start_iso / end_iso | stopwatch start/stop (ISO time, or `00:00:00` style) |
| outcome | success / partial / fail / gave-up |
| errors | count of wrong paths or error messages |
| seq | 1–7 |
| notes | short observation, no personal data |

The prototype numbers come automatically from the test-mode exports. `pnpm build:docs` pairs them by participant and task and draws the comparison chart; if `benchmark.csv` is missing, the chart shows a labelled placeholder.
