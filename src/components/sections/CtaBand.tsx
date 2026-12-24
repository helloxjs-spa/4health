import { Arrow, buttonClasses } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { site, whatsappUrl } from "@/content/site";

/** Closing call to action on a gold band (briefing mockup: "Vamos construir novas oportunidades?"). */
export function CtaBand({
  title = "Vamos construir novas oportunidades?",
  text = "Fale com a equipe da 4Health por WhatsApp ou e-mail.",
  emailSubject,
}: {
  title?: string;
  text?: string;
  emailSubject?: string;
}) {
  const mailto = `mailto:${site.contact.email}${emailSubject ? `?subject=${encodeURIComponent(emailSubject)}` : ""}`;
  return (
    <section
      aria-labelledby="cta-titulo"
      className="tone-gold relative isolate overflow-hidden bg-linear-to-r from-gold to-brand-yellow"
    >
      <div aria-hidden="true" className="bg-grid bg-grid-ink absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow drift -top-32 right-[10%] -z-10 size-[420px] bg-white/30" />
      <Container className="reveal flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2
            id="cta-titulo"
            className="text-3xl leading-[1.08] font-extrabold tracking-tight text-fg sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-lg text-fg-muted">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ExternalLink href={whatsappUrl()} className={buttonClasses("dark")}>
            Conversar pelo WhatsApp
            <Arrow />
          </ExternalLink>
          <a href={mailto} className={buttonClasses("outline")}>
            Enviar e-mail
          </a>
        </div>
      </Container>
    </section>
  );
}
