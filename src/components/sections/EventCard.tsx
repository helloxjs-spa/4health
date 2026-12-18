import { buttonClasses } from "@/components/ui/ButtonLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { EventItem } from "@/content/events";
import { formatEventDate } from "@/content/events";
import { whatsappUrl } from "@/content/site";

import { DateTile } from "./DateTile";

/**
 * One event in /agenda. Shows only validated data: registration button when
 * the Lets Eventos link exists, "Inscrições em breve" otherwise; sponsors
 * only when the team has confirmed them.
 */
export function EventCard({
  event,
  past = false,
  countdown,
}: {
  event: EventItem;
  past?: boolean;
  countdown?: string | null;
}) {
  const headingId = `evento-${event.slug}`;
  return (
    <article
      aria-labelledby={headingId}
      className="reveal card-hover flex flex-col gap-8 rounded-3xl border border-line bg-card p-6 sm:p-10 md:flex-row"
    >
      <DateTile date={event.date} />

      <div className="flex-1">
        {countdown ? (
          <p className="inline-flex items-center gap-2 rounded-full bg-navy-950 px-3 py-1 text-xs font-semibold text-gold">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-gold" />
              <span className="relative size-2 rounded-full bg-gold" />
            </span>
            {countdown}
          </p>
        ) : null}
        <h3 id={headingId} className="mt-3 text-2xl leading-tight font-bold text-fg sm:text-3xl">
          {event.title}
        </h3>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Data</dt>
            <dd className="mt-1 text-fg">
              <time dateTime={event.date}>{formatEventDate(event.date)}</time>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Local</dt>
            <dd className="mt-1 text-fg">
              {event.city}/{event.region}
            </dd>
          </div>
        </dl>

        {event.sponsors.length > 0 ? (
          <div className="mt-6">
            <h4 className="text-sm font-semibold text-accent">Patrocinadores</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {event.sponsors.map((sponsor) => (
                <li
                  key={sponsor.name}
                  className="rounded-full border border-line px-3 py-1 text-sm text-fg-muted"
                >
                  {sponsor.name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {past ? null : (
          <div className="mt-8 border-t border-line pt-6">
            {event.registrationUrl ? (
              <ExternalLink href={event.registrationUrl} className={buttonClasses("primary")}>
                Fazer inscrição
              </ExternalLink>
            ) : (
              <>
                <p className="inline-flex rounded-full border border-accent px-3 py-1 text-sm font-semibold text-accent">
                  Inscrições em breve
                </p>
                <p className="mt-3 text-fg-muted">
                  O link de inscrição será publicado nesta página assim que estiver disponível.
                </p>
                <ExternalLink href={whatsappUrl()} className={buttonClasses("outline", "mt-5")}>
                  Saber mais pelo WhatsApp
                </ExternalLink>
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
