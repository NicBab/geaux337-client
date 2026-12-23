"use client";

import { useCallback, useEffect, useRef, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";

export function useEventCatalogRefresh() {
  const router = useRouter();
  const pathname = usePathname();
  const [refreshing, startTransition] = useTransition();
  const previousPath = useRef(pathname);
  const refresh = useCallback(() => {
    if (!refreshing) startTransition(() => router.refresh());
  }, [refreshing, router]);
  useEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (
      pathname !== "/" &&
      pathname !== "/map" &&
      pathname !== "/saved" &&
      !pathname.startsWith("/events/")
    )
      return;
    function onVisible() {
      if (document.visibilityState === "visible") refresh();
    }
    if (changed) onVisible();
    const interval = window.setInterval(onVisible, 30000);
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [pathname, refresh]);
  return { refresh, refreshing };
}
