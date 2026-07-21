import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, Eyebrow, Heading, Card } from "@/components/ui";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Reveal } from "@/components/Reveal";
import { ProductHero } from "@/components/ProductHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { products, paletteFor } from "@/lib/site";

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
  const palette = paletteFor(p.slug);

  return (
    <>
      <ProductHero product={p} />

      {/* Problem — the statement is the visual event; supporting prose sits
          beside it on a narrow measure rather than as one wide slab. The accent
          rule carries the product's colour. */}
      <Section tone="mist">
        <Reveal>
          <Eyebrow>The problem</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          <Reveal>
            <p
              className="border-l-2 pl-6 text-3xl leading-[1.15] md:text-4xl lg:text-5xl"
              style={{ borderColor: palette.deep }}
            >
              {p.problem.title}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lg text-muted lg:pt-2">{p.problem.body}</p>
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
        <FeatureGrid
          items={p.features.map((f) => ({ title: f.name, body: f.body }))}
          tone="mist"
          color={palette.bright}
        />
      </Section>

      {/* Benefits + use cases */}
      <Section tone="ink">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {(
            [
              { label: "Benefits", items: p.benefits },
              { label: "Use cases", items: p.useCases },
            ] as const
          ).map((col, ci) => (
            <Reveal key={col.label} delay={ci * 0.1}>
              <Eyebrow tone="onDark">{col.label}</Eyebrow>
              <ul className="mt-6">
                {col.items.map((item, i) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-5 border-t border-line-dark py-4"
                  >
                    <span
                      aria-hidden
                      className="text-eyebrow shrink-0 text-accent"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-lg text-paper/80">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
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
                <Card href={`/${x.slug}/`} className="lift">
                  <Eyebrow>{x.kicker}</Eyebrow>
                  <h3 className="mt-3 text-xl">{x.name}</h3>
                  <p className="mt-2 line-clamp-2 text-base text-muted">
                    {x.summary}
                  </p>
                </Card>
              </Reveal>
            ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
