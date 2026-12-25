import "server-only";
import { apiUrl } from "@/config/auth";
import { mapPublicEvent, publicEventIdPattern } from "./event-record";
import type {
  CategoryOption,
  EventCatalog,
  EventRecord,
  PublicEvent,
  PublicEventPage,
  PublicEventDetail,
} from "../events.types";

const endpoint = apiUrl.replace(/\/+$/, "") + "/api/v1/events";
const pageSize = 100;
export async function getEventCatalog(): Promise<EventCatalog> {
  const events = new Map<string, EventRecord>();
  try {
    // Share one deadline across pages. Never cache a publication/moderation result.
    const signal = AbortSignal.timeout(12000);
    const categoriesResponse = await fetch(endpoint + "/categories", {
      cache: "no-store",
      signal,
    });
    if (!categoriesResponse.ok) throw new Error("Categories unavailable");
    const { categories }: { categories: CategoryOption[] } =
      await categoriesResponse.json();
    if (
      !Array.isArray(categories) ||
      !categories.every(
        (c) =>
          typeof c.id === "string" &&
          /^[A-Z0-9]+(?:_[A-Z0-9]+)*$/.test(c.id) &&
          c.id !== "ALL" &&
          typeof c.label === "string",
      )
    )
      throw new Error("Invalid categories");
    for (let page = 1; ; page++) {
      const response = await fetch(
        endpoint +
          "?" +
          new URLSearchParams({
            page: String(page),
            pageSize: String(pageSize),
          }),
        { cache: "no-store", signal },
      );
      if (!response.ok) throw new Error("Event feed unavailable");
      const result: PublicEventPage = await response.json();
      if (
        !Array.isArray(result.events) ||
        !Number.isSafeInteger(result.total) ||
        result.total < 0 ||
        result.page !== page ||
        result.pageSize !== pageSize ||
        result.events.length > pageSize
      ) {
        throw new Error("Invalid event page");
      }
      for (const row of result.events) events.set(row.id, mapPublicEvent(row));
      if (page * pageSize >= result.total || result.events.length < pageSize)
        break;
    }
    return {
      generatedAt: Date.now(),
      categories: categories.map((c) => ({
        id: c.id.toLowerCase(),
        label: c.label,
      })),
      events: [...events.values()].sort(
        (a, b) =>
          a.start_time.localeCompare(b.start_time) || a.id.localeCompare(b.id),
      ),
      preview: false,
      unavailable: false,
    };
  } catch {
    // No preview fallback or stale catalog when the API fails.
    return {
      generatedAt: Date.now(),
      categories: [],
      events: [],
      preview: false,
      unavailable: true,
    };
  }
}

export async function getPublicEvent(id: string): Promise<PublicEventDetail> {
  if (!publicEventIdPattern.test(id)) return { status: "not-found" };
  try {
    const response = await fetch(endpoint + "/" + encodeURIComponent(id), {
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
    if (response.status === 404) return { status: "not-found" };
    if (!response.ok) throw new Error("Event unavailable");
    const result: { event: PublicEvent } = await response.json();
    const event = mapPublicEvent(result.event);
    if (event.id.toLowerCase() !== id.toLowerCase())
      throw new Error("Invalid event identity");
    return { status: "available", event };
  } catch {
    return { status: "unavailable" };
  }
}
