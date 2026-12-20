"use client";
import type { CategoryFilter } from "../events.types";
import { CATEGORIES, BRAND_STYLE, categoryStyle } from "../event-categories";
import { cn } from "@/lib/class-names";

const TABS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All" },
  ...CATEGORIES.map(({ id, label }) => ({ id, label })),
];

export default function CategoryTabs({
  value,
  onSelect,
}: {
  value: CategoryFilter;
  onSelect: (value: CategoryFilter) => void;
}) {
  return (
    <div className="-mx-5 flex gap-[22px] overflow-x-auto border-b border-border/70 px-5 no-scrollbar">
      {TABS.map((tab) => {
        const active = value === tab.id;
        const style = tab.id === "all" ? BRAND_STYLE : categoryStyle(tab.id);
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.id)}
            aria-pressed={active}
            className={cn(
              "relative shrink-0 pb-2.5 pt-1 text-[14px] font-medium transition-colors",
              active
                ? style.text
                : "text-muted-foreground hover:text-foreground/80",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "absolute inset-x-0 -bottom-px h-[2px] rounded-full transition-opacity duration-200",
                style.bg,
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
