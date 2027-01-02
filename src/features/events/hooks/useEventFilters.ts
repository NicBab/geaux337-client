"use client";
import { useMemo, useState } from "react";
import {
  eventPhase,
  rangeForDate,
  rangeForQuick,
  scheduleOverlaps,
} from "@/lib/dates";
import type { CategoryFilter, QuickFilter, EventRecord } from "../events.types";

export function useEventFilters(events: EventRecord[], now: number) {
  const [quick, setQuick] = useState<QuickFilter>("all");
  const [pickedDate, setPickedDate] = useState<Date | null>(null);
  const [pickedEndDate, setPickedEndDate] = useState<Date | null>(null);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [city, setCity] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const range = useMemo(
    () =>
      quick === "custom" && pickedDate
        ? rangeForDate(pickedDate, pickedEndDate ?? pickedDate)
        : rangeForQuick(quick, new Date(now)),
    [quick, pickedDate, pickedEndDate, now],
  );
  const filtered = useMemo(
    () =>
      events.filter((event) => {
        const term = search.trim().toLowerCase();
        const browseAllDates =
          quick === "all" && (category !== "all" || term.length > 0);
        const starts = new Date(event.start_time);
        const inRange = scheduleOverlaps(event, range);
        // Preserve recently passed events until their archive cutoff.
        const inGracePeriod =
          (quick === "today" || quick === "all") &&
          starts < range.start &&
          eventPhase(event, now) === "passed";
        return (
          eventPhase(event, now) !== "archived" &&
          (browseAllDates || inRange || inGracePeriod) &&
          (category === "all" || event.category === category) &&
          (!city || event.city.toLowerCase() === city.toLowerCase()) &&
          (!term ||
            [
              event.title,
              event.venue_name,
              event.organizer ?? "",
              event.city,
              event.description,
            ].some((value) => value.toLowerCase().includes(term)))
        );
      }),
    [events, range, quick, now, category, city, search],
  );
  function selectDate(date: Date, end = date) {
    setPickedDate(date);
    setPickedEndDate(end);
    setQuick("custom");
  }
  return {
    quick,
    setQuick,
    pickedDate,
    pickedEndDate,
    selectDate,
    category,
    setCategory,
    city,
    setCity,
    search,
    setSearch,
    range,
    filtered,
  };
}
