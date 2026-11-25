import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { MotionConfig } from "motion/react";
import { router } from "./router";
import { GuillocheDeferContext } from "@/components/brand/guilloche";
import { useApp } from "@/store/app-store";
import "./app.css";

function AppEffects() {
  const theme = useApp(function select(s) {
    return s.theme;
  });
  const lang = useApp(function select(s) {
    return s.lang;
  });
  useEffect(
    function applyTheme() {
      const root = document.documentElement;
      if (theme === "system") root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", theme);
    },
    [theme],
  );
  useEffect(
    function applyLang() {
      document.documentElement.lang = lang;
    },
    [lang],
  );
  return null;
}

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <AppEffects />
        <GuillocheDeferContext.Provider value={true}>
          <RouterProvider router={router} />
        </GuillocheDeferContext.Provider>
      </MotionConfig>
    </StrictMode>,
  );
}
