"use client";
import { useEffect, useState } from "react";
import L from "leaflet";
import { Marker, Popup, useMap } from "react-leaflet";
import type { MappedEventRecord } from "../events.types";

const hourFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  timeZone: "America/Chicago",
});
function pinIcon(label: string, active: boolean, dark: boolean) {
  const background = active ? "#7C3AED" : dark ? "#1C1C21" : "#FFFFFF";
  const color = active ? "#FFFFFF" : dark ? "#F4F1EA" : "#141210";
  return L.divIcon({
    className: "geaux-pin",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:max-content;margin:0 auto;white-space:nowrap;background:${background};color:${color};border:1px solid #8885;border-radius:999px;padding:7px 11px;font:600 12px/1 Geist,-apple-system,system-ui,sans-serif;box-shadow:0 4px 14px rgba(16,12,8,0.18);">${label}</div>`,
    iconSize: [64, 32],
    iconAnchor: [32, 32],
  });
}
export function MapMarkers({
  events,
  selectedId,
  onSelect,
  dark,
}: {
  events: MappedEventRecord[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  dark: boolean;
}) {
  const map = useMap();
  const [zoom, setZoom] = useState(map.getZoom());
  useEffect(() => {
    function update() {
      setZoom(map.getZoom());
    }
    map.on("zoomend", update);
    return () => {
      map.off("zoomend", update);
    };
  }, [map]);
  const groups = new Map<string, MappedEventRecord[]>();
  for (const event of events) {
    if (!Number.isFinite(event.latitude) || !Number.isFinite(event.longitude))
      continue;
    const point = map.project([event.latitude, event.longitude], zoom);
    const key = `${Math.floor(point.x / 64)}:${Math.floor(point.y / 42)}`;
    const group = groups.get(key) ?? [];
    group.push(event);
    groups.set(key, group);
  }
  return [...groups.values()].map((group) => {
    const first = group[0];
    if (group.length === 1)
      return (
        <Marker
          key={first.id}
          position={[first.latitude, first.longitude]}
          icon={pinIcon(
            hourFmt.format(new Date(first.start_time)),
            selectedId === first.id,
            dark,
          )}
          eventHandlers={{ click: () => onSelect(first.id) }}
        />
      );
    return (
      <Marker
        key={group.map((event) => event.id).join(":")}
        position={[
          group.reduce((sum, e) => sum + e.latitude, 0) / group.length,
          group.reduce((sum, e) => sum + e.longitude, 0) / group.length,
        ]}
        icon={pinIcon(
          `${group.length} events`,
          group.some((event) => event.id === selectedId),
          dark,
        )}
      >
        <Popup>
          <div className="max-h-40 min-w-[150px] overflow-y-auto">
            {group.map((event) => (
              <button
                key={event.id}
                type="button"
                className="block w-full border-b border-gray-300 px-2 py-2 text-left text-xs text-gray-900 last:border-none hover:bg-gray-100"
                onClick={() => {
                  map.closePopup();
                  onSelect(event.id);
                }}
              >
                {event.title} · {hourFmt.format(new Date(event.start_time))}
              </button>
            ))}
          </div>
        </Popup>
      </Marker>
    );
  });
}
