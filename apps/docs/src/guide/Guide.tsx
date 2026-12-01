import { CheatSheet, Cover, HowToUse, PartBrief, PartProblem } from "./part1";
import { PartDesign, PartProcess, PartProduct, PartTheory } from "./part2";
import { PartBackend, PartQuality, PartStack } from "./part3";
import { PartGlossary, PartGrowth, PartHonesty, PartRunSheet, PartViva } from "./part4";

// The complete project guide: a flowing A4 document (not fixed pages) for the presentation and viva.
export function Guide() {
  const part = new URLSearchParams(window.location.search).get("part");
  if (part === "cover") {
    return (
      <main className="guide-cover-only">
        <Cover />
      </main>
    );
  }
  return (
    <main className="guide mx-auto bg-paper text-ink">
      {part === "body" ? null : <Cover />}
      <HowToUse />
      <CheatSheet />
      <PartBrief />
      <PartProblem />
      <PartTheory />
      <PartProcess />
      <PartProduct />
      <PartDesign />
      <PartStack />
      <PartBackend />
      <PartQuality />
      <PartGrowth />
      <PartHonesty />
      <PartRunSheet />
      <PartViva />
      <PartGlossary />
    </main>
  );
}
