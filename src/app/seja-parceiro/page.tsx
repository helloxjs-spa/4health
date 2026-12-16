import type { Metadata } from "next";

import { FormUnavailable } from "@/components/forms/FormUnavailable";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import { partnerProfiles } from "@/content/partners";
import { turnstileSiteKey } from "@/lib/env";

export const metadata: Metadata = {
  title: "Seja um parceiro",
  description:
    "Instituições, empresas, especialistas e patrocinadores: aproxime sua organização de oportunidades de conteúdo, eventos e relacionamento.",
};

export default function SejaParceiroPage() {
  const siteKey = turnstileSiteKey();
  return (
    <>
      <PageHeader eyebrow="Parcerias e iniciativas" title="Vamos fortalecer essas conexões?">
        <p>Aproxime sua organização de oportunidades de conteúdo, eventos e relacionamento.</p>
      </PageHeader>

      <Section id="perfis" title="Para quem é">
        <ul className="grid gap-4 sm:grid-cols-2">
          {partnerProfiles.map((profile) => (
            <li key={profile.id} className="rounded-xl border border-navy-700 bg-navy-950 p-6">
              <h3 className="text-lg font-semibold text-gold">{profile.title}</h3>
              <p className="mt-3 text-mist">{profile.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="formulario"
        tone="raised"
        title="Conte seu interesse em ser parceiro"
        intro={
          <p>
            Informe o nome da sua organização e o tipo de parceria. Nossa equipe retorna com os próximos
            passos.
          </p>
        }
      >
        <div className="max-w-2xl">{siteKey ? <PartnerForm siteKey={siteKey} /> : <FormUnavailable />}</div>
      </Section>

      <CtaBand
        title="Prefere conversar?"
        text="Fale com a equipe da 4Health por WhatsApp ou e-mail."
        emailSubject="Parceria com a 4Health"
      />
    </>
  );
}
