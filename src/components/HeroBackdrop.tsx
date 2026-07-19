/**
 * Hero backdrop.
 *
 * ONE motif for the whole site: the hairline grid with brand-cyan nodes, which
 * is the signature the homepage already established. Variants change only
 * *where* the accent sits and how dense the nodes are — never the motif.
 *
 * The previous version gave each page family its own graphic language —
 * contours, a pipeline, concentric arcs, gradient blobs — and the result read
 * as several unrelated sites stitched together. Differentiation now comes from
 * the meta row and the copy, which is where it belongs; the backdrop's job is
 * continuity.
 *
 * Server component, pure CSS/SVG, no client branch — see GridField for why
 * that matters for hydration.
 */

export type HeroVariant =
  | "grid" // products, home
  | "topo" // sectors
  | "flow" // services
  | "arc" // company
  | "mesh" // indexes and articles
  | "rule"; // legal

/** Accent placement per family. Same grid, different emphasis. */
const placement: Record<
  HeroVariant,
  { wash: string; density: "full" | "light" | "none" }
> = {
  grid: { wash: "-right-40 -top-40", density: "full" },
  topo: { wash: "-right-32 -bottom-40", density: "full" },
  flow: { wash: "-left-32 -top-32", density: "full" },
  arc: { wash: "-right-32 top-1/2 -translate-y-1/2", density: "light" },
  mesh: { wash: "-left-40 -top-32", density: "light" },
  rule: { wash: "-right-48 -top-48", density: "none" },
};

const COLS = 24;
const ROWS = 10;

const NODES: Record<string, [number, number][]> = {
  full: [
    [3, 2], [7, 4], [11, 1], [15, 6], [19, 3],
    [5, 7], [13, 8], [21, 5], [9, 5], [17, 9],
  ],
  light: [
    [4, 3], [12, 2], [18, 6], [8, 8], [21, 4],
  ],
  none: [],
};

export function HeroBackdrop({ variant }: { variant: HeroVariant }) {
  const { wash, density } = placement[variant];
  const nodes = NODES[density];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden text-ink"
    >
      <div
        className={`drift-slow absolute h-[520px] w-[520px] rounded-full bg-accent/10 blur-3xl ${wash}`}
      />

      <svg
        className="relative h-full w-full"
        viewBox={`0 0 ${COLS * 40} ${ROWS * 40}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.13">
          {Array.from({ length: COLS + 1 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={ROWS * 40} />
          ))}
          {Array.from({ length: ROWS + 1 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 40} x2={COLS * 40} y2={i * 40} />
          ))}
        </g>

        <g fill="var(--color-accent)">
          {nodes.map(([x, y], i) => (
            <rect
              key={`${x}-${y}`}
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
