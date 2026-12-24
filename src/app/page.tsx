import { CtaBand } from "@/components/sections/CtaBand";
import { EventHighlight } from "@/components/sections/EventHighlight";
import { EventGallery } from "@/components/sections/EventGallery";
import { HomeHero } from "@/components/sections/HomeHero";
import { PillarsStack } from "@/components/sections/PillarsStack";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { SponsorsMarquee } from "@/components/sections/SponsorsMarquee";
import { ThemesList } from "@/components/sections/ThemesList";
import { TopicsMarquee } from "@/components/sections/TopicsMarquee";
import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { technologyLook } from "@/content/about";
import { upcomingEvents } from "@/content/events";
import { firstHacGallery } from "@/content/gallery";

export default function HomePage() {
  // Pages render per request (root layout), so "next event" is always current.
  const now = new Date();
  const nextEvent = upcomingEvents(now)[0];

  return (
    <>
      {/* Hero — briefing section 06 (site concept). */}
      <HomeHero nextEvent={nextEvent} />
      <QuickLinks />

      {/* Who we are: label on the left, oversized statement on the right (editorial grid). */}
      <section
        id="quem-somos"
        aria-labelledby="quem-somos-titulo"
        className="tone-light relative isolate overflow-clip bg-surface pt-28 pb-24 sm:pt-36 sm:pb-32"
      >
        <Aurora variant="light" />
        <Container className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
          <Label className="reveal lg:sticky lg:top-28 lg:self-start">Quem somos</Label>
          <div>
            <AnimatedTitle
              as="h2"
              id="quem-somos-titulo"
              trigger="scroll"
              text="Mais do que eventos. Um ecossistema de conexões."
              accent={3}
              className="text-4xl leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-6xl lg:text-7xl"
            />
            <ScrollWords
              text="Aproximamos quem conhece os desafios da saúde de quem pode contribuir para sua evolução."
              className="mt-12 max-w-4xl text-2xl leading-snug font-semibold tracking-[-0.01em] text-fg sm:text-4xl"
            />

            <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
              <div className="reveal space-y-5 text-lg text-fg-muted">
                {technologyLook.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <div className="pt-3">
                  <ButtonLink href="/quem-somos" variant="outline" arrow>
                    Leia nosso manifesto
                  </ButtonLink>
                </div>
              </div>

              <div className="reveal-right group glass-light glass-reflect rounded-[2rem] p-7 sm:p-9">
                <h3 className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">
                  Para quem atuamos
                </h3>
                <ul className="mt-5 divide-y divide-line" aria-label="Para quem atuamos">
                  {technologyLook.audiences.map((audience, index) => (
                    <li key={audience} className="flex items-baseline gap-4 py-4">
                      <span
                        aria-hidden="true"
                        className="font-heading text-sm font-bold text-accent tabular-nums"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xl font-bold tracking-[-0.01em] text-fg">{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars: sticky title, cards stacking while scrolling. */}
      <section
        id="pilares"
        aria-labelledby="pilares-titulo"
        className="tone-dark relative isolate overflow-clip bg-navy-950 py-24 sm:py-32"
      >
        <Aurora />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Label className="reveal">Como atuamos</Label>
            <AnimatedTitle
              as="h2"
              id="pilares-titulo"
              trigger="scroll"
              text="Nossos pilares"
              accent={1}
              accentClassName="text-brand-yellow"
              className="mt-5 text-5xl leading-[0.95] font-black tracking-[-0.045em] text-fg sm:text-7xl lg:text-8xl"
            />
          </div>
          <PillarsStack />
        </Container>
      </section>

      <TopicsMarquee />

      {/* Community: editorial rows of themes. */}
      <section
        id="comunidade"
        aria-labelledby="comunidade-titulo"
        className="tone-light relative isolate overflow-clip bg-surface py-24 sm:py-32"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <Label className="reveal">Conteúdos, eventos e comunidade</Label>
            <div className="max-w-4xl">
              <AnimatedTitle
                as="h2"
                id="comunidade-titulo"
                trigger="scroll"
                text="Conhecimento que aproxima. Conexões que fortalecem."
                accent={3}
                className="text-4xl leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-6xl"
              />
              <p className="reveal mt-6 max-w-2xl text-lg text-fg-muted">
                A evolução da saúde digital também passa pela troca de experiências. Conectamos profissionais,
                organizações e parceiros em torno de temas relevantes para o setor.
              </p>
            </div>
          </div>
          <div className="mt-16">
            <ThemesList />
          </div>
          <div className="reveal mt-12">
            <ButtonLink href="/iniciativas" variant="outline" arrow>
              Conheça nossas iniciativas
            </ButtonLink>
          </div>
        </Container>
      </section>

      {nextEvent ? (
        <>
          <EventHighlight event={nextEvent} now={now} />
          <SponsorsMarquee event={nextEvent} />
        </>
      ) : null}

      <EventGallery gallery={firstHacGallery} />

      <CtaBand />
    </>
  );
}
