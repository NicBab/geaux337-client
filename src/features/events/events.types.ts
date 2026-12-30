export type EventCategory = string;
export type CategoryOption = { id: string; label: string };
export type CategoryFilter = EventCategory | "all";
export type QuickFilter =
  "all" | "today" | "tonight" | "tomorrow" | "weekend" | "custom";
export type EventPromotion = {
  placement: "category" | "homepage";
  startsAt: string;
  endsAt: string;
};
export type DailySchedule = { startsAt: string; endsAt: string };
export type EventRecord = {
  claimable?: boolean;
  schedule?: DailySchedule[];
  promotion?: EventPromotion;
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  categoryLabel?: string;
  start_time: string;
  end_time?: string;
  archiveAt?: string;
  status?: "published" | "passed";
  venue_name: string;
  address: string;
  city: string;
  price: number | null;
  age_info?: string;
  organizer?: string;
  image_url?: string;
  image_thumbnail_url?: string;
  image_detail_url?: string;
  latitude: number | null;
  longitude: number | null;
  website_url?: string;
  ticket_url?: string;
  ticket_mode?: "external" | "native" | "none" | "at_door" | "unknown";
  max_per_order?: number;
  capacity?: number;
  remaining?: number;
};
export type EventCatalog = {
  categories: CategoryOption[];
  events: EventRecord[];
  generatedAt: number;
  preview: boolean;
  unavailable: boolean;
};

export type MappedEventRecord = EventRecord & {
  latitude: number;
  longitude: number;
};

// The server exposes only publicly visible records, never management fields.
export type PublicEvent = {
  claimable?: boolean;
  schedule?: DailySchedule[];
  promotion?: EventPromotion | null;
  id: string;
  hostName: string;
  title: string;
  description: string;
  category: string;
  categoryLabel?: string;
  status: "PUBLISHED" | "PASSED";
  startsAt: string;
  endsAt: string;
  archiveAt: string;
  venueName: string;
  address: string;
  city: string;
  ageInfo: string;
  imageUrl: string | null;
  imageThumbnailUrl?: string | null;
  imageDetailUrl?: string | null;
  websiteUrl: string | null;
  latitude: number | null;
  longitude: number | null;
  ticketMode: "NONE" | "EXTERNAL" | "AT_DOOR" | "UNKNOWN";
  ticketUrl: string | null;
  priceCents: number | null;
};
export type PublicEventPage = {
  events: PublicEvent[];
  total: number;
  page: number;
  pageSize: number;
};
export type PublicEventDetail =
  | { status: "available"; event: EventRecord }
  | { status: "not-found" }
  | { status: "unavailable" };

export type SavedEventsStatus =
  "unconfigured" | "guest" | "loading" | "ready" | "error";
export type SavedEventsState = {
  status: SavedEventsStatus;
  events: EventRecord[];
  pending: boolean;
  toggle: (id: string) => void;
  retry: () => void;
};
