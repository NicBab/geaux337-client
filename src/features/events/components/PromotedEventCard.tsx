"use client";
import Link from "next/link";
import { TicketAvailability } from "./TicketAvailability";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatShortDay, formatTime, priceLabel } from "@/lib/dates";
import type { EventRecord } from "../events.types";
import { categoryLabel, categoryStyle } from "../event-categories";
import FavoriteButton from "./FavoriteButton";

export function PromotedEventCard({
  event,
  saved,
  onToggleSaved,
}: {
  event: EventRecord;
  saved: boolean;
  onToggleSaved: () => void;
}) {
  return (
    <li className="relative overflow-hidden rounded-[20px] border border-border bg-card">
      <Link
        href={`/events/${event.id}`}
        className="block transition-colors active:bg-foreground/[0.03]"
      >
        <div className="aspect-video overflow-hidden bg-muted">
          <MediaImage
            src={event.image_url}
            alt={event.title}
            className="block h-full w-full"
          />
        </div>
        <div className="p-4">
          <p className="flex flex-wrap items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.09em]">
            <span className="rounded-full bg-brand/10 px-2 py-1 text-brand">
              Promoted
            </span>
            <span className={categoryStyle(event.category).text}>
              {categoryLabel(event.category, event.categoryLabel)}
            </span>
          </p>
          <h3 className="mt-2 text-xl font-semibold leading-tight tracking-tight">
            {event.title}
          </h3>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            {formatShortDay(event.start_time)} · {formatTime(event.start_time)}
          </p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="min-w-0 truncate text-[13px] text-muted-foreground">
              {event.venue_name} · {event.city}
            </p>
            <span className="shrink-0 text-[13px] font-semibold">
              {priceLabel(event.price)}
            </span>
          </div>
          <TicketAvailability event={event} className="mt-2" />
        </div>
      </Link>
      <FavoriteButton
        active={saved}
        onClick={onToggleSaved}
        label={event.title}
        className="absolute right-3 top-3 bg-card/95 shadow-md"
      />
    </li>
  );
}
