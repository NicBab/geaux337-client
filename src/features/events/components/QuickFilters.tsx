"use client";
import type { QuickFilter } from "../events.types";
const QUICK_FILTERS: { id: QuickFilter; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "tonight", label: "Tonight" },
  { id: "tomorrow", label: "Tomorrow" },
  { id: "weekend", label: "This Weekend" },
];
import { cn } from "@/lib/class-names";

export default function QuickFilters({
  value,
  onSelect,
  className,
}: {
  value: QuickFilter;
  onSelect: (value: QuickFilter) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "-mx-5 flex gap-2 overflow-x-auto px-5 no-scrollbar",
        className,
      )}
    >
      {QUICK_FILTERS.map((filter) => {
        const active = value === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onSelect(active ? "all" : filter.id)}
            aria-pressed={active}
            className={cn(
              "h-9 shrink-0 rounded-full px-4 text-[13px] font-medium transition-all duration-200",
              active
                ? "bg-primary text-primary-foreground shadow-[0_2px_10px_-3px_hsl(var(--primary)/0.7)]"
                : "border border-border bg-card text-foreground/70 hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
