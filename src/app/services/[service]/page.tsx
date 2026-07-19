import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section, Eyebrow, Heading, Card, Arrow } from "@/components/ui";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { FAQ } from "@/components/FAQ";
import { services, caseStudies } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) return {};
  return {
    title: `${s.name} — ${s.headline}`,
    description: s.summary,
    openGraph: { title: s.name, description: s.summary },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) notFound();

  const featured = caseStudies.slice(0, 3);

  return (
    <>
      <PageHero
        variant="flow"
        meta={[`${s.offerings.length} offerings`, `${s.faqs.length} common questions`]}
        eyebrow={`Service — ${s.name}`}
        title={s.headline}
        body={s.summary}
        cta={{ label: "Talk to us", href: "/contact-us/" }}
      />

      <Section tone="mist">
        {/* Heading paired with the visual rather than stacked above a
            full-bleed slab: it fills the dead space beside the heading and
            stops the image dominating the section. */}
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-16">
          <Reveal>
            <Eyebrow>Offerings</Eyebrow>
            <Heading className="mt-5">What sits inside this practice.</Heading>
          </Reveal>
          <Reveal delay={0.08}>
            <Media
              id={`service-${s.slug}`}
              className="border border-line"
              sizes="(min-width: 1024px) 55vw, 100vw"
            />
          </Reveal>
        </div>
        <FeatureGrid
          items={s.offerings.map((o) => ({ title: o.name, body: o.body }))}
          tone="mist"
        />
      </Section>

      <Section tone="paper">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Success chronicles</Eyebrow>
              <Heading className="mt-5 max-w-2xl">Delivered work.</Heading>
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
              <Card href={`/case-study/${c.slug}/`}>
                <Eyebrow>{c.sector}</Eyebrow>
                <h3 className="mt-4 text-xl">{c.title}</h3>
                <span className="mt-6 inline-block text-base">
                  Read <Arrow />
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="mist">
        <Reveal>
          <FAQ items={s.faqs} />
        </Reveal>
      </Section>

      <Section tone="paper">
        <Reveal>
          <Eyebrow>Other practices</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services
            .filter((x) => x.slug !== s.slug)
            .map((x, i) => (
              <Reveal key={x.slug} delay={i * 0.05}>
                <Card href={x.path}>
                  <h3 className="text-xl">{x.name}</h3>
                  <p className="mt-2 text-base text-muted">{x.headline}</p>
                </Card>
              </Reveal>
            ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
