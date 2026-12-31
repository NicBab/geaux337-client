"use client";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { EventRecord } from "../events.types";
import { PromotedEventCard } from "./PromotedEventCard";

function PromotedEventCarouselContent({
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
        playOnInit: false,
        speed: 0.65,
        startDelay: 2800,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ],
    [],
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

  useEffect(() => {
    if (!api || !scrollable || events.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncPlayback() {
      if (!api || api.scrollSnapList().length < 2) return;
      const autoScroll = api.plugins().autoScroll;
      if (!autoScroll) return;
      if (paused || motion.matches) autoScroll.stop();
      else autoScroll.play();
    }
    syncPlayback();
    api.on("reInit", syncPlayback);
    motion.addEventListener("change", syncPlayback);
    return () => {
      api.off("reInit", syncPlayback);
      motion.removeEventListener("change", syncPlayback);
    };
  }, [api, events.length, paused, scrollable]);

  function move(direction: "previous" | "next") {
    if (!api || !scrollable || events.length < 2) return;
    if (direction === "previous") api.scrollPrev();
    else api.scrollNext();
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

export function PromotedEventCarousel(props: {
  events: EventRecord[];
  savedIds: ReadonlySet<string>;
  onToggleSaved: (id: string) => void;
}) {
  return (
    <PromotedEventCarouselContent
      key={props.events.length > 1 ? "multiple" : "single"}
      {...props}
    />
  );
}
