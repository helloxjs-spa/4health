"use client";

import type { StaticImageData } from "next/image";
import { type FocusEvent, useEffect, useId, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Label } from "@/components/ui/Label";
import { StaticImage } from "@/components/ui/StaticImage";

export type SponsorCard = {
  name: string;
  logo: StaticImageData;
  url: string | null;
  colors: readonly [string, string];
  about: string;
  /** Text tone that stays readable over `colors` (see lib/color.ts). */
  textTone: "light" | "dark";
};

/** Enough tiles per half for the loop to cover wide screens. */
const MIN_TILES = 8;
const LOGO_HEIGHT = 56;
const LOGO_MAX_WIDTH = 150;

const tileClass =
  "flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl glass-frost px-6 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-3 hover:scale-110 focus-visible:-translate-y-3 focus-visible:scale-110 motion-reduce:hover:translate-y-0 sm:h-28 sm:w-52";

function Logo({ sponsor, alt }: { sponsor: SponsorCard; alt: string }) {
  const { logo } = sponsor;
  const width = Math.min(LOGO_MAX_WIDTH, Math.round((logo.width / logo.height) * LOGO_HEIGHT));
  return <StaticImage image={logo} alt={alt} width={width} className="max-h-14 w-auto object-contain" />;
}

/**
 * Sponsors marquee ("esteira"), moving left to right. Hovering (or clicking,
 * tapping, or pressing Enter on) a logo lifts and enlarges it, stops the belt, tints the whole
 * section with the sponsor's brand colours and opens a panel below with a
 * short text about the sponsor.
 *
 * CSP: colours come from content data, and inline `style` is blocked, so
 * they are painted by SVG gradients (`stop-color`/`fill` presentation
 * attributes, which the CSP allows) cross-fading by opacity class.
 *
 * Accessibility: the first copy of the logos is a list of buttons
 * (aria-expanded + aria-controls); the copies that make the loop seamless are
 * aria-hidden and not focusable. The panel stays open while the pointer is
 * over the section or focus is inside it, closes with Escape or its close
 * button — focus then returns to the logo — (WCAG 1.4.13), and is inert
 * while closed. Keyboard focus inside the belt also stops it (WCAG 2.2.2). With reduced motion the
 * belt becomes a static, wrapping row.
 */
