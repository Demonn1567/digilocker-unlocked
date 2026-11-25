# Current-app audit kit ("Before" screenshots)

These screenshots become the **Before** half of every Before → After board in the report and deck, and the evidence for the heuristic evaluation (`research/synthesis/heuristics.json`). Use a real account, but **cover or blur every personal detail** (name, numbers, photo, address) before saving. Do not upload unredacted screenshots anywhere.

**Record once:** device model · OS version · DigiLocker app version (Settings → About, or the store listing) · website URL · date. Put them in `research/current-app/README.md`.

| # | File name (save in `research/current-app/`) | What to capture | Feeds |
|---|---|---|---|
| 1 | `01-launch.png` | Splash / first screen after opening | Onboarding comparison |
| 2 | `02-signin.png` | Sign-in screen | F1 |
| 3 | `03-home.png` | Home after sign-in (whole first screen) | N8, F2 |
| 4 | `04-issued-list.png` | "Issued documents" list | N4, F2 |
| 5 | `05-uploaded-list.png` | "Uploaded documents" area (if any) | N4, F2 |
| 6 | `06-doc-detail.png` | One issued document opened (Aadhaar or DL) | F2 |
| 7 | `07-search-12th.png` | Search for **12th** (or your board's word), results | N2, F3 |
| 8 | `08-search-hindi.png` | Search for **दसवीं**, results | N2, F3 |
| 9 | `09-pull-entry.png` | Entry point to get/pull a new document | N6, F4 |
| 10 | `10-issuer-list.png` | The issuer / category list | N6, F4 |
| 11 | `11-fetch-form.png` | The fetch form for a Class XII / board marksheet | N5, F4 |
| 12 | `12-fetch-progress.png` | Screen while the fetch is in progress | N1, F4 |
| 13 | `13-fetch-error.png` | Any error message you can reproduce (wrong roll number, for example) | N9, F5 |
| 14 | `14-share-entry.png` | Share options on a document | N3, N7, F6 |
| 15 | `15-share-options.png` | Every share option screen (link? expiry? masking?) | N3, F6 |
| 16 | `16-shared-history.png` | Anywhere that shows what you've shared / consents | N3, F7 |
| 17 | `17-apaar.png` | APAAR / ABC card and any related screens | N10, F8 |
| 18 | `18-help.png` | Help / FAQ | N10 |
| 19 | `19-settings.png` | Settings / language switch | — |
| 20 | `20-web-home.png` | Website home on a laptop (1440 wide) | H10 |

Also rename the heuristic screenshots as listed in `heuristics.json` (`N1-…` to `N10-…`); a file can be a copy of one of the above.

When done: set `confirmed: true` and `severity` for each heuristic you reproduced, and run `pnpm build:docs`. Boards with a missing Before image show a labelled placeholder rather than a fake.
