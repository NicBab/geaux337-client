import { TZDate } from "@date-fns/tz";
import { addDays, startOfDay } from "date-fns";

export const EVENT_TIME_ZONE = "America/Chicago";
type DateValue = Date | string | number;
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: EVENT_TIME_ZONE });
const timeFmt = format({ hour: "numeric", minute: "2-digit" });
const monthDayFmt = format({ month: "short", day: "numeric" });
const shortDayFmt = format({
  weekday: "short",
  month: "short",
  day: "numeric",
});
const longDayFmt = format({ weekday: "long", month: "long", day: "numeric" });
const weekdayFmt = format({ weekday: "long" });
export const chicagoDay = (value: DateValue = new Date()) =>
  startOfDay(new TZDate(new Date(value).getTime(), EVENT_TIME_ZONE));
export function rangeForQuick(quick: string, now = new Date()) {
  const today = chicagoDay(now);
  if (quick === "all" || quick === "")
    return { start: today, end: addDays(today, 14) };
  if (quick === "tonight") {
    const start = new TZDate(today.getTime(), EVENT_TIME_ZONE);
    start.setHours(17, 0, 0, 0);
    return { start, end: addDays(today, 1) };
  }
  if (quick === "tomorrow")
    return { start: addDays(today, 1), end: addDays(today, 2) };
  if (quick === "weekend") {
    const dow = today.getDay();
    const friday = addDays(today, dow === 6 ? -1 : dow === 0 ? -2 : 5 - dow);
    return { start: friday, end: addDays(friday, 3) };
  }
  return { start: today, end: addDays(today, 1) };
}
export function rangeForDate(date: Date, lastDate = date) {
  // Calendar input represents the chosen civil date, not an instant.
  const start = new TZDate(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    EVENT_TIME_ZONE,
  );
  const last = new TZDate(
    lastDate.getFullYear(),
    lastDate.getMonth(),
    lastDate.getDate(),
    EVENT_TIME_ZONE,
  );
  return { start, end: addDays(last, 1) };
}
export const formatTime = (value: DateValue) => timeFmt.format(new Date(value));
export const formatMonthDay = (value: DateValue) =>
  monthDayFmt.format(new Date(value));
export const formatShortDay = (value: DateValue) =>
  shortDayFmt.format(new Date(value));
export const formatLongDay = (value: DateValue) =>
  longDayFmt.format(new Date(value));
export const formatWeekday = (value: DateValue) =>
  weekdayFmt.format(new Date(value));
export function dateButtonLabel(quick: string, rangeStart: Date, end?: Date) {
  if (quick === "all" || quick === "") return "Choose a date";
  if (
    quick === "custom" &&
    end &&
    rangeStart.getTime() !== addDays(end, -1).getTime()
  )
    return `${formatMonthDay(rangeStart)} – ${formatMonthDay(addDays(end, -1))}`;
  if (quick === "weekend") return "This weekend";
  if (quick === "today") return `Today, ${formatMonthDay(rangeStart)}`;
  if (quick === "tonight") return `Tonight, ${formatMonthDay(rangeStart)}`;
  if (quick === "tomorrow") return `Tomorrow, ${formatMonthDay(rangeStart)}`;
  return formatShortDay(rangeStart);
}
export function priceLabel(price: number | null) {
  if (price === null) return "Price TBD";
  return price <= 0
    ? "Free"
    : `$${Number.isInteger(price) ? price : price.toFixed(2)}`;
}
export function groupByDay<T extends { start_time: string }>(events: T[]) {
  const groups: { key: number; label: string; events: T[] }[] = [];
  for (const event of events) {
    const key = chicagoDay(event.start_time).getTime();
    const last = groups.at(-1);
    if (last?.key === key) last.events.push(event);
    else
      groups.push({
        key,
        label: formatLongDay(event.start_time),
        events: [event],
      });
  }
  return groups;
}

type EventSchedule = {
  start_time: string;
  end_time?: string;
  archiveAt?: string;
  status?: "published" | "passed";
};
export type EventPhase = "upcoming" | "passed" | "archived";


export function eventPhase(event: EventSchedule, now: number): EventPhase {
  const end = new Date(event.end_time || event.start_time).getTime();

  if (!Number.isFinite(end) || now < end) return "upcoming";

  const archiveAt = end + 2 * 60 * 60 * 1000;

  return now >= archiveAt ? "archived" : "passed";
}

