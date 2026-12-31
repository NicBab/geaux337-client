"use client";
import { EventAdmissionBadges, EventStatusBadge } from "./EventBadges";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { eventPhase } from "@/lib/dates";
import type { EventRecord } from "../events.types";
import Link from "next/link";
import { TicketAvailability } from "./TicketAvailability";
import { MediaImage } from "@/components/ui/MediaImage";
import {
  scheduleDateLabel,
  scheduleHasMultipleDays,
  scheduleTimeLabel,
} from "@/lib/dates";
import { X } from "lucide-react";

export default function MapEventCard({
  event,
  onClose,
}: {
  event: EventRecord;
  onClose: () => void;
}) {
  const { now } = useEventCatalog();
  const passed = eventPhase(event, now) === "passed";
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-border bg-card shadow-[0_16px_40px_-16px_rgba(16,12,8,0.35)]">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-foreground/60 backdrop-blur"
      >
        <X className="h-4 w-4" strokeWidth={2.2} />
      </button>
      <Link href={`/events/${event.id}`} className="flex gap-3 p-3">
        <div className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[14px] bg-muted">
          <MediaImage
            src={event.image_thumbnail_url ?? event.image_url}
            alt={event.title}
            className="block h-full w-full"
          />
        </div>
        <div className="min-w-0 flex-1 pr-6 pt-0.5">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-muted-foreground">
            {scheduleDateLabel(event)}
            {!scheduleHasMultipleDays(event) &&
              ` · ${scheduleTimeLabel(event)}`}
          </p>
          <p className="mt-1 line-clamp-2 text-[14.5px] font-semibold leading-snug tracking-[-0.01em]">
            {event.title}
          </p>
          <p className="mt-1 line-clamp-1 text-[12.5px] text-muted-foreground">
            {event.venue_name}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <EventStatusBadge event={event} now={now} />
            <EventAdmissionBadges event={event} />
          </div>
          {!passed && <TicketAvailability event={event} className="mt-1" />}
        </div>
      </Link>
    </div>
  );
}
