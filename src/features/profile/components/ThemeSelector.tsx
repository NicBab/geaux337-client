"use client";
import { useSyncExternalStore } from "react";
const subscribe = () => () => {};
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  readAccent,
  setAccent,
  subscribeAccent,
  type Accent,
} from "@/lib/accent-preference";
import { cn } from "@/lib/class-names";

const OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

const ACCENTS: { id: Accent; label: string; swatch: string }[] = [
  {
    id: "geaux",
    label: "Geaux",
    swatch: "bg-gradient-to-br from-[#941617] to-[#f9c230]",
  },
  { id: "red", label: "Cajun red", swatch: "bg-[#941617]" },
  { id: "gold", label: "Gold", swatch: "bg-[#f9c230]" },
  { id: "teal", label: "Bayou teal", swatch: "bg-[#168b81]" },
];
export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const accent = useSyncExternalStore(
    subscribeAccent,
    readAccent,
    () => "geaux" as Accent,
  );
  return (
    <div className="space-y-4">
      <div className="flex gap-1 rounded-2xl border border-border bg-muted/70 p-1">
        {OPTIONS.map(({ id, label, icon: Icon }) => {
          const active = (mounted ? theme : "system") === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              aria-pressed={active}
              className={cn(
                "flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-[13px] font-medium transition-colors",
                active
                  ? "bg-card text-brand shadow-[0_1px_3px_rgba(16,12,8,0.10)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={2.1} />
              {label}
            </button>
          );
        })}
      </div>
      <div>
        <p className="px-1 pb-2 text-xs font-semibold text-muted-foreground">
          Accent color
        </p>
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label="Accent color"
        >
          {ACCENTS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={accent === option.id}
              onClick={() => setAccent(option.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium",
                accent === option.id
                  ? "border-brand bg-brand-soft text-brand"
                  : "border-border bg-card text-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-5 shrink-0 rounded-full border border-border",
                  option.swatch,
                )}
              />
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
