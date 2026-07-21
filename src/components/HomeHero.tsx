import { Container, Eyebrow, Button } from "./ui";
import { Reveal } from "./Reveal";
import { KineticHeading } from "./KineticHeading";

/**
 * Homepage hero.
 *
 * Light stage: paper background, the site's hairline grid, and a soft brand-cyan
 * glow behind centred, minimal copy — the reference's composition (glow behind
 * a spare headline) rendered light rather than dark, in the company's cyan.
 *
 * Deliberately light on text: eyebrow, one headline, one supporting line, two
 * actions.
 *
 * Grid and glow are CSS/SVG with no client branch, so this stays a server
 * component with no hydration risk. The breathing glow is transform-only and
 * collapses under the global reduced-motion rule.
 */

const COLS = 24;
const ROWS = 12;

// A few nodes lit in cyan, same treatment as the section backdrops.
const NODES: [number, number][] = [
  [4, 3], [9, 6], [14, 2], [19, 8], [21, 4], [7, 9], [16, 10],
];

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-paper">
      {/* Hairline grid + lit nodes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 text-ink">
        <svg
          className="h-full w-full"
          viewBox={`0 0 ${COLS * 40} ${ROWS * 40}`}
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="currentColor" strokeWidth="1" opacity="0.1">
            {Array.from({ length: COLS + 1 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={ROWS * 40} />
            ))}
            {Array.from({ length: ROWS + 1 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 40} x2={COLS * 40} y2={i * 40} />
            ))}
          </g>
          <g fill="var(--color-accent)">
            {NODES.map(([x, y], i) => (
              <rect
                key={`${x}-${y}`}
                x={x * 40 - 3}
                y={y * 40 - 3}
                width="6"
                height="6"
                opacity="0.7"
                className="node-pulse"
                style={{ animationDelay: `${i * 0.5}s` }}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Soft cyan glow behind the copy. Low alpha so it lifts the centre
          without dropping text contrast; a faint indigo adds depth. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="glow-breathe absolute left-1/2 top-[52%] h-[110vw] w-[110vw] max-h-[760px] max-w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(6,176,237,0.28)_0%,rgba(6,176,237,0.08)_38%,transparent_70%)] blur-2xl" />
        <div className="absolute left-[38%] top-[36%] h-[60vw] w-[60vw] max-h-[460px] max-w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,91,213,0.12)_0%,transparent_66%)] blur-2xl" />
        {/* Fade the grid toward the edges so the frame stays calm. */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_95%_at_50%_45%,transparent_45%,rgba(255,255,255,0.75)_100%)]" />
      </div>

      <Container className="relative">
        <div className="mx-auto flex min-h-[80vh] max-w-4xl flex-col items-center justify-center py-24 text-center">
          <Reveal>
            <Eyebrow>Data &amp; AI, end to end</Eyebrow>
          </Reveal>

          <KineticHeading
            text="The answer is *already* in your data."
            className="mt-6 text-5xl text-ink md:text-6xl lg:text-7xl"
          />

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg text-muted md:text-xl">
              It is just scattered across eleven different systems. We unify it,
              then put agents and analytics on top.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact-us/" variant="accent">
                Get Started
              </Button>
              <Button href="/amplifi/" variant="outline">
                Explore Amplifi
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
