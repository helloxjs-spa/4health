import type { ReactNode } from "react";

import { Container } from "./Container";

export type Tone = "light" | "light-alt" | "dark" | "dark-alt" | "gold";

/** Background + color scheme of a section (see "Tones" in globals.css). */
export const toneClasses: Record<Tone, string> = {
  light: "tone-light bg-surface",
  "light-alt": "tone-light bg-surface-2",
  dark: "tone-dark bg-surface",
  "dark-alt": "tone-dark bg-surface-2",
  gold: "tone-gold bg-linear-to-r from-gold to-brand-yellow",
};

/** Page section with optional eyebrow, heading and intro. Heading block reveals on scroll. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  centered = false,
  className = "",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  tone?: Tone;
  centered?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`relative overflow-hidden py-20 sm:py-24 ${toneClasses[tone]} ${className}`}
    >
      <Container className="relative">
        {eyebrow || title || intro ? (
          <div className={`reveal max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
            {eyebrow ? <Eyebrow centered={centered}>{eyebrow}</Eyebrow> : null}
            {title ? (
              <h2
                id={headingId}
                className="mt-3 text-3xl leading-[1.08] font-extrabold tracking-tight text-fg sm:text-4xl"
              >
                {title}
              </h2>
            ) : null}
            {intro ? <div className="mt-5 space-y-4 text-lg text-fg-muted">{intro}</div> : null}
          </div>
        ) : null}
        {children ? <div className={eyebrow || title || intro ? "mt-12" : ""}>{children}</div> : null}
      </Container>
    </section>
  );
}

/** Small uppercase label above headings, with a gold rule. */
export function Eyebrow({ children, centered = false }: { children: ReactNode; centered?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-accent uppercase ${
        centered ? "justify-center" : ""
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}
