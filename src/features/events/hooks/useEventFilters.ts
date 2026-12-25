"use client";
import { useMemo, useState } from "react";
import { eventPhase, rangeForDate, rangeForQuick } from "@/lib/dates";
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
        const starts = new Date(event.start_time);
        const ends = new Date(event.end_time || event.start_time);
        const inRange =
          starts < range.end && (starts >= range.start || ends > range.start);
        // The Today feed retains completed previous-day events through their Central 3 AM cutoff.
        const inGracePeriod =
          (quick === "today" || quick === "all") &&
          starts < range.start &&
          eventPhase(event, now) === "passed";
        const term = search.trim().toLowerCase();
        return (
          eventPhase(event, now) !== "archived" &&
          (inRange || inGracePeriod) &&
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
