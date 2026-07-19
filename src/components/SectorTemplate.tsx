import Link from "next/link";
import { Section, Eyebrow, Heading, Card, Arrow } from "./ui";
import { FeatureGrid } from "./FeatureGrid";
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
        variant="topo"
        meta={[
          `${sector.solutions.length} solution areas`,
          related.length
            ? `${related.length} documented engagement${related.length > 1 ? "s" : ""}`
            : "Engagements on request",
        ]}
        eyebrow={`Sector — ${sector.name}`}
        title={sector.headline}
        body={sector.summary}
        cta={{ label: "Talk to us", href: "/contact-us/" }}
      />

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow>Solution areas</Eyebrow>
            <Heading className="mt-5">
              Where we typically start in {sector.name.toLowerCase()}.
            </Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Media
              id={`sector-${sector.slug}`}
              className="border border-line"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
        </div>
        <FeatureGrid
          items={sector.solutions.map((sol) => ({ title: sol }))}
          tone="mist"
          hero={false}
        />
      </Section>

      {related.length > 0 && (
        <Section tone="paper">
          <Reveal>
            <Eyebrow>Success stories</Eyebrow>
            <Heading className="mt-5 max-w-2xl">
              Work delivered in this sector.
            </Heading>
          </Reveal>
          {/* Most sectors have one or two studies. A three-column grid leaves
              one card stranded beside two empty columns, which is what made
              this section read as unfinished — so a short list becomes a wide
              feature card instead of a sparse grid. */}
          <div
            className={`mt-14 grid gap-6 ${
              related.length === 1
                ? "grid-cols-1"
                : related.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {related.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <Card href={`/case-study/${c.slug}/`} padded={false} className="lift">
                  <div
                    className={
                      related.length === 1
                        ? "grid items-center gap-8 md:grid-cols-[3fr_4fr]"
                        : ""
                    }
                  >
                    <Media
                      id={`case-${c.slug}`}
                      sizes={related.length === 1 ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                      className={related.length === 1 ? "" : "border-b border-line"}
                    />
                    <div className="p-6 md:p-8">
                      <Eyebrow>{c.sector}</Eyebrow>
                      <h3 className={`mt-4 ${related.length === 1 ? "text-2xl md:text-3xl" : "text-xl"}`}>
                        {c.title}
                      </h3>
                      <p className="mt-3 text-base text-muted">{c.outcome}</p>
                      <span className="mt-6 inline-block text-base text-accent-deep">
                        Read <Arrow />
                      </span>
                    </div>
                  </div>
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
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {sectors
            .filter((s) => s.slug !== sector.slug)
            .map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link
                  href={s.path}
                  className="lift group relative flex h-full items-center justify-between gap-4 bg-mist p-6 pt-7 hover:bg-paper"
                >
                  <span className="text-lg">{s.name}</span>
                  <Arrow className="text-accent-deep" />
                </Link>
              </Reveal>
            ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
