"use client";
import { useContext } from "react";
import { EventCatalogContext } from "../components/EventCatalogProvider";
export function useEventCatalog() {
  const catalog = useContext(EventCatalogContext);
  if (!catalog) throw new Error("EventCatalogProvider is required");
  return catalog;
}
