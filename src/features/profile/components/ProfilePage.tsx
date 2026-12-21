import { clerkConfigured } from "@/config/auth";
import { ConnectedProfile } from "./ConnectedProfile";
import { ProfileView } from "./ProfileView";
export default function ProfilePage() {
  return clerkConfigured ? <ConnectedProfile /> : <ProfileView />;
}
