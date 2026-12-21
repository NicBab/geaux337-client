import TicketsPage from "@/features/tickets/components/TicketsPage";
import { getTicketCatalog } from "@/features/tickets/api/ticket-catalog";
export const metadata = { title: "Tickets" };
export default async function Page() {
  return <TicketsPage catalog={await getTicketCatalog()} />;
}
