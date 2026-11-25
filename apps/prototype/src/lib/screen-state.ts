import { useSearchParams } from "react-router";

// Every screen can be forced into a state with ?state=loading|empty|error|offline. Used by the
// design-system state gallery, automated screenshots and Wizard-of-Oz sessions.
export type ScreenState = "default" | "loading" | "empty" | "error" | "offline";

export function useScreenState(): ScreenState {
  const [params] = useSearchParams();
  const value = params.get("state");
  if (value === "loading" || value === "empty" || value === "error" || value === "offline") return value;
  return "default";
}
