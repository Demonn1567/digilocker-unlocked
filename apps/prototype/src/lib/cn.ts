import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge our custom type scale and radii, otherwise it mistakes `text-body` for a
// colour and silently drops `text-on-seal` (or vice versa).
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["caption", "footnote", "body", "callout", "title3", "title2", "title1", "display3", "display2", "display1"] }],
      rounded: [{ rounded: ["chip", "input", "button", "card", "panel", "sheet"] }],
      shadow: [{ shadow: ["1", "2", "3", "card"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
