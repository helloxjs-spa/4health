/**
 * Home hero background: "ondas digitais" sliding sideways across the whole
 * screen, a heartbeat line among them (health + technology), light pulses
 * running along the waves and a small circuit in the top corner.
 * Decorative only; CSS animations, all stopped by prefers-reduced-motion.
 *
 * Geometry: the SVG is 1440×900 (slice). Each wave is a sine built from
 * quadratic segments, drawn from x = 0 to 2880 (two screens). Its period
 * divides 1440, so sliding it by -50% of its own width loops seamlessly.
 */

const WIDTH = 2880;

type Wave = { y: number; amp: number; period: number; stroke: string; width: number; timing: string };

// Static class names: Tailwind must see them (no inline styles under the CSP).
const WAVES: readonly Wave[] = [
  { y: 430, amp: 26, period: 720, stroke: "stroke-sky-300/15", width: 1, timing: "[animation-duration:70s]" },
  { y: 480, amp: 44, period: 1440, stroke: "stroke-gold/30", width: 1.4, timing: "[animation-duration:48s]" },
  { y: 520, amp: 32, period: 480, stroke: "stroke-gold/20", width: 1, timing: "[animation-duration:60s]" },
  { y: 560, amp: 58, period: 720, stroke: "stroke-gold/55", width: 1.8, timing: "[animation-duration:38s]" },
  {
    y: 610,
    amp: 40,
    period: 1440,
    stroke: "stroke-sky-300/25",
    width: 1.2,
    timing: "[animation-duration:54s]",
  },
  { y: 660, amp: 22, period: 360, stroke: "stroke-gold/25", width: 1, timing: "[animation-duration:80s]" },
  { y: 700, amp: 50, period: 720, stroke: "stroke-gold/15", width: 1, timing: "[animation-duration:66s]" },
];

const PULSES = [
  "[animation-duration:9s]",
  "[animation-duration:7s] [animation-delay:-3s]",
  "[animation-duration:11s] [animation-delay:-6s]",
];

/** Sine wave as quadratic segments: a control 2·amp away peaks at amp. */
function sine({ y, amp, period }: Wave): string {
  const half = period / 2;
  const count = WIDTH / half - 1;
  return `M0 ${y} q${half / 2} ${-amp * 2} ${half} 0` + ` t${half} 0`.repeat(count);
}

/** Flat line with a heartbeat spike every 720 units. */
function heartbeat(y: number): string {
  const beat = ` l300 0 l20 -14 l16 14 l18 0 l14 46 l18 -128 l18 82 l12 -10 l12 10 l292 0`;
  return `M0 ${y}` + beat.repeat(WIDTH / 720);
}

// Circuit traces in the top-right corner: right angles ending on nodes.
const TRACES = [
  "M1440 150 H1250 L1210 190 H1080",
  "M1440 205 H1300 L1260 245 H1170 L1140 275",
  "M1440 95 H1340 L1310 125 H1230",
];
const NODES: ReadonlyArray<readonly [number, number, string]> = [
  [1080, 190, "[animation-delay:0s]"],
  [1140, 275, "[animation-delay:-1.1s]"],
  [1230, 125, "[animation-delay:-2.2s]"],
];

export function HeroWaves({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      {WAVES.map((wave) => {
        const d = sine(wave);
        return (
          <g key={wave.y} className={`wave-slide ${wave.timing}`}>
            <path d={d} strokeWidth={wave.width} className={wave.stroke} />
          </g>
        );
      })}

      {/* Light pulses on the brightest waves. */}
      {[3, 1, 4].map((index, i) => {
        const wave = WAVES[index];
        if (!wave) return null;
        return (
          <g key={`pulse-${wave.y}`} className={`wave-slide ${wave.timing}`}>
            <path
              d={sine(wave)}
              pathLength={100}
              strokeWidth={wave.width + 1.2}
              strokeLinecap="round"
              className={`pulse-line stroke-brand-yellow ${PULSES[i] ?? ""}`}
            />
          </g>
        );
      })}

      {/* Heartbeat among the waves. */}
      <g className="wave-slide [animation-duration:30s]">
        <path
          d={heartbeat(590)}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="stroke-brand-yellow/70"
        />
      </g>

      {/* Circuit corner: traces draw in once, nodes blink. */}
      {TRACES.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeWidth="1.3"
          className={`draw-line stroke-gold/35 ${i === 1 ? "[animation-delay:300ms]" : i === 2 ? "[animation-delay:600ms]" : ""}`}
        />
      ))}
      {NODES.map(([cx, cy, delay]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="7" className="fill-gold/10" />
          <circle cx={cx} cy={cy} r="3.2" className={`node-pulse fill-gold ${delay}`} />
        </g>
      ))}
    </svg>
  );
}
