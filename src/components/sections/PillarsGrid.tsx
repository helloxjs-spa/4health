import { pillars } from "@/content/pillars";

/** The four pillars. `detailed` adds the briefing description of each one. */
export function PillarsGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((pillar) => (
        <li key={pillar.title} className="rounded-xl border border-navy-700 bg-navy-950 p-6">
          <h3 className="text-lg font-semibold text-gold">{pillar.title}</h3>
          <p className="mt-1 text-sm font-medium text-white">{pillar.tagline}</p>
          {detailed ? <p className="mt-3 text-sm text-mist">{pillar.description}</p> : null}
        </li>
      ))}
    </ul>
  );
}
