import type { ReactNode } from "react";

import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";

export type HeaderTone = "dark" | "blue" | "light" | "gold" | "plain";

/*
 * Every tone is pulled up 4.5rem under the floating glass header (its bar is
 * dark enough for the logo on any background); the top padding gives it back.
 */
const TONES: Record<HeaderTone, { wrap: string; pad: string; deco: ReactNode }> = {
  dark: {
    wrap: "tone-dark -mt-[4.5rem] bg-surface",
    pad: "pt-36 pb-20 sm:pt-44 sm:pb-24",
    deco: (
      <>
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="glow glow-gold drift -top-40 right-[-10%] -z-10 size-[520px]" />
      </>
    ),
  },
  blue: {
    wrap: "tone-dark -mt-[4.5rem] bg-linear-to-br from-navy-800 via-navy-900 to-navy-950",
    pad: "pt-36 pb-20 sm:pt-44 sm:pb-24",
    deco: (
      <>
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
        {/* Diagonal slabs on the right (clip-path, no transform). */}
        <div
          aria-hidden="true"
          className="enter-fade absolute top-[4.5rem] right-0 bottom-0 -z-10 hidden w-[46%] bg-linear-to-b from-navy-700/70 to-navy-800/20 [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="enter-fade absolute top-[4.5rem] right-0 bottom-0 -z-10 hidden w-[46%] bg-linear-to-b from-brand-yellow to-gold [animation-delay:400ms] [clip-path:polygon(27.4%_0,28.2%_0,0.8%_100%,0_100%)] lg:block"
        />
        <div
          aria-hidden="true"
          className="glow glow-gold drift right-[8%] bottom-[-20%] -z-10 size-[420px]"
        />
      </>
    ),
  },
  light: {
    wrap: "tone-light -mt-[4.5rem] bg-surface",
    pad: "pt-34 pb-16 sm:pt-38 sm:pb-20",
    deco: (
      <div
        aria-hidden="true"
        className="bg-grid-ink absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
    ),
  },
  gold: {
    wrap: "tone-gold -mt-[4.5rem] bg-linear-to-br from-gold via-brand-yellow to-gold",
    pad: "pt-34 pb-16 sm:pt-38 sm:pb-20",
    deco: (
      <div
        aria-hidden="true"
        className="bg-grid-ink absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_50%,black,transparent_75%)] [background-size:48px_48px]"
      />
    ),
  },
  plain: {
    wrap: "tone-light -mt-[4.5rem] bg-surface-2",
    pad: "pt-32 pb-10 sm:pt-34 sm:pb-12",
    deco: null,
  },
};

/**
 * Top of inner pages: eyebrow, the page's single h1 (words rise in) and a
 * lead text. Each page picks a tone and may pass its own illustration
 * (`aside`), so no two page tops look alike.
 */
export function PageHeader({
  eyebrow,
  title,
  accent = 0,
  tone = "dark",
  aside,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Number of final title words in the accent colour. */
  accent?: number;
  tone?: HeaderTone;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const t = TONES[tone];
  const big = tone !== "plain";
  return (
    <div className={`relative isolate overflow-hidden ${t.wrap}`}>
      {t.deco}
      <Container
        className={`relative ${t.pad} ${aside ? "grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]" : ""}`}
      >
        <div>
          <div className="enter">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <AnimatedTitle
            text={title}
            accent={accent}
            startAt={1}
            className={`mt-4 max-w-3xl leading-[1.06] font-extrabold tracking-[-0.02em] text-fg ${
              big ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"
            }`}
          />
          {children ? (
            <div className="enter mt-6 max-w-2xl space-y-4 text-lg text-fg-muted [animation-delay:500ms]">
              {children}
            </div>
          ) : null}
        </div>
        {aside ? <div className="relative">{aside}</div> : null}
      </Container>
    </div>
  );
}
