"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, ChevronRight, Ticket } from "lucide-react";
import { formatLongDay, formatTime } from "@/lib/dates";
import type { TicketOrder } from "../tickets.types";

export function TicketOrderDetail({
  order,
  now,
  onBack,
}: {
  order: TicketOrder;
  now: number;
  onBack: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const ticket = order.tickets[index];
  const status =
    ticket.status === "refunded"
      ? "Refunded"
      : ticket.status === "used"
        ? "Checked in"
        : Date.parse(order.endsAt) <= now
          ? "Expired"
          : "Sample ticket";
  const showQr = status === "Sample ticket" && !!ticket.qrImage;
  return (
    <div className="px-5 pb-8 pt-4">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-brand"
      >
        <ArrowLeft className="size-4" /> All tickets
      </button>
      <h1 className="text-[25px] font-semibold leading-tight tracking-tight">
        {order.eventTitle}
      </h1>
      <p className="mt-2 text-[13px] text-muted-foreground">
        {formatLongDay(order.startsAt)} · {formatTime(order.startsAt)}
      </p>
      <p className="mt-1 text-[13px] text-muted-foreground">
        {order.venue} · {order.city}
      </p>
      <section
        aria-label="Individual ticket"
        className="mt-5 rounded-[24px] border border-border bg-card"
        onTouchStart={(event) =>
          setTouchStart(event.touches[0]?.clientX ?? null)
        }
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX;
          if (touchStart !== null && end !== undefined) {
            if (touchStart - end > 40)
              setIndex((value) =>
                Math.min(order.tickets.length - 1, value + 1),
              );
            if (end - touchStart > 40)
              setIndex((value) => Math.max(0, value - 1));
          }
          setTouchStart(null);
        }}
      >
        <div className="border-b border-dashed border-border px-5 py-4 text-center">
          <p className="text-xs font-medium text-muted-foreground">
            General admission
          </p>
          <p className="mt-1 text-sm font-semibold">
            Ticket {index + 1} of {order.tickets.length}
          </p>
          <span className="mt-2 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
            {status}
          </span>
        </div>
        <div className="p-5 text-center">
          {showQr && ticket.qrImage ? (
            <Image
              src={ticket.qrImage}
              unoptimized
              width={290}
              height={290}
              alt={`Sample QR code for ticket ${index + 1}`}
              className="mx-auto aspect-square w-full max-w-[252px] rounded-xl bg-white p-1"
            />
          ) : (
            <div className="mx-auto grid aspect-square max-w-[220px] place-items-center rounded-xl bg-muted">
              <Ticket className="size-12 text-muted-foreground" />
            </div>
          )}
          <p className="mt-3 break-all font-mono text-xs text-muted-foreground">
            {ticket.code}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            {showQr
              ? "Preview QR only — not valid for admission."
              : "No active admission code."}
          </p>
        </div>
      </section>
      {order.tickets.length > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous ticket"
            disabled={index === 0}
            onClick={() => setIndex((value) => value - 1)}
            className="grid size-11 place-items-center rounded-full border border-border disabled:opacity-35"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div
            className="flex gap-2"
            aria-label={`Ticket ${index + 1} of ${order.tickets.length}`}
          >
            {order.tickets.map((item, i) => (
              <span
                key={item.code}
                className={`size-2 rounded-full ${i === index ? "bg-brand" : "bg-muted-foreground/25"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next ticket"
            disabled={index === order.tickets.length - 1}
            onClick={() => setIndex((value) => value + 1)}
            className="grid size-11 place-items-center rounded-full border border-border disabled:opacity-35"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
      <div className="mt-5 rounded-2xl border border-border bg-card p-4">
        <div className="flex justify-between gap-3 text-sm">
          <span className="text-muted-foreground">Sample order total</span>
          <span className="font-semibold">
            {(order.paidCents / 100).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          No payment was collected. Live receipts and ticket fulfillment require
          Stripe.
        </p>
      </div>
    </div>
  );
}
