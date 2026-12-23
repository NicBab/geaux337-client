"use client";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { useState } from "react";
import { organizerRequest } from "@/features/auth/api/organizer-access";
import { organizerUrl } from "@/config/auth";
import PageHeader from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/Input";

export function OrganizerActivation() {
  const { isLoaded, isSignedIn, sessionId, getToken } = useAuth();
  return (
    <>
      <PageHeader title="Activate organizer access" back />
      <div className="space-y-5 px-5 pt-6">
        <p className="text-sm text-muted-foreground">
          Enter the six-digit code sent to your verified phone. You must use the
          same Geaux337 account that applied.
        </p>
        {!isLoaded ? (
          <p>Loading…</p>
        ) : !isSignedIn || !sessionId ? (
          <Link
            href="/login?activate=1"
            className="block rounded-full bg-primary p-3 text-center font-semibold text-primary-foreground"
          >
            Sign in to activate
          </Link>
        ) : (
          <ActivationForm key={sessionId} getToken={getToken} />
        )}
      </div>
    </>
  );
}

function ActivationForm({
  getToken,
}: {
  getToken: () => Promise<string | null>;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function action(resend: boolean) {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const token = await getToken();
      if (resend) {
        setCode("");
        const result = await organizerRequest<{
          smsAccepted: boolean;
          developmentCode?: string;
        }>(token, "resend", {});
        if (
          process.env.NODE_ENV === "development" &&
          result.smsAccepted &&
          typeof result.developmentCode === "string" &&
          /^\d{6}$/.test(result.developmentCode)
        ) {
          setCode(result.developmentCode);
          setMessage(
            "Test code filled in for your fictional account. Select Activate and continue.",
          );
        } else {
          setMessage(
            result.smsAccepted
              ? "A new code has been sent for delivery."
              : "SMS delivery could not be initiated. Check the configured recipient or try again later.",
          );
        }
      } else {
        await organizerRequest(token, "activate", { code });
        window.location.assign(organizerUrl);
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void action(false);
      }}
      className="space-y-4"
    >
      <label htmlFor="activation-code" className="text-sm font-medium">
        Activation code
      </label>
      <Input
        id="activation-code"
        value={code}
        onChange={(event) =>
          setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
        }
        inputMode="numeric"
        autoComplete="one-time-code"
        required
        pattern="[0-9]{6}"
        className="h-12 text-center text-xl tracking-widest"
      />
      <button
        disabled={busy || code.length !== 6}
        className="w-full rounded-full bg-primary p-3 font-semibold text-primary-foreground disabled:opacity-50"
      >
        Activate and continue
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => void action(true)}
        className="w-full py-2 text-sm font-semibold text-brand"
      >
        Request a new code
      </button>
      {message && (
        <p role="status" className="text-sm text-muted-foreground">
          {message}
        </p>
      )}
    </form>
  );
}
