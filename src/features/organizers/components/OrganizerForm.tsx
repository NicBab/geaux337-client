"use client";
import type { ChangeEvent } from "react";
import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";

type ApplicationInput = {
  organization: string;
  contact_email: string;
  event_focus: string;
  message: string;
  smsConsent: true;
};
export default function OrganizerForm({
  email,
  submit,
}: {
  email: string;
  submit: (form: ApplicationInput) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [form, setForm] = useState({
    organization: "",
    contact_email: email,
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
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy || !consent) return;
        setBusy(true);
        setError("");
        try {
          await submit({ ...form, smsConsent: true });
        } catch (e) {
          setError(e instanceof Error ? e.message : "Submission failed.");
        } finally {
          setBusy(false);
        }
      }}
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
          required
          minLength={2}
          maxLength={160}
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
          required
          maxLength={254}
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
          required
          minLength={2}
          maxLength={300}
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
          maxLength={2000}
          value={form.message}
          onChange={field("message")}
          rows={3}
          placeholder="Venue, past events, audience size…"
          className="rounded-xl border-border bg-card text-[14.5px]"
        />
      </div>

      <label className="flex items-start gap-2 text-[12.5px] text-muted-foreground">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 accent-primary"
        />
        I agree to receive transactional SMS messages about my organizer
        application and activation at my verified phone number. Message and data
        rates may apply.
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy || !consent}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold text-primary-foreground transition-opacity disabled:opacity-50"
      >
        {busy ? "Sending…" : "Send application"}
      </button>
      <p className="text-center text-[11.5px] leading-relaxed text-muted-foreground">
        A person reviews every application, so it may take a couple of days.
      </p>
    </form>
  );
}
