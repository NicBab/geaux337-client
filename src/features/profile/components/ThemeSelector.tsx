"use client";
import { useSyncExternalStore } from "react";
const subscribe = () => () => {};
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/class-names";

const OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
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
  );
}
