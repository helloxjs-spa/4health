import Link from "next/link";

import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Arrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import type { EventItem } from "@/content/events";
import { dateParts } from "@/content/events";

import { EventTicket } from "./hero-art/EventTicket";

/**
 * /agenda top (gold): giant title, the next meeting's key facts as chips,
 * actions, and the ticket stack with its rotating seal. A huge outlined year
 * sits in the background. Only validated event data is shown.
 */
export function AgendaHero({ event, now }: { event: EventItem | undefined; now: Date }) {
  const parts = event ? dateParts(event.date) : null;

  return (
    <div className="tone-gold relative isolate -mt-[4.5rem] overflow-clip bg-linear-to-br from-gold via-brand-yellow to-gold">
      <div
        aria-hidden="true"
        className="bg-grid-ink absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_75%)] [background-size:48px_48px]"
      />
      {parts ? (
        <p
          aria-hidden="true"
          className="text-outline enter-fade pointer-events-none absolute right-[-2%] bottom-[-6%] -z-10 font-heading text-[11rem] leading-none font-black tracking-[-0.06em] select-none [--tone-fg:rgb(5_11_21/0.18)] sm:text-[18rem] lg:text-[24rem]"
        >
          {parts.year}
        </p>
      ) : null}

      <Container className="grid items-center gap-14 pt-28 pb-14 sm:pt-30 lg:grid-cols-[1.1fr_1fr] lg:pb-16">
        <div>
          <div className="enter flex items-center gap-4">
            <Label>Agenda</Label>
            <span className="text-sm text-fg-muted">(04)</span>
          </div>
          <AnimatedTitle
            text="Próximos encontros"
            accent={1}
            startAt={1}
            className="mt-6 text-6xl leading-[0.88] font-black tracking-[-0.05em] text-fg sm:text-7xl lg:text-[7.25rem]"
          />
          <p className="enter mt-5 max-w-xl text-lg text-fg-muted [animation-delay:500ms] sm:text-xl">
            Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e
            governança do ecossistema de saúde.
          </p>

          {event && parts ? (
            <>
              <ul className="enter mt-6 flex flex-wrap gap-3 [animation-delay:650ms]">
                <Chip label="Data" value={`${parts.day} ${parts.month} ${parts.year}`} />
                <Chip label="Local" value={`${event.city}/${event.region}`} />
                <Chip label="Inscrições" value={event.registrationUrl ? "abertas" : "em breve"} />
              </ul>
              <div className="enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:800ms]">
                <Link
                  href="#proximos"
                  className="group shine inline-flex min-h-12 items-center gap-3 rounded-full bg-navy-950 px-7 font-bold text-brand-yellow shadow-xl shadow-navy-950/25 transition-colors hover:bg-navy-800"
                >
                  Ver o evento
                  <Arrow />
                </Link>
                <Link
                  href="/seja-parceiro#formulario"
                  className="group inline-flex min-h-11 items-center gap-2 font-semibold text-fg underline decoration-navy-950/30 underline-offset-4 transition-colors hover:decoration-navy-950"
                >
                  Quero patrocinar
                  <Arrow />
                </Link>
              </div>
            </>
          ) : null}
        </div>

        {event ? <EventTicket event={event} now={now} /> : null}
      </Container>
    </div>
  );
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <li className="rounded-full border border-navy-950/15 bg-white/35 px-4 py-2 text-sm backdrop-blur-sm">
      <span className="font-semibold text-fg-muted">{label}:</span>{" "}
      <span className="font-bold text-fg">{value}</span>
    </li>
  );
}
