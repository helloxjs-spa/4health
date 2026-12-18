import { useId } from "react";

/**
 * Hero illustration: "ondas digitais" crossing a network, with a heartbeat at
 * the hub (technology + health). Light pulses run along the waves, nodes
 * blink and the outer ring turns slowly. Decorative only.
 *
 * Geometry: each wave is a sine made of two cubic segments, so its points
 * at x = 130, 280 and 430 are known exactly and carry the nodes.
 */

const WAVES = [0, 1, 2, 3, 4].map((i) => {
  const base = 130 + i * 55;
  const amp = (i % 2 === 0 ? 1 : -1) * (34 + i * 6);
  return {
    base,
    d: `M-40 ${base} C 80 ${base - amp}, 180 ${base - amp}, 280 ${base} S 480 ${base + amp}, 600 ${base}`,
    nodes: [
      [130, base - amp * 0.75],
      [430, base + amp * 0.75],
    ] as const,
  };
});

// Static class names: Tailwind must see them (no inline styles under the CSP).
const PULSE_TIMING = [
  "[animation-duration:7s]",
  "[animation-duration:5.5s] [animation-delay:-2s]",
  "[animation-duration:6.5s] [animation-delay:-4s]",
  "[animation-duration:6s] [animation-delay:-1s]",
  "[animation-duration:8s] [animation-delay:-3s]",
];
const NODE_DELAY = [
  "[animation-delay:0s]",
  "[animation-delay:-0.8s]",
  "[animation-delay:-1.6s]",
  "[animation-delay:-2.4s]",
  "[animation-delay:-1.2s]",
];
const WAVE_OPACITY = [
  "stroke-gold/25",
  "stroke-gold/35",
  "stroke-gold/60",
  "stroke-gold/35",
  "stroke-gold/25",
];

const HUB = { x: 280, y: 240 };

export function HeroNetwork({ className = "" }: { className?: string }) {
  // Unique per instance: the graphic can appear twice on a page.
  // React ids contain characters like ":" or "«»" that break url(#…).
  const gradientId = `hub-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 560 480"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#10243e" />
          <stop offset="100%" stopColor="#050b15" />
        </radialGradient>
      </defs>

      {/* Waves, drawn in on load, then a light pulse travels along each one. */}
      {WAVES.map((wave, i) => (
        <g key={wave.base}>
          <path
            d={wave.d}
            pathLength={1}
            strokeWidth="1.7"
            className={`draw-line ${WAVE_OPACITY[i] ?? ""} ${NODE_DELAY[i] ?? ""}`}
          />
          <path
            d={wave.d}
            pathLength={100}
            stroke="#f4b94e"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={`pulse-line ${PULSE_TIMING[i] ?? ""}`}
          />
        </g>
      ))}

      {/* Links from the hub to the nodes of the middle waves. */}
      <g stroke="#ddb34f" strokeOpacity="0.35" strokeDasharray="3 6">
        {WAVES.slice(1, 4).flatMap((wave) =>
          wave.nodes.map(([x, y]) => <line key={`${x}-${y}`} x1={HUB.x} y1={HUB.y} x2={x} y2={y} />),
        )}
      </g>

      {/* Nodes. */}
      {WAVES.flatMap((wave, i) =>
        wave.nodes.map(([x, y]) => (
          <g key={`n-${x}-${y}`}>
            <circle cx={x} cy={y} r="9" fill="#ddb34f" fillOpacity="0.12" />
            <circle cx={x} cy={y} r="3.5" fill="#f4b94e" className={`node-pulse ${NODE_DELAY[i] ?? ""}`} />
          </g>
        )),
      )}

      {/* Hub: slow rotating rings and a heartbeat that draws itself. */}
      <circle
        cx={HUB.x}
        cy={HUB.y}
        r="92"
        stroke="#ddb34f"
        strokeOpacity="0.25"
        strokeDasharray="2 10"
        className="spin-slow"
      />
      <g className="spin-slow [animation-direction:reverse] [animation-duration:28s]">
        <circle cx={HUB.x} cy={HUB.y} r="66" stroke="#ddb34f" strokeOpacity="0.45" strokeDasharray="60 40" />
        <circle cx={HUB.x + 66} cy={HUB.y} r="4" fill="#f4b94e" />
      </g>
      <circle cx={HUB.x} cy={HUB.y} r="46" fill={`url(#${gradientId})`} stroke="#ddb34f" strokeWidth="1.5" />
      <path
        d={`M${HUB.x - 30} ${HUB.y} h14 l6 -16 l8 30 l7 -24 l5 10 h20`}
        pathLength={1}
        stroke="#f4b94e"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw-line [animation-delay:0.6s] [animation-duration:1.6s]"
      />
    </svg>
  );
}
