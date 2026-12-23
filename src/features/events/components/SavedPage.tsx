"use client";
import Link from "next/link";
import { Heart, RefreshCw } from "lucide-react";
import { useEventCatalog } from "../hooks/useEventCatalog";
import EventList from "./EventList";
import PageHeader from "@/components/layout/PageHeader";
import EventListSkeleton from "./EventListSkeleton";

export default function SavedPage() {
  const { saved, ids, toggle, refresh, refreshing } = useEventCatalog();
  const { status, events } = saved;

  return (
    <div>
      <PageHeader title="Saved" subtitle="Events you kept for later" />

      {status === "loading" ? (
        <EventListSkeleton />
      ) : status === "error" ? (
        <div
          role="status"
          className="flex flex-col items-center px-8 pt-20 text-center"
        >
          <p className="text-[15px] font-semibold">
            Unable to load saved events
          </p>
          <p className="mt-1 text-[13px] text-muted-foreground">
            Check your connection and try again.
          </p>
          <button
            type="button"
            onClick={saved.retry}
            className="mt-5 h-10 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground"
          >
            Try again
          </button>
        </div>
      ) : status !== "ready" || events.length === 0 ? (
        <div className="flex flex-col items-center px-8 pt-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
            <Heart className="h-6 w-6 text-brand" strokeWidth={1.8} />
          </div>
          <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em]">
            {status === "guest"
              ? "Keep your favorites"
              : status === "unconfigured"
                ? "Sign-in unavailable"
                : "Nothing saved yet"}
          </p>
          <p className="mt-1 max-w-[240px] text-[13px] leading-relaxed text-muted-foreground">
            {status === "guest"
              ? "Sign in to save events and find them here on any device."
              : status === "unconfigured"
                ? "Account services are currently unavailable."
                : "Tap the heart on any event to save it for later."}
          </p>
          <Link
            href={status === "guest" ? "/login" : "/"}
            className="mt-5 flex h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground"
          >
            {status === "guest" ? "Log in" : "Explore events"}
          </Link>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2 px-5 pb-1 pt-2">
            <p className="text-[13px] font-medium text-muted-foreground">
              {events.length}{" "}
              {events.length === 1 ? "saved event" : "saved events"}
            </p>
            <button
              type="button"
              onClick={() => {
                saved.retry();
                refresh();
              }}
              disabled={refreshing || saved.pending}
              aria-label="Refresh saved events"
              className="grid size-8 shrink-0 place-items-center rounded-full text-brand disabled:opacity-50"
            >
              <RefreshCw
                className={refreshing ? "size-4 animate-spin" : "size-4"}
              />
            </button>
          </div>
          <EventList events={events} savedIds={ids} onToggleSaved={toggle} />
        </>
      )}
    </div>
  );
}
