import type { Metadata } from "next";

import edasiLogo from "@/assets/brand/grupo-edasi-branco.png";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Eyebrow, Section } from "@/components/ui/Section";
import { StaticImage } from "@/components/ui/StaticImage";
import { manifesto, purposeMissionVision, technologyLook, values, whoWeAre } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "Manifesto, propósito, missão, visão, valores e equipe da 4Health, uma empresa do Grupo EDASI.",
};

export default function QuemSomosPage() {
  const [opening, ...rest] = manifesto.paragraphs;
  // Paragraphs shown before "Continuar lendo" (after the highlighted opening).
  const VISIBLE_PARAGRAPHS = 2;
  return (
    <>
      <PageHeader eyebrow="Quem somos" title={technologyLook.title}>
        <p>{whoWeAre}</p>
      </PageHeader>

      {/* Manifesto: sticky title on large screens, text flowing beside it. */}
      <section
        id="manifesto"
        aria-labelledby="manifesto-titulo"
        className="tone-light bg-surface py-20 sm:py-24"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Manifesto 4Health</Eyebrow>
            <h2
              id="manifesto-titulo"
              className="mt-3 text-3xl leading-tight font-bold tracking-tight text-fg sm:text-4xl"
            >
              {manifesto.title}
            </h2>
            <div
              aria-hidden="true"
              className="mt-8 h-1 w-20 rounded-full bg-linear-to-r from-gold to-brand-yellow"
            />
          </div>
          {/* Long text: the first paragraphs are shown, the rest opens on demand (native
              <details>: no JS, keyboard and screen-reader friendly, text stays in the page). */}
          <div className="max-w-2xl space-y-4 leading-relaxed text-fg-muted">
            <p className="reveal border-l-4 border-gold pl-5 text-xl leading-snug font-medium text-fg">
              {opening}
            </p>
            {rest.slice(0, VISIBLE_PARAGRAPHS).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <details className="group">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full py-2 font-semibold text-accent hover:underline [&::-webkit-details-marker]:hidden">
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
              <div className="enter-fade mt-2 space-y-4 [animation-duration:0.5s]">
                {rest.slice(VISIBLE_PARAGRAPHS).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
            <p className="pt-2 font-heading text-lg font-bold text-accent">{manifesto.signature}</p>
          </div>
        </div>
      </section>

      <Section id="proposito" tone="dark" eyebrow="O que nos move" title="Propósito, missão e visão">
        <div aria-hidden="true" className="glow glow-gold drift -top-40 right-0 size-[460px]" />
        <ul className="relative grid gap-5 md:grid-cols-3">
          {purposeMissionVision.map((item, index) => (
            <li
              key={item.title}
              className="reveal card-hover rounded-2xl border border-line bg-white/5 p-8 backdrop-blur"
            >
              <span aria-hidden="true" className="font-heading text-5xl font-bold text-gold/30">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold text-accent">{item.title}</h3>
              <p className="mt-3 text-fg-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="valores" tone="light-alt" eyebrow="No que acreditamos" title="Valores">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li
              key={value}
              className="reveal card-hover group flex min-h-20 items-center gap-4 rounded-2xl border border-line bg-card px-5 py-4 font-semibold text-fg"
            >
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-gold/20 text-accent transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-950"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m5 10 3.5 3.5L15 7" />
                </svg>
              </span>
              {value}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="equipe" eyebrow="Equipe" title="Quem constrói a 4Health">
        <TeamGrid />
      </Section>

      {/* Dark on purpose: the official Grupo EDASI logo is white. */}
      <Section
        id="grupo-edasi"
        tone="dark"
        eyebrow={site.groupLine}
        title="Educação, Segurança e Inovação em Saúde"
      >
        <div className="reveal flex flex-col gap-8 sm:flex-row sm:items-center">
          {site.group.url ? (
            <ExternalLink href={site.group.url} className="inline-block shrink-0 rounded-sm">
              <StaticImage image={edasiLogo} alt={site.group.name} width={160} />
            </ExternalLink>
          ) : (
            <StaticImage image={edasiLogo} alt={site.group.name} width={160} className="shrink-0" />
          )}
          <p className="max-w-2xl border-l border-line pl-8 text-lg text-fg-muted">
            A 4Health é a frente de tecnologia e inovação em saúde do Grupo EDASI.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
