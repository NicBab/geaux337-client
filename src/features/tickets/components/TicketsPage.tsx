import Link from "next/link";
import { Ticket as TicketIcon } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

export default function TicketsPage() {
  return (
    <div>
      <PageHeader title="Tickets" subtitle="Your event tickets" />
      <div className="flex flex-col items-center px-8 pt-20 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
          <TicketIcon className="h-6 w-6 text-brand" strokeWidth={1.8} />
        </div>
        <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em]">
          No tickets yet
        </p>
        <p className="mt-1 max-w-[240px] text-[13px] leading-relaxed text-muted-foreground">
          Tickets purchased through Geaux337 will appear here when native
          ticketing is enabled.
        </p>
        <Link
          href="/"
          className="mt-5 flex h-10 items-center rounded-full bg-primary px-5 text-[13px] font-semibold text-primary-foreground"
        >
          Find something to do
        </Link>
      </div>
    </div>
  );
}
