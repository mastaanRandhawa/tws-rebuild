import type { Metadata } from "next";
import { Section, Eyebrow, Card, Arrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { caseStudies } from "@/lib/site";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Delivered data and AI work across energy, healthcare, finance, retail, utilities, and infrastructure.",
};

export default function CaseStudyIndex() {
  return (
    <>
      <PageHero
        variant="mesh"
        eyebrow="Impact"
        title="What the work actually produced."
        body="Nine engagements across six sectors, described in terms of the problem, the approach, and what changed."
      />

      <Section tone="paper">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.06}>
              <Card href={`/case-study/${c.slug}/`} padded={false}>
                <Media
                  id={`case-${c.slug}`}
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="border-b border-line"
                />
                <div className="p-6 md:p-8">
                  <Eyebrow>{c.sector}</Eyebrow>
                  <h2 className="mt-4 text-xl">{c.title}</h2>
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

      <ContactBand />
    </>
  );
}
