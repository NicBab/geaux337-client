"use client";
import { SignInButton, SignUpButton, useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { clerkConfigured } from "@/config/auth";
import { ClaimForm } from "./ClaimForm";

export function ClaimEventPanel({ eventId }: { eventId: string }) {
  const [open, setOpen] = useState(false);
  if (!clerkConfigured) return null;
  return (
    <section className="mt-6 rounded-xl border border-border bg-card p-4">
      <h2 className="font-semibold">Is this your event?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Claim your event to manage its details and connect with your audience.
        It’s free.
      </p>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 rounded-full border border-border px-4 py-2 text-sm font-semibold"
      >
        {open ? "Close claim" : "Claim this event"}
      </button>
      {open && <ClaimSession eventId={eventId} />}
    </section>
  );
}
function ClaimSession({ eventId }: { eventId: string }) {
  const { isLoaded, isSignedIn, sessionId } = useAuth();
  const destination = "/events/" + encodeURIComponent(eventId);
  if (!isLoaded) return <p className="mt-3 text-sm">Loading…</p>;
  if (!isSignedIn || !sessionId)
    return (
      <div className="mt-3 flex flex-wrap gap-2">
        <SignInButton mode="modal" forceRedirectUrl={destination}>
          <button
            type="button"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Sign in
          </button>
        </SignInButton>
        <SignUpButton mode="modal" forceRedirectUrl={destination}>
          <button
            type="button"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            Create account
          </button>
        </SignUpButton>
      </div>
    );
  return <ClaimForm key={sessionId} eventId={eventId} />;
}
