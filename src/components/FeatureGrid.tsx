import { Reveal } from "./Reveal";
import { HueBar, hueAt } from "./ui";

/**
 * Varied-size content grid.
 *
 * Replaces the uniform N-equal-cells grids the site used everywhere. Hierarchy
 * in a modular layout comes from *size variation* — a grid where every tile is
 * identical is a plain card grid, and reads flat no matter how good the type is.
 * So the lead tile spans two columns and carries larger type, and every tile
 * gets a large faint index numeral for scanning rhythm and visual texture.
 *
 * `numbered` indices also solve the bare-string case (sector solution areas),
 * where there is no body copy to give a tile any weight of its own.
 */

export type FeatureItem = {
  title: string;
  body?: string;
};

export function FeatureGrid({
  items,
  tone = "paper",
  hero = true,
  numbered = true,
  color,
}: {
  items: FeatureItem[];
  /** Surface the tiles sit on — sets the cell fill and hover target. */
  tone?: "paper" | "mist";
  /** Lead tile spans two columns. Off for very short lists, where it unbalances. */
  hero?: boolean;
  numbered?: boolean;
  /** A single accent colour for every tile rule (a product's palette). When
      omitted, the categorical hues cycle as before. */
  color?: string;
}) {
  const cell = tone === "mist" ? "bg-mist" : "bg-paper";
  const cellHover = tone === "mist" ? "hover:bg-paper" : "hover:bg-accent-soft/50";

  /**
   * The wide lead tile is only used when it still completes the rows evenly.
   * With six items it would leave two holes in the last row, and a bordered
   * grid with holes reads as broken rather than as deliberate asymmetry —
   * so in that case every tile stays equal and the numerals carry the rhythm.
   */
  const useHero = hero && items.length > 3 && (items.length + 1) % 3 === 0;
  const occupied = items.length + (useHero ? 1 : 0);
  const fillers = (3 - (occupied % 3)) % 3;

  return (
    <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const isHero = useHero && i === 0;
        return (
          <Reveal
            key={item.title}
            delay={Math.min(i, 6) * 0.04}
            className={isHero ? "lg:col-span-2" : undefined}
          >
            <div
              className={`lift group relative flex h-full flex-col ${cell} ${cellHover} ${
                isHero ? "p-8 pt-9 lg:p-10 lg:pt-11" : "p-7 pt-8"
              }`}
            >
              {color ? (
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: color }}
                />
              ) : (
                <HueBar hue={hueAt(i)} />
              )}

              <div className="flex items-start justify-between gap-4">
                <h3 className={isHero ? "text-2xl lg:text-3xl" : "text-xl"}>
                  {item.title}
                </h3>
                {numbered && (
                  <span
                    aria-hidden
                    className="shrink-0 text-3xl leading-none text-numeral transition-colors duration-500 group-hover:text-accent-deep"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
              </div>

              {item.body && (
                <p
                  className={`mt-3 text-muted ${
                    isHero ? "max-w-lg text-lg" : "text-base"
                  }`}
                >
                  {item.body}
                </p>
              )}
            </div>
          </Reveal>
        );
      })}

      {/* Pad the last row so the grid gap never reads as a grey block. */}
      {Array.from({ length: fillers }).map((_, i) => (
        <div key={`filler-${i}`} className={`hidden ${cell} lg:block`} />
      ))}
    </div>
  );
}
