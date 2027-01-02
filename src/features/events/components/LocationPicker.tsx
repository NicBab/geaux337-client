"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/DropdownMenu";
import { CITIES } from "../event-categories";
import { cn } from "@/lib/class-names";
import { Check, ChevronDown, MapPin } from "lucide-react";

export default function LocationPicker({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const label = value ? `${value}, LA` : "All of Acadiana";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex min-w-0 items-center gap-1.5 rounded-full px-1 py-1 text-[12px] font-medium text-foreground/70 transition-colors hover:bg-foreground/[0.05] active:bg-foreground/[0.07] min-[360px]:px-2 min-[360px]:text-[13px]"
        >
          <MapPin
            className="h-[14px] w-[14px] shrink-0 text-brand"
            strokeWidth={2.2}
          />
          <span className="min-w-0 max-w-[150px] truncate">{label}</span>
          <ChevronDown
            className="h-3.5 w-3.5 shrink-0 text-foreground/35"
            strokeWidth={2.4}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-56 rounded-2xl border-border p-1.5"
      >
        <DropdownMenuLabel className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Location
        </DropdownMenuLabel>
        <DropdownMenuItem
          onSelect={() => onChange(null)}
          className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[14px]"
        >
          <span>All of Acadiana</span>
          {!value ? (
            <Check className="h-4 w-4 text-brand" strokeWidth={2.4} />
          ) : null}
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1 bg-border" />
        {CITIES.map((city) => (
          <DropdownMenuItem
            key={city.id}
            onSelect={() => onChange(city.id)}
            className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[14px]"
          >
            <span className={cn(value === city.id && "font-medium")}>
              {city.label}
            </span>
            {value === city.id ? (
              <Check className="h-4 w-4 text-brand" strokeWidth={2.4} />
            ) : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
