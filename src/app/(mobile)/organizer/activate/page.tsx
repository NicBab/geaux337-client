import { OrganizerActivation } from "@/features/organizers/components/OrganizerActivation";
import { clerkConfigured } from "@/config/auth";
export default function Page() {
  return clerkConfigured ? (
    <OrganizerActivation />
  ) : (
    <p className="p-6 text-sm">Authentication is not configured.</p>
  );
}
