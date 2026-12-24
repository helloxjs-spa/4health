import type { EventItem } from "@/content/events";
import { dateParts } from "@/content/events";

/**
 * Oversized ticker with the event's own data (name, date, place), solid and
 * outlined words alternating, like TopicsMarquee. Decorative: the same data
 * is in the event card, so the belt is aria-hidden. With reduced motion it
 * stops and wraps instead of being cut.
 */
export function EventMarquee({ event }: { event: EventItem }) {
  const { day, month, year } = dateParts(event.date);
  const items = [event.title, `${day} ${month} ${year}`, `${event.city}/${event.region}`];

  const row = (hidden: boolean) => (
    <ul
      className={`flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {items.map((item, index) => (
        <li key={item} className="flex items-center">
          <span
            className={`px-6 font-heading text-5xl leading-none font-black tracking-[-0.04em] whitespace-nowrap motion-reduce:px-4 motion-reduce:text-3xl motion-reduce:whitespace-normal sm:px-10 sm:text-7xl lg:text-[7rem] motion-reduce:lg:text-5xl ${
              index % 2 === 1 ? "text-outline" : "text-fg"
            }`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="size-3 rotate-45 bg-navy-950 sm:size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-hidden="true"
      className="marquee tone-gold overflow-hidden bg-linear-to-r from-gold to-brand-yellow py-8 sm:py-10"
    >
      <div className="marquee-track flex w-max [animation-duration:60s] motion-reduce:w-auto motion-reduce:px-5">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
