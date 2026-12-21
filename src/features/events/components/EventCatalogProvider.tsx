"use client";
import { createContext, useState, type ReactNode } from "react";
import { eventPhase } from "@/lib/dates";
import { useEventClock } from "../hooks/useEventClock";
import type { EventCatalog } from "../events.types";
type ContextValue = EventCatalog & {
  ids: ReadonlySet<string>;
  now: number;
  toggle: (id: string) => void;
};
export const EventCatalogContext = createContext<ContextValue | null>(null);
export function EventCatalogProvider({
  catalog,
  initialNow,
  children,
}: {
  catalog: EventCatalog;
  initialNow: number;
  children: ReactNode;
}) {
  const [ids, setIds] = useState<Set<string>>(() => new Set());
  const now = useEventClock(initialNow);
  const events = catalog.events.filter(
    (event) => eventPhase(event, now) !== "archived",
  );
  const visibleIds = new Set(events.map((event) => event.id));
  const savedIds = new Set([...ids].filter((id) => visibleIds.has(id)));
  function toggle(id: string) {
    // Local UI-only selection; no user identity, persistence or API success is simulated.
    if (!catalog.preview || !visibleIds.has(id)) return;
    setIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return (
    <EventCatalogContext.Provider
      value={{ ...catalog, events, ids: savedIds, now, toggle }}
    >
      {children}
    </EventCatalogContext.Provider>
  );
}
