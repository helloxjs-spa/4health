import { themes } from "@/content/pillars";

export function ThemesGrid() {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {themes.map((theme) => (
        <li key={theme.title} className="border-t border-navy-700 py-6">
          <h3 className="text-lg font-semibold text-white">{theme.title}</h3>
          <p className="mt-2 text-mist">{theme.description}</p>
        </li>
      ))}
    </ul>
  );
}
