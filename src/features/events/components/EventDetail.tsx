"use client";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { EventRecord } from "../events.types";
import { useEventCatalog } from "../hooks/useEventCatalog";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Navigation,
} from "lucide-react";
import { MediaImage } from "@/components/ui/MediaImage";
import FavoriteButton from "./FavoriteButton";
import { categoryLabel, categoryStyle } from "../event-categories";
import { formatLongDay, formatTime, priceLabel } from "@/lib/dates";
import { cn } from "@/lib/class-names";

export default function EventDetail({
  event,
  children,
}: {
  event: EventRecord;
  children?: ReactNode;
}) {
  const router = useRouter();
  const { ids, toggle } = useEventCatalog();
  const style = categoryStyle(event.category);
  const free = Number(event.price) <= 0;
  const address = [event.address, `${event.city}, LA`]
    .filter(Boolean)
    .join(", ");
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${event.venue_name} ${address}`,
  )}`;

  return (
    <div>
      <div className="relative h-[300px] w-full overflow-hidden bg-muted">
        <MediaImage
          src={event.image_url}
          alt={event.title}
          className="block h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card/92 text-foreground shadow-[0_2px_10px_rgba(16,12,8,0.18)] backdrop-blur-md transition-transform active:scale-95"
          >
            <ArrowLeft className="h-[19px] w-[19px]" strokeWidth={2.2} />
          </button>
          <FavoriteButton
            active={ids.has(event.id)}
            onClick={() => toggle(event.id)}
            label={event.title}
            className="bg-card/92 shadow-[0_2px_10px_rgba(16,12,8,0.18)] backdrop-blur-md"
          />
        </div>
      </div>

      <div className="px-5 pt-5">
        <p
          className={cn(
            "text-[10.5px] font-semibold uppercase tracking-[0.1em]",
            style.text,
          )}
        >
          {categoryLabel(event.category)}
        </p>
        <h1 className="mt-2 text-[25px] font-semibold leading-[1.18] tracking-[-0.03em] text-foreground">
          {event.title}
        </h1>

        <div className="mt-5 space-y-3.5">
          <div className="flex gap-3">
            <CalendarDays
              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-foreground/45"
              strokeWidth={2}
            />
            <div>
              <p className="text-[14px] font-medium">
                {formatLongDay(event.start_time)}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                {formatTime(event.start_time)}
                {event.end_time ? ` – ${formatTime(event.end_time)}` : ""}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <MapPin
              className="mt-0.5 h-[18px] w-[18px] shrink-0 text-foreground/45"
              strokeWidth={2}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-medium">{event.venue_name}</p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                {address}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-[12.5px] font-medium text-foreground"
              >
                <Navigation
                  className="h-3.5 w-3.5 text-brand"
                  strokeWidth={2.1}
                />
                Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1.5 text-[12.5px] font-semibold",
              free ? "bg-bayou/10 text-bayou" : "bg-muted text-foreground",
            )}
          >
            {priceLabel(event.price)}
          </span>
          {event.age_info ? (
            <span className="rounded-full bg-muted px-3 py-1.5 text-[12.5px] font-medium text-foreground">
              {event.age_info}
            </span>
          ) : null}
        </div>

        {event.description ? (
          <>
            <h2 className="mt-7 text-[15px] font-semibold tracking-[-0.01em]">
              About this event
            </h2>
            <p className="mt-2 whitespace-pre-line text-[14.5px] leading-[1.65] text-foreground/75">
              {event.description}
            </p>
          </>
        ) : null}

        {event.organizer ? (
          <p className="mt-6 border-t border-border/70 pt-4 text-[12.5px] text-muted-foreground">
            Hosted by {event.organizer}
          </p>
        ) : null}
      </div>

      {children}
    </div>
  );
}
