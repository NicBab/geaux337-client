"use client";
import { useState, type FormEvent } from "react";
import { format, isValid, parseISO } from "date-fns";
export function DateRangeFields({
  start,
  end,
  onApply,
}: {
  start?: Date;
  end?: Date;
  onApply: (start: Date, end: Date) => void;
}) {
  const [from, setFrom] = useState(start ? format(start, "yyyy-MM-dd") : "");
  const [to, setTo] = useState(end ? format(end, "yyyy-MM-dd") : "");
  const datesValid = Boolean(
    from &&
    to &&
    from <= to &&
    isValid(parseISO(from)) &&
    isValid(parseISO(to)),
  );
  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (datesValid) onApply(parseISO(from), parseISO(to));
  }
  return (
    <form onSubmit={apply} className="grid gap-3 p-3">
      <label className="grid gap-1 text-sm font-medium">
        From
        <input
          type="date"
          required
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="min-w-0 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
        />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        To
        <input
          type="date"
          required
          min={from || undefined}
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="min-w-0 w-full rounded-lg border border-border bg-card px-3 py-2 text-foreground"
        />
      </label>
      <button
        type="submit"
        disabled={!datesValid}
        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
      >
        Apply dates
      </button>
    </form>
  );
}
