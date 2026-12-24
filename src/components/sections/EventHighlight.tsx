import { ButtonLink } from "@/components/ui/ButtonLink";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { countdownLabel, dateParts, type EventItem, formatEventDate } from "@/content/events";

/**
 * Home: the next event inside a large glass showcase — oversized day number
 * on one side, title, date and actions on the other (validated data only).
 */
export function EventHighlight({ event, now }: { event: EventItem; now: Date }) {
  const countdown = countdownLabel(event, now);
  const { day, month, year } = dateParts(event.date);
  return (
    <section
      aria-labelledby="proximo-encontro-titulo"
      className="tone-dark relative isolate overflow-clip bg-navy-950 py-24 sm:py-32"
    >
      <Aurora />
      <Container>
        <Label className="reveal">Próximo encontro</Label>
        <div className="reveal-zoom group glass glass-gloss glass-reflect mt-8 grid gap-10 rounded-[2.5rem] p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16">
          <div aria-hidden="true" className="flex items-end gap-4 lg:flex-col lg:items-start lg:gap-0">
            <span className="font-heading text-[7rem] leading-[0.8] font-black tracking-[-0.06em] text-brand-yellow sm:text-[10rem] lg:text-[12rem]">
              {day}
            </span>
            <span className="pb-2 font-heading text-2xl font-black tracking-[0.2em] text-fg uppercase lg:pt-4 lg:pb-0">
              {month} <span className="text-fg-muted">{year}</span>
            </span>
          </div>
          <div className="lg:border-l lg:border-line lg:pl-16">
            {countdown ? (
              <p className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1.5 text-sm font-bold text-gold">
                <span aria-hidden="true" className="size-2 rounded-full bg-gold" />
                {countdown}
              </p>
            ) : null}
            <h2
              id="proximo-encontro-titulo"
              className="mt-5 text-3xl leading-[1.02] font-black tracking-[-0.03em] text-fg sm:text-5xl"
            >
              {event.title}
            </h2>
            <p className="mt-5 text-lg text-fg-muted">
              <time dateTime={event.date}>{formatEventDate(event.date)}</time> · {event.city}/{event.region}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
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
