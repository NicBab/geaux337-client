import { MyClaimsPage } from "@/features/event-claims/components/MyClaimsPage";
export const metadata = { title: "My event claims", robots: { index: false } };
export default function Page() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-8">
      <MyClaimsPage />
    </section>
  );
}
