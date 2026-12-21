import { AuthEntry } from "@/features/auth/components/AuthEntry";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ activate?: string }>;
}) {
  return (
    <AuthEntry mode="login" activate={(await searchParams).activate === "1"} />
  );
}
