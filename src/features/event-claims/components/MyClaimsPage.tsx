"use client";
import { useAuth } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { clerkConfigured, organizerUrl } from "@/config/auth";
import { claimRequest } from "../api/claims";
import type { ClaimRecord } from "../event-claims.types";

export function MyClaimsPage() {
  if (!clerkConfigured) return <p>Authentication is not configured.</p>;
  return <ClaimSession />;
}
function ClaimSession() {
  const { isLoaded, isSignedIn, sessionId, getToken } = useAuth();
  if (!isLoaded) return <p>Loading…</p>;
  if (!isSignedIn || !sessionId)
    return (
      <Link href="/login" className="underline">
        Sign in to view your claims
      </Link>
    );
  return <ClaimList key={sessionId} getToken={getToken} />;
}
function ClaimList({ getToken }: { getToken: () => Promise<string | null> }) {
  const [page, setPage] = useState(1);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{
    page: number;
    revision: number;
    records?: ClaimRecord[];
    error?: string;
  }>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    let cancelled = false;
    void getToken()
      .then((token) =>
        claimRequest<{ claims: ClaimRecord[] }>(token, "/mine?page=" + page),
      )
      .then((data) => {
        if (!cancelled) setResult({ page, revision, records: data.claims });
      })
      .catch((e: unknown) => {
        if (!cancelled)
          setResult({
            page,
            revision,
            error: e instanceof Error ? e.message : "Unable to load claims.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [getToken, page, revision]);
  const current =
    result?.page === page && result.revision === revision ? result : undefined;
  const records = current?.records;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My event claims</h1>
        <button
          className="text-sm underline"
          onClick={() => setRevision((n) => n + 1)}
        >
          Refresh
        </button>
      </div>
      {!current ? (
        <p>Loading claims…</p>
      ) : current.error ? (
        <p role="alert">{current.error}</p>
      ) : records?.length === 0 ? (
        <p className="text-muted-foreground">No claims on this page.</p>
      ) : null}
      {records?.map((claim) => (
        <article
          className="rounded-xl border border-border bg-card p-4"
          key={claim.id}
        >
          <Link
            className="font-semibold underline"
            href={"/events/" + claim.event.id}
          >
            {claim.event.title}
          </Link>
          <p className="text-sm text-muted-foreground">
            {claim.event.venueName}
          </p>
          <p className="mt-2 text-sm font-medium">
            {claim.status === "TRANSFERRED"
              ? "Ownership transferred"
              : claim.status === "APPROVED"
                ? "Approved — awaiting completion"
                : claim.status === "PENDING"
                  ? "Pending verification"
                  : "Rejected"}
          </p>
          {claim.reviewReason && (
            <p className="mt-1 text-sm">{claim.reviewReason}</p>
          )}
          {claim.application.status === "APPROVED" && (
            <Link
              className="mt-2 block text-sm underline"
              href="/organizer/activate"
            >
              Activate organizer access
            </Link>
          )}
          {claim.status === "TRANSFERRED" && (
            <a className="mt-2 block text-sm underline" href={organizerUrl}>
              Manage in organizer dashboard
            </a>
          )}
        </article>
      ))}
      {records?.some(
        (c) => c.status === "APPROVED" && c.application.status === "ACTIVE",
      ) && (
        <button
          type="button"
          disabled={busy}
          className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
          onClick={async () => {
            setBusy(true);
            setMessage("");
            try {
              const r = await claimRequest<{
                transferred: number;
                blocked: number;
              }>(await getToken(), "/finalize", {});
              setMessage(
                r.transferred +
                  " transferred; " +
                  r.blocked +
                  " require administrator review.",
              );
              setRevision((n) => n + 1);
            } catch (e) {
              setMessage(
                e instanceof Error ? e.message : "Unable to complete claims.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          Complete approved claims
        </button>
      )}
      {message && (
        <p role="status" className="text-sm">
          {message}
        </p>
      )}
      <div className="flex justify-between items-center text-sm">
        <button disabled={page === 1} onClick={() => setPage((n) => n - 1)}>
          Previous
        </button>
        <span>Page {page}</span>
        <button
          disabled={records?.length !== 50}
          onClick={() => setPage((n) => n + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
