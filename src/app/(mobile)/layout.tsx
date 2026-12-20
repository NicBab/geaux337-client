import type { ReactNode } from "react";
import AppShell from "@/components/layout/AppShell";
import { EventCatalogProvider } from "@/features/events/components/EventCatalogProvider";
import { getEventCatalog } from "@/features/events/api/event-catalog";

export default async function MobileLayout({
  children,
}: {
  children: ReactNode;
}) {
  const catalog = await getEventCatalog();
  return (
    <EventCatalogProvider catalog={catalog}>
      <AppShell preview={catalog.preview}>{children}</AppShell>
    </EventCatalogProvider>
  );
}
