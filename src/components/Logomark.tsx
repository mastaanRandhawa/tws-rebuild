/**
 * Logomark: three nodes converging on one — the company's own claim, that
 * scattered sources resolve into a single answer.
 *
 * Strokes draw themselves in on load via `pathLength={1}` and the `.draw-in`
 * utility, staggered so the connectors arrive before the nodes. Pure CSS, so
 * it works in the static export with no JS, and `prefers-reduced-motion`
 * collapses the duration globally.
 *
 * A placeholder for ThoughtsWin's real mark — their current logo is only
 * available as a raster bitmap. Swap this file when an SVG exists.
 */
export function Logomark({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden
      focusable="false"
      className="shrink-0"
    >
      <g className="text-accent" stroke="currentColor">
        <path d="M6 7h6M6 16h6M6 25h6" pathLength={1} className="draw-in" style={{ animationDelay: "0.1s" }} />
      </g>
      <path
        d="M12 7c8 0 6 9 14 9M12 16h14M12 25c8 0 6-9 14-9"
        pathLength={1}
        className="draw-in"
        style={{ animationDelay: "0.25s" }}
        stroke="var(--color-line)"
      />
      <rect x="24" y="14" width="4" height="4" fill="var(--color-accent)" stroke="none" />
    </svg>
  );
}
