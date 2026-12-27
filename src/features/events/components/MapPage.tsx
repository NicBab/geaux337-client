"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { LocateFixed, RefreshCw } from "lucide-react";
import type { MappedEventRecord } from "../events.types";
import { useState } from "react";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useNearbyEvents } from "../hooks/useNearbyEvents";
import { useEventFilters } from "../hooks/useEventFilters";
import { CategorySelect } from "./CategorySelect";
import DateSelector from "./DateSelector";
import MapEventCard from "./MapEventCard";
import QuickFilters from "./QuickFilters";
import ViewToggle from "./ViewToggle";
import { dateButtonLabel } from "@/lib/dates";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-canvas" />,
});
export default function MapPage() {
  const {
    events: catalog,
    categories,
    now,
    preview,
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
    range,
    category,
    setCategory,
    filtered: events,
  } = useEventFilters(catalog, now);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const mapped = events.filter(
    (event): event is MappedEventRecord =>
      event.latitude !== null && event.longitude !== null,
  );
  const nearby = useNearbyEvents(mapped);
  const unmapped = events.length - mapped.length;
  const selected = nearby.events.find((event) => event.id === selectedId);
  return (
    <div
      className="relative overflow-hidden bg-canvas"
      style={{
        height: `calc(100dvh - ${preview ? 87 : 64}px - env(safe-area-inset-bottom,0px))`,
      }}
    >
      <div className="absolute inset-0">
        <MapView
          events={nearby.events}
          position={nearby.position}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-4">
        <div className="pointer-events-auto rounded-[22px] border border-border/70 bg-background/95 p-2.5 shadow-[0_10px_30px_-14px_rgba(16,12,8,0.35)] backdrop-blur-xl">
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
                onSelectDate={(date, end) => {
                  selectDate(date, end);
                  setSelectedId(null);
                }}
              />
              <CategorySelect
                categories={categories}
                value={category}
                onSelect={(value) => {
                  setCategory(value);
                  setSelectedId(null);
                }}
              />
            </div>
            <div className="shrink-0">
              <ViewToggle current="map" />
            </div>
          </div>
          <div className="mt-2">
            <QuickFilters
              className="mx-0 px-0"
              value={quick}
              onSelect={(id) => {
                setQuick(id);
                setSelectedId(null);
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-brand disabled:opacity-60"
              disabled={nearby.status === "loading"}
              onClick={() => {
                setSelectedId(null);
                if (nearby.position) nearby.clear();
                else nearby.locate();
              }}
            >
              <LocateFixed className="size-4" />{" "}
              {nearby.status === "loading"
                ? "Locating…"
                : nearby.position
                  ? "Within 25 mi · Clear"
                  : "Near me"}
            </button>
            {nearby.status === "error" && (
              <span role="status" className="text-xs text-muted-foreground">
                Location unavailable. Showing all.
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4">
        {selected ? (
          <MapEventCard event={selected} onClose={() => setSelectedId(null)} />
        ) : (
          <div className="mx-auto w-fit max-w-full rounded-2xl border border-border/70 bg-background/95 px-4 py-2 text-[12.5px] font-medium text-foreground/70 shadow-[0_10px_30px_-14px_rgba(16,12,8,0.35)] backdrop-blur-xl">
            {unavailable ? (
              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="inline-flex items-center gap-2 text-brand disabled:opacity-50"
              >
                <RefreshCw className="size-4" />{" "}
                {refreshing ? "Refreshing…" : "Event feed unavailable · Retry"}
              </button>
            ) : (
              <div className="text-center">
                <p>
                  {nearby.events.length}{" "}
                  {nearby.events.length === 1 ? "event" : "events"} on the map
                </p>
                <Link href="/" className="mt-1 block text-[11px] text-brand">
                  {unmapped > 0
                    ? `${unmapped} without map locations · View list`
                    : "View all events"}
                </Link>
              </div>
            )}
          </div>
        )}
        <div className="mx-auto mt-1 flex w-fit max-w-full flex-wrap justify-center gap-x-1 rounded-md bg-background/95 px-1.5 py-0.5 text-[10px] text-muted-foreground">
          <span>
            Powered by{" "}
            <a
              className="underline"
              href="https://www.geoapify.com/"
              target="_blank"
              rel="noreferrer"
            >
              Geoapify
            </a>
          </span>
          <a
            className="underline"
            href="https://openmaptiles.org/"
            target="_blank"
            rel="noreferrer"
          >
            © OpenMapTiles
          </a>
          <a
            className="underline"
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
          >
            © OpenStreetMap contributors
          </a>
        </div>
      </div>
    </div>
  );
}
