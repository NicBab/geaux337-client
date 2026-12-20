"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Map as MapIcon, Ticket, User } from "lucide-react";
import { cn } from "@/lib/class-names";

const ITEMS = [
  { to: "/", label: "Explore", icon: Compass },
  { to: "/map", label: "Map", icon: MapIcon },
  { to: "/saved", label: "Saved", icon: Heart },
  { to: "/tickets", label: "Tickets", icon: Ticket },
  { to: "/profile", label: "Profile", icon: User },
];

export default function BottomNav({ preview }: { preview: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[520px] -translate-x-1/2 border-t border-border/70 bg-background/92 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-xl">
      <div className={cn("grid h-16", preview ? "grid-cols-5" : "grid-cols-4")}>
        {ITEMS.filter((item) => preview || item.to !== "/tickets").map(
          ({ to, label, icon: Icon }) => {
            const active =
              to === "/" ? pathname === "/" : pathname.startsWith(to);
            return (
              <Link
                key={to}
                href={to}
                aria-current={active ? "page" : undefined}
                className="flex flex-col items-center justify-center gap-1 transition-colors"
              >
                <Icon
                  className={cn(
                    "h-[21px] w-[21px] transition-colors",
                    active ? "text-brand" : "text-muted-foreground",
                  )}
                  strokeWidth={active ? 2.3 : 1.9}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium tracking-[0.01em] transition-colors",
                    active ? "text-brand" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          },
        )}
      </div>
    </nav>
  );
}
