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
      role="group"
      aria-label="Filter by day or time"
      className={cn(
        "flex w-fit max-w-full items-center gap-0 rounded-full border border-border bg-card p-0.5 min-[360px]:gap-1",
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
              "h-8 shrink-0 whitespace-nowrap rounded-full px-1.5 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 min-[360px]:px-2.5 min-[360px]:text-xs",
              active
                ? "bg-primary/15 text-primary hover:bg-primary/20"
                : "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
