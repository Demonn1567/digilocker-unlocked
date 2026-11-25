import type { Lang } from "@/data/types";
import { purposePresets } from "@/data/catalogue";

const extra: { en: string; hi: string }[] = [
  { en: "Hackathon eligibility", hi: "हैकाथॉन पात्रता" },
  { en: "Hostel verification", hi: "हॉस्टल सत्यापन" },
];

// Share purposes are stored in English (what the recipient sees); show them in the viewer's language.
export function purposeLabel(purpose: string, lang: Lang): string {
  if (lang === "en") return purpose;
  for (const item of [...purposePresets, ...extra]) {
    if (item.en === purpose) return item.hi;
  }
  return purpose;
}
