import { CtaBand } from "@/components/sections/CtaBand";
import { EventHighlight } from "@/components/sections/EventHighlight";
import { HomeHero } from "@/components/sections/HomeHero";
import { PillarsGrid } from "@/components/sections/PillarsGrid";
import { SponsorsMarquee } from "@/components/sections/SponsorsMarquee";
import { ThemesGrid } from "@/components/sections/ThemesGrid";
import { TopicsMarquee } from "@/components/sections/TopicsMarquee";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { technologyLook } from "@/content/about";
import { upcomingEvents } from "@/content/events";

export default function HomePage() {
  // Pages render per request (root layout), so "next event" is always current.
  const now = new Date();
  const nextEvent = upcomingEvents(now)[0];

  return (
    <>
      {/* Hero — briefing section 06 (site concept). */}
      <HomeHero nextEvent={nextEvent} />

      <Section id="quem-somos" eyebrow="Quem somos" title="Mais do que eventos. Um ecossistema de conexões.">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="reveal space-y-5 text-lg text-fg-muted">
            <p className="text-xl font-medium text-fg">
              Aproximamos quem conhece os desafios da saúde de quem pode contribuir para sua evolução.
            </p>
            {technologyLook.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="pt-3">
              <ButtonLink href="/quem-somos" variant="outline" arrow>
                Leia nosso manifesto
              </ButtonLink>
            </div>
          </div>

          <div className="reveal tone-dark relative isolate overflow-hidden rounded-3xl bg-surface p-8 shadow-2xl shadow-navy-950/30 sm:p-10">
            <div aria-hidden="true" className="glow glow-gold -top-24 -right-24 -z-10 size-72" />
            <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
            <h3 className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">
              Para quem atuamos
            </h3>
            <ul className="mt-6 space-y-3" aria-label="Para quem atuamos">
              {technologyLook.audiences.map((audience) => (
                <li
                  key={audience}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white/5 px-5 py-4 transition-colors hover:border-gold"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/15 text-gold transition-transform duration-300 group-hover:scale-110"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="size-4"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 10 3.5 3.5L15 7" />
                    </svg>
                  </span>
                  <span className="font-medium text-fg">{audience}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <TopicsMarquee />

      <Section id="pilares" tone="light-alt" eyebrow="Como atuamos" title="Nossos pilares" centered>
        <PillarsGrid detailed />
      </Section>

      {nextEvent ? (
        <>
          <EventHighlight event={nextEvent} now={now} />
          <SponsorsMarquee event={nextEvent} />
        </>
      ) : null}

      <Section
        id="comunidade"
        eyebrow="Conteúdos, eventos e comunidade"
        title="Conhecimento que aproxima. Conexões que fortalecem."
        intro={
          <p>
            A evolução da saúde digital também passa pela troca de experiências. Conectamos profissionais,
            organizações e parceiros em torno de temas relevantes para o setor.
          </p>
        }
      >
        <ThemesGrid />
        <div className="reveal mt-10">
          <ButtonLink href="/iniciativas" variant="outline" arrow>
            Conheça nossas iniciativas
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
