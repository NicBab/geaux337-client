"use client";
import { useAuth, useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import {
  organizerRequest,
  type Access,
} from "@/features/auth/api/organizer-access";
import { claimRequest } from "../api/claims";
import type { ClaimApplication, ClaimRecord } from "../event-claims.types";

export function ClaimForm({ eventId }: { eventId: string }) {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [access, setAccess] = useState<Access | null>(null);
  const [loadError, setLoadError] = useState("");
  const [relationship, setRelationship] = useState("OWNER");
  const [evidence, setEvidence] = useState("");
  const [officialUrl, setOfficialUrl] = useState("");
  const [venueVerification, setVenueVerification] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState(
    user?.primaryEmailAddress?.emailAddress ?? "",
  );
  const [focus, setFocus] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void getToken()
      .then((token) => organizerRequest<Access>(token, "access"))
      .then((data) => {
        if (!cancelled) setAccess(data);
      })
      .catch((e: unknown) => {
        if (!cancelled)
          setLoadError(
            e instanceof Error ? e.message : "Unable to load organizer access.",
          );
      });
    return () => {
      cancelled = true;
    };
  }, [getToken]);

  if (submitted)
    return (
      <div className="mt-4 rounded-xl bg-muted p-4 text-sm" role="status">
        <p className="font-semibold">Claim submitted for verification.</p>
        <p className="mt-1 text-muted-foreground">
          Your event stays on Geaux337 while the administrator reviews your
          claim. New organizers must also activate their verified account before
          ownership transfers.
        </p>
        <Link
          className="mt-3 block font-semibold text-primary underline"
          href="/event-claims"
        >
          Track my event claims
        </Link>
      </div>
    );
  if (!access)
    return (
      <p className="mt-3 text-sm" role="status">
        {loadError || "Loading organizer access…"}
      </p>
    );
  if (access.organizerStatus === "REJECTED")
    return (
      <p className="mt-3 text-sm">
        Your organizer application was not approved. Contact Geaux337 for
        assistance.
      </p>
    );
  const newOrganizer = access.organizerStatus === null;
  if (
    newOrganizer &&
    user?.primaryPhoneNumber?.verification?.status !== "verified"
  )
    return (
      <p className="mt-3 text-sm">
        Verify your phone before claiming an event.{" "}
        <Link className="font-semibold underline" href="/profile/account">
          Manage account
        </Link>
      </p>
    );
  return (
    <form
      className="mt-4 space-y-3 text-sm"
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy || !authorized || (newOrganizer && !smsConsent)) return;
        setBusy(true);
        setError("");
        try {
          const application: ClaimApplication | undefined = newOrganizer
            ? {
                organization,
                contact_email: email,
                event_focus: focus,
                message: evidence,
                smsConsent: true,
              }
            : undefined;
          await claimRequest<{ claims: ClaimRecord[] }>(await getToken(), "", {
            eventId,
            relationship,
            evidence,
            officialUrl,
            authorized: true,
            requestVenueVerification: venueVerification,
            ...(application ? { application } : {}),
          });
          setSubmitted(true);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable to submit claim.");
        } finally {
          setBusy(false);
        }
      }}
    >
      {newOrganizer && (
        <fieldset className="space-y-3">
          <legend className="font-semibold">Organizer application</legend>
          <label className="block">
            Organization or business name
            <Input
              required
              minLength={2}
              maxLength={160}
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
            />
          </label>
          <label className="block">
            Business email
            <Input
              required
              type="email"
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block">
            Event focus
            <Input
              required
              minLength={2}
              maxLength={300}
              value={focus}
              onChange={(e) => setFocus(e.target.value)}
            />
          </label>
          <label className="flex items-start gap-2">
            <input
              className="mt-1"
              type="checkbox"
              checked={smsConsent}
              onChange={(e) => setSmsConsent(e.target.checked)}
              required
            />{" "}
            I agree to receive an organizer activation code by SMS at my
            verified phone number.
          </label>
        </fieldset>
      )}
      <label className="block">
        Your relationship to this event
        <select
          className="mt-1 block w-full rounded-lg border border-border bg-background p-2"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
        >
          <option value="OWNER">Business or venue owner</option>
          <option value="MANAGER">Venue manager</option>
          <option value="PROMOTER">Organizer or promoter</option>
          <option value="REPRESENTATIVE">Authorized representative</option>
        </select>
      </label>
      <label className="block">
        Official website or social page (HTTPS)
        <Input
          required
          type="url"
          maxLength={2048}
          value={officialUrl}
          onChange={(e) => setOfficialUrl(e.target.value)}
        />
      </label>
      <label className="block">
        Verification information
        <Textarea
          required
          minLength={10}
          maxLength={2000}
          rows={3}
          value={evidence}
          onChange={(e) => setEvidence(e.target.value)}
          placeholder="Describe your connection to this particular event and how we can verify it."
        />
      </label>
      <label className="flex items-start gap-2">
        <input
          className="mt-1"
          type="checkbox"
          checked={venueVerification}
          onChange={(e) => setVenueVerification(e.target.checked)}
        />{" "}
        Also request verification of my affiliation with this venue for future
        event claims.
      </label>
      <label className="flex items-start gap-2">
        <input
          className="mt-1"
          type="checkbox"
          required
          checked={authorized}
          onChange={(e) => setAuthorized(e.target.checked)}
        />{" "}
        I confirm that I am authorized to manage this event.
      </label>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy || !authorized || (newOrganizer && !smsConsent)}
        className="w-full rounded-full bg-primary px-4 py-3 font-semibold text-primary-foreground disabled:opacity-50"
      >
        {busy ? "Submitting…" : "Submit claim request"}
      </button>
    </form>
  );
}
