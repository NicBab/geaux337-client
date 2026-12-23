"use client";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventFilters } from "../hooks/useEventFilters";
import CategoryTabs from "./CategoryTabs";
import DateSelector from "./DateSelector";
import EventList from "./EventList";
import LocationPicker from "./LocationPicker";
import QuickFilters from "./QuickFilters";
import SearchBar from "./SearchBar";
import ViewToggle from "./ViewToggle";
import { RefreshCw } from "lucide-react";
import { EventFeedUnavailable } from "./EventFeedUnavailable";
import { dateButtonLabel } from "@/lib/dates";

export default function ExplorePage() {
  const {
    events: catalog,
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
            <span className="text-[19px] font-semibold tracking-[-0.045em] text-brand">
              geaux337<span className="text-ember">.</span>
            </span>
            <LocationPicker value={city} onChange={setCity} />
          </div>
          <div className="mt-3">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </header>

      <div className="px-5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <DateSelector
            label={dateButtonLabel(quick, range.start)}
            selected={
              quick === "custom" && pickedDate ? pickedDate : range.start
            }
            onSelectDate={selectDate}
          />
          <ViewToggle current="list" />
        </div>
        <div className="mt-3">
          <QuickFilters value={quick} onSelect={setQuick} />
        </div>
        <div className="mt-4">
          <CategoryTabs value={category} onSelect={setCategory} />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-5 pb-1 pt-4">
        <p className="text-[13px] font-medium text-muted-foreground">
          {!unavailable
            ? `${events.length} ${events.length === 1 ? "event" : "events"}${city ? ` in ${city}` : ""}`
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
