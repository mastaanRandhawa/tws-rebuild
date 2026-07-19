import type { Metadata } from "next";
import { Section, Eyebrow, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { Phone, Pin } from "@/components/icons";
import { leadershipPhotosReady, leaderSlotId } from "@/lib/media";
import { ContactBand } from "@/components/ContactBand";
import { StatsBand } from "@/components/StatsBand";
import { site, values, leadership, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.mission,
};

export default function AboutPage() {
  const withPhotos = leadershipPhotosReady();

  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="About"
        title="A data and AI firm that starts with the unglamorous part."
        body={site.mission}
      />

      <Section tone="paper">
        <Reveal>
          <Media id="about-team" className="border border-line" sizes="100vw" priority />
        </Reveal>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>Our position</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-6 text-lg md:text-xl">
              <p>
                Data is the most valuable asset most organizations own and the
                least well maintained. That gap is where we work.
              </p>
              <p className="text-muted">
                We are deliberately unfashionable about sequencing. Governance,
                quality, and lineage come before models, because analytics built
                on unreliable pipelines produce confident wrong answers — and a
                confident wrong answer costs more than no answer at all. Once
                the foundation holds, the AI layer stops being a pilot and
                starts being infrastructure.
              </p>
              <p className="text-muted">
                Teams in Canada, the United States, and India give us overlapping
                coverage across business hours, and engagements that continue
                past go-live rather than ending at handover.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <Reveal>
          <Eyebrow>Values</Eyebrow>
          <Heading className="mt-5 max-w-3xl">How we operate.</Heading>
        </Reveal>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.05}>
              <div className="h-full bg-paper p-7">
                <h3 className="text-xl">{v.name}</h3>
                <p className="mt-2 text-base text-muted">{v.body}</p>
              </div>
            </Reveal>
          ))}
          <div className="hidden bg-mist lg:block" />
        </div>
      </Section>

      {/* Company facts sit here rather than on the homepage: they describe the
          shape of the firm, and on the homepage they landed directly after the
          dark positioning band, stacking two ink sections into one dark void. */}
      <StatsBand tone="mist" />

      {/* Leadership. Renders as a text list until every headshot exists — see
          leadershipPhotosReady() for why it is all-or-nothing. */}
      <Section tone="ink">
        <Reveal>
          <Eyebrow tone="onDark">Leadership</Eyebrow>
          <Heading className="mt-5 max-w-3xl">Who you will work with.</Heading>
        </Reveal>

        {withPhotos ? (
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
            {leadership.map((l, i) => (
              <Reveal key={l.name} delay={(i % 5) * 0.05}>
                <Media
                  id={leaderSlotId(l.name)}
                  className="border border-line-dark"
                  sizes="(min-width: 1024px) 20vw, 50vw"
                />
                <p className="mt-4 text-xl">{l.name}</p>
                <p className="mt-1 text-base text-muted-dark">{l.title}</p>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-14 grid gap-x-12 md:grid-cols-2">
            {leadership.map((l, i) => (
              <Reveal key={l.name} delay={(i % 2) * 0.05}>
                <div className="border-t border-line-dark py-5">
                  <p className="text-xl">{l.name}</p>
                  <p className="mt-1 text-base text-muted-dark">{l.title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <Section tone="mist">
        <Reveal>
          <Eyebrow>Locations</Eyebrow>
          <Heading className="mt-5 max-w-3xl">Four offices, three countries.</Heading>
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-4">
          {offices.map((o, i) => (
            <Reveal key={o.city} delay={i * 0.05}>
              <div className="border-t border-line pt-5">
                <Eyebrow>{o.region}</Eyebrow>
                <p className="mt-2 flex items-center gap-2 text-lg">
                  <Pin size={16} className="shrink-0 text-accent-deep" />
                  {o.city}
                </p>
                <a
                  href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}
                  className="mt-0.5 flex items-center gap-2 text-base text-muted transition-colors hover:text-accent-deep"
                >
                  <Phone size={16} className="shrink-0" />
                  {o.phone}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
