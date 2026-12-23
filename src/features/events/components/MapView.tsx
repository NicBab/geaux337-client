"use client";
import type { MappedEventRecord } from "../events.types";
import type { LatLngTuple } from "leaflet";
import { useEffect, useState } from "react";
import { CircleMarker, MapContainer, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useTheme } from "next-themes";
import { MapMarkers } from "./MapMarkers";

const CENTER: LatLngTuple = [30.2241, -92.0198];
const mapKey = process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY;
function FlyTo({ position }: { position: LatLngTuple | null }) {
  const map = useMap();
  const latitude = position?.[0];
  const longitude = position?.[1];
  useEffect(() => {
    if (latitude === undefined || longitude === undefined) return;
    map.flyTo([latitude, longitude], Math.max(map.getZoom(), 13), {
      duration: 0.6,
    });
  }, [latitude, longitude, map]);
  return null;
}
type Props = {
  events: MappedEventRecord[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  position: { latitude: number; longitude: number } | null;
};
function ThemedMap({
  events,
  selectedId,
  onSelect,
  position,
  dark,
}: { dark: boolean } & Props) {
  const [tileStatus, setTileStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const selected = events.find((event) => event.id === selectedId);
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={CENTER}
        zoom={12}
        maxZoom={19}
        zoomControl={false}
        attributionControl={false}
        style={{
          height: "100%",
          width: "100%",
          background: dark ? "#202126" : "#e6e3db",
        }}
        className="z-0"
      >
        {mapKey && (
          <TileLayer
            url={`https://maps.geoapify.com/v1/tile/${dark ? "dark-matter" : "positron"}/{z}/{x}/{y}.png?apiKey=${encodeURIComponent(mapKey)}`}
            eventHandlers={{
              tileload: () => setTileStatus("ready"),
              tileerror: () =>
                setTileStatus((current) =>
                  current === "ready" ? "ready" : "error",
                ),
            }}
          />
        )}
        <MapMarkers
          events={events}
          selectedId={selectedId}
          onSelect={onSelect}
          dark={dark}
        />
        {position && (
          <CircleMarker
            center={[position.latitude, position.longitude]}
            radius={7}
            pathOptions={{
              color: "#ffffff",
              fillColor: "#2563eb",
              fillOpacity: 1,
              weight: 2,
            }}
          />
        )}
        <FlyTo
          position={
            selected
              ? [selected.latitude, selected.longitude]
              : position
                ? [position.latitude, position.longitude]
                : null
          }
        />
      </MapContainer>
      {(!mapKey || tileStatus === "error") && (
        <p
          role="status"
          className="pointer-events-none absolute left-1/2 top-[182px] z-10 w-max max-w-[90%] -translate-x-1/2 rounded-full border border-border bg-card px-3 py-2 text-center text-[11px] text-muted-foreground"
        >
          {!mapKey ? "Map key not configured." : "Map tiles unavailable."} Event
          pins and list remain available.
        </p>
      )}
    </div>
  );
}
export default function MapView(props: Props) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return <ThemedMap key={dark ? "dark" : "light"} {...props} dark={dark} />;
}
