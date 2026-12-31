"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import type { EventRecord } from "../events.types";
import { PromotedEventCard } from "./PromotedEventCard";

export function PromotedEventCarousel({
  events,
  savedIds,
  onToggleSaved,
}: {
  events: EventRecord[];
  savedIds: ReadonlySet<string>;
  onToggleSaved: (id: string) => void;
}) {
  const [paused, setPaused] = useState(false);
  const plugins = useMemo(
    () => [
      AutoScroll({
        active: !paused,
        speed: 0.65,
        startDelay: 2800,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
        breakpoints: {
          "(prefers-reduced-motion: reduce)": { active: false },
        },
      }),
    ],
    [paused],
  );
  const [viewportRef, api] = useEmblaCarousel(
    { align: "start", loop: true, dragFree: true },
    plugins,
  );
  const subscribe = useCallback(
    (notify: () => void) => {
      api?.on("reInit", notify).on("resize", notify);
      return () => {
        api?.off("reInit", notify).off("resize", notify);
      };
    },
    [api],
  );
  const getScrollable = useCallback(
    () => (api?.scrollSnapList().length ?? 0) > 1,
    [api],
  );
  const scrollable = useSyncExternalStore(
    subscribe,
    getScrollable,
    () => false,
  );

  function move(direction: "previous" | "next") {
    if (!api) return;
    const autoScroll = api.plugins().autoScroll;
    autoScroll?.stop();
    if (direction === "previous") api.scrollPrev();
    else api.scrollNext();
    if (!paused) autoScroll?.play();
  }

  const controlClass =
    "inline-flex size-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section
      aria-label="Promoted events"
      aria-roledescription="carousel"
      className="min-w-0 px-5 pb-3 pt-2"
    >
      <div
        ref={events.length > 1 ? viewportRef : undefined}
        className="overflow-hidden"
      >
        <ul className="flex touch-pan-y [&>li]:min-w-0 [&>li]:shrink-0 [&>li]:basis-full [&>li]:mr-3">
          {events.map((event) => (
            <PromotedEventCard
              key={event.id}
              event={event}
              saved={savedIds.has(event.id)}
              onToggleSaved={() => onToggleSaved(event.id)}
            />
          ))}
        </ul>
      </div>
      {scrollable && (
        <div className="mt-2 flex items-center justify-end gap-1.5">
          <button
            type="button"
            className={controlClass}
            aria-label="Previous promoted event"
            onClick={() => move("previous")}
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            className={controlClass + " motion-reduce:hidden"}
            aria-label={
              paused
                ? "Resume promoted events auto scroll"
                : "Pause promoted events auto scroll"
            }
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <Play className="size-3.5" />
            ) : (
              <Pause className="size-3.5" />
            )}
          </button>
          <button
            type="button"
            className={controlClass}
            aria-label="Next promoted event"
            onClick={() => move("next")}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </section>
  );
}
