import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { countdownLabel, type EventItem, formatEventDate } from "@/content/events";

import { DateTile } from "./DateTile";
import { HeroNetwork } from "./HeroNetwork";

/** Home: dark feature band with the next event (validated data only). */
export function EventHighlight({ event, now }: { event: EventItem; now: Date }) {
  const countdown = countdownLabel(event, now);
  return (
    <section
      aria-labelledby="proximo-encontro-titulo"
      className="tone-dark relative isolate overflow-hidden bg-surface py-20 sm:py-24"
    >
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="glow glow-gold drift top-1/2 left-1/4 -z-10 size-[460px] -translate-y-1/2"
      />
      <HeroNetwork className="absolute top-1/2 -right-40 -z-10 hidden w-[640px] -translate-y-1/2 opacity-40 lg:block" />
      <Container>
        <div className="reveal flex flex-col gap-10 md:flex-row md:items-center">
          <DateTile date={event.date} size="lg" />
          <div className="max-w-2xl">
            <Eyebrow>Próximo encontro</Eyebrow>
            <h2
              id="proximo-encontro-titulo"
              className="mt-3 text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl"
            >
              {event.title}
            </h2>
            <p className="mt-4 text-lg text-fg-muted">
              <time dateTime={event.date}>{formatEventDate(event.date)}</time> · {event.city}/{event.region}
            </p>
            {countdown ? <p className="mt-2 font-semibold text-gold">{countdown}</p> : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/agenda" arrow>
                Ver na agenda
              </ButtonLink>
              <ButtonLink href="/seja-parceiro" variant="outline">
                Quero patrocinar
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
