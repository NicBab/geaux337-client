"use client";
import { useState } from "react";
import { Building2 } from "lucide-react";
import { acceptStaffInvitation } from "../api/organizations";
import type { StaffInvitation } from "../organizations.types";

export function StaffInvitations({
  invitations,
  error,
  getToken,
  onRefresh,
}: {
  invitations: StaffInvitation[];
  error?: string;
  getToken: () => Promise<string | null>;
  onRefresh: () => void;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  async function accept(id: string) {
    if (busy) return;
    setBusy(id);
    setNotice("");
    try {
      await acceptStaffInvitation(await getToken(), id);
      onRefresh();
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Unable to accept this invitation.",
      );
    } finally {
      setBusy(null);
    }
  }
  if (!invitations.length && !error) return null;
  return (
    <section className="mt-4 overflow-hidden rounded-[20px] border border-border bg-card">
      <h2 className="px-4 pt-4 text-[14.5px] font-semibold">
        Staff invitations
      </h2>
      {error ? (
        <div className="p-4 text-sm text-muted-foreground">
          <p role="alert">{error}</p>
          <button
            type="button"
            onClick={onRefresh}
            className="mt-2 font-semibold text-brand"
          >
            Try again
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {invitations.map((invite) => (
            <li key={invite.id} className="flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                <Building2 className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-[14px] font-semibold">
                  {invite.organizationName}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Event staff · Ticket check-in
                </p>
              </div>
              <button
                type="button"
                disabled={busy !== null}
                onClick={() => void accept(invite.id)}
                className="shrink-0 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground disabled:opacity-50"
              >
                {busy === invite.id ? "Joining…" : "Accept"}
              </button>
            </li>
          ))}
        </ul>
      )}
      {notice && (
        <div className="border-t border-border p-4 text-xs text-destructive">
          <p role="alert">{notice}</p>
          <button
            type="button"
            onClick={onRefresh}
            className="mt-2 font-semibold text-brand"
          >
            Refresh invitations
          </button>
        </div>
      )}
    </section>
  );
}
