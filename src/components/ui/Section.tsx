import type { ReactNode } from "react";

import { Container } from "./Container";

type Tone = "default" | "raised";

const tones: Record<Tone, string> = {
  default: "",
  raised: "bg-navy-800/60 border-y border-navy-800",
};

/** Page section with optional eyebrow, heading and intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "default",
  centered = false,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: ReactNode;
  tone?: Tone;
  centered?: boolean;
  children?: ReactNode;
}) {
  const headingId = id ? `${id}-titulo` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`py-16 sm:py-20 ${tones[tone]}`}
    >
      <Container>
        {eyebrow || title || intro ? (
          <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            {title ? (
              <h2 id={headingId} className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {title}
              </h2>
            ) : null}
            {intro ? <div className="mt-4 space-y-4 text-lg text-mist">{intro}</div> : null}
          </div>
        ) : null}
        {children ? <div className={eyebrow || title || intro ? "mt-10" : ""}>{children}</div> : null}
      </Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">{children}</p>;
}
