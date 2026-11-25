import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { MotionConfig } from "motion/react";
import { router } from "./router";
import { GuillocheDeferContext } from "@/components/brand/guilloche";
import { useApp } from "@/store/app-store";
import "./app.css";
import { registerSW } from "virtual:pwa-register";

// Installed copies on testers' phones must never run a stale build: check for a new version on
// launch and every minute, and reload as soon as one is ready.
if (import.meta.env.PROD) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh: function refresh() {
      void updateSW(true);
    },
    onRegisteredSW: function poll(_url, registration) {
      if (!registration) return;
      window.setInterval(function check() {
        void registration.update();
      }, 60000);
    },
  });
}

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
