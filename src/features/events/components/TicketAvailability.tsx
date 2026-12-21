import type { EventRecord } from "../events.types";

export function TicketAvailability({
  event,
  className = "",
}: {
  event: EventRecord;
  className?: string;
}) {
  if (
    event.ticket_mode !== "native" ||
    event.remaining === undefined ||
    !Number.isSafeInteger(event.remaining) ||
    event.remaining < 0
  )
    return null;
  const low =
    event.remaining <= Math.max(3, Math.ceil((event.capacity ?? 0) * 0.2));
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${event.remaining === 0 ? "bg-muted text-muted-foreground" : low ? "bg-amber-500/15 text-amber-700 dark:text-amber-300" : "bg-bayou/10 text-bayou"} ${className}`}
    >
      {event.remaining === 0
        ? "Sold out"
        : `${low ? "Only " : ""}${event.remaining} ${event.remaining === 1 ? "spot" : "spots"} left`}
    </span>
  );
}
