// Chart labels: Google exports full option text; shorten the long ones so axes stay inside the card.
const SHORT_LABELS: Record<string, string> = {
  "Downloaded the PDF and sent the file (WhatsApp/email)": "Sent the PDF file",
  "Shared from DigiLocker as a link": "Shared a DigiLocker link",
  "Showing ID (e.g. driving licence)": "Showing ID",
  "Placement / job background check": "Placement check",
  "College admission verification": "Admission verification",
  "Not knowing who has my documents": "Who has my documents",
  "Knowing which copy is official": "Which copy is official",
};

export function shortLabel(label: string): string {
  return SHORT_LABELS[label] ?? (label.length > 28 ? `${label.slice(0, 26)}…` : label);
}
