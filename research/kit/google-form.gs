/**
 * DigiLocker, Unlocked · Survey (Milestones 2–3) · builds the Google Form from research/kit/survey.md
 *
 * HOW TO RUN (2 minutes, once):
 *   1. Go to https://script.google.com → New project.
 *   2. Delete the sample code, paste this whole file, click Save.
 *   3. Choose the function "createSurvey" in the toolbar and click Run.
 *      Google asks for permission ("create and edit your forms") → allow it with your own account.
 *   4. Open View → Logs (or Execution log). It prints the LIVE link to share and the EDIT link.
 *
 * Then, in the form editor (Apps Script can't set these three):
 *   - Q5, Q6, Q11: ⋮ on the question → "Shuffle option order".
 *   - Settings → Responses → "Collect email addresses" = Do not collect (the script also sets this).
 *   - Share the live link with ?utm_source=whatsapp&utm_medium=survey appended only on the landing page,
 *     not on the form (Forms ignores UTMs).
 *
 * Anonymous by design: no name, email, roll number, Aadhaar or any ID is ever asked.
 */

var LIKERT_LOW = "Strongly disagree";
var LIKERT_HIGH = "Strongly agree";

function createSurvey() {
  var form = FormApp.create("Students & official documents · 4-minute survey (UCT701, TIET)");
  form.setDescription(
    "We're students in the Usability Design course at TIET studying how students deal with official documents " +
      "(marksheets, Aadhaar, certificates). This survey is anonymous and takes about 4 minutes. We're not from " +
      "DigiLocker or any government office. Results are reported only in aggregate.\n\n" +
      "Please don't type any ID numbers, Aadhaar numbers or personal details in the answers.",
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage("Thank you! Your answers help us redesign how students find, get and share their documents.");

  // ── Section 1 · About you ────────────────────────────────────────────────────────────
  form
    .addMultipleChoiceItem()
    .setTitle("Q1. Which year are you in?")
    .setChoiceValues(["1st", "2nd", "3rd", "4th", "PG/other"])
    .setRequired(true);

  var q2 = form.addMultipleChoiceItem().setTitle("Q2. How often do you use DigiLocker?").setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle("Q3. Which board did you finish Class XII with?")
    .setChoiceValues(["CBSE", "CISCE (ISC)", "A state board"])
    .showOtherOption(true)
    .setRequired(true);

  // ── Section 2 · Using DigiLocker ─────────────────────────────────────────────────────
  var usage = form.addPageBreakItem().setTitle("Your experience with DigiLocker");

  form
    .addMultipleChoiceItem()
    .setTitle("Q4. Have you created an APAAR ID?")
    .setChoiceValues(["Yes", "No", "Not sure"])
    .setRequired(true);

  form
    .addCheckboxItem()
    .setTitle("Q5. What have you used DigiLocker for?")
    .setHelpText("Tick all that apply.")
    .setChoiceValues([
      "College admission verification",
      "Placement / job background check",
      "Showing ID (e.g. driving licence)",
      "APAAR / ABC",
      "Scholarship",
      "Visa / exchange",
      "Bank or KYC",
    ])
    .showOtherOption(true)
    .setRequired(true);

  form
    .addMultipleChoiceItem()
    .setTitle("Q6. The last time you had to give someone a document, how did you send it?")
    .setChoiceValues([
      "Downloaded the PDF and sent the file (WhatsApp/email)",
      "Shared from DigiLocker as a link",
      "Showed it on my phone",
      "Uploaded it to a portal",
      "Printed it",
    ])
    .showOtherOption(true)
    .setRequired(true);

  likert(form, "Q7. “I can find the document I need in DigiLocker quickly.”");
  likert(form, "Q8. “I can tell which documents an office will accept as genuine.”");

  form
    .addMultipleChoiceItem()
    .setTitle("Q9. Have you ever tried to get a document into DigiLocker and it failed?")
    .setChoiceValues(["Yes, and I fixed it", "Yes, and I gave up", "No", "Never tried"])
    .setRequired(true);

  form
    .addTextItem()
    .setTitle("Q10. If yes: what did the error say, as far as you remember?")
    .setHelpText("Skip if you answered No or Never tried. Please don't include any ID numbers.")
    .setRequired(false);

  form
    .addCheckboxItem()
    .setTitle("Q11. What frustrates you most about dealing with documents?")
    .setHelpText("Tick up to 3.")
    .setChoiceValues([
      "Finding the right one",
      "Knowing which copy is official",
      "Getting a missing one",
      "Errors I don't understand",
      "Sharing safely",
      "Not knowing who has my documents",
      "Hindi/English language",
      "Slow app / logins",
    ])
    .showOtherOption(true)
    .setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(3).setHelpText("Please tick at most 3.").build())
    .setRequired(true);

  likert(form, "Q12. “After I send a document, I know who can still see it.”");

  // ── Section 3 · Last few questions (everyone, incl. people who never used DigiLocker) ─
  var last = form.addPageBreakItem().setTitle("Last few questions");

  form
    .addMultipleChoiceItem()
    .setTitle("Q13. Do you know the difference between your APAAR ID and your college roll number?")
    .setChoiceValues(["Yes, clearly", "Somewhat", "No"])
    .setRequired(true);

  form
    .addScaleItem()
    .setTitle("Q14. If you rated DigiLocker out of 10, what would you give it?")
    .setHelpText("Skip if you have never used it.")
    .setBounds(1, 10)
    .setLabels("Very poor", "Excellent")
    .setRequired(false);

  form
    .addParagraphTextItem()
    .setTitle("Q15. Anything else about DigiLocker or documents you'd like to tell us?")
    .setHelpText("Optional. Please don't include any personal details or ID numbers.")
    .setRequired(false);

  // Branching: "Never" users skip the DigiLocker-usage section and go straight to Q13.
  q2.setChoices([
    q2.createChoice("Weekly", FormApp.PageNavigationType.CONTINUE),
    q2.createChoice("Monthly", FormApp.PageNavigationType.CONTINUE),
    q2.createChoice("A few times a year", FormApp.PageNavigationType.CONTINUE),
    q2.createChoice("Once or twice ever", FormApp.PageNavigationType.CONTINUE),
    q2.createChoice("Never", last),
  ]);
  usage.setGoToPage(FormApp.PageNavigationType.CONTINUE);

  Logger.log("LIVE link (share this): " + form.getPublishedUrl());
  Logger.log("Short link:             " + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log("EDIT link (team only):  " + form.getEditUrl());
}

function likert(form, title) {
  return form.addScaleItem().setTitle(title).setBounds(1, 5).setLabels(LIKERT_LOW, LIKERT_HIGH).setRequired(true);
}
