import EventListSkeleton from "@/features/events/components/EventListSkeleton";

export default function Loading() {
  return (
    <div role="status" className="px-1 py-4">
      <p className="px-5 py-2 text-sm text-muted-foreground">Loading events…</p>
      <EventListSkeleton />
    </div>
  );
}
