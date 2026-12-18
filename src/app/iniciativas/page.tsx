import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { PillarsGrid } from "@/components/sections/PillarsGrid";
import { ThemesGrid } from "@/components/sections/ThemesGrid";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Nossas iniciativas",
  description:
    "Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e governança do ecossistema de saúde.",
};

export default function IniciativasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Encontros e relacionamento"
        title="Espaço para boas conversas e novas perspectivas."
      >
        <p>
          Eventos e iniciativas que aproximam lideranças de tecnologia, segurança, risco, privacidade e
          governança do ecossistema de saúde.
        </p>
        <p>
          Uma atuação que combina conteúdo, educação e relacionamento para ampliar o diálogo entre pessoas e
          organizações.
        </p>
      </PageHeader>

      <Section id="como-atuamos" title="Como atuamos">
        <PillarsGrid detailed />
      </Section>

      <Section id="temas" tone="light-alt" title="Temas que nos movem">
        <ThemesGrid />
      </Section>

      <CtaBand
        title="Quer participar das próximas iniciativas?"
        text="Fale com a equipe da 4Health e acompanhe os próximos encontros."
      />
    </>
  );
}
