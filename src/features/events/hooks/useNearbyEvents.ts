"use client";
import { useRef, useState } from "react";
import type { MappedEventRecord } from "../events.types";

type Position = { latitude: number; longitude: number };
const radiusMiles = 25;
function distanceMiles(a: Position, b: Position) {
  const radians = Math.PI / 180;
  const dLat = (b.latitude - a.latitude) * radians;
  const dLon = (b.longitude - a.longitude) * radians;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.latitude * radians) *
      Math.cos(b.latitude * radians) *
      Math.sin(dLon / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}
export function useNearbyEvents(events: MappedEventRecord[]) {
  const [position, setPosition] = useState<Position | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );
  const generation = useRef(0);
  function locate() {
    if (!navigator.geolocation) {
      setStatus("error");
      return;
    }
    const request = ++generation.current;
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (request !== generation.current) return;
        setPosition({ latitude: coords.latitude, longitude: coords.longitude });
        setStatus("ready");
      },
      () => {
        if (request === generation.current) {
          setPosition(null);
          setStatus("error");
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  }
  function clear() {
    generation.current++;
    setPosition(null);
    setStatus("idle");
  }
  return {
    position,
    status,
    locate,
    clear,
    radiusMiles,
    events: position
      ? events.filter((event) => distanceMiles(position, event) <= radiusMiles)
      : events,
  };
}