export function SponsorShowcase({
  title,
  headingId,
  sponsors,
}: {
  title: string;
  headingId: string;
  sponsors: ReadonlyArray<SponsorCard>;
}) {
  const [active, setActive] = useState<number | null>(null);
  // Content kept in the panel while it collapses, so it does not go blank.
  const [shown, setShown] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const panelId = `${uid}-patrocinador`;

  const open = (index: number) => {
    setActive(index);
    setShown(index);
  };
  const close = () => {
    setActive(null);
  };
  // Closing from the keyboard or the close button: focus goes back to the logo.
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const closeAndReturn = () => {
    if (active !== null) buttons.current[active]?.focus();
    close();
  };

  // Escape closes the panel (listener only while it is open).
  useEffect(() => {
    if (active === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      buttons.current[active]?.focus();
      setActive(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const current = sponsors[shown] ?? sponsors[0];
  const activeSponsor = active === null ? null : sponsors[active];
  const toneClass = activeSponsor?.textTone === "dark" ? "tone-light" : "tone-dark";
  const copies = Math.max(1, Math.ceil(MIN_TILES / sponsors.length));

  const decorative = (count: number, keyPrefix: string) =>
    Array.from({ length: count }, (_, copy) =>
      sponsors.map((sponsor, index) => (
        <div
          key={`${keyPrefix}-${String(copy)}-${sponsor.name}`}
          className={tileClass}
          onMouseEnter={() => {
            open(index);
          }}
        >
          <Logo sponsor={sponsor} alt="" />
        </div>
      )),
    );

  if (!current) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate overflow-hidden bg-navy-950 py-20 transition-colors duration-700 sm:py-28 ${toneClass}`}
      onMouseLeave={close}
      onBlur={(event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      {/* Backgrounds: the default glass field, plus one brand gradient per sponsor. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${active === null ? "opacity-100" : "opacity-0"}`}
        >
          <div className="glow glow-blue drift -top-40 -left-40 size-[560px]" />
          <div className="glow glow-gold drift -right-32 bottom-0 size-[480px] [animation-delay:-6s]" />
        </div>
        {sponsors.map((sponsor, index) => (
          <svg
            key={sponsor.name}
            className={`absolute inset-0 size-full transition-opacity duration-700 ${active === index ? "opacity-100" : "opacity-0"}`}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            focusable="false"
          >
            <defs>
              <radialGradient id={`${uid}-g${String(index)}`} cx="85%" cy="0%" r="120%">
                <stop offset="0" stopColor={sponsor.colors[1]} />
                <stop offset="0.65" stopColor={sponsor.colors[0]} />
              </radialGradient>
            </defs>
            <rect width="100" height="100" fill={`url(#${uid}-g${String(index)})`} />
          </svg>
        ))}
      </div>

      <Container className="reveal">
        <Label>Patrocínio</Label>
        <h2
          id={headingId}
          className="mt-4 max-w-4xl text-3xl leading-[1.02] font-black tracking-[-0.03em] text-fg transition-colors duration-700 sm:text-5xl"
        >
          {title}
        </h2>
      </Container>

      <div className="marquee mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] py-6 motion-reduce:[mask-image:none]">
        <div
          className={`marquee-track marquee-reverse flex w-max motion-reduce:w-auto motion-reduce:justify-center ${active === null ? "" : "is-paused"}`}
        >
          <div className="flex shrink-0 gap-6 pr-6 motion-reduce:shrink motion-reduce:px-5">
            <ul
              aria-label="Patrocinadores"
              className="flex gap-6 motion-reduce:flex-wrap motion-reduce:justify-center"
            >
              {sponsors.map((sponsor, index) => (
                <li key={sponsor.name} className="flex">
                  <button
                    type="button"
                    ref={(element) => {
                      buttons.current[index] = element;
                    }}
                    aria-expanded={active === index}
                    aria-controls={panelId}
                    className={tileClass}
                    onMouseEnter={() => {
                      open(index);
                    }}
                    onClick={() => {
                      open(index);
                    }}
                  >
                    <Logo sponsor={sponsor} alt={sponsor.name} />
                  </button>
                </li>
              ))}
            </ul>
            {copies > 1 ? (
              <div aria-hidden="true" className="flex gap-6 motion-reduce:hidden">
                {decorative(copies - 1, "a")}
              </div>
            ) : null}
          </div>
          <div aria-hidden="true" className="flex shrink-0 gap-6 pr-6 motion-reduce:hidden">
            {decorative(copies, "b")}
          </div>
        </div>
      </div>

      {/* Panel that expands below the belt with the sponsor's text. */}
      <div
        id={panelId}
        role="region"
        aria-label={`Sobre ${current.name}`}
        inert={active === null}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          active === null ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <Container className="pt-6">
            <div className="tone-dark glass-ink glass-gloss flex flex-col gap-6 rounded-[2rem] p-7 sm:flex-row sm:items-start sm:gap-10 sm:p-10">
              <div
                aria-hidden="true"
                className="glass-frost flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl px-6"
              >
                <Logo sponsor={current} alt="" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black tracking-[-0.02em] text-fg sm:text-3xl">{current.name}</h3>
                <p className="mt-3 max-w-2xl text-lg text-fg-muted">{current.about}</p>
                {current.url ? (
                  <ExternalLink
                    href={current.url}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-accent hover:underline"
                  >
                    Conheça {current.name}
                  </ExternalLink>
                ) : null}
              </div>
              <button
                type="button"
                onClick={closeAndReturn}
                className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-4 text-sm font-semibold text-fg hover:border-gold"
              >
                Fechar
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="size-4"
                >
                  <path strokeLinecap="round" d="m5 5 10 10M15 5 5 15" />
                </svg>
              </button>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
