import { Container, Eyebrow, Heading, Button } from "./ui";
import { Reveal } from "./Reveal";
import { HeroMedia } from "./HeroMedia";
import { HeroBackdrop, type HeroVariant } from "./HeroBackdrop";

/**
 * Shared page hero.
 *
 * The structure is intentionally constant across the site — eyebrow, headline,
 * body, CTA — so navigation feels continuous. What varies is the `variant`
 * backdrop and the vertical scale, which is what makes a sector page read
 * differently from a legal page without inventing twelve separate designs.
 */
export function PageHero({
  eyebrow,
  title,
  body,
  cta,
  variant = "mesh",
  mediaId,
  meta,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  cta?: { label: string; href: string };
  /** Backdrop treatment. Picks the page family's visual signature. */
  variant?: HeroVariant;
  /** Media slot for an ambient hero loop. Falls back to the variant if empty. */
  mediaId?: string;
  /** Optional meta row under the headline — dates, counts, locations. */
  meta?: string[];
}) {
  // Legal pages get a tighter hero; a full-height one over near-empty backdrop
  // is what made those pages feel padded rather than composed.
  const scale =
    variant === "rule" ? "py-16 md:py-20" : "py-20 md:py-28 lg:py-32";

  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      {mediaId ? <HeroMedia id={mediaId} /> : <HeroBackdrop variant={variant} />}

      <Container className="relative">
        <div className={`max-w-4xl ${scale}`}>
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <Heading level={1} className="mt-6 text-4xl md:text-5xl lg:text-6xl">
              {title}
            </Heading>
          </Reveal>

          {body && (
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-lg text-muted md:text-xl">
                {body}
              </p>
            </Reveal>
          )}

          {meta && meta.length > 0 && (
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
                {meta.map((m) => (
                  <span key={m} className="text-eyebrow text-muted">
                    {m}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          {cta && (
            <Reveal delay={0.24}>
              <div className="mt-9">
                <Button href={cta.href} variant="accent">
                  {cta.label}
                </Button>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
