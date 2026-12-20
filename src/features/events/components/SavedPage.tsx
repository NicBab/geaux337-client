"use client";
import Link from "next/link";
import { useEventCatalog } from "../hooks/useEventCatalog";
import EventList from "./EventList";
import PageHeader from "@/components/layout/PageHeader";

export default function SavedPage() {
  const { events: catalog, ids, toggle, preview } = useEventCatalog();
  const events = catalog.filter((event) => ids.has(event.id));
  const idList = [...ids];
  return (
    <div>
      <PageHeader title="Saved" subtitle="Events you kept for later" />

      {idList.length === 0 ? (
        <div className="flex flex-col items-center px-8 pt-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
            <span className="text-[22px] text-brand">♡</span>
          </div>
          <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em]">
            Nothing saved yet
          </p>
          <p className="mt-1 max-w-[240px] text-[13px] leading-relaxed text-muted-foreground">
            {preview
              ? "Tap the heart on any sample event to preview your saved list."
              : "Saved events will be available when account integration is enabled."}
          </p>
          <Link
            href="/"
            className="mt-5 flex h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground"
          >
            Explore events
          </Link>
        </div>
      ) : (
        <EventList events={events} savedIds={ids} onToggleSaved={toggle} />
      )}
    </div>
  );
}
