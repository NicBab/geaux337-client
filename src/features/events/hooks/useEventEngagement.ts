"use client";

import { useEffect, useRef } from "react";
import { recordEngagement } from "../api/event-engagement";

export function useEventEngagement(id: string, enabled: boolean) {
  const recorded = useRef<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    function record() {
      if (document.visibilityState !== "visible" || recorded.current === id)
        return;
      recorded.current = id;
      recordEngagement(id, "VIEW");
    }
    record();
    document.addEventListener("visibilitychange", record);
    return () => document.removeEventListener("visibilitychange", record);
  }, [id, enabled]);
}
