import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, Eyebrow, Heading, Card, HueBar, hueAt } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { products } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ product: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ product: string }>;
}): Promise<Metadata> {
  const { product } = await params;
  const p = products.find((x) => x.slug === product);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.kicker}`,
    description: p.summary,
    openGraph: { title: p.name, description: p.summary },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product } = await params;
  const p = products.find((x) => x.slug === product);
  if (!p) notFound();

  return (
    <>
      <PageHero
        mediaId={`product-${p.slug}-hero`}
        eyebrow={p.kicker}
        title={p.headline}
        body={p.summary}
        cta={{ label: "Book a demo", href: "/contact-us/" }}
      />

      {/* Problem */}
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>The problem</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <Heading className="text-3xl md:text-4xl">{p.problem.title}</Heading>
            <p className="mt-6 max-w-2xl text-lg text-muted">{p.problem.body}</p>
          </Reveal>
        </div>
      </Section>

      {/* Interface */}
      <Section tone="paper">
        <Reveal>
          <Eyebrow>The interface</Eyebrow>
          <Heading className="mt-5 max-w-3xl">See it working.</Heading>
        </Reveal>
        <Reveal delay={0.08}>
          <Media
            id={`product-${p.slug}-ui`}
            className="mt-12 border border-line"
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </Reveal>
      </Section>

      {/* Features */}
      <Section tone="mist">
        <Reveal>
          <Eyebrow>Capabilities</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            What {p.name} does.
          </Heading>
        </Reveal>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.04}>
              <div className="group relative h-full bg-mist p-7 pt-8 transition-colors duration-400 ease-out hover:bg-paper">
                <HueBar hue={hueAt(i)} />
                <h3 className="text-xl">{f.name}</h3>
                <p className="mt-2 text-base text-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
          {/* Fill the trailing cells so the grid gap does not read as a grey block. */}
          {Array.from({
            length: (3 - (p.features.length % 3)) % 3,
          }).map((_, i) => (
            <div key={`filler-${i}`} className="hidden bg-mist lg:block" />
          ))}
        </div>
      </Section>

      {/* Benefits + use cases */}
      <Section tone="ink">
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow tone="onDark">Benefits</Eyebrow>
            <ul className="mt-6">
              {p.benefits.map((b) => (
                <li
                  key={b}
                  className="border-t border-line-dark py-4 text-lg text-paper/80"
                >
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow tone="onDark">Use cases</Eyebrow>
            <ul className="mt-6">
              {p.useCases.map((u) => (
                <li
                  key={u}
                  className="border-t border-line-dark py-4 text-lg text-paper/80"
                >
                  {u}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Related products */}
      <Section tone="paper">
        <Reveal>
          <Eyebrow>Also on the platform</Eyebrow>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((x) => x.slug !== p.slug)
            .map((x, i) => (
              <Reveal key={x.slug} delay={i * 0.05}>
                <Card href={`/${x.slug}/`}>
                  <Eyebrow>{x.kicker}</Eyebrow>
                  <h3 className="mt-3 text-xl">{x.name}</h3>
                </Card>
              </Reveal>
            ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
