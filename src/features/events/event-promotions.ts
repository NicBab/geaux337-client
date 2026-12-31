import { eventPhase } from "@/lib/dates";
import type { CategoryFilter, EventRecord } from "./events.types";

function nextShowtime(event: EventRecord, now: number) {
  const slot = event.schedule?.find((item) => Date.parse(item.endsAt) > now);
  return Date.parse(slot?.startsAt ?? event.start_time);
}

export function selectPromotedEvents(
  events: EventRecord[],
  category: CategoryFilter,
  now: number,
) {
  // The carousel can show all matching active promotions, ordered by the
  // closest ongoing/upcoming showtime. No timed reshuffling while browsing.
  const promoted = events
    .filter((event) => {
      const promotion = event.promotion;
      if (!promotion || eventPhase(event, now) !== "upcoming") return false;
      if (!(
        Date.parse(promotion.startsAt) <= now &&
        now < Date.parse(promotion.endsAt)
      ))
        return false;
      return category === "all"
        ? promotion.placement === "homepage"
        : promotion.placement === "category" && event.category === category;
    })
    .sort(
      (a, b) =>
        nextShowtime(a, now) - nextShowtime(b, now) || a.id.localeCompare(b.id),
    );
  const ids = new Set(promoted.map((event) => event.id));
  return { promoted, standard: events.filter((event) => !ids.has(event.id)) };
}
