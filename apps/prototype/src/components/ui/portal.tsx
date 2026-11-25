import { createContext, useContext } from "react";

// The element sheets, dialogs and toasts portal into. In the desktop device frame this is the
// phone's screen (which has a transform, so position:fixed resolves to the phone, not the window).
export const PortalContainerContext = createContext<HTMLElement | null>(null);

export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContainerContext);
}
