import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow, Arrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { ContactBand } from "@/components/ContactBand";
import { getPosts, formatDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Writing from ThoughtsWin engineers on data foundations, applied AI, and what actually reaches production.",
};

export default function BlogIndex() {
  const posts = getPosts();

  return (
    <>
      <PageHero
        variant="mesh"
        eyebrow="Writing"
        title="Notes from the engineers doing the work."
        body="Longer-form thinking on data foundations, applied AI, and the gap between a pilot and a production system."
      />

      <Section tone="paper">
        <div className="mx-auto max-w-4xl">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <Link
                href={`/blogs/${p.slug}/`}
                className="group block border-t border-line py-8 transition-colors hover:border-ink last:border-b"
              >
                <div className="flex flex-wrap gap-x-5">
                  <Eyebrow>{p.sector}</Eyebrow>
                  <Eyebrow>{formatDate(p.date)}</Eyebrow>
                </div>
                <h2 className="mt-4 text-2xl md:text-3xl">{p.title}</h2>
                <p className="mt-3 max-w-2xl text-base text-muted">{p.summary}</p>
                <span className="mt-5 inline-block text-base">
                  Read <Arrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactBand />
    </>
  );
}
