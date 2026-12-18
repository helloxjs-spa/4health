import { marqueeTopics } from "@/content/pillars";

/**
 * Gold band with the topics scrolling sideways. The list is printed twice so
 * the loop is seamless; screen readers get it once, as a plain list.
 * Pauses on hover; static with reduced motion.
 */
export function TopicsMarquee() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Temas"}
      className="flex shrink-0 items-center"
    >
      {marqueeTopics.map((topic) => (
        <li key={topic} className="flex items-center">
          <span className="px-6 font-heading text-lg font-bold tracking-tight whitespace-nowrap text-navy-950 sm:text-xl">
            {topic}
          </span>
          <span aria-hidden="true" className="size-2 rotate-45 bg-navy-950" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee tone-gold overflow-hidden bg-linear-to-r from-gold to-brand-yellow py-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
