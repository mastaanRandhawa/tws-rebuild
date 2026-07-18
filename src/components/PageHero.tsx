import { Container, Eyebrow, Heading, Button } from "./ui";
import { Reveal } from "./Reveal";
import { GridField } from "./GridField";
import { HeroMedia } from "./HeroMedia";

export function PageHero({
  eyebrow,
  title,
  body,
  cta,
  grid = false,
  mediaId,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  cta?: { label: string; href: string };
  grid?: boolean;
  /** Media slot for an ambient hero loop. Falls back to the grid if empty. */
  mediaId?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      {mediaId ? <HeroMedia id={mediaId} /> : grid && <GridField className="text-ink" />}
      <Container className="relative">
        <div className="max-w-4xl py-20 md:py-28">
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
