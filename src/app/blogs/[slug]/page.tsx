import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container, Section, Eyebrow, Heading, Arrow } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { getPosts, getPost, formatDate } from "@/lib/content";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
    },
  };
}

/* Article typography — wider measure, hairline rules, light headings. */
const components = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="mt-14 border-t border-line pt-8 text-2xl md:text-3xl" {...props} />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3 className="mt-10 text-xl md:text-2xl" {...props} />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mt-6 text-lg leading-relaxed" {...props} />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-medium" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mt-6 space-y-2 pl-5 text-lg [&>li]:list-disc" {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a className="underline underline-offset-4 hover:text-muted" {...props} />
  ),
};

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = getPosts().filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container>
          <div className="mx-auto max-w-3xl py-20 md:py-28">
            <Reveal>
              <div className="flex flex-wrap gap-x-5">
                <Eyebrow>{post.sector}</Eyebrow>
                <Eyebrow>{formatDate(post.date)}</Eyebrow>
                <Eyebrow>{post.author}</Eyebrow>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <Heading level={1} className="mt-6 text-3xl md:text-5xl">
                {post.title}
              </Heading>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 text-lg text-muted md:text-xl">{post.summary}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section tone="paper">
        <Reveal>
          <Media
            id={`blog-${post.slug}`}
            className="mx-auto mb-16 max-w-4xl border border-line"
            sizes="(min-width: 1024px) 900px, 100vw"
            priority
          />
        </Reveal>
        <article className="mx-auto max-w-3xl">
          <MDXRemote source={post.body} components={components} />
        </article>
      </Section>

      {others.length > 0 && (
        <Section tone="mist">
          <Reveal>
            <Eyebrow>Keep reading</Eyebrow>
          </Reveal>
          <div className="mx-auto mt-10 max-w-4xl">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/blogs/${o.slug}/`}
                className="group block border-t border-line py-6 transition-colors hover:border-ink last:border-b"
              >
                <Eyebrow>{o.sector}</Eyebrow>
                <h3 className="mt-3 text-xl md:text-2xl">{o.title}</h3>
                <span className="mt-4 inline-block text-base">
                  Read <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <ContactBand />
    </>
  );
}
