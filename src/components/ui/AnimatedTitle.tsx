import type { ElementType } from "react";

// Static class names so Tailwind generates them (no string building).
const DELAYS = [
  "[animation-delay:0ms]",
  "[animation-delay:70ms]",
  "[animation-delay:140ms]",
  "[animation-delay:210ms]",
  "[animation-delay:280ms]",
  "[animation-delay:350ms]",
  "[animation-delay:420ms]",
  "[animation-delay:490ms]",
  "[animation-delay:560ms]",
  "[animation-delay:630ms]",
  "[animation-delay:700ms]",
  "[animation-delay:770ms]",
  "[animation-delay:840ms]",
  "[animation-delay:910ms]",
  "[animation-delay:980ms]",
  "[animation-delay:1050ms]",
] as const;

/**
 * Heading whose words rise one after another from behind their line.
 * The text stays a plain string for screen readers and search engines
 * (the spans only split it visually). `accent` = number of final words
 * painted with `accentClassName`.
 */
export function AnimatedTitle({
  text,
  as: Tag = "h1",
  id,
  className = "",
  accent = 0,
  accentClassName = "text-accent",
  startAt = 0,
  trigger = "load",
}: {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  accent?: number;
  accentClassName?: string;
  /** Index in the delay scale of the first word (to chain after other elements). */
  startAt?: number;
  /** `load`: words rise when the page opens; `scroll`: as the heading scrolls into view. */
  trigger?: "load" | "scroll";
}) {
  const words = text.split(" ");
  const firstAccent = words.length - accent;
  const onScroll = trigger === "scroll";
  return (
    <Tag id={id} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className={onScroll ? "word-mask word-mask-scroll" : "word-mask"}>
            <span
              className={`${onScroll ? "word-rise-scroll" : `word-rise ${DELAYS[Math.min(index + startAt, DELAYS.length - 1)]}`} ${
                index >= firstAccent ? accentClassName : ""
              }`}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
