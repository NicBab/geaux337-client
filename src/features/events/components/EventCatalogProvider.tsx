"use client";
import { createContext, useCallback, type ReactNode } from "react";
import { useSession } from "@clerk/nextjs";
import { clerkConfigured } from "@/config/auth";
import { eventPhase } from "@/lib/dates";
import { useEventCatalogRefresh } from "../hooks/useEventCatalogRefresh";
import { useEventClock } from "../hooks/useEventClock";
import { useAppActivity } from "../hooks/useAppActivity";
import { useSavedEvents } from "../hooks/useSavedEvents";
import type { EventCatalog, SavedEventsState } from "../events.types";

type ContextValue = EventCatalog & {
  ids: ReadonlySet<string>;
  saved: SavedEventsState;
  now: number;
  refresh: () => void;
  refreshing: boolean;
  toggle: (id: string) => void;
};
type ProviderProps = {
  catalog: EventCatalog;
  initialNow: number;
  children: ReactNode;
};

export const EventCatalogContext = createContext<ContextValue | null>(null);

function Catalog({
  catalog,
  initialNow,
  children,
  saved,
}: ProviderProps & { saved: SavedEventsState }) {
  const now = useEventClock(initialNow);
  const { refresh, refreshing } = useEventCatalogRefresh();
  const events = catalog.events.filter(
    (event) => eventPhase(event, now) !== "archived",
  );
  const savedEvents = saved.events
    .filter((event) => eventPhase(event, now) !== "archived")
    .sort(
      (a, b) =>
        a.start_time.localeCompare(b.start_time) || a.id.localeCompare(b.id),
    );
  const ids = new Set(savedEvents.map((event) => event.id));
  return (
    <EventCatalogContext.Provider
      value={{
        ...catalog,
        events,
        ids,
        saved: { ...saved, events: savedEvents },
        now,
        toggle: saved.toggle,
        refresh,
        refreshing,
      }}
    >
      {children}
    </EventCatalogContext.Provider>
  );
}

function unavailableSaved(
  status: "unconfigured" | "guest" | "loading",
): SavedEventsState {
  return {
    status,
    events: [],
    pending: false,
    toggle: () => {},
    retry: () => {},
  };
}

function AuthenticatedCatalog({
  getToken,
  ...props
}: ProviderProps & { getToken: () => Promise<string | null> }) {
  useAppActivity(getToken);
  const saved = useSavedEvents(getToken, props.catalog.generatedAt);
  return <Catalog {...props} saved={saved} />;
}

function ConnectedCatalog(props: ProviderProps) {
  const { isLoaded, isSignedIn, session } = useSession();
  // Bind tokens to the actual session instead of reading whichever account
  // becomes active while a request is pending.
  const getToken = useCallback(
    () => session?.getToken() ?? Promise.resolve(null),
    [session],
  );
  if (!isLoaded)
    return <Catalog {...props} saved={unavailableSaved("loading")} />;
  if (!isSignedIn || !session)
    return <Catalog {...props} saved={unavailableSaved("guest")} />;
  return (
    <AuthenticatedCatalog key={session.id} {...props} getToken={getToken} />
  );
}

export function EventCatalogProvider(props: ProviderProps) {
  return clerkConfigured ? (
    <ConnectedCatalog {...props} />
  ) : (
    <Catalog {...props} saved={unavailableSaved("unconfigured")} />
  );
}
