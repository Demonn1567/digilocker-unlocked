import { useEffect, useState } from "react";

// "Install the app": Android/Chrome/Edge fire `beforeinstallprompt`, which we keep so a button can
// show the browser's own install dialog later. iPhone Safari has no such event, so the UI shows the
// two manual steps instead. Nothing is shown once the app is already running from the home screen.

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notify() {
  for (const l of listeners) l();
}

export function captureInstallPrompt() {
  window.addEventListener("beforeinstallprompt", function keep(event) {
    event.preventDefault();
    deferred = event as InstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", function installed() {
    deferred = null;
    notify();
  });
}

export function isStandalone(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

export function isIos(): boolean {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export type InstallMode = "installed" | "prompt" | "ios" | "manual";

export function useInstall(): { mode: InstallMode; install: () => Promise<boolean> } {
  const [, setTick] = useState(0);
  useEffect(function subscribe() {
    function update() {
      setTick(function next(t) {
        return t + 1;
      });
    }
    listeners.add(update);
    return function unsubscribe() {
      listeners.delete(update);
    };
  }, []);
  let mode: InstallMode = "manual";
  if (isStandalone()) mode = "installed";
  else if (deferred) mode = "prompt";
  else if (isIos()) mode = "ios";
  async function install(): Promise<boolean> {
    if (!deferred) return false;
    const event = deferred;
    await event.prompt();
    const choice = await event.userChoice;
    if (choice.outcome === "accepted") deferred = null;
    notify();
    return choice.outcome === "accepted";
  }
  return { mode, install };
}
