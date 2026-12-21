"use client";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { selectPromotedEvents } from "../event-promotions";
import { PromotedEventCard } from "./PromotedEventCard";
import type { CategoryFilter, EventRecord } from "../events.types";
import EventCard from "./EventCard";
import { groupByDay } from "@/lib/dates";
import { CalendarX2 } from "lucide-react";

export default function EventList({
  events,
  savedIds,
  onToggleSaved,
  onShowWeekend,
  grouped = false,
  promotionCategory,
}: {
  events: EventRecord[];
  savedIds: ReadonlySet<string>;
  onToggleSaved: (id: string) => void;
  onShowWeekend?: () => void;
  grouped?: boolean;
  promotionCategory?: CategoryFilter;
}) {
  const { now } = useEventCatalog();
  const { promoted, standard } =
    promotionCategory === undefined
      ? { promoted: [], standard: events }
      : selectPromotedEvents(events, promotionCategory, now);
  if (!events.length) {
    return (
      <div className="flex flex-col items-center px-8 pb-16 pt-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
          <CalendarX2 className="h-6 w-6 text-brand" strokeWidth={1.8} />
        </div>
        <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em]">
          No events match yet
        </p>
        <p className="mt-1 max-w-[240px] text-[13px] leading-relaxed text-muted-foreground">
          Try another date, a different category, or widen your search.
        </p>
        {onShowWeekend ? (
          <button
            type="button"
            onClick={onShowWeekend}
            className="mt-5 h-10 rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground transition-transform active:scale-[0.98]"
          >
            See this weekend
          </button>
        ) : null}
      </div>
    );
  }

  const regular = grouped ? (
    <div className="pb-6">
      {groupByDay(standard).map((group) => (
        <section key={group.key}>
          <h2 className="px-5 pb-1 pt-4 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
            {group.label}
          </h2>
          <ul className="divide-y divide-border/70">
            {group.events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                saved={savedIds.has(event.id)}
                onToggleSaved={() => onToggleSaved(event.id)}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  ) : (
    <ul className="divide-y divide-border/70 pb-6">
      {standard.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          saved={savedIds.has(event.id)}
          onToggleSaved={() => onToggleSaved(event.id)}
        />
      ))}
    </ul>
  );
  return (
    <>
      {promoted.length > 0 && (
        <ul aria-label="Promoted events" className="space-y-3 px-5 pb-3 pt-2">
          {promoted.map((event) => (
            <PromotedEventCard
              key={event.id}
              event={event}
              saved={savedIds.has(event.id)}
              onToggleSaved={() => onToggleSaved(event.id)}
            />
          ))}
        </ul>
      )}
      {regular}
    </>
  );
}
