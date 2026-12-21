"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Ticket as TicketIcon } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { MediaImage } from "@/components/ui/MediaImage";
import { formatShortDay, formatTime } from "@/lib/dates";
import type { TicketCatalog, TicketOrder } from "../tickets.types";
import { TicketOrderDetail } from "./TicketOrderDetail";

function isUpcoming(order: TicketOrder, now: number) {
  return (
    Date.parse(order.endsAt) > now &&
    order.tickets.some((ticket) => ticket.status === "valid")
  );
}
export default function TicketsPage({ catalog }: { catalog: TicketCatalog }) {
  const [tab, setTab] = useState<"upcoming" | "history">("upcoming");
  const [selectedId, setSelectedId] = useState<string>();
  const selected = catalog.orders.find((order) => order.id === selectedId);
  const orders = catalog.orders.filter(
    (order) => isUpcoming(order, catalog.generatedAt) === (tab === "upcoming"),
  );
  if (selected)
    return (
      <TicketOrderDetail
        key={selected.id}
        order={selected}
        now={catalog.generatedAt}
        onBack={() => setSelectedId(undefined)}
      />
    );
  return (
    <div style={{ width: "100%", minWidth: 0, maxWidth: "100%" }}>
      <PageHeader title="Tickets" subtitle="Your event tickets" />
      {catalog.preview && !catalog.unavailable && (
        <div className="px-5 pt-5">
          <div
            className="rounded-2xl bg-muted"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 4,
              padding: 4,
              width: "100%",
              boxSizing: "border-box",
            }}
            aria-label="Ticket history"
          >
            {(["upcoming", "history"] as const).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={tab === item}
                onClick={() => setTab(item)}
                style={{ minWidth: 0, width: "100%", minHeight: 38 }}
                className={`rounded-xl py-2.5 text-[13px] font-semibold ${tab === item ? "bg-card text-brand shadow-sm" : "text-muted-foreground"}`}
              >
                {item === "upcoming" ? "Upcoming" : "History"}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Sample wallet · Not actual purchases or admissions.
          </p>
        </div>
      )}
      {orders.length ? (
        <ul
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: 12,
            width: "100%",
            boxSizing: "border-box",
            padding: "20px",
            margin: 0,
            listStyle: "none",
          }}
        >
          {orders.map((order) => (
            <li key={order.id} style={{ minWidth: 0, maxWidth: "100%" }}>
              <button
                type="button"
                onClick={() => setSelectedId(order.id)}
                className="rounded-[20px] border border-border bg-card text-left"
                style={{
                  display: "grid",
                  gridTemplateColumns: "76px minmax(0, 1fr) 16px",
                  alignItems: "center",
                  gap: 12,
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                  padding: 12,
                  boxSizing: "border-box",
                }}
              >
                <div
                  className="rounded-[14px] bg-muted"
                  style={{
                    width: 76,
                    height: 76,
                    maxWidth: 76,
                    overflow: "hidden",
                  }}
                >
                  <MediaImage
                    src={order.imageUrl}
                    alt=""
                    className="block h-full w-full object-cover"
                  />
                </div>
                <div style={{ minWidth: 0, overflowWrap: "break-word" }}>
                  <p className="text-[12px] font-medium text-brand">
                    {formatShortDay(order.startsAt)} ·{" "}
                    {formatTime(order.startsAt)}
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold leading-snug">
                    {order.eventTitle}
                  </p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {order.tickets.length}{" "}
                    {order.tickets.length === 1 ? "ticket" : "tickets"} ·{" "}
                    {order.tickets.every(
                      (ticket) => ticket.status === "refunded",
                    )
                      ? "Refunded"
                      : isUpcoming(order, catalog.generatedAt)
                        ? "View tickets"
                        : "Past event"}
                  </p>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center px-8 pt-16 text-center">
          <div className="grid size-14 place-items-center rounded-full bg-brand/10">
            <TicketIcon className="size-6 text-brand" />
          </div>
          <p className="mt-4 text-[15px] font-semibold">
            {catalog.unavailable
              ? "Ticket wallet not connected"
              : "No tickets here yet"}
          </p>
          <p className="mt-1 max-w-[250px] text-[13px] leading-relaxed text-muted-foreground">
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
      )}
    </div>
  );
}
