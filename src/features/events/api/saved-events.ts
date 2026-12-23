import { apiUrl } from "@/config/auth";
import type { PublicEvent } from "../events.types";
import { mapPublicEvent, publicEventIdPattern } from "./event-record";

const endpoint = apiUrl.replace(/\/+$/, "") + "/api/v1/events";

async function request<T>(
  token: string | null,
  path: string,
  method = "GET",
): Promise<T> {
  if (!token) throw new Error("Please sign in again.");
  const response = await fetch(endpoint + path, {
    method,
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Unable to update saved events.",
    );
  }
  return response.json() as Promise<T>;
}

export async function listSavedEvents(token: string | null) {
  const result = await request<{ events: PublicEvent[] }>(token, "/saved");
  if (!Array.isArray(result.events))
    throw new Error("Invalid saved events response.");
  return result.events.map(mapPublicEvent);
}

export async function saveEvent(token: string | null, id: string) {
  if (!publicEventIdPattern.test(id)) throw new Error("Invalid event.");
  const result = await request<{ event: PublicEvent }>(
    token,
    "/" + encodeURIComponent(id) + "/save",
    "POST",
  );
  const event = mapPublicEvent(result.event);
  if (event.id.toLowerCase() !== id.toLowerCase())
    throw new Error("Invalid saved event response.");
  return event;
}

export async function unsaveEvent(token: string | null, id: string) {
  if (!publicEventIdPattern.test(id)) throw new Error("Invalid event.");
  const result = await request<{ eventId: string; saved: false }>(
    token,
    "/" + encodeURIComponent(id) + "/unsave",
    "POST",
  );
  if (result.eventId !== id.toLowerCase() || result.saved !== false)
    throw new Error("Invalid saved event response.");
}
