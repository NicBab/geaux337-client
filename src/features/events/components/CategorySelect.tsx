"use client";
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
    <select
      aria-label="Filter by category"
      value={value}
      onChange={(e) => onSelect(e.target.value)}
      className="h-10 w-full rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground"
    >
      <option value="all">All categories</option>
      {categories.map((c) => (
        <option key={c.id} value={c.id}>
          {c.label}
        </option>
      ))}
    </select>
  );
}