// export function eventPhase(event: EventSchedule, now: number): EventPhase {
//   const end = new Date(event.end_time || event.start_time).getTime();
//   if (event.archiveAt && Date.parse(event.archiveAt) <= now) return "archived";
//   if (!Number.isFinite(end) || (now < end && event.status !== "passed"))
//     return "upcoming";
//   if (event.archiveAt) return "passed";
//   const localEnd = new TZDate(end, EVENT_TIME_ZONE);
//   const archiveAt = new TZDate(
//     localEnd.getFullYear(),
//     localEnd.getMonth(),
//     localEnd.getDate() + 1,
//     3,
//     0,
//     0,
//     0,
//     EVENT_TIME_ZONE,
//   ).getTime();
//   return now >= archiveAt ? "archived" : "passed";
// }

type ScheduledEvent = {
  start_time: string;
  end_time?: string;
  schedule?: { startsAt: string; endsAt: string }[];
};
export function scheduleOverlaps(
  event: ScheduledEvent,
  range: { start: Date; end: Date },
) {
  const slots = event.schedule?.length
    ? event.schedule
    : [
        {
          startsAt: event.start_time,
          endsAt: event.end_time ?? event.start_time,
        },
      ];
  return slots.some((slot) => {
    const start = Date.parse(slot.startsAt);
    const end = Date.parse(slot.endsAt);
    return (
      start < range.end.getTime() &&
      (start >= range.start.getTime() || end > range.start.getTime())
    );
  });
}
export function scheduleHasMultipleDays(event: ScheduledEvent) {
  const slots = event.schedule;
  return (
    !!slots &&
    slots.length > 1 &&
    chicagoDay(slots[0]!.startsAt).getTime() !==
      chicagoDay(slots.at(-1)!.startsAt).getTime()
  );
}
export function scheduleDateLabel(event: ScheduledEvent) {
  return scheduleHasMultipleDays(event)
    ? formatShortDay(event.schedule![0]!.startsAt) +
        " – " +
        formatShortDay(event.schedule!.at(-1)!.startsAt)
    : formatShortDay(event.start_time);
}
export function scheduleTimeLabel(event: ScheduledEvent) {
  const slots = event.schedule;
  if (!slots || slots.length < 2) return formatTime(event.start_time);
  if (slots.length > 2) return slots.length + " showtimes";
  return slots.map((slot) => formatTime(slot.startsAt)).join(" · ");
}
export function scheduleListingDateLabel(event: ScheduledEvent) {
  return scheduleHasMultipleDays(event)
    ? formatMonthDay(event.schedule![0]!.startsAt) +
        " – " +
        formatMonthDay(event.schedule!.at(-1)!.startsAt)
    : formatMonthDay(event.start_time);
}

export function scheduleListingLabel(event: ScheduledEvent) {
  return scheduleHasMultipleDays(event)
    ? scheduleDateLabel(event)
    : scheduleTimeLabel(event);
}

// Display-only live status: preserve the existing phase and archive rules.
export function eventIsHappeningNow(
  event: EventSchedule & ScheduledEvent,
  now: number,
) {
  if (eventPhase(event, now) !== "upcoming") return false;
  const slots = event.schedule?.length
    ? event.schedule
    : [
        {
          startsAt: event.start_time,
          endsAt: event.end_time ?? event.start_time,
        },
      ];
  return slots.some(
    (slot) => Date.parse(slot.startsAt) <= now && now < Date.parse(slot.endsAt),
  );
}

// Display status follows the next actual showtime, not the event's overall date range.
export type EventDisplayStatus =
  "passed" | "now" | "soon" | "today" | "tonight" | "tomorrow";

export function eventDisplayStatus(
  event: EventSchedule & ScheduledEvent,
  now: number,
): EventDisplayStatus | null {
  const phase = eventPhase(event, now);
  if (phase === "passed") return "passed";
  if (phase !== "upcoming") return null;
  if (eventIsHappeningNow(event, now)) return "now";

  const starts = event.schedule?.length
    ? event.schedule.map((slot) => Date.parse(slot.startsAt))
    : [Date.parse(event.start_time)];
  const nextStart = Math.min(...starts.filter((start) => start > now));
  if (!Number.isFinite(nextStart)) return null;
  if (nextStart - now <= 2 * 60 * 60 * 1000) return "soon";

  const tonight = rangeForQuick("tonight", new Date(now));
  if (nextStart < tonight.end.getTime()) {
    return nextStart < tonight.start.getTime() ? "today" : "tonight";
  }

  const tomorrow = rangeForQuick("tomorrow", new Date(now));
  if (
    nextStart >= tomorrow.start.getTime() &&
    nextStart < tomorrow.end.getTime()
  ) {
    return "tomorrow";
  }
  return null;
}
