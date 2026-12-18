import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Eyebrow } from "@/components/ui/Section";
import { StaticImage } from "@/components/ui/StaticImage";
import type { EventItem, EventSponsor } from "@/content/events";

/** Enough tiles per half for the loop to cover wide screens. */
const MIN_TILES = 8;
const LOGO_HEIGHT = 48;
const LOGO_MAX_WIDTH = 136;

function SponsorLogo({ sponsor, decorative }: { sponsor: EventSponsor; decorative: boolean }) {
  const { logo } = sponsor;
  const width = Math.min(LOGO_MAX_WIDTH, Math.round((logo.width / logo.height) * LOGO_HEIGHT));
  return (
    <StaticImage
      image={logo}
      alt={decorative ? "" : sponsor.name}
      width={width}
      className="max-h-12 w-auto object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
    />
  );
}

const tileClass =
  "group flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-line bg-white px-5 shadow-sm transition-colors duration-300 hover:border-gold sm:h-24 sm:w-48 sm:px-6";

/**
 * Logo marquee ("esteira") with an event's confirmed sponsors, labelled as
 * such. The visible list is the accessible one (one entry per sponsor, with
 * links); the copies that make the loop seamless are aria-hidden and not
 * focusable. Pauses on hover; with reduced motion it becomes a static grid.
 * Renders nothing while the event has no confirmed sponsors.
 */
export function SponsorsMarquee({ event }: { event: EventItem }) {
  const { sponsors } = event;
  if (sponsors.length === 0) return null;

  const copies = Math.max(1, Math.ceil(MIN_TILES / sponsors.length));
  const headingId = `patrocinadores-${event.slug}`;

  const decorativeTiles = (count: number, keyPrefix: string) =>
    Array.from({ length: count }, (_, copy) =>
      sponsors.map((sponsor) => (
        <div key={`${keyPrefix}-${String(copy)}-${sponsor.name}`} className={tileClass}>
          <SponsorLogo sponsor={sponsor} decorative />
        </div>
      )),
    );

  return (
    <section
      aria-labelledby={headingId}
      className="tone-light border-y border-line bg-surface py-16 sm:py-20"
    >
      <Container className="reveal text-center">
        <Eyebrow centered>Patrocínio</Eyebrow>
        <h2
          id={headingId}
          className="mx-auto mt-4 max-w-3xl text-2xl leading-tight font-bold text-fg sm:text-3xl"
        >
          Patrocinadores do {event.title}
        </h2>
      </Container>

      <div className="marquee mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
        <div className="marquee-track flex w-max motion-reduce:w-auto motion-reduce:justify-center">
          <div className="flex shrink-0 gap-6 pr-6 motion-reduce:shrink motion-reduce:px-5">
            <ul
              aria-label="Patrocinadores"
              className="flex gap-6 motion-reduce:flex-wrap motion-reduce:justify-center"
            >
              {sponsors.map((sponsor) => (
                <li key={sponsor.name} className="flex">
                  {sponsor.url ? (
                    <ExternalLink href={sponsor.url} className={tileClass}>
                      <SponsorLogo sponsor={sponsor} decorative={false} />
                    </ExternalLink>
                  ) : (
                    <div className={tileClass}>
                      <SponsorLogo sponsor={sponsor} decorative={false} />
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {copies > 1 ? (
              <div aria-hidden="true" className="flex gap-6 motion-reduce:hidden">
                {decorativeTiles(copies - 1, "a")}
              </div>
            ) : null}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-6 pr-6 motion-reduce:hidden">
            {decorativeTiles(copies, "b")}
          </div>
        </div>
      </div>
    </section>
  );
}
