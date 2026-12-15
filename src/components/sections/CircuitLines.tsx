/**
 * Decorative digital-circuit graphic (briefing: "circuitos discretos,
 * detalhes dourados"). Purely presentational — hidden from assistive tech.
 */
export function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 40h120l20 20h90" />
        <path d="M0 70h90l20 20h150l18-18h60" />
        <path d="M0 100h60l16 16h210" />
        <path d="M0 130h140l24-24h100l20 20h56" />
        <path d="M0 160h100l18 18h120" />
        <path d="M0 190h180l16-16h84" />
      </g>
      <g fill="currentColor">
        <circle cx="230" cy="60" r="3" />
        <circle cx="338" cy="72" r="3" />
        <circle cx="286" cy="116" r="3" />
        <circle cx="340" cy="126" r="3" />
        <circle cx="238" cy="178" r="3" />
        <circle cx="280" cy="174" r="3" />
      </g>
    </svg>
  );
}
