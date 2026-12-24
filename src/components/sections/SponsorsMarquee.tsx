import type { EventItem } from "@/content/events";
import { textToneFor } from "@/lib/color";

import { type SponsorCard, SponsorShowcase } from "./SponsorShowcase";

/**
 * Sponsors of an event, labelled as such ("Patrocinadores do <evento>"), as
 * the interactive logo marquee (SponsorShowcase). Renders nothing while the
 * event has no sponsors.
 */
export function SponsorsMarquee({ event }: { event: EventItem }) {
  if (event.sponsors.length === 0) return null;
  const sponsors: SponsorCard[] = event.sponsors.map((sponsor) => ({
    ...sponsor,
    textTone: textToneFor(sponsor.colors),
  }));
  return (
    <SponsorShowcase
      title={`Patrocinadores do ${event.title}`}
      headingId={`patrocinadores-${event.slug}`}
      sponsors={sponsors}
    />
  );
}
