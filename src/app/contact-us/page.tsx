import type { Metadata } from "next";
import { Section, Eyebrow, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, Pin } from "@/components/icons";
import { site, offices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to ThoughtsWin Systems about data engineering, analytics, and AI. Offices in Canada, the United States, and India.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="Get in touch"
        title="Tell us what you are trying to decide."
        body="Describe the decision and the data you have. We will tell you plainly whether it is enough — and what it would take if it is not."
      />

      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <Eyebrow>Direct</Eyebrow>
              <div className="mt-4 space-y-1">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-lg transition-colors hover:text-accent-deep"
                >
                  <Mail size={18} className="shrink-0 text-accent-deep" />
                  {site.email}
                </a>
                <a
                  href={`mailto:${site.support}`}
                  className="flex items-center gap-2.5 text-lg transition-colors hover:text-accent-deep"
                >
                  <Mail size={18} className="shrink-0 text-accent-deep" />
                  {site.support}
                </a>
              </div>

              <Eyebrow className="mt-12">Offices</Eyebrow>
              <div className="mt-4">
                {offices.map((o) => (
                  <div key={o.city} className="border-t border-line py-4">
                    <p className="text-eyebrow text-muted">{o.region}</p>
                    <p className="mt-1 flex items-center gap-2 text-lg">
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
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="mist">
        <Reveal>
          <Eyebrow>What happens next</Eyebrow>
          <Heading className="mt-5 max-w-3xl">
            A conversation, not a discovery call script.
          </Heading>
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {[
              {
                n: "01",
                t: "We read your note",
                b: "A person who does the work reads it, not a routing queue.",
              },
              {
                n: "02",
                t: "A working session",
                b: "Thirty to sixty minutes on the actual problem and data.",
              },
              {
                n: "03",
                t: "A written view",
                b: "What is feasible, what it takes, and what we would not do.",
              },
            ].map((s) => (
              <div key={s.n} className="bg-mist p-7">
                <p className="text-eyebrow text-muted">{s.n}</p>
                <h3 className="mt-4 text-xl">{s.t}</h3>
                <p className="mt-2 text-base text-muted">{s.b}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>
    </>
  );
}
