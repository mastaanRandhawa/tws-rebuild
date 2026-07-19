/**
 * Hairline grid with slow-pulsing brand-cyan nodes and a soft corner wash.
 *
 * Pure CSS, and deliberately a server component with no reduced-motion branch.
 *
 * The previous version read `prefers-reduced-motion` during render via
 * framer-motion's hook and swapped `<motion.rect>` for a plain `<rect>`. The
 * server cannot know that preference, so it always emitted the animated branch
 * — and any visitor with reduced motion enabled hydrated the *other* branch and
 * threw a hydration mismatch. Branching markup on a client-only media query is
 * unsafe by construction.
 *
 * Instead the markup is identical everywhere and CSS handles the preference:
 * each node carries a base `opacity="0.6"`, the pulse animation overrides it
 * while running, and the global reduced-motion rule in globals.css collapses
 * the duration so the animation finishes immediately and the element falls back
 * to that base opacity. No JS, no hydration risk, no framer-motion.
 *
 * Placeholder for the muted video loops the design calls for — Palantir runs
 * six on its homepage. Swap this for <video> once footage exists.
 */
export function GridField({ className = "" }: { className?: string }) {
  const cols = 24;
  const rows = 10;
  const nodes = [
    [3, 2], [7, 4], [11, 1], [15, 6], [19, 3],
    [5, 7], [13, 8], [21, 5], [9, 5], [17, 9],
  ];

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* Brand wash, kept far below text contrast thresholds. */}
      <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent/12 blur-3xl" />
      <div className="absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full bg-bar-indigo/8 blur-3xl" />

      <svg
        className="relative h-full w-full"
        viewBox={`0 0 ${cols * 40} ${rows * 40}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.13">
          {Array.from({ length: cols + 1 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={rows * 40} />
          ))}
          {Array.from({ length: rows + 1 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 40} x2={cols * 40} y2={i * 40} />
          ))}
        </g>

        <g fill="var(--color-accent)">
          {nodes.map(([x, y], i) => (
            <rect
              key={i}
              x={x * 40 - 3}
              y={y * 40 - 3}
              width="6"
              height="6"
              opacity="0.6"
              className="node-pulse"
              style={{ animationDelay: `${i * 0.45}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
