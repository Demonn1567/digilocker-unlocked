# Survey (Milestone 2 → 3) · Google Forms-ready

**Goal:** ≥ 40 responses from TIET students (a target, not a result). Distribute through class and hostel WhatsApp groups with the UTM link `?utm_source=whatsapp&utm_medium=survey` (see M11). Takes ~4 minutes. Anonymous: no name, email or roll number is collected.

**Form settings:** Collect email addresses → **Off**. Limit to 1 response → Off (it would force sign-in). Shuffle option order → On for Q5, Q6, Q11. Section break after Q3 for respondents who answer "Never" to Q2 (skip to Q13).

**Intro text (paste as form description):**
> We're students in the Usability Design course at TIET studying how students deal with official documents (marksheets, Aadhaar, certificates). This survey is anonymous and takes about 4 minutes. We're not from DigiLocker or any government office. Results are reported only in aggregate.

| ID | Question | Type | Options | Hypothesis |
|---|---|---|---|---|
| Q1 | Which year are you in? | Multiple choice | 1st · 2nd · 3rd · 4th · PG/other | — |
| Q2 | How often do you use DigiLocker? | Multiple choice | Weekly · Monthly · A few times a year · Once or twice ever · Never | — |
| Q3 | Which board did you finish Class XII with? | Multiple choice | CBSE · CISCE (ISC) · A state board · Other | H3, H4 |
| Q4 | Have you created an APAAR ID? | Multiple choice | Yes · No · Not sure | H8 |
| Q5 | What have you used DigiLocker for? (tick all) | Checkboxes | College admission verification · Placement / job background check · Showing ID (e.g. driving licence) · APAAR / ABC · Scholarship · Visa / exchange · Bank or KYC · Other | H2, H5 |
| Q6 | The last time you had to give someone a document, how did you send it? | Multiple choice | Downloaded the PDF and sent the file (WhatsApp/email) · Shared from DigiLocker as a link · Showed it on my phone · Uploaded it to a portal · Printed it · Other | H5 |
| Q7 | "I can find the document I need in DigiLocker quickly." | Linear scale 1–5 | 1 Strongly disagree … 5 Strongly agree | H2 |
| Q8 | "I can tell which documents an office will accept as genuine." | Linear scale 1–5 | 1 … 5 | H1 |
| Q9 | Have you ever tried to get a document into DigiLocker and it failed? | Multiple choice | Yes, and I fixed it · Yes, and I gave up · No · Never tried | H3, H4 |
| Q10 | *(If yes)* What did the error say, as far as you remember? | Short answer | — | H4 |
| Q11 | What frustrates you most about dealing with documents? (tick up to 3) | Checkboxes | Finding the right one · Knowing which copy is official · Getting a missing one · Errors I don't understand · Sharing safely · Not knowing who has my documents · Hindi/English language · Slow app / logins · Other | H1–H8 |
| Q12 | "After I send a document, I know who can still see it." | Linear scale 1–5 | 1 … 5 | H7 |
| Q13 | Do you know the difference between your APAAR ID and your college roll number? | Multiple choice | Yes, clearly · Somewhat · No | H8 |
| Q14 | If you rated DigiLocker out of 10, what would you give it? | Linear scale 1–10 | 1 … 10 | — (mirrors sample report) |
| Q15 | Anything else about DigiLocker or documents you'd like to tell us? | Paragraph | — | open |

## Build the form (2 minutes)

`research/kit/google-form.gs` builds this exact form in your Google account: all 15 questions, the "Never → skip to Q13" branch, the 1–5 and 1–10 scales, "tick up to 3" validation on Q11, the anonymous settings and the confirmation message. Open https://script.google.com → New project → paste the file → Run `createSurvey` → allow access → copy the live link from the log. Then, in the form editor, turn on "Shuffle option order" for Q5, Q6 and Q11 (Apps Script can't set it).

## Message to send (WhatsApp class, hostel and club groups)

> Hi! We're doing a usability project on DigiLocker for UCT701 and need 4 minutes of your time. Anonymous, no names or ID numbers: <LINK>. If you've ever downloaded your marksheet or Aadhaar from DigiLocker (or tried and failed), your answer really helps 🙏 Please forward to your batch!

Send it to 4–5 groups (one per team member's batch/hostel/club), then a single reminder the next evening. That reliably gets 40+ real responses within a day or two.

## Export → analysis

1. In Google Forms → Responses → ⋮ → **Download responses (.csv)**.
2. Run `pnpm survey:import ~/Downloads/<the downloaded file>.csv`. It renames the columns to Q1…Q15 (it never changes, adds or removes answers) and writes `research/raw/survey.csv`.
3. Run `pnpm build:docs`. Every chart in the report and deck regenerates from this file.
