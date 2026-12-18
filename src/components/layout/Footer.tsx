import Link from "next/link";

import edasiLogo from "@/assets/brand/grupo-edasi-branco.png";
import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { StaticImage } from "@/components/ui/StaticImage";
import { legalNav, mainNav, site, whatsappUrl } from "@/content/site";

const linkClass = "text-mist transition-colors hover:text-gold";

export function Footer() {
  const { contact, group } = site;
  const year = new Date().getFullYear();
  const edasiImage = <StaticImage image={edasiLogo} alt={group.name} width={120} />;

  return (
    <footer className="tone-dark relative mt-auto overflow-hidden bg-brand-black">
      <div aria-hidden="true" className="h-px bg-linear-to-r from-transparent via-gold/70 to-transparent" />
      <div aria-hidden="true" className="glow glow-gold -bottom-56 left-1/3 size-[420px] opacity-40" />
      <Container className="relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-mist">{site.tagline}</p>
          <div className="space-y-2">
            <p className="text-sm font-medium text-white">{site.groupLine}</p>
            {group.url ? (
              <ExternalLink href={group.url} className="inline-block rounded-sm">
                {edasiImage}
              </ExternalLink>
            ) : (
              edasiImage
            )}
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="mb-3 text-sm font-semibold text-gold">Navegação</h2>
          <ul className="space-y-2 text-sm">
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
          <h2 className="mb-3 text-sm font-semibold text-gold">Contato</h2>
          <ul className="space-y-2 text-sm">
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
          <ul aria-label="Redes sociais" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
          <address className="mt-4 text-sm text-mist not-italic">
            {contact.address.street} – {contact.address.district}
            <br />
            {contact.address.city}/{contact.address.region}
          </address>
        </div>
      </Container>

      <div className="relative border-t border-navy-800">
        {/* Bottom padding keeps the legal links clear of the floating WhatsApp button. */}
        <Container className="flex flex-col gap-3 pt-5 pb-24 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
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
      </div>
    </footer>
  );
}
