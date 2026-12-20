"use client";
import { useMemo, useState } from "react";
import { rangeForDate, rangeForQuick } from "@/lib/dates";
import type { CategoryFilter, QuickFilter, EventRecord } from "../events.types";

export function useEventFilters(events: EventRecord[]) {
  const [quick, setQuick] = useState<QuickFilter>("today");
  const [pickedDate, setPickedDate] = useState<Date | null>(null);
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [city, setCity] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const range = useMemo(
    () =>
      quick === "custom" && pickedDate
        ? rangeForDate(pickedDate)
        : rangeForQuick(quick),
    [quick, pickedDate],
  );
  const filtered = useMemo(
    () =>
      events.filter((event) => {
        const starts = new Date(event.start_time);
        const term = search.trim().toLowerCase();
        return (
          starts >= range.start &&
          starts < range.end &&
          (category === "all" || event.category === category) &&
          (!city || event.city === city) &&
          (!term ||
            [event.title, event.venue_name, event.organizer ?? ""].some(
              (value) => value.toLowerCase().includes(term),
            ))
        );
      }),
    [events, range, category, city, search],
  );
  function selectDate(date: Date) {
    setPickedDate(date);
    setQuick("custom");
  }
  return {
    quick,
    setQuick,
    pickedDate,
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
