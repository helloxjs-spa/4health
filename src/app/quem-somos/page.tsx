import type { Metadata } from "next";

import edasiLogo from "@/assets/brand/grupo-edasi-branco.png";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { StaticImage } from "@/components/ui/StaticImage";
import { manifesto, purposeMissionVision, technologyLook, values, whoWeAre } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "Manifesto, propósito, missão, visão, valores e equipe da 4Health, uma empresa do Grupo EDASI.",
};

export default function QuemSomosPage() {
  return (
    <>
      <PageHeader eyebrow="Quem somos" title={technologyLook.title}>
        <p>{whoWeAre}</p>
      </PageHeader>

      <Section id="manifesto" eyebrow="Manifesto 4Health" title={manifesto.title}>
        <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-mist">
          {manifesto.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-4 font-heading text-xl font-semibold text-gold">{manifesto.signature}</p>
        </div>
      </Section>

      <Section id="proposito" tone="raised" title="Propósito, missão e visão">
        <ul className="grid gap-4 md:grid-cols-3">
          {purposeMissionVision.map((item) => (
            <li key={item.title} className="rounded-xl border border-navy-700 bg-navy-950 p-6">
              <h3 className="text-lg font-semibold text-gold">{item.title}</h3>
              <p className="mt-3 text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="valores" title="Valores">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <li
              key={value}
              className="flex min-h-16 items-center rounded-lg border border-navy-700 px-5 py-4 font-medium text-white"
            >
              {value}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="equipe" tone="raised" eyebrow="Equipe" title="Quem constrói a 4Health">
        <TeamGrid />
      </Section>

      <Section id="grupo-edasi" eyebrow={site.groupLine} title="Educação, Segurança e Inovação em Saúde">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {site.group.url ? (
            <ExternalLink href={site.group.url} className="inline-block shrink-0 rounded-sm">
              <StaticImage image={edasiLogo} alt={site.group.name} width={160} />
            </ExternalLink>
          ) : (
            <StaticImage image={edasiLogo} alt={site.group.name} width={160} className="shrink-0" />
          )}
          <p className="max-w-2xl text-lg text-mist">
            A 4Health é a frente de tecnologia e inovação em saúde do Grupo EDASI.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
