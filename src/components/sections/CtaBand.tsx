import { buttonClasses } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { site, whatsappUrl } from "@/content/site";

/** Closing call to action (briefing mockup: "Vamos construir novas oportunidades?"). */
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
    <section aria-labelledby="cta-titulo" className="border-t border-navy-800 bg-navy-800/60">
      <Container className="flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cta-titulo" className="text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 text-mist">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ExternalLink href={whatsappUrl()} className={buttonClasses("primary")}>
            Conversar pelo WhatsApp
          </ExternalLink>
          <a href={mailto} className={buttonClasses("outline")}>
            Enviar e-mail
          </a>
        </div>
      </Container>
    </section>
  );
}
