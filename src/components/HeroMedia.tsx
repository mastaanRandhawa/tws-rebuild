import { slot, resolveMedia } from "@/lib/media";
import { VideoLoop } from "./VideoLoop";
import { GridField } from "./GridField";

/**
 * Backdrop for a hero section.
 *
 * If the slot's video exists it plays as an ambient loop under a scrim that
 * keeps the headline legible. If it does not, the animated hairline grid stands
 * in — so the hero never shows a placeholder box behind live text.
 *
 * Server component: the choice is made at build time, not in the browser, so
 * there is no flash of one treatment swapping to the other.
 */
export function HeroMedia({ id }: { id: string }) {
  const resolved = resolveMedia(slot(id));

  if (!resolved.src) return <GridField className="text-ink" />;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <VideoLoop sources={resolved.sources} poster={resolved.poster} />
      {/* Scrim: heroes carry body copy at `muted`, which needs the backdrop
          held well below text contrast. */}
      <div className="absolute inset-0 bg-paper/82" />
      <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
    </div>
  );
}
