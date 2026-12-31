import { eventDisplayStatus, priceLabel } from "@/lib/dates";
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
  const status = eventDisplayStatus(event, now);
  if (status === "passed") {
    return (
      <span className={`${pill} bg-red-500/10 text-red-700 dark:text-red-300`}>
        Passed
      </span>
    );
  }
  if (status === "today") {
    return (
      <span className={`${pill} bg-sky-500/10 text-sky-800 dark:text-sky-300`}>
        Today
      </span>
    );
  }
  if (status === "tonight") {
    return (
      <span
        className={`${pill} bg-violet-500/10 text-violet-800 dark:text-violet-300`}
      >
        Tonight
      </span>
    );
  }
  if (status === "tomorrow") {
    return (
      <span
        className={`${pill} bg-blue-500/10 text-blue-700 dark:text-blue-300`}
      >
        Tomorrow
      </span>
    );
  }
  if (status === "soon") {
    return (
      <span
        className={`${pill} bg-amber-500/15 text-amber-800 dark:text-amber-300`}
      >
        Happening Soon
      </span>
    );
  }
  if (status !== "now") return null;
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
  const free = event.price === 0;
  const atDoor = event.ticket_mode === "at_door";
  const unknown = event.ticket_mode === "unknown";
  const label = atDoor
    ? event.price === null
      ? "Pay at door"
      : priceLabel(event.price) + " at door"
    : unknown && event.price !== null
      ? priceLabel(event.price) + " · Details TBD"
      : priceLabel(event.price);
  return (
    <>
      <span
        className={`${pill} ${free ? "bg-bayou/10 text-bayou" : event.price === null && !atDoor ? "bg-muted text-muted-foreground" : "bg-blue-500/10 text-blue-700 dark:text-blue-300"}`}
      >
        {label}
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
