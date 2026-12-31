"use client";
import { EventAdmissionBadges, EventStatusBadge } from "./EventBadges";
import { useEventCatalog } from "../hooks/useEventCatalog";
import {
  eventPhase,
  scheduleListingDateLabel,
  scheduleTimeLabel,
} from "@/lib/dates";
import type { EventRecord } from "../events.types";
import Link from "next/link";
import { TicketAvailability } from "./TicketAvailability";
import { MediaImage } from "@/components/ui/MediaImage";
import FavoriteButton from "./FavoriteButton";
import { categoryLabel, categoryStyle } from "../event-categories";

export default function EventCard({
  event,
  saved,
  onToggleSaved,
}: {
  event: EventRecord;
  saved: boolean;
  onToggleSaved: () => void;
}) {
  const { now } = useEventCatalog();
  const passed = eventPhase(event, now) === "passed";
  const style = categoryStyle(event.category);

  return (
    <li className="relative">
      <Link
        href={`/events/${event.id}`}
        className="flex gap-3.5 py-4 pl-5 pr-12 transition-colors active:bg-foreground/[0.03]"
      >
        <div className="h-[104px] w-[104px] shrink-0 overflow-hidden rounded-[18px] bg-muted">
          <MediaImage
            src={event.image_url}
            alt={event.title}
            className="block h-full w-full"
          />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-muted-foreground">
            <span className={style.text}>
              {categoryLabel(event.category, event.categoryLabel)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-foreground/25">
                ·
              </span>
              <span>{scheduleListingDateLabel(event)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="text-foreground/25">
                ·
              </span>
              <span>{scheduleTimeLabel(event)}</span>
            </span>
          </p>
          <h3 className="mt-1 line-clamp-2 text-[15.5px] font-semibold leading-[1.32] tracking-[-0.012em] text-foreground">
            {event.title}
          </h3>
          <p className="mt-1 line-clamp-1 text-[13px] text-muted-foreground">
            {event.venue_name}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <EventStatusBadge event={event} now={now} />
            <EventAdmissionBadges event={event} />
          </div>
          {!passed && <TicketAvailability event={event} className="mt-1" />}
        </div>
      </Link>
      <FavoriteButton
        active={saved}
        onClick={onToggleSaved}
        label={event.title}
        className="absolute right-2.5 top-3"
      />
    </li>
  );
}
