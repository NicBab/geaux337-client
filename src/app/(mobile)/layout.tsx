import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";
import { EventCatalogProvider } from "@/features/events/components/EventCatalogProvider";
import { getEventCatalog } from "@/features/events/api/event-catalog";

export const dynamic = "force-dynamic";

export default async function MobileLayout({
  children,
}: {
  children: ReactNode;
}) {
  const catalog = await getEventCatalog();
  return (
    <EventCatalogProvider catalog={catalog} initialNow={catalog.generatedAt}>
      <AppShell preview={catalog.preview}>{children}</AppShell>
    </EventCatalogProvider>
  );
}
