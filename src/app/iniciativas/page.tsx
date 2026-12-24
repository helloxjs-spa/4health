import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { InitiativeWords } from "@/components/sections/hero-art/InitiativeWords";
import { PageIntro } from "@/components/sections/PageIntro";
import { PillarsStack } from "@/components/sections/PillarsStack";
import { ThemesList } from "@/components/sections/ThemesList";
import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";

export const metadata: Metadata = {
  title: "Nossas iniciativas",
  description:
    "Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e governança do ecossistema de saúde.",
};

export default function IniciativasPage() {
  return (
    <>
      <PageIntro
        label="Encontros e relacionamento"
        index={3}
        title="Espaço para boas conversas e novas perspectivas."
        accent={2}
        tone="night"
        art={<InitiativeWords />}
      >
        <p>
          Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e
          governança do ecossistema de saúde.
        </p>
        <p>
          Uma atuação que combina conteúdo, educação e relacionamento para ampliar o diálogo entre pessoas e
          organizações.
        </p>
      </PageIntro>

      {/* Pillars: sticky title, cards stacking while scrolling (on ivory, after the dark top). */}
      <section
        id="como-atuamos"
        aria-labelledby="como-atuamos-titulo"
        className="tone-light relative isolate overflow-clip bg-surface py-24 sm:py-32"
      >
        <Aurora variant="light" />
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Label className="reveal">Pilares</Label>
            <AnimatedTitle
              as="h2"
              id="como-atuamos-titulo"
              trigger="scroll"
              text="Como atuamos"
              accent={1}
              className="mt-5 text-5xl leading-[0.95] font-black tracking-[-0.045em] text-fg sm:text-7xl"
            />
          </div>
          <PillarsStack />
        </Container>
      </section>

      <section
        id="temas"
        aria-labelledby="temas-titulo"
        className="tone-dark relative isolate overflow-clip bg-navy-950 py-24 sm:py-32"
      >
        <Aurora />
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <Label className="reveal">Conteúdos</Label>
            <AnimatedTitle
              as="h2"
              id="temas-titulo"
              trigger="scroll"
              text="Temas que nos movem"
              accent={2}
              accentClassName="text-brand-yellow"
              className="text-4xl leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-6xl"
            />
          </div>
          <div className="mt-16">
            <ThemesList />
          </div>
        </Container>
      </section>

      <CtaBand
        title="Quer participar das próximas iniciativas?"
        text="Fale com a equipe da 4Health e acompanhe os próximos encontros."
      />
    </>
  );
}
