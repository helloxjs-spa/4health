import { themes } from "@/content/pillars";

/**
 * Themes as editorial rows separated by hairlines (inspired by noth.in):
 * index, large title and description. On hover a glass strip rises behind
 * the row and the title slides right. Uses semantic colours: works on any tone.
 */
export function ThemesList() {
  return (
    <ul className="border-t border-line">
      {themes.map((theme, index) => (
        <li key={theme.title} className="reveal border-b border-line">
          <div className="group relative isolate grid gap-3 py-8 sm:py-10 lg:grid-cols-[7rem_1.15fr_1fr] lg:items-baseline lg:gap-10">
            {/* Glass strip behind the row, growing from the bottom on hover. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-[-1.25rem] inset-y-1 -z-10 origin-bottom scale-y-0 rounded-2xl border border-line bg-card/70 opacity-0 backdrop-blur-md transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100 group-hover:opacity-100 sm:inset-x-[-1.5rem]"
            />
            <span aria-hidden="true" className="font-heading text-sm font-bold text-accent tabular-nums">
              ({String(index + 1).padStart(2, "0")})
            </span>
            <h3 className="text-2xl leading-tight font-bold tracking-[-0.02em] text-fg transition-transform duration-500 group-hover:translate-x-3 motion-reduce:transform-none sm:text-3xl lg:text-4xl">
              {theme.title}
            </h3>
            <p className="max-w-md text-lg text-fg-muted">{theme.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
