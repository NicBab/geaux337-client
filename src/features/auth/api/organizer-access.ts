import { apiUrl } from "@/config/auth";
export type OrganizerStatus =
  "PENDING" | "APPROVED" | "ACTIVE" | "REJECTED" | null;
export type Access = {
  user: { id: string };
  platformAdmin: boolean;
  organizerStatus: OrganizerStatus;
};

export async function organizerRequest<T>(
  token: string | null,
  path: string,
  body?: object,
): Promise<T> {
  if (!token) throw new Error("Please sign in first.");
  const response = await fetch(apiUrl + "/api/v1/organizers/" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      Authorization: "Bearer " + token,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!response.ok) {
    const result: { error?: string } = await response.json().catch(() => ({}));
    throw new Error(result.error ?? "Unable to connect to Geaux337.");
  }
  return response.json() as Promise<T>;
}
