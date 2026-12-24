import Link from "next/link";

import { Arrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

type QuickLink = { label: string; href: string; icon: string[]; tile: string };

/** Line icons drawn for this site (no padlocks or shields, per the briefing). */
const ICONS = {
  calendar: ["M5 6.5h14v13H5z", "M5 10.5h14M9 4v4M15 4v4", "M9 14h2m2 0h2m-6 3h2"],
  spark: [
    "M9.5 17.5h5M10 20.5h4",
    "M12 3.5a5.5 5.5 0 0 0-3.2 10c.6.5 1 1.2 1 2V16h4.4v-.5c0-.8.4-1.5 1-2a5.5 5.5 0 0 0-3.2-10Z",
  ],
  link: ["M9 15.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z", "M15 19.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z"],
  chat: [
    "M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3.5v-3.5a2 2 0 0 1-2-2z",
    "M8.5 9.5h7m-7 3h4",
  ],
} as const;

// Shades of the brand navy, ending on the gold "partner" action.
const LINKS: ReadonlyArray<QuickLink> = [
  {
    label: "Agenda de encontros",
    href: "/agenda",
    icon: [...ICONS.calendar],
    tile: "tone-dark bg-navy-800 hover:bg-navy-700",
  },
  {
    label: "Nossas iniciativas",
    href: "/iniciativas",
    icon: [...ICONS.spark],
    tile: "tone-dark bg-navy-900 hover:bg-navy-800",
  },
  {
    label: "Contato",
    href: "/contato",
    icon: [...ICONS.chat],
    tile: "tone-dark bg-navy-950 hover:bg-navy-900",
  },
  {
    label: "Seja um parceiro",
    href: "/seja-parceiro",
    icon: [...ICONS.link],
    tile: "tone-gold bg-gold hover:bg-brand-yellow",
  },
];

/**
 * Row of solid quick-access tiles that overlaps the bottom of the home hero.
 * Each tile is one link: icon, label and an arrow that slides on hover.
 */
export function QuickLinks() {
  return (
    <nav aria-label="Acesso rápido" className="relative z-10 -mt-24 sm:-mt-28">
      <Container>
        <ul className="enter grid grid-cols-2 shadow-2xl shadow-navy-950/30 [animation-delay:600ms] lg:grid-cols-4">
          {LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`group flex h-full min-h-28 flex-col justify-between gap-4 p-5 transition-colors duration-300 sm:min-h-32 sm:p-7 lg:flex-row lg:items-center lg:justify-start lg:gap-5 ${item.tile}`}
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-9 shrink-0 text-accent transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none sm:size-10"
                >
                  {item.icon.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </svg>
                <span className="flex items-center gap-2 text-base leading-snug font-bold text-fg sm:text-lg">
                  {item.label}
                  <Arrow className="text-accent" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
