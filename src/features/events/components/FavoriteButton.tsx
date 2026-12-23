"use client";
import { useEventCatalog } from "../hooks/useEventCatalog";
import { useRouter } from "next/navigation";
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
  const { saved } = useEventCatalog();
  const router = useRouter();
  const disabled =
    saved.pending ||
    saved.status === "loading" ||
    saved.status === "unconfigured";
  const actionLabel =
    saved.status === "guest"
      ? "Sign in to save " + (label ?? "event")
      : saved.status === "unconfigured"
        ? "Sign-in unavailable"
        : saved.status === "loading"
          ? "Loading saved events"
          : saved.status === "error"
            ? "Retry loading saved events"
            : active
              ? `Remove ${label ?? "event"} from saved`
              : `Save ${label ?? "event"}`;
  function handleClick() {
    if (saved.status === "guest") router.push("/login");
    else if (saved.status === "error") saved.retry();
    else if (saved.status === "ready") onClick();
  }
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      title={actionLabel}
      aria-pressed={active}
      aria-label={actionLabel}
      className={cn(
        "z-10 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90 disabled:cursor-not-allowed disabled:opacity-55",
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
