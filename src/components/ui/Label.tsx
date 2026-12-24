import type { ReactNode } from "react";

/**
 * Section label in parentheses — "( Quem somos )" — the editorial marker
 * used above headings. The parentheses are visual only.
 */
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-sm font-medium tracking-tight text-fg-muted sm:text-base ${className}`}>
      <span aria-hidden="true" className="text-accent">
        (
      </span>{" "}
      {children}{" "}
      <span aria-hidden="true" className="text-accent">
        )
      </span>
    </p>
  );
}
