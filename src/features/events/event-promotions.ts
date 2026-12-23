import { eventPhase } from "@/lib/dates";
import type { CategoryFilter, EventRecord } from "./events.types";

export function selectPromotedEvents(
  events: EventRecord[],
  category: CategoryFilter,
  now: number,
) {
  const candidates = events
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
    .sort((a, b) => a.id.localeCompare(b.id));
  // Keep the existing two large-card slots and rotate eligible placements.
  // Dates, search, city and category are already filtered before selection.
  const slots = 2;
  const offset =
    candidates.length > slots
      ? (Math.floor(now / 60000) * slots) % candidates.length
      : 0;
  const promoted = [
    ...candidates.slice(offset),
    ...candidates.slice(0, offset),
  ].slice(0, slots);
  const ids = new Set(promoted.map((event) => event.id));
  return { promoted, standard: events.filter((event) => !ids.has(event.id)) };
}
