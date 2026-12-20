"use client";
import { createContext, useState, type ReactNode } from "react";
import type { EventCatalog } from "../events.types";
type ContextValue = EventCatalog & {
  ids: ReadonlySet<string>;
  toggle: (id: string) => void;
};
export const EventCatalogContext = createContext<ContextValue | null>(null);
export function EventCatalogProvider({
  catalog,
  children,
}: {
  catalog: EventCatalog;
  children: ReactNode;
}) {
  const [ids, setIds] = useState<Set<string>>(() => new Set());
  function toggle(id: string) {
    // Local UI-only selection; no user identity, persistence or API success is simulated.
    if (!catalog.preview) return;
    setIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return (
    <EventCatalogContext.Provider value={{ ...catalog, ids, toggle }}>
      {children}
    </EventCatalogContext.Provider>
  );
}
