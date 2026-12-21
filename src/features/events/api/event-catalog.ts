import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { addDays, format } from "date-fns";
import { TZDate } from "@date-fns/tz";
import { chicagoDay, EVENT_TIME_ZONE } from "@/lib/dates";
import type { EventCatalog, EventRecord } from "../events.types";

function isFixture(value: unknown): value is Omit<
  EventRecord,
  "start_time" | "end_time" | "promotion"
> & {
  dayOffset: number;
  hour: number;
  duration: number;
  image_file?: string;
  previewPromotion?: "category" | "homepage";
} {
  if (typeof value !== "object" || value === null) return false;
  const row = value as Record<string, unknown>;
  return (
    ["id", "title", "description", "venue_name", "city", "address"].every(
      (key) => typeof row[key] === "string",
    ) &&
    typeof row.category === "string" &&
    [
      "music",
      "food",
      "festivals",
      "family",
      "sports",
      "arts",
      "nightlife",
    ].includes(row.category) &&
    (row.max_per_order === undefined ||
      (typeof row.max_per_order === "number" &&
        Number.isSafeInteger(row.max_per_order) &&
        row.max_per_order >= 1 &&
        row.max_per_order <= 100)) &&
    (row.website_url === undefined || typeof row.website_url === "string") &&
    (row.previewPromotion === undefined ||
      row.previewPromotion === "category" ||
      row.previewPromotion === "homepage") &&
    (row.image_file === undefined ||
      (typeof row.image_file === "string" &&
        /^preview-[a-z-]+\.jpg$/.test(row.image_file))) &&
    ["dayOffset", "hour", "duration", "price", "latitude", "longitude"].every(
      (key) => typeof row[key] === "number" && Number.isFinite(row[key]),
    )
  );
}

export async function getEventCatalog(): Promise<EventCatalog> {
  const generatedAt = Date.now();
  // Never read or serve development fixtures in production.
  if (process.env.NODE_ENV !== "development")
    return { generatedAt, events: [], preview: false, unavailable: true };
  try {
    const fixturePath = path.join(
      process.cwd(),
      "dev",
      "fixtures",
      "events.json",
    );
    const rows: unknown = JSON.parse(await readFile(fixturePath, "utf8"));
    if (!Array.isArray(rows) || !rows.every(isFixture))
      throw new Error("Invalid development catalog");
    const now = new TZDate(generatedAt, EVENT_TIME_ZONE);
    const previewDay = addDays(chicagoDay(now), now.getHours() < 3 ? -1 : 0);
    const events = (
      await Promise.all(
        rows.map(
          async ({
            dayOffset,
            hour,
            duration,
            image_file,
            previewPromotion,
            ...event
          }) => {
            const start = new TZDate(
              addDays(previewDay, dayOffset).getTime(),
              EVENT_TIME_ZONE,
            );
            start.setHours(hour, 0, 0, 0);
            const image = image_file
              ? await readFile(
                  path.join(
                    process.cwd(),
                    "dev",
                    "fixtures",
                    "images",
                    image_file,
                  ),
                )
              : null;
            const end = new Date(start.getTime() + duration * 3600000);
            return {
              ...event,
              promotion: previewPromotion
                ? {
                    placement: previewPromotion,
                    startsAt: new Date(
                      end.getTime() - 24 * 3600000,
                    ).toISOString(),
                    endsAt: end.toISOString(),
                  }
                : undefined,
              id: `${event.id}-${format(start, "yyyy-MM-dd")}`,
              image_url: image
                ? `data:image/jpeg;base64,${image.toString("base64")}`
                : event.image_url,
              start_time: start.toISOString(),
              end_time: end.toISOString(),
            };
          },
        ),
      )
    ).sort((a, b) => a.start_time.localeCompare(b.start_time));
    return { events, generatedAt, preview: true, unavailable: false };
  } catch {
    return { generatedAt, events: [], preview: true, unavailable: true };
  }
}
