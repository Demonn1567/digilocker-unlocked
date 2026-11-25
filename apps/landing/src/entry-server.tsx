import { renderToString } from "react-dom/server";
import { MotionConfig } from "motion/react";
import { App } from "./App";
import { GuillocheDeferContext } from "@/components/brand/guilloche";

export function render(): string {
  return renderToString(
    <MotionConfig reducedMotion="user">
      <GuillocheDeferContext.Provider value={true}>
        <App />
      </GuillocheDeferContext.Provider>
    </MotionConfig>,
  );
}
