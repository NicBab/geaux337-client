import assert from "node:assert/strict";
import { test } from "node:test";
import {
  eventDisplayStatus,
  rangeForQuick,
  scheduleListingDateLabel,
  scheduleTimeLabel,
} from "../src/lib/dates.ts";

const event = (start, end, extra = {}) => ({
  start_time: start,
  end_time: end,
  archiveAt: "2027-01-04T09:00:00Z",
  status: "published",
  ...extra,
});

test("the listing date and time use Central time, including near midnight UTC", () => {
  const value = event("2027-01-01T02:00:00Z", "2027-01-01T04:00:00Z");
  assert.equal(scheduleListingDateLabel(value), "Dec 31");
  assert.equal(scheduleTimeLabel(value), "8:00 PM");
});

test("same-day multiple showtimes retain the date and all two start times", () => {
  const first = "2027-01-01T16:00:00Z";
  const second = "2027-01-01T20:00:00Z";
  const value = event(first, "2027-01-01T21:00:00Z", {
    schedule: [
      { startsAt: first, endsAt: "2027-01-01T17:00:00Z" },
      { startsAt: second, endsAt: "2027-01-01T21:00:00Z" },
    ],
  });
  assert.equal(scheduleListingDateLabel(value), "Jan 1");
  assert.equal(scheduleTimeLabel(value), "10:00 AM · 2:00 PM");
});

test("multi-day events retain a compact date range and showtime count", () => {
  const value = event("2027-01-01T16:00:00Z", "2027-01-03T17:00:00Z", {
    schedule: [1, 2, 3].map((day) => ({
      startsAt: `2027-01-0${day}T16:00:00Z`,
      endsAt: `2027-01-0${day}T17:00:00Z`,
    })),
  });
  assert.equal(scheduleListingDateLabel(value), "Jan 1 – Jan 3");
  assert.equal(scheduleTimeLabel(value), "3 showtimes");
});

test("soon starts exactly one hour before, then transitions to now and passed", () => {
  const value = event("2027-01-01T02:00:00Z", "2027-01-01T04:00:00Z");
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T00:59:59Z")),
    "tonight",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T01:00:00Z")),
    "soon",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T02:00:00Z")),
    "now",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T04:00:00Z")),
    "passed",
  );
  assert.equal(eventDisplayStatus(value, Date.parse(value.archiveAt)), null);
});

test("tomorrow is the next Central calendar day, but soon takes precedence", () => {
  const value = event("2027-01-01T06:30:00Z", "2027-01-01T08:30:00Z");
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T02:00:00Z")),
    "tomorrow",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T05:45:00Z")),
    "soon",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2026-12-30T18:00:00Z")),
    null,
  );
});

test("gaps between showtimes are not falsely marked live", () => {
  const value = event("2027-01-01T16:00:00Z", "2027-01-02T18:00:00Z", {
    schedule: [
      { startsAt: "2027-01-01T16:00:00Z", endsAt: "2027-01-01T17:00:00Z" },
      { startsAt: "2027-01-02T16:00:00Z", endsAt: "2027-01-02T18:00:00Z" },
    ],
  });
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T16:30:00Z")),
    "now",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T18:00:00Z")),
    "tomorrow",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-02T15:30:00Z")),
    "soon",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-02T18:00:00Z")),
    "passed",
  );
});

test("server-marked passed events retain their existing status", () => {
  const value = event("2027-01-01T16:00:00Z", "2027-01-01T17:00:00Z", {
    status: "passed",
  });
  assert.equal(
    eventDisplayStatus(value, Date.parse("2027-01-01T15:30:00Z")),
    "passed",
  );
});

test("today and tonight split at 5 PM Central on the event's local date", () => {
  const now = Date.parse("2026-12-31T17:00:00Z");
  const before = event("2026-12-31T22:59:00Z", "2027-01-01T00:00:00Z");
  const at = event("2026-12-31T23:00:00Z", "2027-01-01T01:00:00Z");
  const after = event("2027-01-01T02:00:00Z", "2027-01-01T04:00:00Z");
  assert.equal(eventDisplayStatus(before, now), "today");
  assert.equal(eventDisplayStatus(at, now), "tonight");
  assert.equal(eventDisplayStatus(after, now), "tonight");
  assert.equal(
    rangeForQuick("tonight", new Date(now)).start.getTime(),
    Date.parse("2026-12-31T23:00:00Z"),
  );
});

test("the 5 PM boundary follows daylight saving time in Lafayette", () => {
  const now = Date.parse("2027-07-01T16:00:00Z");
  const before = event("2027-07-01T21:59:00Z", "2027-07-01T23:00:00Z", {
    archiveAt: "2027-07-03T08:00:00Z",
  });
  const at = event("2027-07-01T22:00:00Z", "2027-07-02T00:00:00Z", {
    archiveAt: "2027-07-03T08:00:00Z",
  });
  assert.equal(eventDisplayStatus(before, now), "today");
  assert.equal(eventDisplayStatus(at, now), "tonight");
});

test("the closest actual showtime determines today or tonight", () => {
  const value = event("2026-12-31T14:00:00Z", "2027-01-01T02:00:00Z", {
    schedule: [
      { startsAt: "2026-12-31T14:00:00Z", endsAt: "2026-12-31T15:00:00Z" },
      { startsAt: "2026-12-31T23:00:00Z", endsAt: "2027-01-01T02:00:00Z" },
    ],
  });
  assert.equal(
    eventDisplayStatus(value, Date.parse("2026-12-31T18:00:00Z")),
    "tonight",
  );
  assert.equal(
    eventDisplayStatus(value, Date.parse("2026-12-31T22:30:00Z")),
    "soon",
  );
});
