"use client";
import { useEffect, useState } from "react";
import { listMemberships, listStaffInvitations } from "../api/organizations";
import type {
  OrganizationMembership,
  StaffInvitation,
} from "../organizations.types";

type Snapshot = {
  key: string;
  organizations: OrganizationMembership[];
  invitations: StaffInvitation[];
  membershipError?: string;
  invitationError?: string;
};

export function useStaffAccess({
  getToken,
  sessionId,
  revision,
  enabled,
  verifiedPhone,
}: {
  getToken: () => Promise<string | null>;
  sessionId?: string | null;
  revision: number;
  enabled: boolean;
  verifiedPhone: string | null;
}) {
  const key =
    enabled && sessionId
      ? JSON.stringify([sessionId, revision, verifiedPhone])
      : null;
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  useEffect(() => {
    if (!key) return;
    let canceled = false;
    void (async () => {
      try {
        const token = await getToken();
        const [members, invites] = await Promise.allSettled([
          listMemberships(token),
          verifiedPhone
            ? listStaffInvitations(token)
            : Promise.resolve({ invitations: [] }),
        ]);
        if (canceled) return;
        setSnapshot({
          key,
          organizations:
            members.status === "fulfilled" ? members.value.organizations : [],
          invitations:
            invites.status === "fulfilled" ? invites.value.invitations : [],
          membershipError:
            members.status === "rejected"
              ? "Organization access is temporarily unavailable."
              : undefined,
          invitationError:
            invites.status === "rejected"
              ? "Staff invitations are temporarily unavailable."
              : undefined,
        });
      } catch {
        if (!canceled)
          setSnapshot({
            key,
            organizations: [],
            invitations: [],
            membershipError: "Organization access is temporarily unavailable.",
            invitationError: "Staff invitations are temporarily unavailable.",
          });
      }
    })();
    return () => {
      canceled = true;
    };
  }, [getToken, key, verifiedPhone]);
  const current = key && snapshot?.key === key ? snapshot : null;
  return {
    loading: Boolean(key && !current),
    staffDashboard:
      current?.organizations.some(
        (org) =>
          org.role === "STAFF" && org.permissions.includes("tickets:scan"),
      ) ?? false,
    invitations: current?.invitations ?? [],
    membershipError: current?.membershipError,
    invitationError: current?.invitationError,
  };
}
