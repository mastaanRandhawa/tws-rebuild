"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Hairline grid with slow-pulsing brand-cyan nodes and a soft corner wash.
 *
 * Placeholder for the muted video loops the design calls for — Palantir runs
 * six on its homepage. Swap this for <video> once footage exists.
 */
export function GridField({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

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
          {nodes.map(([x, y], i) =>
            reduced ? (
              <rect key={i} x={x * 40 - 3} y={y * 40 - 3} width="6" height="6" opacity="0.6" />
            ) : (
              <motion.rect
                key={i}
                x={x * 40 - 3}
                y={y * 40 - 3}
                width="6"
                height="6"
                initial={{ opacity: 0.2 }}
                animate={{ opacity: [0.2, 0.9, 0.2] }}
                transition={{
                  duration: 4,
                  delay: i * 0.45,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )
          )}
        </g>
      </svg>
    </div>
  );
}
