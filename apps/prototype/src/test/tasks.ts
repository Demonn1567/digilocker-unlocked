import type { AppEvent } from "@/lib/events";
import type { ProfileKey } from "@/data/profiles";

export interface TestTask {
  id: string;
  workflow: "Onboarding" | "W1" | "W2" | "W3" | "Access";
  // Scenario wording is deliberately non-leading: it states a goal and context, never the
  // button names or the path (see research/kit/session-protocol.md).
  scenario: string;
  start: string;
  profile: ProfileKey;
  isSuccess: (event: AppEvent) => boolean;
}

export const TASKS: TestTask[] = [
  {
    id: "T0",
    workflow: "Onboarding",
    scenario: "A friend told you about this new version of DigiLocker. Set it up on this phone so you can use it. Your mobile number is 98450 12468.",
    start: "/m",
    profile: "ananya",
    isSuccess(event) {
      return event.name === "onboarding.completed";
    },
  },
  {
    id: "T1",
    workflow: "W1",
    scenario: "It's 9 pm. A recruiter has asked you to send your identity and education documents for background verification before tomorrow morning. Send them what they need.",
    start: "/m/home",
    profile: "ananya",
    isSuccess(event) {
      if (event.name !== "share.created") return false;
      const docIds = (event.data.docIds as string[] | undefined) ?? [];
      return docIds.length >= 3;
    },
  },
  {
    id: "T2",
    workflow: "W2",
    scenario: "Your college needs your Class XII marksheet, but it isn't in your DigiLocker. Get it into the app. You passed in 2023; your register number is 604417.",
    start: "/m/home",
    profile: "ananya",
    isSuccess(event) {
      return event.name === "doc.fetched" && event.data.typeId === "class12";
    },
  },
  {
    id: "T3",
    workflow: "W3",
    scenario: "A college form asks for your APAAR ID. Find it and put it on the clipboard so you can paste it into the form.",
    start: "/m/home",
    profile: "ananya",
    isSuccess(event) {
      return event.name === "id.copied" && event.data.id === "apaar";
    },
  },
  {
    id: "T4",
    workflow: "Access",
    scenario: "The hackathon team lead no longer needs your documents. Make sure they can't open them any more.",
    start: "/m/home",
    profile: "ananya",
    isSuccess(event) {
      return event.name === "share.revoked";
    },
  },
];

// System Usability Scale (Brooke, 1996). Odd items positive, even items negative.
export const SUS_ITEMS = [
  "I think that I would like to use this app frequently.",
  "I found the app unnecessarily complex.",
  "I thought the app was easy to use.",
  "I think that I would need the support of a technical person to be able to use this app.",
  "I found the various functions in this app were well integrated.",
  "I thought there was too much inconsistency in this app.",
  "I would imagine that most people would learn to use this app very quickly.",
  "I found the app very cumbersome to use.",
  "I felt very confident using the app.",
  "I needed to learn a lot of things before I could get going with this app.",
];

export function susScore(answers: number[]): number | null {
  if (answers.length !== 10 || answers.some(isMissing)) return null;
  let sum = 0;
  answers.forEach(function add(value, index) {
    sum += index % 2 === 0 ? value - 1 : 5 - value;
  });
  return sum * 2.5;
}

function isMissing(value: number): boolean {
  return !(value >= 1 && value <= 5);
}
