import type { Metadata } from "next";

import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Seja um parceiro",
  description:
    "Instituições, empresas, especialistas e patrocinadores: aproxime sua organização de oportunidades de conteúdo, eventos e relacionamento.",
};

// Profiles from the briefing (section 07: "Instituições, empresas,
// especialistas e patrocinadores"); descriptions echo the manifesto.
const profiles = [
  {
    title: "Instituições de saúde",
    text: "Compartilhe experiências, conheça novas possibilidades e participe da construção de iniciativas para o setor.",
  },
  {
    title: "Empresas de tecnologia",
    text: "Compreenda as reais necessidades das instituições de saúde e participe do diálogo com o ecossistema.",
  },
  {
    title: "Especialistas",
    text: "Contribua com conhecimento em tecnologia, inovação e cibersegurança na saúde.",
  },
  {
    title: "Patrocinadores",
    text: "Associe sua marca aos encontros da 4Health. Nossa equipe envia o mídia kit com as opções de participação.",
  },
] as const;

export default function SejaParceiroPage() {
  return (
    <>
      <PageHeader eyebrow="Parcerias e iniciativas" title="Vamos fortalecer essas conexões?">
        <p>Aproxime sua organização de oportunidades de conteúdo, eventos e relacionamento.</p>
      </PageHeader>

      <Section id="perfis" title="Para quem é">
        <ul className="grid gap-4 sm:grid-cols-2">
          {profiles.map((profile) => (
            <li key={profile.title} className="rounded-xl border border-navy-700 bg-navy-950 p-6">
              <h3 className="text-lg font-semibold text-gold">{profile.title}</h3>
              <p className="mt-3 text-mist">{profile.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Conte seu interesse em ser parceiro"
        text="Envie uma mensagem com o nome da sua organização e o tipo de parceria. Nossa equipe retorna com os próximos passos."
        emailSubject="Parceria com a 4Health"
      />
    </>
  );
}
