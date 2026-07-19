import type { Metadata } from "next";
import { Section, Eyebrow, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { partners } from "@/lib/site";

export const metadata: Metadata = {
  title: "Alliances",
  description:
    "ThoughtsWin partners with Databricks, Microsoft, and Fivetran across data engineering, cloud, and analytics.",
};

export default function AlliancesPage() {
  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="Alliances"
        title="We build on platforms our clients already trust."
        body="Partnerships chosen for engineering depth rather than logo count. Each one reflects work we do repeatedly."
      />

      <Section tone="paper">
        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="h-full bg-paper p-8 md:p-10">
                <Eyebrow>Technology partner</Eyebrow>
                <Media
                  id={`partner-${p.name.toLowerCase()}`}
                  className="mt-5 max-w-[220px]"
                  sizes="220px"
                />
                <h2 className="mt-6 text-3xl">{p.name}</h2>
                <p className="mt-4 text-base text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>Why it matters</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <Heading className="text-3xl md:text-4xl">
              Partnership should mean depth, not a badge.
            </Heading>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              A partner logo is only useful to a client if it means the team has
              hit the platform&apos;s edge cases before. Ours are concentrated
              deliberately — data engineering and machine learning lifecycle on
              Databricks, cloud and analytics on Azure, and automated ingestion
              through Fivetran — because that is the stack most of our
              engagements actually run on.
            </p>
          </Reveal>
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
