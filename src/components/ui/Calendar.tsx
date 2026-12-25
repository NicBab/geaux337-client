"use client";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
export function Calendar({
  selected,
  onSelect,
  today,
}: {
  selected?: Date;
  onSelect: (date: Date) => void;
  today: Date;
}) {
  return (
    <DayPicker
      mode="single"
      required
      selected={selected}
      defaultMonth={selected ?? today}
      today={today}
      disabled={{ before: today }}
      onSelect={onSelect}
      autoFocus
      showOutsideDays
      className="p-1.5"
      classNames={{
        months: "relative flex flex-col",
        month: "space-y-2",
        month_caption: "flex h-9 items-center justify-center",
        caption_label: "text-[14px] font-semibold tracking-[-0.01em]",
        nav: "absolute inset-x-0 top-0 flex justify-between",
        button_previous:
          "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted disabled:opacity-30",
        button_next:
          "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted disabled:opacity-30",
        month_grid: "border-collapse",
        weekday:
          "w-9 pb-1 text-[11px] font-medium uppercase tracking-[0.06em] text-muted-foreground",
        day: "p-0 text-center",
        day_button:
          "h-9 w-9 rounded-full p-0 text-[13.5px] font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-default disabled:opacity-35",
        selected: "[&>button]:bg-primary [&>button]:text-primary-foreground",
        today: "[&>button]:font-semibold [&>button]:text-brand",
        outside: "opacity-40",
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
    />
  );
}
