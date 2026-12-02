import type { Lang } from "@/data/types";

// Read aloud via the browser's built-in speech engine (no network, no data leaves the phone).
// Indian English and Hindi voices are preferred when the device has them.

export function canSpeak(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

function pickVoice(lang: Lang): SpeechSynthesisVoice | undefined {
  const wanted = lang === "hi" ? ["hi-IN", "hi"] : ["en-IN", "en-GB", "en-US", "en"];
  const voices = window.speechSynthesis.getVoices();
  for (const code of wanted) {
    const match = voices.find(function byLang(v) {
      return v.lang.toLowerCase().startsWith(code.toLowerCase());
    });
    if (match) return match;
  }
  return undefined;
}

export function speak(text: string, lang: Lang, onEnd?: () => void): boolean {
  if (!canSpeak()) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === "hi" ? "hi-IN" : "en-IN";
  utterance.rate = 0.92;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}

// Never read a full ID number aloud: only the last digits of the masked form.
export function lastDigits(masked: string): string {
  const digits = masked.replace(/[^0-9]/g, "");
  return digits.slice(-4).split("").join(" ");
}
