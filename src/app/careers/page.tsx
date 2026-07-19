import type { Metadata } from "next";
import { Section, Eyebrow, Heading, Button } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ArrowRight, Pin } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles at ThoughtsWin Systems across data engineering, analytics, and partnerships.",
};

const roles = [
  {
    title: "Project Manager — Data Analytics",
    location: "Jaipur, India",
    experience: "4–5 years",
    body: "Own delivery across analytics engagements, from scoping through steady state.",
  },
  {
    title: "Senior Data Engineer",
    location: "Jaipur, India",
    experience: "4–6 years",
    body: "Build and operate pipelines on Azure, Databricks, and Synapse.",
  },
  {
    title: "Microsoft Alliance Partner Manager",
    location: "Jaipur, India",
    experience: "Strategic partnerships",
    body: "Grow the Microsoft partnership across co-sell and joint delivery.",
  },
  {
    title: "Graphic Designer",
    location: "Jaipur, India",
    experience: "Design and branding",
    body: "Shape how the company and its products present themselves.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="Careers"
        title="Technology is built by people, not headcount."
        body="We hire for judgment and curiosity, then give people room to use both. Every team member brings something the rest of us do not have."
      />

      <Section tone="mist">
        <Reveal>
          <Eyebrow>Open roles</Eyebrow>
          <Heading className="mt-5 max-w-3xl">Currently hiring.</Heading>
        </Reveal>
        <div className="mt-14">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.05}>
              <div className="border-t border-line py-7 last:border-b">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-2xl">{r.title}</h3>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      `Application — ${r.title}`
                    )}`}
                    className="group inline-flex items-center gap-2 border border-ink px-4 py-2 text-base transition-colors hover:border-accent-deep hover:text-accent-deep"
                  >
                    Apply
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
                <p className="mt-3 max-w-2xl text-base text-muted">{r.body}</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                  <span className="text-eyebrow inline-flex items-center gap-1.5 text-muted">
                    <Pin size={13} />
                    {r.location}
                  </span>
                  <span className="text-eyebrow text-muted">{r.experience}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Media
              id="careers-culture"
              className="border border-line"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Eyebrow>Culture</Eyebrow>
            <Heading className="mt-5">
              Room to explore, and people who notice when you do.
            </Heading>
            <div className="mt-6 space-y-6 text-lg text-muted">
              <p>
                Continuous professional development is budgeted, not aspirational.
                Individual achievement gets recognized by name. Diversity of
                background is treated as an engineering advantage rather than a
                reporting metric.
              </p>
              <p>
                Our co-op program partners with academic institutions to bring
                students into real engagements, with real ownership and real
                review.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <Reveal>
          <Eyebrow tone="onDark">Co-op program</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            Not seeing your role listed?
          </Heading>
          <p className="mt-6 max-w-2xl text-lg text-paper/70">
            We keep talking to strong engineers and analysts between openings.
            Send us what you have built and what you want to work on next.
          </p>
          <div className="mt-9">
            <Button href="/contact-us/" variant="onDark">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
