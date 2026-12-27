"use client";
import type { CategoryFilter, CategoryOption } from "../events.types";
import { Check } from "lucide-react";
import { categoryPillColor } from "../event-categories";
import { cn } from "@/lib/class-names";

export default function CategoryTabs({
  categories,
  value,
  onSelect,
}: {
  categories: CategoryOption[];
  value: CategoryFilter;
  onSelect: (value: CategoryFilter) => void;
}) {
  const tabs = [{ id: "all", label: "All" }, ...categories];
  return (
    <div
      role="group"
      aria-label="Event categories"
      className="-mx-5 flex gap-3 overflow-x-auto border-b border-border/70 px-5 pt-3 pb-3 no-scrollbar"
    >
      {tabs.map((tab) => {
        const active = value === tab.id;
        const colors = categoryPillColor(tab.id);
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelect(tab.id)}
            aria-pressed={active}
            style={{
              backgroundColor: active ? colors.selected : colors.fill,
              color: active ? "#ffffff" : "#000000",
              boxShadow: active
                ? `0 0 0 2px ${colors.fill}, 0 3px 10px ${colors.fill}66`
                : "none",
            }}
            className={cn(
              "inline-flex h-9 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-4 text-[13px] font-semibold transition-[background-color,color,scale,translate,box-shadow] duration-200 ease-out motion-safe:active:scale-90 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground",
              active && "motion-safe:-translate-y-0.5 motion-safe:scale-105",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "inline-flex shrink-0 items-center overflow-hidden transition-[width,margin,opacity] duration-200 motion-reduce:transition-none",
                active ? "mr-1.5 w-4 opacity-100" : "w-0 opacity-0",
              )}
            >
              <Check className="size-4 shrink-0" strokeWidth={3} />
            </span>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
