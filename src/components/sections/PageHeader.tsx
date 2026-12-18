import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";

import { CircuitLines } from "./CircuitLines";

/** Top of inner pages: eyebrow, the page's single h1 and a lead text, with entrance animation. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    // Pulled up under the transparent header (4.5rem), so the dark top runs to the page edge.
    <div className="tone-dark relative isolate -mt-[4.5rem] overflow-hidden bg-surface">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow glow-gold drift -top-40 right-[-10%] -z-10 size-[520px]" />
      <div
        aria-hidden="true"
        className="glow glow-blue drift -bottom-48 left-[-10%] -z-10 size-[480px] [animation-delay:-8s]"
      />
      <CircuitLines
        animated
        className="enter-fade absolute top-1/2 -right-16 hidden w-[560px] -translate-y-1/2 text-gold/30 md:block"
      />
      <Container className="relative pt-38 pb-20 sm:pt-46 sm:pb-28">
        <div className="enter">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="enter mt-4 max-w-3xl text-4xl leading-tight font-bold tracking-tight text-fg [animation-delay:120ms] sm:text-5xl">
          {title}
        </h1>
        {children ? (
          <div className="enter mt-6 max-w-2xl space-y-4 text-lg text-fg-muted [animation-delay:240ms]">
            {children}
          </div>
        ) : null}
      </Container>
      <div aria-hidden="true" className="h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
    </div>
  );
}
