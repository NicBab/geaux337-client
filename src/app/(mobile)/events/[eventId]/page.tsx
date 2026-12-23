import { notFound } from "next/navigation";
import EventDetail from "@/features/events/components/EventDetail";
import { EventFeedUnavailable } from "@/features/events/components/EventFeedUnavailable";
import { getPublicEvent } from "@/features/events/api/event-catalog";
import { TicketAction } from "@/features/tickets/components/TicketAction";

export default async function Page({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const result = await getPublicEvent(eventId);
  if (result.status === "not-found") notFound();
  if (result.status === "unavailable") return <EventFeedUnavailable detail />;
  const { event } = result;
  return (
    <EventDetail event={event}>
      <TicketAction
        eventId={event.id}
        title={event.title}
        price={event.price}
        ageInfo={event.age_info}
        mode={event.ticket_mode}
        link={event.ticket_url}
        remaining={event.remaining}
        maxPerOrder={event.max_per_order}
        preview={false}
      />
    </EventDetail>
  );
}
