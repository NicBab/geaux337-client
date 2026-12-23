"use client";
import { useEffect } from "react";
import { recordActivity } from "../api/event-engagement";

export function useAppActivity(getToken: () => Promise<string | null>) {
  useEffect(() => {
    let canceled = false;
    let pending = false;
    let lastAttempt = 0;
    function report() {
      if (
        canceled ||
        pending ||
        document.visibilityState !== "visible" ||
        Date.now() - lastAttempt < 60000
      )
        return;
      pending = true;
      lastAttempt = Date.now();
      void getToken()
        .then((token) => {
          if (!canceled) return recordActivity(token);
        })
        .catch(() => {})
        .finally(() => {
          pending = false;
        });
    }
    report();
    const interval = window.setInterval(report, 5 * 60000);
    window.addEventListener("focus", report);
    document.addEventListener("visibilitychange", report);
    return () => {
      canceled = true;
      window.clearInterval(interval);
      window.removeEventListener("focus", report);
      document.removeEventListener("visibilitychange", report);
    };
  }, [getToken]);
}
