import Link from "next/link";
import { Section, Eyebrow, Heading, Card, Arrow, HueBar, hueAt } from "./ui";
import { Reveal } from "./Reveal";
import { PageHero } from "./PageHero";
import { Media } from "./Media";
import { ContactBand } from "./ContactBand";
import { caseStudies, sectors, type Sector } from "@/lib/site";

export function SectorTemplate({ sector }: { sector: Sector }) {
  const related = caseStudies.filter(
    (c) => c.sector.toLowerCase().includes(sector.name.toLowerCase())
  );

  return (
    <>
      <PageHero
        grid
        eyebrow={`Sector — ${sector.name}`}
        title={sector.headline}
        body={sector.summary}
        cta={{ label: "Talk to us", href: "/contact-us/" }}
      />

      <Section tone="mist">
        <Reveal>
          <Eyebrow>Solution areas</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            Where we typically start in {sector.name.toLowerCase()}.
          </Heading>
        </Reveal>
        <Reveal delay={0.08}>
          <Media
            id={`sector-${sector.slug}`}
            className="mt-12 border border-line"
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </Reveal>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {sector.solutions.map((s, i) => (
            <Reveal key={s} delay={i * 0.03}>
              <div className="group relative h-full bg-mist p-7 pt-8 transition-colors duration-400 ease-out hover:bg-paper">
                <HueBar hue={hueAt(i)} />
                <p className="text-lg">{s}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="paper">
          <Reveal>
            <Eyebrow>Success stories</Eyebrow>
            <Heading className="mt-5 max-w-2xl">
              Work delivered in this sector.
            </Heading>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Card href={`/case-study/${c.slug}/`}>
                  <Eyebrow>{c.sector}</Eyebrow>
                  <h3 className="mt-4 text-xl">{c.title}</h3>
                  <p className="mt-3 text-base text-muted">{c.outcome}</p>
                  <span className="mt-6 inline-block text-base">
                    Read <Arrow />
                  </span>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section tone="mist">
        <Reveal>
          <Eyebrow>Other sectors</Eyebrow>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {sectors
            .filter((s) => s.slug !== sector.slug)
            .map((s) => (
              <Link
                key={s.slug}
                href={s.path}
                className="link-sweep group text-lg text-muted transition-colors duration-300 hover:text-accent-deep"
              >
                {s.name} <Arrow />
              </Link>
            ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
