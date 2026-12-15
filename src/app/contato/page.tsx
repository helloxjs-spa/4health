import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/PageHeader";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a 4Health por WhatsApp ou e-mail.",
};

const cardClass = "rounded-xl border border-navy-700 bg-navy-950 p-6";

export default function ContatoPage() {
  const { contact } = site;
  return (
    <>
      <PageHeader eyebrow="Contato" title="Converse com a 4Health">
        <p>Fale com a nossa equipe sobre eventos, iniciativas e parcerias.</p>
      </PageHeader>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-gold">WhatsApp</h2>
            <p className="mt-2 text-mist">{contact.whatsapp.display}</p>
            <ExternalLink href={whatsappUrl()} className={buttonClasses("primary", "mt-5")}>
              Conversar pelo WhatsApp
            </ExternalLink>
          </div>

          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-gold">E-mail</h2>
            <p className="mt-2 text-mist">{contact.email}</p>
            <a href={`mailto:${contact.email}`} className={buttonClasses("outline", "mt-5")}>
              Enviar e-mail
            </a>
          </div>

          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-gold">Endereço</h2>
            <address className="mt-2 text-mist not-italic">
              {contact.address.street} – {contact.address.district}
              <br />
              {contact.address.city}/{contact.address.region}
            </address>
          </div>

          <div className={cardClass}>
            <h2 className="text-lg font-semibold text-gold">Redes sociais</h2>
            <ul className="mt-3 space-y-2">
              {site.social.map((profile) => (
                <li key={profile.network}>
                  {profile.url ? (
                    <ExternalLink
                      href={profile.url}
                      className="inline-flex items-center gap-2 text-mist hover:text-gold"
                    >
                      <SocialIcon network={profile.network} />
                      {profile.label}
                    </ExternalLink>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-mist">
                      <SocialIcon network={profile.network} />
                      {profile.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
