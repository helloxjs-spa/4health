import { pillars } from "@/content/pillars";

import { PillarIcon } from "./PillarIcon";

/*
 * Each card brings its own tone, so the stack works on dark and light
 * sections alike. Static class names (Tailwind) for the sticky offsets: every
 * card stops a little lower than the previous one, leaving its edge visible.
 */
const CARDS = [
  {
    tone: "tone-dark border border-white/12 bg-navy-900 glass-gloss",
    tilt: "lg:-rotate-1",
    top: "top-24 lg:top-28",
  },
  {
    tone: "tone-dark bg-linear-to-br from-navy-700 to-navy-800",
    tilt: "lg:rotate-1",
    top: "top-28 lg:top-32",
  },
  {
    tone: "tone-gold bg-linear-to-br from-gold to-brand-yellow",
    tilt: "lg:-rotate-[0.6deg]",
    top: "top-32 lg:top-36",
  },
  { tone: "tone-light glass-frost", tilt: "lg:rotate-[0.8deg]", top: "top-36 lg:top-40" },
] as const;

/**
 * The four pillars as cards that stack on top of each other while the page
 * scrolls (position: sticky — no JavaScript), inspired by beetogreen.com.
 * The section using it must not clip with `overflow: hidden` (use
 * `overflow-clip`), or sticky stops working.
 */
export function PillarsStack({ detailed = true }: { detailed?: boolean }) {
  return (
    <ol className="space-y-8 pb-8">
      {pillars.map((pillar, index) => {
        const card = CARDS[index % CARDS.length] ?? CARDS[0];
        return (
          <li key={pillar.title} className={`sticky ${card.top}`}>
            <article
              className={`group glass-reflect relative isolate flex min-h-[19rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-7 shadow-2xl shadow-navy-950/30 transition-transform duration-500 sm:min-h-[22rem] sm:p-10 ${card.tone} ${card.tilt} hover:rotate-0`}
            >
              <div className="flex items-start justify-between gap-6">
                <span
                  aria-hidden="true"
                  className="grid size-16 place-items-center rounded-2xl border border-line bg-white/10 text-accent backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transform-none sm:size-20"
                >
                  <PillarIcon name={pillar.title} className="size-8 sm:size-10" />
                </span>
                <span
                  aria-hidden="true"
                  className="text-outline font-heading text-6xl leading-none font-black opacity-60 sm:text-8xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.18em] text-accent uppercase">
                  {pillar.tagline}
                </p>
                <h3 className="mt-2 text-4xl leading-none font-black tracking-[-0.03em] text-fg sm:text-6xl">
                  {pillar.title}
                </h3>
                {detailed ? (
                  <p className="mt-5 max-w-lg text-lg text-fg-muted">{pillar.description}</p>
                ) : null}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
