import { themes } from "@/content/pillars";

/** Numbered themes; the number fills with gold and the row slides on hover. */
export function ThemesGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {themes.map((theme, index) => (
        <li
          key={theme.title}
          className="reveal card-hover group flex gap-6 rounded-2xl border border-line bg-card p-7"
        >
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-gold font-heading text-sm font-bold text-accent transition-colors duration-300 group-hover:bg-gold group-hover:text-navy-950"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-lg font-bold text-fg">{theme.title}</h3>
            <p className="mt-2 text-fg-muted">{theme.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
