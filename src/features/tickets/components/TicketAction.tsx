"use client";
import { useState } from "react";
import { ExternalLink, Minus, Plus } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/Drawer";
import { recordEngagement } from "@/features/events/api/event-engagement";
import { priceLabel } from "@/lib/dates";

type Props = {
  eventId: string;
  title: string;
  price: number | null;
  ageInfo?: string;
  mode?: "external" | "native" | "none" | "at_door" | "unknown";
  link?: string;
  remaining?: number;
  maxPerOrder?: number;
  preview: boolean;
};
export function TicketAction({
  eventId,
  title,
  price,
  ageInfo,
  mode,
  link,
  remaining,
  maxPerOrder = 6,
  preview,
}: Props) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const max = Math.max(0, Math.min(maxPerOrder, remaining ?? 0));
  const selectedQuantity = Math.min(quantity, max);
  const external = mode === "external" && link && /^https:\/\//i.test(link);
  const native = mode === "native" && preview && price !== null;
  if (!external && !native) return <div className="h-10" />;
  return (
    <>
      <div className="sticky bottom-[calc(64px_+_env(safe-area-inset-bottom,0px))] z-30 mt-auto w-full border-t border-border/70 bg-background/95 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="min-w-0 max-w-[45%] wrap-break-word">
            <p className="text-[17px] font-semibold tracking-[-0.02em]">
              {priceLabel(price)}
            </p>
            <p className="text-[11.5px] text-muted-foreground">
              {native && remaining !== undefined
                ? `${remaining} spots left`
                : ageInfo || "All ages"}
            </p>
          </div>
          {external ? (
            <a
              href={link}
              onClick={() => recordEngagement(eventId, "TICKET_CLICK")}
              onAuxClick={(event) => {
                if (event.button === 1)
                  recordEngagement(eventId, "TICKET_CLICK");
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 min-w-max flex-1 items-center justify-center gap-2 rounded-full bg-primary px-3 text-[15px] whitespace-nowrap font-semibold text-primary-foreground"
            >
              Ticket website <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ) : (
            <button
              type="button"
              disabled={max === 0}
              onClick={() => {
                setQuantity(1);
                setOpen(true);
              }}
              className="h-12 min-w-max flex-1 rounded-full bg-primary px-3 text-[15px] whitespace-nowrap font-semibold text-primary-foreground disabled:opacity-50"
            >
              {max === 0 ? "Sold out" : "Get tickets"}
            </button>
          )}
        </div>
      </div>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="mx-auto w-full max-w-[520px] rounded-t-[28px] border-border bg-background">
          <DrawerTitle className="sr-only">Tickets for {title}</DrawerTitle>
          <DrawerDescription className="sr-only">
            Select ticket quantity
          </DrawerDescription>
          <div className="px-5 pb-10 pt-3">
            <p className="text-[20px] font-semibold tracking-[-0.025em]">
              Get tickets
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">{title}</p>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
              <div>
                <p className="text-[14px] font-medium">Tickets</p>
                <p className="mt-0.5 text-[12px] text-muted-foreground">
                  {priceLabel(price)} each
                  {remaining !== undefined ? ` · ${remaining} available` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Fewer tickets"
                  disabled={selectedQuantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-4 text-center text-[15px] font-semibold tabular">
                  {selectedQuantity}
                </span>
                <button
                  type="button"
                  aria-label="More tickets"
                  disabled={selectedQuantity >= max}
                  onClick={() => setQuantity((q) => Math.min(max, q + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Maximum {maxPerOrder} per order, subject to availability.
            </p>
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="text-[13px] text-muted-foreground">
                Subtotal
              </span>
              <span className="text-[16px] font-semibold tabular">
                {priceLabel(price === null ? null : price * selectedQuantity)}
              </span>
            </div>
            <p
              className="mt-3 text-center text-[12.5px] text-muted-foreground"
              role="status"
            >
              {preview
                ? "UI preview only. No payments or reservations are processed."
                : "Native ticket sales are not yet available."}
            </p>
            <button
              type="button"
              disabled
              className="mt-4 h-12 w-full rounded-full bg-primary text-[15px] font-semibold text-primary-foreground opacity-50"
            >
              Continue to payment
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1 h-11 w-full text-[14px] font-medium text-muted-foreground"
            >
              Not now
            </button>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
