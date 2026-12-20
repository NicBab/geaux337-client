"use client";
import Link from "next/link";
import { Map as MapIcon, Rows3 } from "lucide-react";
import { cn } from "@/lib/class-names";

export default function ViewToggle({ current }: { current: "list" | "map" }) {
  return (
    <div className="flex items-center rounded-full border border-border bg-card p-0.5 shadow-[0_1px_2px_rgba(16,12,8,0.04)]">
      <Link
        href="/"
        aria-label="List view"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
          current === "list"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Rows3 className="h-[17px] w-[17px]" strokeWidth={2.2} />
      </Link>
      <Link
        href="/map"
        aria-label="Map view"
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-full transition-colors",
          current === "map"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <MapIcon className="h-[17px] w-[17px]" strokeWidth={2.2} />
      </Link>
    </div>
  );
}
