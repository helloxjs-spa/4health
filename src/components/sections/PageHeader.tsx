import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";

import { CircuitLines } from "./CircuitLines";

/** Top of inner pages: eyebrow, the page's single h1 and a lead text. */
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
    <div className="relative overflow-hidden border-b border-navy-800 bg-gradient-to-b from-navy-800/50 to-navy-950">
      <CircuitLines className="absolute top-1/2 -right-24 hidden w-[520px] -translate-y-1/2 text-gold/15 md:block" />
      <Container className="relative py-16 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {children ? <div className="mt-6 max-w-2xl space-y-4 text-lg text-mist">{children}</div> : null}
      </Container>
    </div>
  );
}
