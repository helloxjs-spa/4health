import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
import { FormUnavailable } from "@/components/forms/FormUnavailable";
import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Label } from "@/components/ui/Label";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site, whatsappUrl } from "@/content/site";
import { turnstileSiteKey } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a 4Health pelo formulário, por WhatsApp ou e-mail.",
};

function ArrowBadge() {
  return (
    <span
      aria-hidden="true"
      className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-accent transition-[transform,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-brand-yellow group-hover:text-navy-950 sm:size-14"
    >
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 14 14 6m-6.5 0H14v6.5" />
      </svg>
    </span>
  );
}

/** Glass strip rising behind a channel row on hover. */
const rowStrip =
  "absolute inset-x-[-1rem] inset-y-1 -z-10 origin-bottom scale-y-0 rounded-2xl border border-line bg-white/8 opacity-0 backdrop-blur-md transition-[transform,opacity] duration-500 group-hover:scale-y-100 group-hover:opacity-100";
const rowClass =
  "group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 sm:gap-8 sm:py-8";

/**
 * Contact as a single screen: oversized title and the channels as large
 * editorial rows on the left, the form in a light glass pane on the right,
 * over the dark colour field (pulled up under the floating header).
 */
export default function ContatoPage() {
  const { contact } = site;
  const siteKey = turnstileSiteKey();
  return (
    <div className="tone-dark relative isolate -mt-[4.5rem] overflow-clip bg-navy-950">
      <Aurora />
      <Container className="relative pt-32 pb-24 sm:pt-40 sm:pb-32">
        <div className="enter flex items-baseline justify-between gap-6 border-b border-line pb-5">
          <Label>Contato</Label>
          <span aria-hidden="true" className="font-heading text-sm font-bold text-accent tabular-nums">
            (06)
          </span>
        </div>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <AnimatedTitle
              text="Converse com a 4Health"
              accent={1}
              startAt={1}
              accentClassName="text-brand-yellow"
              className="text-5xl leading-[0.95] font-black tracking-[-0.045em] text-fg sm:text-7xl xl:text-[5.5rem]"
            />
            <p className="enter mt-6 max-w-md text-lg text-fg-muted [animation-delay:500ms] sm:text-xl">
              Fale com a nossa equipe sobre eventos, iniciativas e parcerias.
            </p>

            <ul
              aria-label="Canais diretos"
              className="enter mt-12 border-t border-line [animation-delay:650ms]"
            >
              <li className="border-b border-line">
                <ExternalLink href={whatsappUrl()} className={rowClass}>
                  <span aria-hidden="true" className={rowStrip} />
                  <span
                    aria-hidden="true"
                    className="font-heading text-sm font-bold text-accent tabular-nums"
                  >
                    (01)
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-fg-muted">WhatsApp</span>
                    <span className="block font-heading text-2xl font-black tracking-[-0.02em] text-fg sm:text-4xl">
                      {contact.whatsapp.display}
                    </span>
                  </span>
                  <ArrowBadge />
                </ExternalLink>
              </li>
              <li className="border-b border-line">
                <a href={`mailto:${contact.email}`} className={rowClass}>
                  <span aria-hidden="true" className={rowStrip} />
                  <span
                    aria-hidden="true"
                    className="font-heading text-sm font-bold text-accent tabular-nums"
                  >
                    (02)
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-fg-muted">E-mail</span>
                    <span className="block truncate font-heading text-xl font-black tracking-[-0.02em] text-fg sm:text-3xl">
                      {contact.email}
                    </span>
                  </span>
                  <ArrowBadge />
                </a>
              </li>
            </ul>

            <section aria-labelledby="canais-titulo" className="enter mt-12 [animation-delay:800ms]">
              <h2 id="canais-titulo" className="sr-only">
                Outros canais
              </h2>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">Endereço</h3>
                  <address className="mt-3 text-fg-muted not-italic">
                    {contact.address.street} – {contact.address.district}
                    <br />
                    {contact.address.city}/{contact.address.region}
                  </address>
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
                    Redes sociais
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {site.social.map((profile) => (
                      <li key={profile.network}>
                        {profile.url ? (
                          <ExternalLink
                            href={profile.url}
                            className="inline-flex items-center gap-2 text-fg-muted hover:text-accent"
                          >
                            <SocialIcon network={profile.network} />
                            {profile.label}
                          </ExternalLink>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-fg-muted">
                            <SocialIcon network={profile.network} />
                            {profile.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Form in a light glass pane (tone-light keeps the controls' checked contrast). */}
          <section
            id="mensagem"
            aria-labelledby="mensagem-titulo"
            className="enter-zoom tone-light glass-frost self-start rounded-[2rem] p-6 text-fg [animation-delay:400ms] sm:p-10"
          >
            <h2
              id="mensagem-titulo"
              className="text-3xl leading-tight font-black tracking-[-0.03em] text-fg sm:text-4xl"
            >
              Envie uma mensagem
            </h2>
            <div className="mt-8">{siteKey ? <ContactForm siteKey={siteKey} /> : <FormUnavailable />}</div>
          </section>
        </div>
      </Container>
    </div>
  );
}
