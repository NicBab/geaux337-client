"use client";
export default function EventListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <ul className="divide-y divide-border/70" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => (
        <li key={index} className="flex gap-3.5 px-5 py-4">
          <div className="h-[104px] w-[104px] shrink-0 animate-pulse rounded-[18px] bg-muted" />
          <div className="flex-1 space-y-2 pt-1.5">
            <div className="h-2.5 w-24 animate-pulse rounded-full bg-muted" />
            <div className="h-3.5 w-4/5 animate-pulse rounded-full bg-muted" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-muted" />
            <div className="h-3 w-16 animate-pulse rounded-full bg-muted" />
          </div>
        </li>
      ))}
    </ul>
  );
}
