import { apiUrl } from "@/config/auth";
import { publicEventIdPattern } from "./event-record";

const endpoint = apiUrl.replace(/\/+$/, "") + "/api/v1/events";

// Analytics must never interfere with browsing or outbound navigation.
export function recordEngagement(id: string, kind: "VIEW" | "TICKET_CLICK") {
  if (!publicEventIdPattern.test(id)) return;
  try {
    const requestId = crypto.randomUUID();
    void fetch(endpoint + "/" + encodeURIComponent(id) + "/engagement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requestId, kind }),
      keepalive: true,
      credentials: "omit",
      cache: "no-store",
    }).catch(() => {});
  } catch {
    // Unsupported or insecure browser context: browsing still works.
  }
}

export async function recordActivity(token: string | null) {
  if (!token) return;
  await fetch(endpoint + "/activity", {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    credentials: "omit",
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
}
