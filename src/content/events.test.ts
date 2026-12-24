import { describe, expect, it } from "vitest";

import { isHexColor } from "@/lib/color";

import type { EventItem } from "./events";
import {
  countdownLabel,
  dateParts,
  daysUntil,
  events,
  formatEventDate,
  isUpcoming,
  pastEvents,
  todayInBrazil,
  upcomingEvents,
} from "./events";

const make = (slug: string, date: string): EventItem => ({
  slug,
  title: slug,
  date,
  city: "Jaú",
  region: "SP",
  registrationUrl: null,
  sponsors: [],
});

describe("events content", () => {
  it("sponsors carry valid brand colours and an approved text", () => {
    for (const event of events) {
      for (const sponsor of event.sponsors) {
        expect(sponsor.colors.every(isHexColor), sponsor.name).toBe(true);
        expect(sponsor.about.trim(), sponsor.name).not.toBe("");
      }
    }
  });

  it("has unique slugs and valid ISO dates", () => {
    const slugs = events.map((event) => event.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const event of events) {
      expect(event.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(new Date(`${event.date}T00:00:00Z`).getTime())).toBe(false);
    }
  });

  it("registration links, when present, are https", () => {
    for (const event of events) {
      if (event.registrationUrl) expect(new URL(event.registrationUrl).protocol).toBe("https:");
    }
  });

  it("lists the HAC meeting on the confirmed date", () => {
    const hac = events.find((event) => event.title.includes("Hospital Amaral Carvalho"));
    expect(hac?.date).toBe("2027-03-20");
    expect(hac?.city).toBe("Jaú");
  });
});

describe("todayInBrazil", () => {
  it("uses the São Paulo calendar day, not UTC", () => {
    // 01:00 UTC on Mar 21 is still Mar 20 in São Paulo (UTC-3).
    expect(todayInBrazil(new Date("2027-03-21T01:00:00Z"))).toBe("2027-03-20");
    expect(todayInBrazil(new Date("2027-03-21T03:00:00Z"))).toBe("2027-03-21");
  });
});

describe("upcoming / past", () => {
  const event = make("a", "2027-03-20");

  it("keeps an event upcoming through its whole day", () => {
    expect(isUpcoming(event, new Date("2027-03-20T23:00:00-03:00"))).toBe(true);
    expect(isUpcoming(event, new Date("2027-03-21T00:00:00-03:00"))).toBe(false);
  });

  it("sorts upcoming soonest first and past most recent first", () => {
    const list = [
      make("late", "2027-09-01"),
      make("old", "2025-01-01"),
      make("soon", "2027-03-20"),
      make("recent", "2026-06-01"),
    ];
    const now = new Date("2026-12-15T12:00:00Z");
    expect(upcomingEvents(now, list).map((e) => e.slug)).toEqual(["soon", "late"]);
    expect(pastEvents(now, list).map((e) => e.slug)).toEqual(["recent", "old"]);
  });
});

describe("countdown", () => {
  const event = make("a", "2027-03-20");

  it("counts whole days in the São Paulo calendar", () => {
    expect(daysUntil(event, new Date("2026-12-17T12:00:00-03:00"))).toBe(93);
    expect(countdownLabel(event, new Date("2026-12-17T12:00:00-03:00"))).toBe("Faltam 93 dias");
    expect(countdownLabel(event, new Date("2027-03-19T23:59:00-03:00"))).toBe("Falta 1 dia");
    expect(countdownLabel(event, new Date("2027-03-20T08:00:00-03:00"))).toBe("É hoje");
    expect(countdownLabel(event, new Date("2027-03-21T08:00:00-03:00"))).toBeNull();
  });

  it("splits the date for the calendar tile", () => {
    expect(dateParts("2027-03-20")).toEqual({ day: "20", month: "mar", year: "2027" });
  });
});

describe("formatEventDate", () => {
  it("writes the date in Portuguese without shifting the day", () => {
    expect(formatEventDate("2027-03-20")).toBe("sábado, 20 de março de 2027");
  });
});
