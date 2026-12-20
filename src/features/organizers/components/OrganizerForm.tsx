"use client";
import type { ChangeEvent } from "react";
import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";

export default function OrganizerForm() {
  const [form, setForm] = useState({
    organization: "",
    contact_email: "",
    event_focus: "",
    message: "",
  });
  const field =
    (key: keyof typeof form) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }));
  const inputClass = "h-11 rounded-xl border-border bg-card text-[14.5px]";

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="mt-6 space-y-4"
    >
      <div className="space-y-1.5">
        <Label
          htmlFor="organization"
          className="text-[12.5px] font-medium text-muted-foreground"
        >
          Organizer or business name
        </Label>
        <Input
          id="organization"
          value={form.organization}
          onChange={field("organization")}
          placeholder="Bayou Sound Collective"
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="contact_email"
          className="text-[12.5px] font-medium text-muted-foreground"
        >
          Contact email
        </Label>
        <Input
          id="contact_email"
          type="email"
          value={form.contact_email}
          onChange={field("contact_email")}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="event_focus"
          className="text-[12.5px] font-medium text-muted-foreground"
        >
          What would you host?
        </Label>
        <Input
          id="event_focus"
          value={form.event_focus}
          onChange={field("event_focus")}
          placeholder="Monthly songwriter nights"
          className={inputClass}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="message"
          className="text-[12.5px] font-medium text-muted-foreground"
        >
          Anything else? <span className="font-normal">(optional)</span>
        </Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={field("message")}
          rows={3}
          placeholder="Venue, past events, audience size…"
          className="rounded-xl border-border bg-card text-[14.5px]"
        />
      </div>

      <p className="text-center text-[12.5px] text-muted-foreground">
        Application submission will be enabled with the organizer backend.
      </p>

      <button
        type="submit"
        disabled
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold text-primary-foreground transition-opacity disabled:opacity-50"
      >
        Send application
      </button>
      <p className="text-center text-[11.5px] leading-relaxed text-muted-foreground">
        A person reviews every application, so it may take a couple of days.
      </p>
    </form>
  );
}
