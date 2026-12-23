"use client";
import { useAuth, useClerk, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  organizerRequest,
  type Access,
} from "@/features/auth/api/organizer-access";
import { useStaffAccess } from "@/features/organizations/hooks/useStaffAccess";
import { StaffInvitations } from "@/features/organizations/components/StaffInvitations";
import { ProfileView } from "./ProfileView";

export function ConnectedProfile() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { getToken, sessionId } = useAuth();
  const clerk = useClerk();
  const router = useRouter();
  const [revision, setRevision] = useState(0);
  const [access, setAccess] = useState<{
    userId: string;
    sessionId: string;
    revision: number;
    data?: Access;
    error?: string;
  } | null>(null);
  const userId = user?.id;
  useEffect(() => {
    if (!userId || !sessionId) return;
    let cancelled = false;
    void getToken()
      .then((token) => organizerRequest<Access>(token, "access"))
      .then((data) => {
        if (!cancelled) setAccess({ userId, sessionId, revision, data });
      })
      .catch(() => {
        if (!cancelled)
          setAccess({
            userId,
            sessionId,
            revision,
            error: "Dashboard access is temporarily unavailable.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [getToken, userId, sessionId, revision]);
  useEffect(() => {
    if (!userId || !sessionId) return;
    function refresh() {
      if (document.visibilityState === "visible") {
        setRevision((value) => value + 1);
      }
    }
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, [userId, sessionId]);
  const current =
    access &&
    access.userId === userId &&
    access.sessionId === sessionId &&
    access.revision === revision
      ? access
      : null;
  const staff = useStaffAccess({
    getToken,
    sessionId,
    revision,
    enabled: Boolean(current?.data && !current.data.platformAdmin),
    verifiedPhone:
      user?.primaryPhoneNumber?.verification?.status === "verified"
        ? user.primaryPhoneNumber.phoneNumber
        : null,
  });
  const refresh = () => setRevision((value) => value + 1);
  const requiresStaffAccess =
    current?.data &&
    !current.data.platformAdmin &&
    current.data.organizerStatus !== "ACTIVE";
  if (!isLoaded)
    return (
      <p className="p-6 text-sm text-muted-foreground">Loading profile…</p>
    );
  if (!isSignedIn) return <ProfileView />;
  if (!user) return <ProfileView />;
  return (
    <ProfileView
      name={
        user.username?.trim() ||
        user.fullName?.trim() ||
        user.primaryEmailAddress?.emailAddress ||
        "Geaux337 member"
      }
      contact={
        user.primaryPhoneNumber?.phoneNumber ??
        user.primaryEmailAddress?.emailAddress ??
        "Geaux337 member"
      }
      signedIn
      status={current?.data?.organizerStatus}
      platformAdmin={current?.data?.platformAdmin === true}
      staffDashboard={staff.staffDashboard}
      staffInvitations={
        !current?.data?.platformAdmin &&
        sessionId && (
          <StaffInvitations
            key={sessionId}
            invitations={staff.invitations}
            error={staff.invitationError}
            getToken={getToken}
            onRefresh={refresh}
          />
        )
      }
      statusMessage={
        current?.error ??
        (requiresStaffAccess ? staff.membershipError : undefined) ??
        (!current || (requiresStaffAccess && staff.loading)
          ? "Loading dashboard access…"
          : undefined)
      }
      onRetryAccess={
        current?.error || (requiresStaffAccess && staff.membershipError)
          ? refresh
          : undefined
      }
      onSignOut={() => void clerk.signOut({ redirectUrl: "/" })}
      onManageAccount={() => router.push("/profile/account")}
    />
  );
}
