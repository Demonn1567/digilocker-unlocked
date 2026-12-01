import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Report } from "./report/Report";
import { Deck } from "./deck/Deck";
import { Guide } from "./guide/Guide";
import "./styles.css";

function Root() {
  const path = window.location.pathname;
  if (path.startsWith("/deck")) return <Deck />;
  if (path.startsWith("/guide")) return <Guide />;
  return <Report />;
}

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <StrictMode>
      <MotionConfig reducedMotion="always">
        <Root />
      </MotionConfig>
    </StrictMode>,
  );
}
