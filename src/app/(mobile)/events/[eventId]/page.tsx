import { notFound } from "next/navigation";
import EventDetail from "@/features/events/components/EventDetail";
import { getEventCatalog } from "@/features/events/api/event-catalog";
import { TicketAction } from "@/features/tickets/components/TicketAction";
export default async function Page({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  const { eventId } = await params;
  const catalog = await getEventCatalog();
  const event = catalog.events.find((item) => item.id === eventId);
  if (!event) notFound();
  return (
    <EventDetail event={event}>
      <TicketAction
        title={event.title}
        price={event.price}
        ageInfo={event.age_info}
        mode={event.ticket_mode}
        link={event.ticket_url}
        remaining={event.remaining}
        maxPerOrder={event.max_per_order}
        preview={catalog.preview}
      />
    </EventDetail>
  );
}
