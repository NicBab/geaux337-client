"use client";
import { ChevronDown } from "lucide-react";
import type { CategoryOption } from "../events.types";
export function CategorySelect({
  categories,
  value,
  onSelect,
}: {
  categories: CategoryOption[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label="Filter by category"
        value={value}
        onChange={(e) => onSelect(e.target.value)}
        className="h-11 w-full min-w-0 appearance-none truncate rounded-full border border-border bg-card py-0 pl-2.5 pr-7 text-[12px] font-semibold tracking-[-0.01em] text-foreground shadow-[0_1px_2px_rgba(16,12,8,0.04)] transition-colors hover:border-brand/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <option value="all">All categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        strokeWidth={2.4}
        className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/35"
      />
    </div>
  );
}
