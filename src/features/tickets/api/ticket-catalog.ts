import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { addDays } from "date-fns";
import { TZDate } from "@date-fns/tz";
import { chicagoDay, EVENT_TIME_ZONE } from "@/lib/dates";
import type {
  TicketCatalog,
  TicketOrder,
  TicketStatus,
} from "../tickets.types";

type Fixture = Omit<
  TicketOrder,
  "startsAt" | "endsAt" | "imageUrl" | "tickets"
> & {
  dayOffset: number;
  hour: number;
  duration: number;
  imageFile: string;
  tickets: { code: string; status: TicketStatus; qrFile?: string }[];
};
function isFixture(value: unknown): value is Fixture {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    ["id", "eventTitle", "venue", "city"].every(
      (key) => typeof row[key] === "string",
    ) &&
    ["dayOffset", "hour", "duration", "paidCents"].every(
      (key) => typeof row[key] === "number" && Number.isFinite(row[key]),
    ) &&
    typeof row.imageFile === "string" &&
    /^preview-[a-z-]+\.jpg$/.test(row.imageFile) &&
    Array.isArray(row.tickets) &&
    row.tickets.length > 0 &&
    row.tickets.every((ticket: unknown) => {
      if (!ticket || typeof ticket !== "object") return false;
      const entry = ticket as Record<string, unknown>;
      return (
        typeof entry.code === "string" &&
        /^GEAUX-PREVIEW-[A-Z0-9]+$/.test(entry.code) &&
        (entry.status === "valid" ||
          entry.status === "used" ||
          entry.status === "refunded") &&
        (entry.qrFile === undefined ||
          (typeof entry.qrFile === "string" &&
            /^preview-ticket-[a-z0-9]+\.png$/.test(entry.qrFile)))
      );
    })
  );
}
export async function getTicketCatalog(): Promise<TicketCatalog> {
  const generatedAt = Date.now();
  if (process.env.NODE_ENV !== "development")
    return { orders: [], generatedAt, preview: false, unavailable: true };
  try {
    const folder = path.join(process.cwd(), "dev", "fixtures");
    const source: unknown = JSON.parse(
      await readFile(path.join(folder, "tickets.json"), "utf8"),
    );
    if (!Array.isArray(source) || !source.every(isFixture))
      throw new Error("Invalid preview ticket catalog");
    const orders = await Promise.all(
      source.map(
        async ({ dayOffset, hour, duration, imageFile, tickets, ...order }) => {
          const startsAt = new TZDate(
            addDays(chicagoDay(generatedAt), dayOffset).getTime(),
            EVENT_TIME_ZONE,
          );
          startsAt.setHours(hour, 0, 0, 0);
          return {
            ...order,
            startsAt: startsAt.toISOString(),
            endsAt: new Date(
              startsAt.getTime() + duration * 3600000,
            ).toISOString(),
            imageUrl: `data:image/jpeg;base64,${(await readFile(path.join(folder, "images", imageFile))).toString("base64")}`,
            tickets: await Promise.all(
              tickets.map(async ({ qrFile, ...ticket }) => ({
                ...ticket,
                qrImage: qrFile
                  ? `data:image/png;base64,${(await readFile(path.join(folder, "images", qrFile))).toString("base64")}`
                  : undefined,
              })),
            ),
          };
        },
      ),
    );
    return { orders, generatedAt, preview: true, unavailable: false };
  } catch {
    return { orders: [], generatedAt, preview: true, unavailable: true };
  }
}
