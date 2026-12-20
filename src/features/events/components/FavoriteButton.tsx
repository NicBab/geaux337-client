"use client";
import { Heart } from "lucide-react";
import { cn } from "@/lib/class-names";

export default function FavoriteButton({
  active,
  onClick,
  className,
  size = "md",
  label,
}: {
  active: boolean;
  onClick: () => void;
  className?: string;
  size?: "md" | "lg";
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={
        active
          ? `Remove ${label ?? "event"} from saved`
          : `Save ${label ?? "event"}`
      }
      className={cn(
        "z-10 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90",
        size === "md" ? "h-9 w-9" : "h-10 w-10",
        className,
      )}
    >
      <Heart
        className={cn(
          "transition-colors",
          size === "md" ? "h-[19px] w-[19px]" : "h-[21px] w-[21px]",
          active ? "fill-ember text-ember" : "text-muted-foreground",
        )}
        strokeWidth={active ? 2 : 1.9}
      />
    </button>
  );
}
