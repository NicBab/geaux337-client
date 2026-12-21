import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { clerkConfigured } from "@/config/auth";
import { AccountPage } from "@/features/profile/components/AccountPage";

export const metadata = { title: "Account" };

export default async function Page() {
  if (!clerkConfigured) redirect("/profile");

  const { userId } = await auth();
  if (!userId) redirect("/login");

  return <AccountPage />;
}
