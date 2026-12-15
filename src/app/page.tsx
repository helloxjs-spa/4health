import { CircuitLines } from "@/components/sections/CircuitLines";
import { CtaBand } from "@/components/sections/CtaBand";
import { PillarsGrid } from "@/components/sections/PillarsGrid";
import { ThemesGrid } from "@/components/sections/ThemesGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { technologyLook } from "@/content/about";

export default function HomePage() {
  return (
    <>
      {/* Hero — briefing section 06 (site concept). */}
      <div className="relative overflow-hidden border-b border-navy-800 bg-gradient-to-b from-navy-800/60 via-navy-950 to-navy-950">
        <CircuitLines className="absolute -right-32 bottom-0 hidden w-[680px] text-gold/20 md:block" />
        <Container className="relative py-20 sm:py-28">
          <Eyebrow>Conhecimento • Colaboração • Inovação</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-bold text-white sm:text-5xl lg:text-6xl">
            O futuro da saúde se constrói <span className="text-gold">em conjunto.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-mist sm:text-xl">
            Conectamos profissionais, instituições e empresas para impulsionar a evolução tecnológica e a
            resiliência da saúde.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/quem-somos">Conheça a 4Health</ButtonLink>
            <ButtonLink href="/seja-parceiro" variant="outline">
              Seja nosso parceiro
            </ButtonLink>
          </div>
        </Container>
      </div>

      <Section
        id="quem-somos"
        eyebrow="Quem somos"
        title="Mais do que eventos. Um ecossistema de conexões."
        intro={
          <>
            <p>Aproximamos quem conhece os desafios da saúde de quem pode contribuir para sua evolução.</p>
            {technologyLook.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </>
        }
      >
        <ul className="flex flex-wrap gap-3" aria-label="Para quem atuamos">
          {technologyLook.audiences.map((audience) => (
            <li key={audience} className="rounded-md border border-navy-700 px-4 py-2 text-sm text-white">
              {audience}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href="/quem-somos" variant="outline">
            Leia nosso manifesto
          </ButtonLink>
        </div>
      </Section>

      <Section id="pilares" tone="raised" title="Nossos pilares" centered>
        <PillarsGrid />
      </Section>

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
        <div className="mt-8">
          <ButtonLink href="/iniciativas" variant="outline">
            Conheça nossas iniciativas
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
