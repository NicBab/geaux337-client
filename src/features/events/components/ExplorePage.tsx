"use client";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventFilters } from "../hooks/useEventFilters";
import CategoryTabs from "./CategoryTabs";
import { CategorySelect } from "./CategorySelect";
import DateSelector from "./DateSelector";
import EventList from "./EventList";
import LocationPicker from "./LocationPicker";
import QuickFilters from "./QuickFilters";
import SearchBar from "./SearchBar";
import ViewToggle from "./ViewToggle";
import Image from "next/image";
import { RefreshCw } from "lucide-react";
import { EventFeedUnavailable } from "./EventFeedUnavailable";
import { dateButtonLabel } from "@/lib/dates";

export default function ExplorePage() {
  const {
    events: catalog,
    categories,
    now,
    ids,
    toggle,
    unavailable,
    refresh,
    refreshing,
  } = useEventCatalog();
  const {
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
    filtered: events,
  } = useEventFilters(catalog, now);
  return (
    <div>
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/88 backdrop-blur-xl">
        <div className="px-5 pb-3 pt-4">
          <div className="flex items-center justify-between gap-3">
            <Image
              src="/geaux337-brand.webp"
              width={338}
              height={96}
              alt="Geaux337"
              priority
              className="h-10 w-auto max-w-[52%] object-contain rounded-sm"
            />
            <LocationPicker value={city} onChange={setCity} />
          </div>
          <div className="mt-3">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </header>

      <div className="px-5 pt-4">
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="grid min-w-0 flex-1 basis-[280px] grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-2">
            <DateSelector
              label={dateButtonLabel(quick, range.start, range.end)}
              selected={
                quick === "all"
                  ? undefined
                  : quick === "custom" && pickedDate
                    ? pickedDate
                    : range.start
              }
              endDate={
                quick === "custom" ? (pickedEndDate ?? undefined) : undefined
              }
              onClear={() => setQuick("all")}
              onSelectDate={selectDate}
            />
            <CategorySelect
              categories={categories}
              value={category}
              onSelect={setCategory}
            />
          </div>
          <div className="shrink-0">
            <ViewToggle current="list" />
          </div>
        </div>
        <div className="mt-3">
          <QuickFilters value={quick} onSelect={setQuick} />
        </div>
        <div className="mt-4">
          <CategoryTabs
            categories={categories}
            value={category}
            onSelect={setCategory}
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-5 pb-1 pt-4">
        <p className="text-[13px] font-medium text-muted-foreground">
          {!unavailable
            ? `${events.length} ${events.length === 1 ? "event" : "events"}${city ? ` in ${city}` : ""}${quick === "all" ? " · Next 2 weeks" : ""}`
            : "Event feed unavailable"}
        </p>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          aria-label="Refresh events"
          className="grid size-8 shrink-0 place-items-center rounded-full text-brand disabled:opacity-50"
        >
          <RefreshCw
            className={refreshing ? "size-4 animate-spin" : "size-4"}
          />
        </button>
      </div>

      {unavailable ? (
        <EventFeedUnavailable />
      ) : (
        <EventList
          events={events}
          savedIds={ids}
          onToggleSaved={toggle}
          grouped={quick === "weekend"}
          promotionCategory={category}
          onShowWeekend={() => {
            setSearch("");
            setCategory("all");
            setQuick("weekend");
          }}
        />
      )}
    </div>
  );
}
