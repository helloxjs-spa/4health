/**
 * Soft drifting colour fields that sit behind the glass panes (a frosted
 * pane needs something behind it to look like glass). Decorative.
 * `dark` for navy sections, `light` for ivory ones.
 */
export function Aurora({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  if (variant === "light") {
    return (
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
        <div className="glow glow-ivory drift -top-32 -left-24 size-[520px]" />
        <div className="glow glow-sky drift top-1/3 -right-40 size-[560px] [animation-delay:-5s]" />
        <div className="glow glow-ivory drift -bottom-40 left-1/3 size-[460px] [animation-delay:-10s]" />
      </div>
    );
  }
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${className}`}>
      <div className="glow glow-blue drift -top-40 -left-40 size-[620px]" />
      <div className="glow glow-gold drift top-1/4 -right-32 size-[520px] [animation-delay:-6s]" />
      <div className="glow glow-yellow drift -bottom-48 left-1/4 size-[420px] opacity-60 [animation-delay:-11s]" />
    </div>
  );
}
