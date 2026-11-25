import { createContext, useContext } from "react";

// "/m" for the phone app, "/d" for desktop web. Shared screens build links with it.
export const BasePathContext = createContext<"/m" | "/d">("/m");

export function useBasePath(): "/m" | "/d" {
  return useContext(BasePathContext);
}
