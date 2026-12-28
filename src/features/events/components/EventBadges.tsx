import { eventIsHappeningNow, eventPhase, priceLabel } from "@/lib/dates";
import type { EventRecord } from "../events.types";

const pill =
  "inline-flex w-fit max-w-full items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold normal-case tracking-normal";

export function EventStatusBadge({
  event,
  now,
}: {
  event: EventRecord;
  now: number;
}) {
  if (eventPhase(event, now) === "passed") {
    return (
      <span className={`${pill} bg-red-500/10 text-red-700 dark:text-red-300`}>
        Passed
      </span>
    );
  }
  if (!eventIsHappeningNow(event, now)) return null;
  return (
    <span
      className={`${pill} bg-amber-500/15 text-amber-800 dark:text-amber-300`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-amber-500 motion-safe:animate-pulse"
      />
      Happening Now
    </span>
  );
}

export function EventAdmissionBadges({ event }: { event: EventRecord }) {
  const ticketed =
    event.ticket_mode === "external" || event.ticket_mode === "native";
  const free = event.price <= 0;
  return (
    <>
      <span
        className={`${pill} ${free ? "bg-bayou/10 text-bayou" : "bg-blue-500/10 text-blue-700 dark:text-blue-300"}`}
      >
        {free ? "Free" : priceLabel(event.price)}
      </span>
      {ticketed && (
        <span
          className={`${pill} bg-purple-500/10 text-purple-700 dark:text-purple-300`}
        >
          Tickets
        </span>
      )}
    </>
  );
}
