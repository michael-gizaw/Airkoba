"use client";

import { createContext, useContext, useState } from "react";
import type { Airport } from "./airports";

export type RoutePick = { from: Airport; to: Airport } | null;

const RouteContext = createContext<{
  route: RoutePick;
  setRoute: (r: RoutePick) => void;
}>({ route: null, setRoute: () => {} });

// Bridges the route search and the background globe so the picked route can
// be drawn as an arc without lifting either component out of the page.
export function RouteProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RoutePick>(null);
  return (
    <RouteContext.Provider value={{ route, setRoute }}>
      {children}
    </RouteContext.Provider>
  );
}

export const useRoute = () => useContext(RouteContext);
