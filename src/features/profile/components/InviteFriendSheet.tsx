"use client";
import { useState } from "react";
import { Copy, Send } from "lucide-react";
import { toast } from "sonner";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/Drawer";
import { Input } from "@/components/ui/Input";

const inviteLink = () => `${window.location.origin}/register`;

const message = (link: string) =>
  `Join me on Geaux337 and see what's happening in Lafayette. Sign up here: ${link}`;

export default function InviteFriendSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const digits = phone.replace(/\D/g, "");
  const ready = digits.length >= 10;

  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setSent(false);
      setPhone("");
    }
  };

  const send = () => {
    if (!ready) return;
    const to =
      digits.length === 10
        ? `+1${digits}`
        : digits.length === 11 && digits.startsWith("1")
          ? `+${digits}`
          : digits;
    window.location.href = `sms:${to}?&body=${encodeURIComponent(message(inviteLink()))}`;
    setSent(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink());
      toast("Invite link copied");
    } catch {
      toast("Couldn't copy the link");
    }
  };

  return (
    <Drawer open={open} onOpenChange={close}>
      <DrawerContent className="mx-auto w-full max-w-[520px] rounded-t-[28px] border-border bg-background">
        <DrawerTitle className="sr-only">Invite a friend</DrawerTitle>
        <DrawerDescription className="sr-only">
          Text a friend an invite to Geaux337
        </DrawerDescription>

        <div className="px-5 pb-10 pt-3">
          {sent ? (
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bayou/10">
                <Send className="h-6 w-6 text-bayou" strokeWidth={2.1} />
              </div>
              <p className="mt-4 text-[20px] font-semibold tracking-[-0.025em]">
                Messages opened
              </p>
              <p className="mt-1 max-w-[280px] text-[13px] leading-relaxed text-muted-foreground">
                Hit send in your messaging app and your friend gets the link to
                sign up.
              </p>
              <button
                type="button"
                onClick={() => close(false)}
                className="mt-5 h-12 w-full rounded-full bg-primary text-[15px] font-semibold text-primary-foreground"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <p className="text-[20px] font-semibold tracking-[-0.025em]">
                Invite a friend
              </p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                Send them a text with a link to sign up.
              </p>

              <label
                htmlFor="invite-phone"
                className="mt-5 block text-[12.5px] font-medium text-muted-foreground"
              >
                Phone number
              </label>
              <Input
                id="invite-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="(337) 555-0134"
                className="mt-1.5 h-12 rounded-xl border-border bg-card text-[15px]"
              />

              <div className="mt-4 rounded-2xl border border-border bg-card px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                  Message
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-foreground/80">
                  Join me on Geaux337 and see what&apos;s happening in
                  Lafayette. Sign up here: …
                </p>
              </div>

              <button
                type="button"
                onClick={send}
                disabled={!ready}
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold text-primary-foreground transition-opacity disabled:opacity-50"
              >
                <Send className="h-4 w-4" strokeWidth={2.2} />
                Send text
              </button>
              <button
                type="button"
                onClick={copy}
                className="mt-1 flex h-11 w-full items-center justify-center gap-2 text-[14px] font-medium text-muted-foreground active:opacity-70"
              >
                <Copy className="h-4 w-4" strokeWidth={2} />
                Copy invite link
              </button>
            </>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
