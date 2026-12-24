import { marqueeTopics } from "@/content/pillars";

/**
 * Oversized topics scrolling sideways, alternating solid and outlined words
 * (inspired by noth.in's text ticker). The list is printed twice so the loop
 * is seamless; screen readers get it once, as a plain list. Pauses on hover.
 * With reduced motion the belt stops, so the words wrap onto several lines
 * (smaller) instead of being cut at the screen edge, and the copy is hidden.
 */
export function TopicsMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Temas"}
      className={`flex shrink-0 items-center motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {marqueeTopics.map((topic, index) => (
        <li key={topic} className="flex items-center">
          <span
            className={`px-6 font-heading text-6xl leading-none font-black tracking-[-0.04em] whitespace-nowrap motion-reduce:px-4 motion-reduce:text-4xl sm:px-10 sm:text-8xl motion-reduce:sm:text-6xl lg:text-[8.5rem] motion-reduce:lg:text-7xl ${
              index % 2 === 1 ? "text-outline" : "text-fg"
            }`}
          >
            {topic}
          </span>
          <span aria-hidden="true" className="size-3 rotate-45 bg-gold sm:size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee tone-light overflow-hidden border-y border-line bg-surface py-8 sm:py-12">
      <div className="marquee-track flex w-max [animation-duration:55s] motion-reduce:w-auto motion-reduce:px-5">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
