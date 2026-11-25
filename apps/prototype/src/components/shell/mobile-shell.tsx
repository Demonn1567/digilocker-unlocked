import { lazy, Suspense, useEffect, useState } from "react";
import { Outlet, useLocation, useSearchParams } from "react-router";
import { useApp } from "@/store/app-store";
import { PortalContainerContext } from "@/components/ui/portal";
import { OfflineBanner } from "@/components/ui/states";
import { Toaster } from "@/components/ui/toaster";
import { DeviceFrame } from "./device-frame";
import { StatusBar } from "./status-bar";
import { TabBar, tabPaths } from "./tab-bar";
import { useIsPhone } from "./use-media";
import { useUi } from "@/store/ui-store";
import { LockScreen } from "@/screens/lock";
import { TestPhoneOverlay, TestSidePanel, useTapLogger } from "@/test/test-panel";
import { useScreenState } from "@/lib/screen-state";
import { emit } from "@/lib/events";

const ONBOARDING = /^\/m\/?(welcome|signin|otp|pin|biometric|discovery)?\/?$/;
const AUTO_LOCK_MS = 5 * 60 * 1000;

function useAutoLock() {
  const stage = useApp(function select(s) {
    return s.stage;
  });
  const lock = useApp(function select(s) {
    return s.lock;
  });
  useEffect(
    function watchIdle() {
      if (stage !== "ready") return;
      let timer = window.setTimeout(lock, AUTO_LOCK_MS);
      function reset() {
        window.clearTimeout(timer);
        timer = window.setTimeout(lock, AUTO_LOCK_MS);
      }
      window.addEventListener("pointerdown", reset);
      window.addEventListener("keydown", reset);
      return function stop() {
        window.clearTimeout(timer);
        window.removeEventListener("pointerdown", reset);
        window.removeEventListener("keydown", reset);
      };
    },
    [stage, lock],
  );
}

function useScreenViews() {
  const location = useLocation();
  useEffect(
    function report() {
      emit("screen.view", { path: location.pathname });
    },
    [location.pathname],
  );
}

const ShareSheet = lazy(function load() {
  return import("@/screens/share").then(function pick(m) {
    return { default: m.ShareSheet };
  });
});

// The share sheet (and its dependencies) loads the first time someone opens it.
function LazyShareSheet() {
  const nonce = useUi(function select(s) {
    return s.shareNonce;
  });
  if (nonce === 0) return null;
  return (
    <Suspense fallback={null}>
      <ShareSheet />
    </Suspense>
  );
}

// After the first screen settles, quietly fetch the flows people use next so the first tap on
// Share, Get or Search is instant.
function usePrefetchFlows() {
  useEffect(function prefetch() {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    function load() {
      void import("@/screens/share");
      void import("@/screens/get");
      void import("@/screens/search");
      void import("@/screens/document");
    }
    if (w.requestIdleCallback) w.requestIdleCallback(load);
    else window.setTimeout(load, 1500);
  }, []);
}

export function MobileShell() {
  const phone = useIsPhone();
  const location = useLocation();
  const screenState = useScreenState();
  const [screenEl, setScreenEl] = useState<HTMLDivElement | null>(null);
  const online = useApp(function select(s) {
    return s.online;
  });
  const [params] = useSearchParams();
  const heatmap = params.has("heatmap");
  useAutoLock();
  useScreenViews();
  usePrefetchFlows();
  useTapLogger(screenEl);
  const onboarding = ONBOARDING.test(location.pathname);
  const showTabs = tabPaths.includes(location.pathname);
  const offline = !online || screenState === "offline";

  const screen = (
    <PortalContainerContext.Provider value={screenEl}>
      <div ref={setScreenEl} data-screen-root className="relative flex h-full flex-col overflow-hidden bg-paper" style={{ transform: "translateZ(0)" }}>
        {phone && !heatmap ? <div className="h-[env(safe-area-inset-top)] shrink-0" /> : <StatusBar />}
        {offline && !onboarding ? <OfflineBanner /> : null}
        <main className="relative flex min-h-0 flex-1 flex-col" key={location.pathname.startsWith("/m/get") ? "get" : location.pathname}>
          <Outlet />
        </main>
        {showTabs ? <TabBar /> : null}
        <LazyShareSheet />
        <LockScreen />
        <Toaster />
        {phone ? <TestPhoneOverlay /> : null}
      </div>
    </PortalContainerContext.Provider>
  );

  if (phone) return <div className="h-dvh">{screen}</div>;
  return <DeviceFrame side={<TestSidePanel />}>{screen}</DeviceFrame>;
}
