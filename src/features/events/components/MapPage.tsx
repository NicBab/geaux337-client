"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useEventFilters } from "../hooks/useEventFilters";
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
  const { events: catalog, now, preview, unavailable } = useEventCatalog();
  const {
    quick,
    setQuick,
    pickedDate,
    selectDate,
    range,
    filtered: events,
  } = useEventFilters(catalog, now);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = events.find((event) => event.id === selectedId);
  return (
    <div
      className="relative overflow-hidden bg-canvas"
      style={{
        height: `calc(100dvh - ${preview ? 87 : 64}px - env(safe-area-inset-bottom,0px))`,
      }}
    >
      <div className="absolute inset-0">
        <MapView
          events={events}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-4">
        <div className="pointer-events-auto rounded-[22px] border border-border/70 bg-background/95 p-2.5 shadow-[0_10px_30px_-14px_rgba(16,12,8,0.35)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2">
            <DateSelector
              label={dateButtonLabel(quick, range.start)}
              selected={pickedDate ?? range.start}
              onSelectDate={(date) => {
                selectDate(date);
                setSelectedId(null);
              }}
            />
            <ViewToggle current="map" />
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
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4">
        {selected ? (
          <MapEventCard event={selected} onClose={() => setSelectedId(null)} />
        ) : (
          <div className="mx-auto w-fit rounded-full border border-border/70 bg-background/95 px-4 py-2 text-[12.5px] font-medium text-foreground/70 shadow-[0_10px_30px_-14px_rgba(16,12,8,0.35)] backdrop-blur-xl">
            {!unavailable
              ? `${events.length} ${events.length === 1 ? "event" : "events"} on the map`
              : "Event feed not connected"}
          </div>
        )}
      </div>
    </div>
  );
}
