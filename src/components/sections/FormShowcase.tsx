import type { ReactNode } from "react";

import { AnimatedTitle } from "@/components/ui/AnimatedTitle";
import { Aurora } from "@/components/ui/Aurora";
import { Container } from "@/components/ui/Container";
import { Label } from "@/components/ui/Label";

/**
 * Form section: label, heading and intro on the left (sticky on large
 * screens), the form inside a light frosted pane on the right, over the dark
 * colour field. The pane is `tone-light`, so form controls keep their
 * checked contrast.
 */
export function FormShowcase({
  id,
  label,
  title,
  intro,
  aside,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: ReactNode;
  /** Extra content under the intro (e.g. other channels). */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const headingId = `${id}-titulo`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="tone-dark relative isolate overflow-clip bg-navy-950 py-24 sm:py-32"
    >
      <Aurora />
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Label className="reveal">{label}</Label>
          <AnimatedTitle
            as="h2"
            id={headingId}
            trigger="scroll"
            text={title}
            className="mt-5 text-4xl leading-[0.98] font-black tracking-[-0.04em] text-fg sm:text-5xl lg:text-6xl"
          />
          {intro ? <div className="reveal mt-6 max-w-md space-y-4 text-lg text-fg-muted">{intro}</div> : null}
          {aside ? <div className="reveal mt-10">{aside}</div> : null}
        </div>
        <div className="reveal tone-light glass-frost rounded-[2rem] p-6 text-fg sm:p-10">{children}</div>
      </Container>
    </section>
  );
}
