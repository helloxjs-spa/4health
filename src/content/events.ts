/**
 * Events listed in /agenda. Only validated data goes here (CLAUDE.md, "Regras
 * de conteúdo"): no invented schedule, speakers, sponsors or links. Unknown
 * values stay `null` / empty and the UI hides them or shows "em breve".
 */

import type { StaticImageData } from "next/image";

import { demoSponsors } from "./demo-sponsors";

/**
 * A confirmed sponsor, shown in the sponsors marquee ("esteira").
 * - `logo`: the official file, imported from `src/assets/sponsors/` (only
 *   cropped/resized, never redrawn). Shown on a white tile.
 * - `url`: the sponsor's site, or `null` for no link.
 * - `colors`: official brand colours (hex, `[main, secondary]`); the section
 *   background takes them while the logo is hovered. Text colour is picked
 *   automatically for contrast (`textToneFor`).
 * - `about`: short text shown when the logo is hovered. Use only text sent
 *   or approved by the sponsor/team — never write it ourselves.
 */
export type EventSponsor = {
  name: string;
  logo: StaticImageData;
  url: string | null;
  colors: readonly [string, string];
  about: string;
};

export type EventItem = {
  slug: string;
  title: string;
  /** Local calendar date, ISO `YYYY-MM-DD` (time not announced yet). */
  date: string;
  city: string;
  region: string;
  /** Lets Eventos registration page; `null` = "Inscrições em breve". */
  registrationUrl: string | null;
  /** Sponsors confirmed by the team, shown as a logo marquee; empty = hidden. */
  sponsors: ReadonlyArray<EventSponsor>;
};

export const events: ReadonlyArray<EventItem> = [
  {
    slug: "2-encontro-ciberseguranca-hospital-amaral-carvalho",
    title: "2º Encontro de Cibersegurança do Hospital Amaral Carvalho",
    date: "2027-03-20", // confirmed by the team on 2026-12-15
    city: "Jaú",
    region: "SP",
    registrationUrl: null, // waiting: Lets Eventos link
    sponsors: demoSponsors, // [A VALIDAR] fictitious brands (demo-sponsors.ts): blocks deploy
  },
];

const EVENT_TIME_ZONE = "America/Sao_Paulo";

/** Today's date in Brazil (events are local), as `YYYY-MM-DD`. */
export function todayInBrazil(now: Date): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: EVENT_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** An event stays "upcoming" until the end of its day in Brazil. */
export function isUpcoming(event: EventItem, now: Date): boolean {
  return event.date >= todayInBrazil(now);
}

/** Upcoming events, soonest first. */
export function upcomingEvents(now: Date, list: ReadonlyArray<EventItem> = events): EventItem[] {
  return list.filter((event) => isUpcoming(event, now)).sort((a, b) => a.date.localeCompare(b.date));
}

/** Past events, most recent first. */
export function pastEvents(now: Date, list: ReadonlyArray<EventItem> = events): EventItem[] {
  return list.filter((event) => !isUpcoming(event, now)).sort((a, b) => b.date.localeCompare(a.date));
}

/** Whole days from today (in Brazil) until the event; 0 on the day, negative after. */
export function daysUntil(event: EventItem, now: Date): number {
  const toUtc = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
  return Math.round((toUtc(event.date) - toUtc(todayInBrazil(now))) / 86_400_000);
}

/** "Faltam 95 dias" / "Falta 1 dia" / "É hoje" — or null once the event has passed. */
export function countdownLabel(event: EventItem, now: Date): string | null {
  const days = daysUntil(event, now);
  if (days < 0) return null;
  if (days === 0) return "É hoje";
  return days === 1 ? "Falta 1 dia" : `Faltam ${days} dias`;
}

/** Parts for a calendar tile: { day: "20", month: "mar", year: "2027" }. */
export function dateParts(date: string): { day: string; month: string; year: string } {
  const value = new Date(`${date}T00:00:00Z`);
  const month = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", month: "short" })
    .format(value)
    .replace(".", "");
  return { day: date.slice(8, 10), month, year: date.slice(0, 4) };
}

/** "sábado, 20 de março de 2027". The ISO date is read as UTC so it never shifts a day. */
export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}
