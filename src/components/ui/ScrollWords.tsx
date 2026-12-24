import type { ElementType } from "react";

/**
 * Text whose words light up as they scroll into the reading zone (CSS
 * scroll timeline). Screen readers and search engines get the plain text;
 * without scroll-timeline support, or with reduced motion, it is simply shown.
 */
export function ScrollWords({
  text,
  as: Tag = "p",
  id,
  className = "",
}: {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="scroll-word">{word}</span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
