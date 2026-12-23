import { apiUrl } from "@/config/auth";
import type {
  OrganizationMembership,
  StaffInvitation,
} from "../organizations.types";

async function request<T>(
  token: string | null,
  path: string,
  body?: object,
): Promise<T> {
  if (!token) throw new Error("Please sign in first.");
  const response = await fetch(apiUrl + "/api/v1/organizations/" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      Authorization: "Bearer " + token,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(
      result.error ?? "Organization access is temporarily unavailable.",
    );
  }
  return response.json() as Promise<T>;
}

export const listMemberships = (token: string | null) =>
  request<{ organizations: OrganizationMembership[] }>(token, "me");

export const listStaffInvitations = (token: string | null) =>
  request<{ invitations: StaffInvitation[] }>(token, "invitations/me");

export const acceptStaffInvitation = (token: string | null, id: string) =>
  request<{ membership: { organizationId: string; role: "STAFF" } }>(
    token,
    "invitations/" + encodeURIComponent(id) + "/accept",
    {},
  );
