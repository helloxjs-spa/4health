const PATHS = [
  "M0 40h120l20 20h90",
  "M0 70h90l20 20h150l18-18h60",
  "M0 100h60l16 16h210",
  "M0 130h140l24-24h100l20 20h56",
  "M0 160h100l18 18h120",
  "M0 190h180l16-16h84",
];

const NODES = [
  [230, 60],
  [338, 72],
  [286, 116],
  [340, 126],
  [238, 178],
  [280, 174],
] as const;

/**
 * Decorative digital-circuit graphic (briefing: "circuitos discretos,
 * detalhes dourados"). `animated` adds light pulses running along the
 * traces and blinking nodes. Purely presentational — hidden from assistive tech.
 */
export function CircuitLines({
  className = "",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 220"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {animated ? (
        <g stroke="#f4b94e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {PATHS.map((d, index) => (
            <path
              key={d}
              d={d}
              pathLength={100}
              className={`pulse-line ${DELAYS[index % DELAYS.length] ?? ""}`}
            />
          ))}
        </g>
      ) : null}
      <g fill="currentColor">
        {NODES.map(([cx, cy], index) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r="3"
            className={animated ? `node-pulse ${DELAYS[index % DELAYS.length] ?? ""}` : undefined}
          />
        ))}
      </g>
    </svg>
  );
}

// Static class names so Tailwind generates them (no inline styles under the CSP).
const DELAYS = [
  "[animation-delay:0s]",
  "[animation-delay:-1.3s]",
  "[animation-delay:-2.6s]",
  "[animation-delay:-3.9s]",
  "[animation-delay:-0.7s]",
  "[animation-delay:-4.8s]",
];
