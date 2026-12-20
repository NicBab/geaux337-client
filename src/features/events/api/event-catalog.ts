import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { addDays } from "date-fns";
import { TZDate } from "@date-fns/tz";
import { chicagoDay, EVENT_TIME_ZONE } from "@/lib/dates";
import type { EventCatalog, EventRecord } from "../events.types";

function isFixture(value: unknown): value is Omit<
  EventRecord,
  "start_time" | "end_time"
> & {
  dayOffset: number;
  hour: number;
  duration: number;
  image_file?: string;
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
    (row.image_file === undefined ||
      (typeof row.image_file === "string" &&
        /^preview-[a-z-]+\.jpg$/.test(row.image_file))) &&
    ["dayOffset", "hour", "duration", "price", "latitude", "longitude"].every(
      (key) => typeof row[key] === "number" && Number.isFinite(row[key]),
    )
  );
}

export async function getEventCatalog(): Promise<EventCatalog> {
  // Never read or serve development fixtures in production.
  if (process.env.NODE_ENV !== "development")
    return { events: [], preview: false, unavailable: true };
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
    const events = (
      await Promise.all(
        rows.map(
          async ({ dayOffset, hour, duration, image_file, ...event }) => {
            const start = new TZDate(
              addDays(chicagoDay(), dayOffset).getTime(),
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
            return {
              ...event,
              image_url: image
                ? `data:image/jpeg;base64,${image.toString("base64")}`
                : event.image_url,
              start_time: start.toISOString(),
              end_time: new Date(
                start.getTime() + duration * 3600000,
              ).toISOString(),
            };
          },
        ),
      )
    ).sort((a, b) => a.start_time.localeCompare(b.start_time));
    return { events, preview: true, unavailable: false };
  } catch {
    return { events: [], preview: true, unavailable: true };
  }
}
