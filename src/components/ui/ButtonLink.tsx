import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "dark";

// Hover: slight lift and a light sheen crossing the button (transform only).
const base = [
  "group/btn relative isolate inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full",
  "px-6 py-2.5 text-sm font-semibold transition-[transform,background-color,color,box-shadow] duration-300",
  "hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
  "after:absolute after:inset-y-0 after:-left-1/2 after:-z-10 after:w-1/3 after:-skew-x-12 after:bg-white/40",
  "after:-translate-x-full after:transition-transform after:duration-700 hover:after:translate-x-[450%]",
].join(" ");

const variants: Record<Variant, string> = {
  primary: "bg-gold text-navy-950 shadow-lg shadow-gold/20 hover:bg-brand-yellow hover:shadow-gold/40",
  outline: "border border-accent text-accent after:hidden hover:bg-accent hover:text-on-accent",
  dark: "bg-navy-950 text-white shadow-lg shadow-navy-950/30 after:bg-white/15 hover:bg-navy-800",
};

export function buttonClasses(variant: Variant = "primary", className = ""): string {
  return `${base} ${variants[variant]} ${className}`;
}

/** Arrow that nudges right when its button or card is hovered. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={`size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover/btn:translate-x-1 ${className}`}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 10h11m-4-4 4 4-4 4" />
    </svg>
  );
}

/** Internal navigation styled as a button. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
      {arrow ? <Arrow /> : null}
    </Link>
  );
}
