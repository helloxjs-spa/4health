/**
 * Line icons for the four pillars (drawn for this site; no padlocks or
 * shields, per the briefing). Decorative: the pillar title carries the meaning.
 */
const ICONS: Record<string, string[]> = {
  // Open book.
  Conhecimento: [
    "M12 6.5C10.3 5.2 7.9 4.5 4.5 4.5v13c3.4 0 5.8.7 7.5 2 1.7-1.3 4.1-2 7.5-2v-13c-3.4 0-5.8.7-7.5 2Z",
    "M12 6.5v13",
  ],
  // Two overlapping circles: building together.
  Colaboração: [
    "M9 15.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z",
    "M15 19.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z",
  ],
  // Connected nodes.
  Networking: [
    "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
    "M12 7v5m0 0-6 5.3M12 12l6 5.3M7 19h10",
  ],
  // Spark of an idea.
  Inovação: [
    "M9.5 17.5h5M10 20.5h4",
    "M12 3.5a5.5 5.5 0 0 0-3.2 10c.6.5 1 1.2 1 2V16h4.4v-.5c0-.8.4-1.5 1-2a5.5 5.5 0 0 0-3.2-10Z",
  ],
};

export function PillarIcon({ name, className = "" }: { name: string; className?: string }) {
  const paths = ICONS[name] ?? [];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
