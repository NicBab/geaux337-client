"use client";
import { Calendar } from "@/components/ui/Calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { CalendarDays, ChevronDown } from "lucide-react";
import { useState } from "react";
import { DateRangeFields } from "./DateRangeFields";
import { chicagoDay } from "@/lib/dates";

export default function DateSelector({
  label,
  selected,
  endDate,
  onClear,
  onSelectDate,
}: {
  label: string;
  selected?: Date;
  endDate?: Date;
  onClear: () => void;
  onSelectDate: (date: Date, end?: Date) => void;
}) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const day = chicagoDay();
  const today = new Date(day.getFullYear(), day.getMonth(), day.getDate());
  const calendarDate = selected
    ? new Date(selected.getFullYear(), selected.getMonth(), selected.getDate())
    : undefined;
  return (
    <Popover
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) setCustom(false);
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex min-w-0 h-11 items-center gap-2 rounded-full border border-border bg-card pl-3.5 pr-3 text-foreground shadow-[0_1px_2px_rgba(16,12,8,0.04)] transition-colors hover:border-brand/40 active:bg-muted"
        >
          <CalendarDays
            className="h-[17px] w-[17px] text-brand"
            strokeWidth={2.1}
          />
          <span className="truncate text-[14px] font-semibold tracking-[-0.01em]">
            {label}
          </span>
          <ChevronDown
            className="h-4 w-4 text-foreground/35"
            strokeWidth={2.4}
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="max-h-[var(--radix-popover-content-available-height)] overflow-y-auto w-auto rounded-[26px] border-border p-2 shadow-[0_18px_50px_-12px_rgba(16,12,8,0.28)]"
      >
        {custom ? (
          <DateRangeFields
            start={calendarDate}
            end={endDate ?? calendarDate}
            onApply={(start, end) => {
              onSelectDate(start, end);
              setOpen(false);
              setCustom(false);
            }}
          />
        ) : (
          <Calendar
            selected={calendarDate}
            today={today}
            onSelect={(date) => {
              onSelectDate(date);
              setOpen(false);
            }}
          />
        )}
        <div className="grid gap-1 border-t border-border p-2">
          <button
            type="button"
            className="rounded-full px-3 py-2 text-sm font-semibold text-brand hover:bg-muted"
            onClick={() => setCustom((v) => !v)}
          >
            {custom ? "Choose a single date" : "Custom date range"}
          </button>
          <button
            type="button"
            className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted"
            onClick={() => {
              onClear();
              setCustom(false);
              setOpen(false);
            }}
          >
            Clear date · Next 2 weeks
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
