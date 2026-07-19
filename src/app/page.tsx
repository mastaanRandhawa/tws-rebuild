import Link from "next/link";
import {
  Container,
  Section,
  Eyebrow,
  Heading,
  Button,
  Card,
  Arrow,
  HueBar,
  hueAt,
  hueText,
} from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { HeroMedia } from "@/components/HeroMedia";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { KineticHeading } from "@/components/KineticHeading";
import { ProcessFlow } from "@/components/ProcessFlow";
import { products, services, sectors, caseStudies, partners } from "@/lib/site";

const featured = caseStudies.filter((c) =>
  [
    "asset-management-program",
    "enhance-radiology-screening-processes-leveraging-deep-learning-technology",
    "intelligent-power-demand-forecast",
  ].includes(c.slug)
);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <HeroMedia id="home-hero" />
        <Container className="relative">
          <div className="flex min-h-[78vh] flex-col justify-center py-24">
            <Reveal>
              <Eyebrow>Data &amp; AI, end to end</Eyebrow>
            </Reveal>
            <KineticHeading
              text="The answer is already in your data. It is just in eleven different systems."
              className="mt-6 max-w-4xl text-4xl md:text-6xl lg:text-7xl"
            />
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-2xl text-lg text-muted md:text-xl">
                We unify structured and unstructured enterprise data, then put
                agents and analytics on top of it — so a question asked in the
                morning is answered before the decision has to be made.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-3">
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

      {/* Platform */}
      <Section tone="paper">
        <Reveal>
          <Eyebrow>Our platform</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            Five products, one data foundation.
          </Heading>
        </Reveal>

        <Reveal delay={0.08}>
          <Media
            id="home-platform"
            className="mt-12 border border-line"
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </Reveal>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => {
            const hue = hueAt(i);
            return (
              <Reveal key={p.slug} delay={i * 0.05}>
                <Link
                  href={`/${p.slug}/`}
                  className="lift group relative flex h-full flex-col bg-paper p-8 pt-9 hover:bg-accent-soft/60"
                >
                  <HueBar hue={hue} />
                  <Eyebrow className={hueText[hue]} tone="muted">
                    {p.kicker}
                  </Eyebrow>
                  <h3 className="mt-4 text-2xl">{p.name}</h3>
                  <p className="mt-3 flex-1 text-base text-muted">{p.summary}</p>
                  <span className={`mt-6 text-base ${hueText[hue]}`}>
                    Learn more <Arrow />
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <div className="hidden bg-mist lg:block" />
        </div>
      </Section>

      {/* Services */}
      <Section tone="mist">
        <Reveal>
          <Eyebrow>What we do</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            Four practices that carry an engagement from strategy to steady
            state.
          </Heading>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {services.map((s, i) => {
            const hue = hueAt(i);
            return (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link
                  href={s.path}
                  className="group block border-t-2 border-line pt-6 transition-colors duration-400 ease-out hover:border-accent"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl transition-colors duration-300 group-hover:text-accent-deep md:text-3xl">
                      {s.name}
                    </h3>
                    <Arrow className={hueText[hue]} />
                  </div>
                  <p className="mt-3 max-w-xl text-base text-muted">{s.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                    {s.offerings.slice(0, 4).map((o) => (
                      <li key={o.name} className={`text-eyebrow ${hueText[hue]}`}>
                        {o.name}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Engagement pipeline — scroll-driven */}
      <Section tone="paper">
        <ProcessFlow />
      </Section>

      {/* Positioning band */}
      <Section tone="ink">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-center">
          <Reveal>
            <Media
              id="home-positioning"
              className="border border-line-dark"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow tone="onDark">Why ThoughtsWin</Eyebrow>
            <Heading className="mt-5">
              Most AI pilots fail on data, not on models.
            </Heading>
            <div className="mt-6 space-y-6 text-lg text-paper/70">
              <p>
                The modeling is rarely the hard part. The hard part is that the
                data is inconsistent, undocumented, spread across systems with
                different owners, and encoded in formats that predate everyone
                currently in the building.
              </p>
              <p>
                We work from that reality outward. Engagements start with the
                foundation — governance, quality, and lineage — because a model
                deployed on unreliable pipelines produces confident wrong
                answers, and those are more expensive than no answer at all.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/about-us-2/" variant="onDark">
                  About us
                </Button>
                <Link
                  href="/case-study/"
                  className="link-sweep group inline-flex items-center py-3.5 text-base text-paper/70 transition-colors duration-300 hover:text-paper"
                >
                  See the work <Arrow className="ml-2" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Impact */}
      <Section tone="paper">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Latest impact</Eyebrow>
              <Heading className="mt-5 max-w-2xl">
                Delivered work, described plainly.
              </Heading>
            </div>
            <Link
              href="/case-study/"
              className="link-sweep group text-base text-muted transition-colors duration-300 hover:text-accent-deep"
            >
              All case studies <Arrow />
            </Link>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {featured.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Card href={`/case-study/${c.slug}/`} padded={false}>
                <Media
                  id={`case-${c.slug}`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="border-b border-line"
                />
                <div className="p-6 md:p-8">
                  <Eyebrow>{c.sector}</Eyebrow>
                  <h3 className="mt-4 text-xl">{c.title}</h3>
                  <p className="mt-3 text-base text-muted">{c.outcome}</p>
                  <span className="mt-6 inline-block text-base">
                    Read <Arrow />
                  </span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Sectors */}
      <Section tone="mist">
        <Reveal>
          <Eyebrow>Sectors</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            Domain context is not a nice-to-have.
          </Heading>
        </Reveal>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((s, i) => {
            const hue = hueAt(i);
            return (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link
                  href={s.path}
                  className="lift group relative flex h-full flex-col bg-mist p-7 pt-8 hover:bg-paper"
                >
                  <HueBar hue={hue} />
                  <h3 className="text-xl">{s.name}</h3>
                  <p className="mt-2 flex-1 text-base text-muted">{s.headline}</p>
                  {/* Progressive disclosure: the count fades in on hover in
                      space that is always reserved, so nothing reflows. */}
                  <span className="mt-5 flex items-center justify-between">
                    <span
                      className={`text-eyebrow opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${hueText[hue]}`}
                    >
                      {s.solutions.length} solution areas
                    </span>
                    <Arrow className={hueText[hue]} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
          <div className="hidden bg-paper lg:block" />
        </div>
      </Section>

      {/* Partners */}
      <Section tone="paper">
        <Reveal>
          <Eyebrow>Alliances</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            We build on platforms our clients already trust.
          </Heading>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="border-t border-line pt-6">
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-3 text-base text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mt-12">
            <Button href="/alliances/" variant="outline">
              Our alliances
            </Button>
          </div>
        </Reveal>
      </Section>

      <ContactBand />
    </>
  );
}
