import Link from "next/link";

import heroPhoto from "@/assets/photos/hero-tecnologia-saude.webp";
import heroPhotoMobile from "@/assets/photos/hero-tecnologia-saude-mobile.webp";
import { Arrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import type { EventItem } from "@/content/events";
import { dateParts } from "@/content/events";

/**
 * Full-screen home hero that sits under the transparent header: a full-bleed
 * photo (slow zoom on load), navy veils that keep the text readable and a
 * bottom that dissolves into the ivory section below.
 */
export function HomeHero({ nextEvent }: { nextEvent: EventItem | undefined }) {
  const nextParts = nextEvent ? dateParts(nextEvent.date) : null;

  return (
    <div className="tone-dark relative isolate -mt-[4.5rem] flex min-h-svh flex-col overflow-hidden bg-surface">
      {/* Illustrative photo (not a 4Health event): decorative, so alt="". */}
      <picture>
        <source media="(max-width: 767px)" srcSet={heroPhotoMobile.src} />
        {/* Plain <img>: next/image adds inline styles the CSP blocks (see StaticImage). */}
        <img
          src={heroPhoto.src}
          alt=""
          width={heroPhoto.width}
          height={heroPhoto.height}
          fetchPriority="high"
          decoding="async"
          className="settle absolute inset-0 -z-20 size-full object-cover object-center lg:object-left"
        />
      </picture>

      {/* Navy veils: behind the text (left), under the header (top) and a
          brand-blue tint; then the fade into the ivory content (bottom). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-navy-950/95 via-navy-950/80 to-navy-950/30 lg:via-navy-950/65 lg:to-navy-950/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-navy-950/80 to-transparent"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy-800/25 mix-blend-multiply" />
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-linear-to-b from-transparent via-ivory/50 to-ivory sm:h-28"
      />

      <Container className="flex flex-1 items-center pt-[4.5rem] pb-32 sm:pb-36">
        <div className="max-w-2xl">
          {nextEvent && nextParts ? (
            <Link
              href="/agenda"
              className="group enter inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 py-1.5 pr-4 pl-2 text-sm text-fg backdrop-blur-md transition-colors hover:border-gold"
            >
              <span className="relative flex size-2.5">
                <span aria-hidden="true" className="ping-soft absolute inset-0 rounded-full bg-gold" />
                <span aria-hidden="true" className="relative size-2.5 rounded-full bg-gold" />
              </span>
              <span>
                <span className="font-semibold text-gold">Próximo encontro:</span> {nextParts.day}{" "}
                {nextParts.month} {nextParts.year} · {nextEvent.city}/{nextEvent.region}
              </span>
              <Arrow className="text-gold" />
            </Link>
          ) : null}

          <h1 className="enter mt-8 text-[2.6rem] leading-[1.08] font-semibold tracking-tight text-fg [animation-delay:150ms] sm:text-6xl xl:text-7xl">
            O futuro da saúde se constrói{" "}
            <span className="bg-linear-to-r from-gold to-brand-yellow bg-clip-text text-transparent">
              em conjunto.
            </span>
          </h1>
          <p className="enter mt-7 max-w-xl text-lg text-fg-muted [animation-delay:300ms] sm:text-xl">
            Conectamos profissionais, instituições e empresas para impulsionar a evolução tecnológica e a
            resiliência da saúde.
          </p>

          <div className="enter mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:450ms]">
            <Link
              href="/quem-somos"
              className="group/btn inline-flex items-center gap-5 rounded-2xl border border-white/25 bg-white/10 py-1.5 pr-1.5 pl-6 font-semibold text-fg shadow-2xl shadow-black/30 backdrop-blur-md transition-colors duration-300 hover:border-gold/70 hover:bg-white/15"
            >
              Conheça a 4Health
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-xl bg-gold text-navy-950 transition-[transform,background-color] duration-300 group-hover/btn:rotate-45 group-hover/btn:bg-brand-yellow"
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 14 14 6m-6.5 0H14v6.5" />
                </svg>
              </span>
            </Link>
            <Link
              href="/seja-parceiro"
              className="group inline-flex min-h-11 items-center gap-2 font-semibold text-fg transition-colors hover:text-gold"
            >
              Seja nosso parceiro
              <Arrow />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
