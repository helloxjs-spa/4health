import Link from "next/link";

import { CtaBand } from "@/components/sections/CtaBand";
import { EventHighlight } from "@/components/sections/EventHighlight";
import { HeroNetwork } from "@/components/sections/HeroNetwork";
import { PillarsGrid } from "@/components/sections/PillarsGrid";
import { ThemesGrid } from "@/components/sections/ThemesGrid";
import { TopicsMarquee } from "@/components/sections/TopicsMarquee";
import { Arrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { technologyLook } from "@/content/about";
import { dateParts, upcomingEvents } from "@/content/events";

export default function HomePage() {
  // Pages render per request (root layout), so "next event" is always current.
  const now = new Date();
  const nextEvent = upcomingEvents(now)[0];
  const nextParts = nextEvent ? dateParts(nextEvent.date) : null;

  return (
    <>
      {/* Hero — briefing section 06 (site concept). */}
      <div className="tone-dark relative isolate overflow-hidden bg-surface">
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="glow glow-gold drift -top-32 right-[5%] -z-10 size-[560px]" />
        <div
          aria-hidden="true"
          className="glow glow-blue drift bottom-[-30%] left-[-10%] -z-10 size-[600px] [animation-delay:-8s]"
        />
        <Container className="grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
            {nextEvent && nextParts ? (
              <Link
                href="/agenda"
                className="group enter inline-flex items-center gap-3 rounded-full border border-gold/40 bg-white/5 py-1.5 pr-4 pl-2 text-sm text-fg backdrop-blur transition-colors hover:border-gold"
              >
                <span className="relative flex size-2.5">
                  <span aria-hidden="true" className="ping-soft absolute inset-0 rounded-full bg-gold" />
                  <span aria-hidden="true" className="relative size-2.5 rounded-full bg-gold" />
                </span>
                <span>
                  <span className="font-semibold text-gold">Próximo encontro:</span> {nextParts.day}{" "}
                  {nextParts.month} {nextParts.year} · {nextEvent.city}/{nextEvent.region}
                </span>
                <Arrow className="text-gold" />
              </Link>
            ) : null}
            <div className="enter mt-8 [animation-delay:100ms]">
              <Eyebrow>Conhecimento • Colaboração • Inovação</Eyebrow>
            </div>
            <h1 className="enter mt-5 text-4xl leading-[1.05] font-bold tracking-tight text-fg [animation-delay:200ms] sm:text-6xl xl:text-[4.25rem]">
              O futuro da saúde se constrói{" "}
              <span className="bg-linear-to-r from-gold to-brand-yellow bg-clip-text text-transparent">
                em conjunto.
              </span>
            </h1>
            <p className="enter mt-7 max-w-xl text-lg text-fg-muted [animation-delay:300ms] sm:text-xl">
              Conectamos profissionais, instituições e empresas para impulsionar a evolução tecnológica e a
              resiliência da saúde.
            </p>
            <div className="enter mt-10 flex flex-wrap gap-3 [animation-delay:400ms]">
              <ButtonLink href="/quem-somos" arrow>
                Conheça a 4Health
              </ButtonLink>
              <ButtonLink href="/seja-parceiro" variant="outline">
                Seja nosso parceiro
              </ButtonLink>
            </div>
          </div>
          <div className="enter-scale relative mx-auto w-full max-w-md [animation-delay:250ms] lg:max-w-none">
            <HeroNetwork className="float w-full" />
          </div>
        </Container>
      </div>

      <TopicsMarquee />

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

      <Section id="pilares" tone="light-alt" eyebrow="Como atuamos" title="Nossos pilares" centered>
        <PillarsGrid detailed />
      </Section>

      {nextEvent ? <EventHighlight event={nextEvent} now={now} /> : null}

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
