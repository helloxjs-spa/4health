/**
 * Events listed in /agenda. Only validated data goes here (CLAUDE.md, "Regras
 * de conteúdo"): no invented schedule, speakers, sponsors or links. Unknown
 * values stay `null` / empty and the UI hides them or shows "em breve".
 */

export type EventSponsor = { name: string };

export type EventItem = {
  slug: string;
  title: string;
  /** Local calendar date, ISO `YYYY-MM-DD` (time not announced yet). */
  date: string;
  city: string;
  region: string;
  /** Lets Eventos registration page; `null` = "Inscrições em breve". */
  registrationUrl: string | null;
  /** Sponsors confirmed by the team; empty = section hidden. */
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
    sponsors: [], // waiting: sponsor list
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
