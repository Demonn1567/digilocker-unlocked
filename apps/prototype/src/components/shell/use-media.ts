import { useSyncExternalStore } from "react";

export function useMediaQuery(query: string): boolean {
  function subscribe(callback: () => void) {
    const list = window.matchMedia(query);
    list.addEventListener("change", callback);
    return function unsubscribe() {
      list.removeEventListener("change", callback);
    };
  }
  function snapshot() {
    return window.matchMedia(query).matches;
  }
  function serverSnapshot() {
    return false;
  }
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}

export function useIsPhone(): boolean {
  return useMediaQuery("(max-width: 519px)");
}
