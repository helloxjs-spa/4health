import Link from "next/link";

import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Arrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Aurora } from "@/components/ui/Aurora";
import { Label } from "@/components/ui/Label";
import { HeroWaves } from "./hero-art/HeroWaves";
import type { EventItem } from "@/content/events";
import { dateParts } from "@/content/events";

/**
 * Home hero: oversized headline over animated "ondas digitais" (HeroWaves)
 * on deep navy, with the lead text and the actions below it.
 * No photo (the user rejected the illustrative one). The quick-access tiles
 * overlap its bottom edge (QuickLinks).
 */
export function HomeHero({ nextEvent }: { nextEvent: EventItem | undefined }) {
  const nextParts = nextEvent ? dateParts(nextEvent.date) : null;

  return (
    <div className="tone-dark relative isolate -mt-[4.5rem] flex flex-col overflow-clip bg-navy-950">
      {/* Waves and soft colour behind the glass; a left fade keeps the text readable. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Aurora />
        <HeroWaves className="enter-fade absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy-950 to-transparent" />
      </div>

      <Container className="flex flex-1 flex-col justify-end pt-32 pb-36 sm:pt-36 sm:pb-40">
        <div className="enter flex flex-wrap items-center gap-x-6 gap-y-3">
          <Label>Tecnologia, inovação e cibersegurança na saúde</Label>
          {nextEvent && nextParts ? (
            <Link
              href="/agenda"
              className="group glass inline-flex items-center gap-3 rounded-full py-1.5 pr-4 pl-3 text-sm text-fg transition-colors hover:text-gold"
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
        </div>

        <AnimatedTitle
          text="O futuro da saúde se constrói em conjunto."
          accent={2}
          startAt={2}
          accentClassName="text-brand-yellow"
          className="mt-6 max-w-[18ch] text-[3rem] leading-[0.9] font-black tracking-[-0.05em] text-fg sm:text-7xl lg:text-[6.5rem] xl:text-[7.5rem]"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,40rem)_1fr] lg:items-end">
          {/* Lead text and actions, straight on the waves (no panel: user request 2026-12-24). */}
          <div className="enter [animation-delay:800ms]">
            <p className="text-lg text-fg sm:text-xl">
              Conectamos profissionais, instituições e empresas para impulsionar a evolução tecnológica e a
              resiliência da saúde.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/quem-somos"
                className="group/btn shine inline-flex items-center gap-5 rounded-full bg-brand-yellow py-1.5 pr-1.5 pl-7 font-bold text-navy-950 shadow-2xl shadow-gold/20 transition-colors duration-300 hover:bg-gold"
              >
                Conheça a 4Health
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-navy-950 text-brand-yellow transition-transform duration-300 group-hover/btn:rotate-45"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-4"
                  >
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
        </div>
      </Container>
    </div>
  );
}
