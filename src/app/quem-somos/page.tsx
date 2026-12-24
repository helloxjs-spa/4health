import type { Metadata } from "next";

import edasiLogo from "@/assets/brand/grupo-edasi-branco.png";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Label } from "@/components/ui/Label";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { StaticImage } from "@/components/ui/StaticImage";
import { manifesto, purposeMissionVision, technologyLook, values, whoWeAre } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "Manifesto, propósito, missão, visão, valores e equipe da 4Health, uma empresa do Grupo EDASI.",
};

const headingClass = "text-4xl leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-6xl";

export default function QuemSomosPage() {
  const [opening, ...rest] = manifesto.paragraphs;
  // Paragraphs shown before "Continuar lendo" (after the highlighted opening).
  const VISIBLE_PARAGRAPHS = 2;
  return (
    <>
      <PageIntro label="Quem somos" index={2} title={technologyLook.title} accent={4} tone="ivory">
        <p>{whoWeAre}</p>
      </PageIntro>

      {/* Manifesto: sticky title on large screens, opening lit word by word, text flowing beside it. */}
      <section
        id="manifesto"
        aria-labelledby="manifesto-titulo"
        className="tone-dark relative isolate overflow-clip bg-navy-950 py-24 sm:py-32"
      >
        <Aurora />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Label className="reveal">Manifesto 4Health</Label>
            <AnimatedTitle
              as="h2"
              id="manifesto-titulo"
              trigger="scroll"
              text={manifesto.title}
              accent={2}
              accentClassName="text-brand-yellow"
              className={`mt-5 ${headingClass}`}
            />
          </div>
          {/* Long text: the first paragraphs are shown, the rest opens on demand (native
              <details>: no JS, keyboard and screen-reader friendly, text stays in the page). */}
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-fg-muted">
            <ScrollWords
              text={opening}
              className="text-3xl leading-tight font-bold tracking-[-0.02em] text-fg sm:text-4xl"
            />
            {rest.slice(0, VISIBLE_PARAGRAPHS).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <details className="group">
              <summary className="glass inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full px-5 font-semibold text-accent [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Continuar lendo o manifesto</span>
                <span className="hidden group-open:inline">Mostrar menos</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="size-4 transition-transform duration-300 group-open:rotate-180"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="m5 8 5 5 5-5" />
                </svg>
              </summary>
              <div className="enter-fade mt-5 space-y-5 [animation-duration:0.5s]">
                {rest.slice(VISIBLE_PARAGRAPHS).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
            <p className="border-t border-line pt-6 font-heading text-lg font-bold text-accent">
              {manifesto.signature}
            </p>
          </div>
        </Container>
      </section>

      {/* Purpose, mission, vision: three glass panes over a soft colour field. */}
      <section
        id="proposito"
        aria-labelledby="proposito-titulo"
        className="tone-light relative isolate overflow-clip bg-surface py-24 sm:py-32"
      >
        <Aurora variant="light" />
        <Container>
          <Label className="reveal">O que nos move</Label>
          <AnimatedTitle
            as="h2"
            id="proposito-titulo"
            trigger="scroll"
            text="Propósito, missão e visão"
            className={`mt-5 max-w-4xl ${headingClass}`}
          />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {purposeMissionVision.map((item, index) => (
              <li
                key={item.title}
                className="reveal group glass-light glass-reflect flex min-h-80 flex-col justify-between gap-10 rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 motion-reduce:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="text-outline font-heading text-7xl leading-none font-black"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-3xl font-black tracking-[-0.02em] text-fg">{item.title}</h3>
                  <p className="mt-3 text-lg text-fg-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Values: large frosted pills that fill with gold on hover. */}
      <section
        id="valores"
        aria-labelledby="valores-titulo"
        className="tone-dark relative isolate overflow-clip bg-linear-to-br from-navy-800 via-navy-900 to-navy-950 py-24 sm:py-32"
      >
        <Aurora />
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <Label className="reveal">No que acreditamos</Label>
            <AnimatedTitle
              as="h2"
              id="valores-titulo"
              trigger="scroll"
              text="Valores"
              className="mt-5 text-5xl leading-[0.95] font-black tracking-[-0.045em] text-fg sm:text-7xl"
            />
          </div>
          <ul className="flex flex-wrap content-start gap-3 sm:gap-4">
            {values.map((value) => (
              <li
                key={value}
                className="reveal glass rounded-full px-6 py-3.5 text-lg font-bold text-fg transition-colors duration-300 hover:bg-gold hover:text-navy-950 sm:px-8 sm:py-4 sm:text-2xl"
              >
                {value}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        id="equipe"
        aria-labelledby="equipe-titulo"
        className="tone-light relative isolate overflow-clip bg-surface py-24 sm:py-32"
      >
        <Container>
          <div className="flex flex-col gap-5 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Label className="reveal">Equipe</Label>
              <AnimatedTitle
                as="h2"
                id="equipe-titulo"
                trigger="scroll"
                text="Quem constrói a 4Health"
                accent={1}
                className={`mt-5 ${headingClass}`}
              />
            </div>
          </div>
          <div className="mt-14">
            <TeamGrid />
          </div>
        </Container>
      </section>

      {/* Dark on purpose: the official Grupo EDASI logo is white. */}
      <section
        id="grupo-edasi"
        aria-labelledby="grupo-edasi-titulo"
        className="tone-dark relative isolate overflow-clip bg-navy-950 py-20 sm:py-24"
      >
        <Aurora />
        <Container>
          <div className="reveal glass glass-gloss glass-reflect group grid gap-8 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
            {site.group.url ? (
              <ExternalLink href={site.group.url} className="inline-block shrink-0 rounded-sm">
                <StaticImage image={edasiLogo} alt={site.group.name} width={180} />
              </ExternalLink>
            ) : (
              <StaticImage image={edasiLogo} alt={site.group.name} width={180} className="shrink-0" />
            )}
            <div className="lg:border-l lg:border-line lg:pl-14">
              <Label>{site.groupLine}</Label>
              <h2
                id="grupo-edasi-titulo"
                className="mt-3 text-3xl leading-tight font-black tracking-[-0.03em] text-fg sm:text-4xl"
              >
                Educação, Segurança e Inovação em Saúde
              </h2>
              <p className="mt-4 max-w-2xl text-lg text-fg-muted">
                A 4Health é a frente de tecnologia e inovação em saúde do Grupo EDASI.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
