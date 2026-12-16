import { buttonClasses } from "@/components/ui/ButtonLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { EventItem } from "@/content/events";
import { formatEventDate } from "@/content/events";
import { whatsappUrl } from "@/content/site";

/**
 * One event in /agenda. Shows only validated data: registration button when
 * the Lets Eventos link exists, "Inscrições em breve" otherwise; sponsors
 * only when the team has confirmed them.
 */
export function EventCard({ event, past = false }: { event: EventItem; past?: boolean }) {
  const headingId = `evento-${event.slug}`;
  return (
    <article aria-labelledby={headingId} className="rounded-xl border border-navy-700 bg-navy-950 p-6 sm:p-8">
      <h3 id={headingId} className="text-xl font-bold text-white sm:text-2xl">
        {event.title}
      </h3>

      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Data</dt>
          <dd className="mt-1 text-white">
            <time dateTime={event.date}>{formatEventDate(event.date)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Local</dt>
          <dd className="mt-1 text-white">
            {event.city}/{event.region}
          </dd>
        </div>
      </dl>

      {event.sponsors.length > 0 ? (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-gold">Patrocinadores</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {event.sponsors.map((sponsor) => (
              <li
                key={sponsor.name}
                className="rounded-md border border-navy-700 px-3 py-1 text-sm text-mist"
              >
                {sponsor.name}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {past ? null : (
        <div className="mt-8 border-t border-navy-700 pt-6">
          {event.registrationUrl ? (
            <ExternalLink href={event.registrationUrl} className={buttonClasses("primary")}>
              Fazer inscrição
            </ExternalLink>
          ) : (
            <>
              <p className="inline-flex rounded-md border border-brand-yellow px-3 py-1 text-sm font-semibold text-brand-yellow">
                Inscrições em breve
              </p>
              <p className="mt-3 text-mist">
                O link de inscrição será publicado nesta página assim que estiver disponível.
              </p>
              <ExternalLink href={whatsappUrl()} className={buttonClasses("outline", "mt-5")}>
                Saber mais pelo WhatsApp
              </ExternalLink>
            </>
          )}
        </div>
      )}
    </article>
  );
}
