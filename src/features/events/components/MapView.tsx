"use client";
import type { EventRecord } from "../events.types";
import type { LatLngTuple } from "leaflet";
import { useEffect, useState } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "next-themes";

const CENTER: LatLngTuple = [30.2241, -92.0198];

const hourFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  timeZone: "America/Chicago",
});

function pinIcon(label: string, active: boolean, dark: boolean) {
  const background = active ? "#7C3AED" : dark ? "#1C1C21" : "#FFFFFF";
  const color = active ? "#FFFFFF" : dark ? "#F4F1EA" : "#141210";
  const border = active
    ? "rgba(124,58,237,0.40)"
    : dark
      ? "rgba(255,255,255,0.14)"
      : "rgba(16,12,8,0.10)";
  return L.divIcon({
    className: "geaux-pin",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:max-content;margin:0 auto;white-space:nowrap;background:${background};color:${color};border:1px solid ${border};border-radius:999px;padding:7px 11px;font:600 12px/1 Geist,-apple-system,system-ui,sans-serif;box-shadow:0 4px 14px rgba(16,12,8,0.18);">${label}</div>`,
    iconSize: [64, 32],
    iconAnchor: [32, 32],
  });
}

function FlyTo({ position }: { position: LatLngTuple | null }) {
  const map = useMap();
  useEffect(() => {
    if (!position) return;
    map.flyTo(position, Math.max(map.getZoom(), 13), { duration: 0.6 });
  }, [position, map]);
  return null;
}

export default function MapView({
  events,
  selectedId,
  onSelect,
}: {
  events: EventRecord[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const { resolvedTheme: resolved } = useTheme();
  const dark = resolved === "dark";
  const [tileStatus, setTileStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const selected = events.find((event) => event.id === selectedId);

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={CENTER}
        zoom={12}
        zoomControl={false}
        style={{
          height: "100%",
          width: "100%",
          background: dark ? "#202126" : "#e6e3db",
        }}
        className="z-0"
      >
        <TileLayer
          key={dark ? "dark" : "light"}
          url={`https://{s}.basemaps.cartocdn.com/${dark ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png`}
          subdomains={["a", "b", "c", "d"]}
          attribution="&copy; OpenStreetMap &copy; CARTO"
          eventHandlers={{
            tileload: () => setTileStatus("ready"),
            tileerror: () =>
              setTileStatus((current) =>
                current === "ready" ? "ready" : "error",
              ),
          }}
        />
        {events.map((event) => {
          if (
            !Number.isFinite(event.latitude) ||
            !Number.isFinite(event.longitude)
          )
            return null;
          return (
            <Marker
              key={event.id}
              position={[event.latitude, event.longitude]}
              icon={pinIcon(
                hourFmt.format(new Date(event.start_time)),
                selectedId === event.id,
                dark,
              )}
              eventHandlers={{ click: () => onSelect(event.id) }}
            />
          );
        })}
        <FlyTo
          position={selected ? [selected.latitude, selected.longitude] : null}
        />
      </MapContainer>
      {tileStatus === "error" && (
        <p
          role="status"
          className="pointer-events-none absolute left-1/2 top-[150px] z-10 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-border bg-card px-3 py-2 text-center text-[11px] text-muted-foreground"
        >
          Map tiles unavailable. Event pins are still shown.
        </p>
      )}
    </div>
  );
}
