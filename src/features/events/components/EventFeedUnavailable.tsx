"use client";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { useEventCatalog } from "../hooks/useEventCatalog";

export function EventFeedUnavailable({ detail = false }: { detail?: boolean }) {
  const { refresh, refreshing } = useEventCatalog();
  return (
    <div
      role="status"
      className="flex flex-col items-center px-8 py-12 text-center"
    >
      <p className="text-[15px] font-semibold">
        {detail ? "Unable to load this event" : "Unable to load events"}
      </p>
      <p className="mt-1 text-[13px] text-muted-foreground">
        Check your connection and try again.
      </p>
      <button
        type="button"
        disabled={refreshing}
        onClick={refresh}
        className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground disabled:opacity-50"
      >
        <RefreshCw className="size-4" />{" "}
        {refreshing ? "Refreshing…" : "Try again"}
      </button>
      {detail && (
        <Link href="/" className="mt-4 text-[13px] font-medium text-brand">
          Explore events
        </Link>
      )}
    </div>
  );
}
