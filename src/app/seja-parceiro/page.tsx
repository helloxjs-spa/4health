import type { Metadata } from "next";

import { FormUnavailable } from "@/components/forms/FormUnavailable";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { FormShowcase } from "@/components/sections/FormShowcase";
import { PartnerStack } from "@/components/sections/hero-art/PartnerStack";
import { PageIntro } from "@/components/sections/PageIntro";
import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";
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
      <PageIntro
        label="Parcerias e iniciativas"
        index={5}
        title="Vamos fortalecer essas conexões?"
        accent={2}
        tone="blue"
        art={<PartnerStack />}
      >
        <p>Aproxime sua organização de oportunidades de conteúdo, eventos e relacionamento.</p>
      </PageIntro>

      {/* Profiles: glass showcase cards with an outlined index. */}
      <section
        id="perfis"
        aria-labelledby="perfis-titulo"
        className="tone-light relative isolate overflow-clip bg-surface py-24 sm:py-32"
      >
        <Aurora variant="light" />
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
            <Label className="reveal">Perfis</Label>
            <AnimatedTitle
              as="h2"
              id="perfis-titulo"
              trigger="scroll"
              text="Para quem é"
              accent={1}
              className="text-5xl leading-[0.95] font-black tracking-[-0.045em] text-fg sm:text-7xl"
            />
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {partnerProfiles.map((profile, index) => (
              <li
                key={profile.id}
                className="reveal group glass-light glass-reflect flex min-h-72 flex-col justify-between gap-10 rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2 motion-reduce:hover:translate-y-0 sm:p-10"
              >
                <span
                  aria-hidden="true"
                  className="text-outline font-heading text-7xl leading-none font-black"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-3xl font-black tracking-[-0.02em] text-fg">{profile.title}</h3>
                  <p className="mt-3 text-lg text-fg-muted">{profile.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FormShowcase
        id="formulario"
        label="Formulário"
        title="Conte seu interesse em ser parceiro"
        intro={
          <p>
            Informe o nome da sua organização e o tipo de parceria. Nossa equipe retorna com os próximos
            passos.
          </p>
        }
      >
        {siteKey ? <PartnerForm siteKey={siteKey} /> : <FormUnavailable />}
      </FormShowcase>

      <CtaBand
        title="Prefere conversar?"
        text="Fale com a equipe da 4Health por WhatsApp ou e-mail."
        emailSubject="Parceria com a 4Health"
      />
    </>
  );
}
