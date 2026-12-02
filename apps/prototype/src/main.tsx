import { StrictMode, useEffect } from "react";
import { captureInstallPrompt } from "@/lib/install";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { MotionConfig } from "motion/react";
import { router } from "./router";
import { GuillocheDeferContext } from "@/components/brand/guilloche";
import { TEXT_SCALES, useApp } from "@/store/app-store";
import { tokens } from "@dlu/design-tokens";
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
  const textScale = useApp(function select(s) {
    return s.textScale;
  });
  const highContrast = useApp(function select(s) {
    return s.highContrast;
  });
  useEffect(
    function applyTextScale() {
      const root = document.documentElement;
      const factor = TEXT_SCALES[textScale];
      // Scale every type token (size + line height); spacing stays put so layouts don't explode.
      for (const [name, spec] of Object.entries(
        tokens.type as Record<string, { size: number; line: number }>,
      )) {
        if (factor === 1) {
          root.style.removeProperty(`--type-${name}`);
          root.style.removeProperty(`--type-${name}-line`);
        } else {
          root.style.setProperty(`--type-${name}`, `${(spec.size * factor) / 16}rem`);
          root.style.setProperty(`--type-${name}-line`, `${(spec.line * factor) / 16}rem`);
        }
      }
      root.dataset.textScale = textScale;
    },
    [textScale],
  );
  useEffect(
    function applyContrast() {
      const root = document.documentElement;
      if (highContrast) root.setAttribute("data-contrast", "high");
      else root.removeAttribute("data-contrast");
    },
    [highContrast],
  );
  useEffect(
    function applyLang() {
      document.documentElement.lang = lang;
    },
    [lang],
  );
  return null;
}

captureInstallPrompt();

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
