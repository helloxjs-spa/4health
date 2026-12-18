import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { EventCard } from "@/components/sections/EventCard";
import { PageHeader } from "@/components/sections/PageHeader";
import { SponsorsMarquee } from "@/components/sections/SponsorsMarquee";
import { Section } from "@/components/ui/Section";
import { countdownLabel, pastEvents, upcomingEvents } from "@/content/events";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Próximos encontros da 4Health com lideranças de tecnologia, segurança, risco, privacidade e governança do ecossistema de saúde.",
};

export default function AgendaPage() {
  // Every page renders per request (root layout), so "upcoming" is always current.
  const now = new Date();
  const upcoming = upcomingEvents(now);
  const past = pastEvents(now);

  return (
    <>
      <PageHeader eyebrow="Agenda" title="Próximos encontros">
        <p>
          Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e
          governança do ecossistema de saúde.
        </p>
      </PageHeader>

      <Section id="proximos" title="Próximos eventos">
        {upcoming.length > 0 ? (
          <ul className="space-y-6">
            {upcoming.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} countdown={countdownLabel(event, now)} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-lg text-fg-muted">Novos encontros serão anunciados em breve.</p>
        )}
      </Section>

      {upcoming.map((event) => (
        <SponsorsMarquee key={event.slug} event={event} />
      ))}

      {past.length > 0 ? (
        <Section id="realizados" tone="light-alt" title="Eventos realizados">
          <ul className="space-y-6">
            {past.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} past />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand
        title="Quer apoiar ou patrocinar um encontro?"
        text="Fale com a equipe da 4Health. Nós enviamos o mídia kit com as opções de participação."
        emailSubject="Patrocínio de eventos da 4Health"
      />
    </>
  );
}
