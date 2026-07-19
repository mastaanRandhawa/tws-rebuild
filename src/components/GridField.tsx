import { HeroBackdrop } from "./HeroBackdrop";

/**
 * The homepage hero backdrop.
 *
 * Delegates to HeroBackdrop so there is exactly one implementation of the grid
 * motif — the two had drifted into near-duplicates, which is how a "system"
 * quietly stops being one.
 *
 * Placeholder for the muted video loops the design calls for. Swap for <video>
 * once footage exists; HeroMedia already handles that fallback.
 */
export function GridField({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <HeroBackdrop variant="grid" />
    </div>
  );
}
