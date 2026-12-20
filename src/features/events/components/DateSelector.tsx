"use client";
import { Calendar } from "@/components/ui/Calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/Popover";
import { CalendarDays, ChevronDown } from "lucide-react";
import { useState } from "react";
import { chicagoDay } from "@/lib/dates";

export default function DateSelector({
  label,
  selected,
  onSelectDate,
}: {
  label: string;
  selected: Date;
  onSelectDate: (date: Date) => void;
}) {
  const [open, setOpen] = useState(false);
  const day = chicagoDay();
  const today = new Date(day.getFullYear(), day.getMonth(), day.getDate());
  const calendarDate = new Date(
    selected.getFullYear(),
    selected.getMonth(),
    selected.getDate(),
  );
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex h-11 items-center gap-2 rounded-full border border-border bg-card pl-3.5 pr-3 text-foreground shadow-[0_1px_2px_rgba(16,12,8,0.04)] transition-colors hover:border-brand/40 active:bg-muted"
        >
          <CalendarDays
            className="h-[17px] w-[17px] text-brand"
            strokeWidth={2.1}
          />
          <span className="text-[14px] font-semibold tracking-[-0.01em]">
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
        className="w-auto rounded-[26px] border-border p-2 shadow-[0_18px_50px_-12px_rgba(16,12,8,0.28)]"
      >
        <Calendar
          selected={calendarDate}
          today={today}
          onSelect={(date) => {
            onSelectDate(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
