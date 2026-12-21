export type EventCategory =
  "music" | "food" | "festivals" | "family" | "sports" | "arts" | "nightlife";
export type CategoryFilter = EventCategory | "all";
export type QuickFilter =
  "today" | "tonight" | "tomorrow" | "weekend" | "custom";
export type EventPromotion = {
  placement: "category" | "homepage";
  startsAt: string;
  endsAt: string;
};
export type EventRecord = {
  promotion?: EventPromotion;
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  start_time: string;
  end_time?: string;
  venue_name: string;
  address: string;
  city: string;
  price: number;
  age_info?: string;
  organizer?: string;
  image_url?: string;
  latitude: number;
  longitude: number;
  website_url?: string;
  ticket_url?: string;
  ticket_mode?: "external" | "native" | "none";
  max_per_order?: number;
  capacity?: number;
  remaining?: number;
};
export type EventCatalog = {
  events: EventRecord[];
  generatedAt: number;
  preview: boolean;
  unavailable: boolean;
};
