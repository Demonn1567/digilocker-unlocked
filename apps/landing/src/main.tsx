import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { App } from "./App";
import { GuillocheDeferContext } from "@/components/brand/guilloche";
import "./styles.css";

const tree = (
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <GuillocheDeferContext.Provider value={true}>
        <App />
      </GuillocheDeferContext.Provider>
    </MotionConfig>
  </StrictMode>
);

const container = document.getElementById("root");
if (container) {
  // The production build ships prerendered HTML (scripts/build-site.mjs); hydrate it.
  if (container.firstElementChild) hydrateRoot(container, tree);
  else createRoot(container).render(tree);
}
