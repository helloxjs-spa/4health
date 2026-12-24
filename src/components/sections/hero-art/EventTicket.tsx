import type { EventItem } from "@/content/events";
import { dateParts, daysUntil } from "@/content/events";

// Barcode bar widths (static classes: Tailwind must see them).
const BARS = [
  "w-0.5",
  "w-1",
  "w-0.5",
  "w-1.5",
  "w-0.5",
  "w-0.5",
  "w-1",
  "w-0.5",
  "w-1.5",
  "w-1",
  "w-0.5",
  "w-1",
  "w-0.5",
  "w-1.5",
  "w-0.5",
  "w-1",
  "w-0.5",
  "w-0.5",
  "w-1.5",
  "w-0.5",
  "w-1",
  "w-0.5",
];

/**
 * "Agenda" page top: the next meeting as a tilted ticket on a small stack,
 * with notches on the perforation, a barcode, the big countdown and a
 * rotating seal. Decorative summary (aria-hidden) — the full, accessible
 * event card is right below.
 */
export function EventTicket({ event, now }: { event: EventItem; now: Date }) {
  const { day, month, year } = dateParts(event.date);
  const days = daysUntil(event, now);

  return (
    <div aria-hidden="true" className="enter-zoom relative mx-auto w-full max-w-lg [animation-delay:350ms]">
      <div className="float relative [animation-duration:9s]">
        {/* Tickets underneath, for depth. */}
        <div className="absolute inset-0 translate-x-3 translate-y-4 -rotate-6 rounded-2xl bg-navy-800/35" />
        <div className="absolute inset-0 -translate-x-2 translate-y-2 rotate-6 rounded-2xl bg-white/30" />

        <div className="group tone-dark relative flex rotate-2 overflow-hidden rounded-2xl bg-navy-950 text-fg shadow-2xl shadow-navy-950/50 transition-transform duration-500 hover:rotate-0">
          {/* Stub */}
          <div className="relative flex w-32 shrink-0 flex-col items-center justify-center bg-navy-800 px-4 py-8 sm:w-40">
            <span className="font-heading text-7xl leading-none font-black text-brand-yellow">{day}</span>
            <span className="mt-2 text-lg font-bold tracking-[0.25em] uppercase">{month}</span>
            <span className="text-sm text-fg-muted">{year}</span>
            <span className="mt-6 text-[0.65rem] font-bold tracking-[0.35em] text-gold/70 uppercase [writing-mode:vertical-rl]">
              Ingresso
            </span>
          </div>

          {/* Perforation with notches. */}
          <div className="relative w-0 border-l-2 border-dashed border-gold/40">
            <span className="absolute -top-3 -left-3 size-6 rounded-full bg-brand-yellow" />
            <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-brand-yellow" />
          </div>

          {/* Body */}
          <div className="relative flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
            <div className="glass-sweep pointer-events-none absolute inset-0" />
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-gold uppercase">
              <span className="relative flex size-2.5">
                <span className="ping-soft absolute inset-0 rounded-full bg-gold" />
                <span className="relative size-2.5 rounded-full bg-gold" />
              </span>
              Próximo encontro
            </p>
            <p className="font-heading text-xl leading-snug font-extrabold sm:text-2xl">{event.title}</p>

            {days >= 0 ? (
              <p className="flex items-end gap-3">
                <span className="font-heading text-5xl leading-none font-black text-brand-yellow sm:text-6xl">
                  {days === 0 ? "Hoje" : days}
                </span>
                {days > 0 ? (
                  <span className="pb-1 text-sm leading-tight text-fg-muted">
                    {days === 1 ? "dia" : "dias"}
                    <br />
                    para o encontro
                  </span>
                ) : null}
              </p>
            ) : null}

            <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4">
              <span className="text-sm text-fg-muted">
                {event.city}/{event.region}
              </span>
              <span className="flex h-8 items-stretch gap-0.5 opacity-70">
                {BARS.map((bar, i) => (
                  <span key={i} className={`${bar} bg-fg`} />
                ))}
              </span>
            </div>
          </div>
        </div>

        {/* Rotating seal on the corner. */}
        <svg
          viewBox="0 0 120 120"
          className="absolute -top-12 -right-4 size-28 drop-shadow-xl sm:-right-10 sm:size-32"
        >
          <defs>
            <path id="ticket-seal-path" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
          </defs>
          <circle cx="60" cy="60" r="58" className="fill-navy-950" />
          <g className="spin-slow [animation-duration:22s]">
            <text className="fill-brand-yellow text-[10px] font-bold uppercase">
              <textPath href="#ticket-seal-path" textLength="272" lengthAdjust="spacing">
                {"Cibersegurança • Saúde • Encontro •"}
              </textPath>
            </text>
          </g>
          <circle cx="60" cy="60" r="26" className="fill-brand-yellow" />
          <text
            x="60"
            y="71"
            textAnchor="middle"
            className="fill-navy-950 font-heading text-[32px] font-black"
          >
            4
          </text>
        </svg>
      </div>
    </div>
  );
}
