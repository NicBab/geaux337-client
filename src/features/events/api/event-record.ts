import { businessWebsiteUrl } from "../event-website";
import type { EventRecord, PublicEvent } from "../events.types";

export const publicEventIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function mapPublicEvent(row: PublicEvent): EventRecord {
  const starts = Date.parse(row.startsAt);
  const ends = Date.parse(row.endsAt);
  const archive = Date.parse(row.archiveAt);
  if (
    !publicEventIdPattern.test(row.id) ||
    typeof row.category !== "string" ||
    !/^[A-Z0-9]+(?:_[A-Z0-9]+)*$/.test(row.category) ||
    row.category === "ALL" ||
    !["PUBLISHED", "PASSED"].includes(row.status) ||
    !["NONE", "EXTERNAL", "AT_DOOR", "UNKNOWN"].includes(row.ticketMode) ||
    ![
      row.title,
      row.description,
      row.hostName,
      row.venueName,
      row.address,
      row.city,
      row.ageInfo,
    ].every((value) => typeof value === "string") ||
    ![row.startsAt, row.endsAt, row.archiveAt].every(
      (value) => typeof value === "string",
    ) ||
    ![starts, ends, archive].every(Number.isFinite) ||
    ends <= starts ||
    archive <= ends ||
    (row.priceCents !== null &&
      (!Number.isSafeInteger(row.priceCents) || row.priceCents < 0)) ||
    (row.ticketMode === "NONE" && row.priceCents !== 0) ||
    ((row.ticketMode === "UNKNOWN" || row.ticketMode === "AT_DOOR") &&
      row.priceCents === 0)
  ) {
    throw new Error("Invalid public event response");
  }
  const schedule = row.schedule ?? [];
  if (
    !Array.isArray(schedule) ||
    schedule.length > 31 ||
    schedule.some(
      (slot, i) =>
        !slot ||
        typeof slot.startsAt !== "string" ||
        typeof slot.endsAt !== "string" ||
        !Number.isFinite(Date.parse(slot.startsAt)) ||
        !Number.isFinite(Date.parse(slot.endsAt)) ||
        Date.parse(slot.startsAt) < starts ||
        Date.parse(slot.endsAt) > ends ||
        Date.parse(slot.endsAt) <= Date.parse(slot.startsAt) ||
        (i > 0 &&
          Date.parse(slot.startsAt) < Date.parse(schedule[i - 1]!.endsAt)),
    )
  )
    throw new Error("Invalid public event schedule");
  const mapped =
    typeof row.latitude === "number" &&
    typeof row.longitude === "number" &&
    Number.isFinite(row.latitude) &&
    Number.isFinite(row.longitude) &&
    Math.abs(row.latitude) <= 90 &&
    Math.abs(row.longitude) <= 180;
  const ticketUrl =
    row.ticketMode === "EXTERNAL"
      ? businessWebsiteUrl(row.ticketUrl ?? undefined)
      : undefined;
  if (row.ticketMode === "EXTERNAL" && !ticketUrl)
    throw new Error("Invalid external ticket link");
  // Only a server-issued, well-formed activation window can produce a larger card.
  const promotion = row.promotion;
  const validPromotion =
    promotion &&
    (promotion.placement === "category" ||
      promotion.placement === "homepage") &&
    typeof promotion.startsAt === "string" &&
    typeof promotion.endsAt === "string" &&
    Number.isFinite(Date.parse(promotion.startsAt)) &&
    Number.isFinite(Date.parse(promotion.endsAt)) &&
    Date.parse(promotion.startsAt) < Date.parse(promotion.endsAt) &&
    Date.parse(promotion.endsAt) <= ends &&
    row.status === "PUBLISHED";
  return {
    promotion: validPromotion ? promotion : undefined,
    id: row.id,
    claimable: row.claimable === true,
    title: row.title,
    description: row.description,
    category: row.category.toLowerCase(),
    categoryLabel:
      typeof row.categoryLabel === "string" ? row.categoryLabel : undefined,
    status: row.status === "PASSED" ? "passed" : "published",
    schedule,
    start_time: row.startsAt,
    end_time: row.endsAt,
    archiveAt: row.archiveAt,
    venue_name: row.venueName,
    address: row.address,
    city: row.city,
    age_info: row.ageInfo,
    organizer: row.hostName,
    image_url: businessWebsiteUrl(row.imageUrl ?? undefined),
    image_thumbnail_url: businessWebsiteUrl(row.imageThumbnailUrl ?? undefined),
    image_detail_url: businessWebsiteUrl(row.imageDetailUrl ?? undefined),
    website_url: businessWebsiteUrl(row.websiteUrl ?? undefined),
    latitude: mapped ? row.latitude : null,
    longitude: mapped ? row.longitude : null,
    ticket_mode:
      row.ticketMode === "EXTERNAL"
        ? "external"
        : row.ticketMode === "AT_DOOR"
          ? "at_door"
          : row.ticketMode === "UNKNOWN"
            ? "unknown"
            : "none",
    ticket_url: ticketUrl,
    price: row.priceCents === null ? null : row.priceCents / 100,
  };
}
