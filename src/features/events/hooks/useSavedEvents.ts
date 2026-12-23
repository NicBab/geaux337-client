"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { listSavedEvents, saveEvent, unsaveEvent } from "../api/saved-events";
import type { EventRecord, SavedEventsState } from "../events.types";

type Snapshot =
  | { status: "ready"; events: EventRecord[] }
  | { status: "loading" | "error"; events: [] };

// Mounted under a key for the active Clerk session, never shared across accounts.
export function useSavedEvents(
  getToken: () => Promise<string | null>,
  catalogRevision: number,
): SavedEventsState {
  const [snapshot, setSnapshot] = useState<Snapshot>({
    status: "loading",
    events: [],
  });
  const [pending, setPending] = useState(false);
  const alive = useRef(false);
  const busy = useRef(false);
  const readVersion = useRef(0);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const load = useCallback(async () => {
    if (busy.current) return;
    const version = ++readVersion.current;
    try {
      const events = await listSavedEvents(await getToken());
      if (alive.current && version === readVersion.current)
        setSnapshot({ status: "ready", events });
    } catch {
      if (alive.current && version === readVersion.current)
        setSnapshot({ status: "error", events: [] });
    }
  }, [getToken]);

  useEffect(() => {
    let canceled = false;
    void Promise.resolve().then(() => {
      if (!canceled) return load();
    });
    return () => {
      canceled = true;
    };
  }, [load, catalogRevision]);

  async function toggle(id: string) {
    if (snapshot.status !== "ready" || busy.current) return;
    busy.current = true;
    readVersion.current++; // A previous list request cannot undo the mutation.
    setPending(true);
    const wasSaved = snapshot.events.some((event) => event.id === id);
    try {
      const token = await getToken();
      if (!alive.current) return;
      if (wasSaved) {
        await unsaveEvent(token, id);
        if (alive.current)
          setSnapshot({
            status: "ready",
            events: snapshot.events.filter((event) => event.id !== id),
          });
      } else {
        const event = await saveEvent(token, id);
        if (alive.current)
          setSnapshot({ status: "ready", events: [...snapshot.events, event] });
      }
    } catch {
      if (alive.current)
        toast.error("Unable to update saved events. Please try again.");
    } finally {
      busy.current = false;
      if (alive.current) {
        setPending(false);
        // Read authoritative state even if a timed-out request committed.
        void load();
      }
    }
  }

  return {
    ...snapshot,
    pending,
    toggle: (id) => void toggle(id),
    retry: () => void load(),
  };
}
