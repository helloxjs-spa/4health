import Link from "next/link";

import edasiLogo from "@/assets/brand/grupo-edasi-branco.png";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { StaticImage } from "@/components/ui/StaticImage";
import { legalNav, mainNav, site, whatsappUrl } from "@/content/site";

const linkClass = "text-mist transition-colors hover:text-gold";

/** Small label in parentheses, like the rest of the site. */
function ColumnTitle({ children }: { children: string }) {
  return (
    <h2 className="text-xs font-medium text-mist">
      <span aria-hidden="true" className="text-gold">
        (
      </span>{" "}
      {children}{" "}
      <span aria-hidden="true" className="text-gold">
        )
      </span>
    </h2>
  );
}

/**
 * Compact footer in the site's glass style: one frosted pane with brand +
 * signature (mandatory, briefing), navigation and contact, then the legal bar.
 * Legal name / CNPJ never appear here (only in the privacy policy).
 */
export function Footer() {
  const { contact, group } = site;
  const year = new Date().getFullYear();
  const edasiImage = <StaticImage image={edasiLogo} alt={group.name} width={96} />;

  return (
    <footer className="tone-dark relative isolate mt-auto overflow-clip bg-brand-black">
      <div aria-hidden="true" className="h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" />
      <div aria-hidden="true" className="glow glow-gold -bottom-56 left-1/3 -z-10 size-[420px] opacity-40" />

      <Container className="pt-10">
        <div className="glass glass-gloss grid gap-8 rounded-[1.5rem] p-6 sm:p-8 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm text-mist">{site.tagline}</p>
            <div className="flex items-center gap-3 pt-1">
              <p className="text-xs font-medium text-white">{site.groupLine}</p>
              {group.url ? (
                <ExternalLink href={group.url} className="inline-block shrink-0 rounded-sm">
                  {edasiImage}
                </ExternalLink>
              ) : (
                edasiImage
              )}
            </div>
          </div>

          <nav aria-label="Rodapé">
            <ColumnTitle>Navegação</ColumnTitle>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ColumnTitle>Contato</ColumnTitle>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  {contact.email}
                </a>
              </li>
              <li>
                <ExternalLink href={whatsappUrl()} className={linkClass}>
                  WhatsApp {contact.whatsapp.display}
                </ExternalLink>
              </li>
            </ul>
            <ul aria-label="Redes sociais" className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
              {site.social.map((profile) => {
                const content = (
                  <>
                    <SocialIcon network={profile.network} />
                    {profile.label}
                  </>
                );
                return (
                  <li key={profile.network}>
                    {profile.url ? (
                      <ExternalLink
                        href={profile.url}
                        className={`inline-flex items-center gap-2 ${linkClass}`}
                      >
                        {content}
                      </ExternalLink>
                    ) : (
                      // Profile URL not provided yet: shown without a link.
                      <span className="inline-flex items-center gap-2 text-mist">{content}</span>
                    )}
                  </li>
                );
              })}
            </ul>
            <address className="mt-3 text-xs text-mist not-italic">
              {contact.address.street} – {contact.address.district}, {contact.address.city}/
              {contact.address.region}
            </address>
          </div>
        </div>
      </Container>

      {/* Bottom padding keeps the legal links clear of the floating WhatsApp button. */}
      <Container className="flex flex-col gap-2 pt-5 pb-20 text-xs text-mist sm:flex-row sm:items-center sm:justify-between sm:pb-24">
        <p>
          © {year} {site.name}. Todos os direitos reservados.
        </p>
        <ul className="flex gap-5">
          {legalNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
