import { pillars } from "@/content/pillars";

import { PillarIcon } from "./PillarIcon";

const REVEAL_DELAY = [
  "",
  "lg:[animation-range:entry_10%_cover_30%]",
  "lg:[animation-range:entry_15%_cover_35%]",
  "lg:[animation-range:entry_20%_cover_40%]",
];

/** The four pillars as cards with icon and number. `detailed` adds the briefing description. */
export function PillarsGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((pillar, index) => (
        <li
          key={pillar.title}
          className={`reveal card-hover group rounded-2xl border border-line bg-card p-7 ${REVEAL_DELAY[index] ?? ""}`}
        >
          <div className="flex items-center justify-between">
            <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-gold to-brand-yellow text-navy-950 shadow-lg shadow-gold/25 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:transform-none">
              <PillarIcon name={pillar.title} className="size-7" />
            </span>
            <span aria-hidden="true" className="font-heading text-3xl font-bold text-line">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-6 text-xl font-bold text-fg">{pillar.title}</h3>
          <p className="mt-1 text-sm font-semibold text-accent">{pillar.tagline}</p>
          {detailed ? <p className="mt-4 text-fg-muted">{pillar.description}</p> : null}
        </li>
      ))}
    </ul>
  );
}
