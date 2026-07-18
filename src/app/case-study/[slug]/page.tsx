import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Section, Eyebrow, Heading, Card, Arrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { caseStudies } from "@/lib/site";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.outcome,
    openGraph: { title: c.title, description: c.outcome, type: "article" },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();

  const related = caseStudies.filter((x) => x.slug !== c.slug).slice(0, 3);

  const sections = [
    { label: "Challenge", body: c.challenge },
    { label: "Approach", body: c.approach },
    { label: "Outcome", body: c.outcome },
  ];

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container>
          <div className="max-w-4xl py-20 md:py-28">
            <Reveal>
              <Eyebrow>{c.sector}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <Heading level={1} className="mt-6 text-3xl md:text-5xl">
                {c.title}
              </Heading>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Reveal>
          <Media
            id={`case-${c.slug}`}
            className="mx-auto mb-16 max-w-4xl border border-line"
            sizes="(min-width: 1024px) 900px, 100vw"
            priority
          />
        </Reveal>
        <div className="mx-auto max-w-3xl">
          {sections.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="border-t border-line py-10 first:border-t-0 first:pt-0">
                <Eyebrow>{s.label}</Eyebrow>
                <p className="mt-4 text-lg md:text-xl">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <Reveal>
          <Eyebrow>More impact</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.slug} delay={i * 0.06}>
              <Card href={`/case-study/${r.slug}/`}>
                <Eyebrow>{r.sector}</Eyebrow>
                <h3 className="mt-4 text-xl">{r.title}</h3>
                <span className="mt-6 inline-block text-base">
                  Read <Arrow />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
