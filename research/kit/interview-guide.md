# Interview guide (Milestone 2)

**Purpose.** Validate or reject hypotheses H1–H10 (`research/synthesis/assumptions.json`) before designing further. We are learning about students' real experience with DigiLocker, not testing our idea, and not selling it.

**Who.** 5–8 students who match one of the two proto-personas: final-year students in or near placement season (*Deadline Applicant*), and first-years who went through admission verification or an APAAR drive (*Paperwork Fresher*). Mix of state boards and CBSE/ICSE, at least two who prefer Hindi.

**Format.** 20–25 minutes, one person at a time, in person or video call. One interviewer and one note-taker. With consent, audio-record (recordings stay on the team's devices in `research/raw/private/`, which is git-ignored). Notes use participant codes **I1, I2, …**, never names.

**Rules for the interviewer**
- Ask about **past behaviour** ("tell me about the last time…"), not opinions about the future ("would you use…").
- Never mention our redesign, our features or the words *mask*, *expire* or *pack* before the participant does.
- After a question, wait. Silence is fine. Use the probes, not new questions.
- If they ask "is that right?", answer "There are no right answers; I'm interested in how it went for you."

---

## 1. Opening script (read aloud)

> Thanks for giving us 20 minutes. We're students in the Usability Design course and we're studying how students deal with official documents like marksheets, Aadhaar and certificates. We're not from DigiLocker or any government office, and there are no right or wrong answers; we want to hear how things really went for you. We'll take notes, and with your permission we'll record audio so we don't miss anything. The recording stays with our team, is deleted after the project, and nothing we publish will have your name. You can skip any question or stop at any time.

**Consent (record the answer in the notes):** "Is it OK if we take notes and record audio?" → Yes / Notes only / No.

## 2. Warm-up (2 min)
1. What year and branch are you in, and which school board did you finish Class XII with?
2. Roughly how often do you need to show or send an official document: weekly, monthly, a few times a year?

## 3. Story prompts (12 min)

| # | Question | Validates | Probes (only if needed) |
|---|---|---|---|
| Q3 | Tell me about the last time someone asked you for a document: a college office, a recruiter, a landlord, anyone. What happened, step by step? | H2, H5 | Where did you look first? · How long did it take? · What did you send them, and how? |
| Q4 | How did you actually send it? Walk me through what you tapped. | H5, H6 | What did the other person receive? · What was on the document? · Did you think about what was on it? |
| Q5 | After you sent it, what happened to that copy? | H7 | Can you still see who has it? · Has anyone ever asked you to send it again? |
| Q6 | Have you ever needed a document that wasn't in DigiLocker (or wherever you keep them)? Tell me about that. | H3 | What did you try first? · What information did it ask for? · Where did you get that information? |
| Q7 | Has anything ever failed or shown an error when you tried to get or open a document? What did it say? | H4 | What did you think it meant? · What did you do next? · Did it get solved? How? |
| Q8 | When you open DigiLocker, how do you know which documents are the "real" ones an office will accept? | H1 | Have you ever uploaded something yourself? Why? · Has an office ever refused something? |
| Q9 | Have you heard of APAAR or the Academic Bank of Credits? Tell me what you know about them, in your own words. | H8 | Where did you hear about it? · Has a form asked you for it? What did you enter? |
| Q10 | Think back to the first time you used DigiLocker. What do you remember? | H9 | What did you expect to see? · What did you do first? |
| Q11 | Do you ever deal with these documents on a laptop rather than your phone? When? | H10 | How do you get the file from your phone to the laptop? |

## 4. Wrap-up (3 min)
12. If you could change one thing about how you deal with official documents, what would it be?
13. Is there anything about this we should have asked but didn't?
14. *(Only now, if time allows)* On a scale of 1 to 10, how would you rate DigiLocker overall, and why that number?

**Closing:** "Thank you, this was really useful. If we build something, could we contact you to try it out?" (Record yes/no; contact details go only in `research/raw/private/contacts.csv`.)

---

## 5. Bad vs good questions (how we rewrote leading questions)

| ❌ Leading version (rejected) | Why it's bad | ✅ What we ask instead |
|---|---|---|
| "Don't you find it annoying that DigiLocker is confusing?" | Assumes the answer and the emotion. | "Tell me about the last time you used DigiLocker." |
| "Would you use a feature that hides your Aadhaar number when sharing?" | Hypothetical; describes our solution; people say yes to be nice. | "Walk me through how you sent it. What did the other person receive?" |
| "Is it hard to find your marksheet?" | Yes/no, suggests difficulty. | "Where did you look first? How long did it take?" |
| "Do you worry about privacy when sharing documents?" | Social-desirability bias: everyone says yes. | "After you sent it, what happened to that copy?" |
| "Do you know the difference between issued and uploaded documents?" | A quiz; embarrasses people into guessing. | "How do you know which documents are the 'real' ones an office will accept?" |
| "Would an 'Academic' tab with your APAAR ID help?" | Pitches a feature. | "Has a form asked you for it? What did you enter?" |

## 6. Note-taking format (for the analysis script)

Save one file per participant as `research/raw/interviews/I<n>.md` using `_TEMPLATE.md`. Each observation is one line:

```
- [theme] "verbatim quote or close paraphrase" (#H5 #H6)
```

`pnpm research` turns these lines into the affinity map (`research/synthesis/affinity.json`): themes, frequency (how many participants mentioned them), representative quotes and the hypotheses they support or contradict (tag `#H5-` to mark evidence *against* H5).
