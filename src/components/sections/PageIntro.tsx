import type { ReactNode } from "react";

import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";

export type IntroTone = "night" | "blue" | "ivory";

const TONES: Record<IntroTone, { wrap: string; pane: string; aurora: "dark" | "light" }> = {
  night: { wrap: "tone-dark bg-navy-950", pane: "glass glass-gloss", aurora: "dark" },
  blue: {
    wrap: "tone-dark bg-linear-to-br from-navy-800 via-navy-900 to-navy-950",
    pane: "glass glass-gloss",
    aurora: "dark",
  },
  ivory: { wrap: "tone-light bg-surface", pane: "glass-light", aurora: "light" },
};

/**
 * Top of the inner pages, editorial style (inspired by noth.in): a label in
 * parentheses and a running page index, an oversized h1 whose words rise in,
 * then the lead text beside a glass showcase holding the page's own
 * illustration (`art`). Each page picks a tone and an illustration, so no
 * two page tops look alike. Pulled up under the floating header.
 */
export function PageIntro({
  label,
  index,
  title,
  accent = 0,
  tone = "night",
  art,
  children,
}: {
  label: string;
  /** Position in the menu, shown as "(02)" — decorative. */
  index: number;
  title: string;
  /** Number of final title words in the accent colour. */
  accent?: number;
  tone?: IntroTone;
  /** Illustration in a glass showcase; without it the lead text moves to the right column. */
  art?: ReactNode;
  children?: ReactNode;
}) {
  const t = TONES[tone];
  return (
    <div className={`relative isolate -mt-[4.5rem] overflow-clip ${t.wrap}`}>
      <Aurora variant={t.aurora} />
      <Container className="relative pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="enter flex items-baseline justify-between gap-6 border-b border-line pb-5">
          <Label>{label}</Label>
          <span aria-hidden="true" className="font-heading text-sm font-bold text-accent tabular-nums">
            ({String(index).padStart(2, "0")})
          </span>
        </div>

        <AnimatedTitle
          text={title}
          accent={accent}
          startAt={1}
          className="mt-10 max-w-6xl text-[2.6rem] leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-6xl lg:text-[5.25rem] xl:text-[6rem]"
        />

        {art ? null : children ? (
          // Typographic top: lead text offset to the right column (editorial grid).
          <div className="mt-14 grid lg:grid-cols-2 lg:gap-16">
            <div className="enter space-y-4 text-xl text-fg-muted [animation-delay:600ms] sm:text-2xl lg:col-start-2">
              {children}
            </div>
          </div>
        ) : null}

        {art ? (
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {children ? (
              <div className="enter max-w-xl space-y-4 text-lg text-fg-muted [animation-delay:600ms] sm:text-xl">
                {children}
              </div>
            ) : (
              <div />
            )}
            {/* Glass showcase holding the illustration. */}
            <div
              className={`enter-zoom glass-reflect glass-sweep relative rounded-[2rem] p-6 [animation-delay:450ms] sm:p-10 ${t.pane}`}
            >
              {art}
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
}
