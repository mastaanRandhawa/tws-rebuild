import type { Metadata } from "next";
import { Section, Eyebrow, Heading, Button } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { Media } from "@/components/Media";
import { ContactBand } from "@/components/ContactBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Media",
  description:
    "Press enquiries, announcements, and speaking requests for ThoughtsWin Systems.",
};

export default function MediaPage() {
  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="Media"
        title="Press, announcements, and speaking."
        body="For interviews, commentary on data and AI in energy, healthcare, or finance, or conference participation, reach us directly."
      />

      <Section tone="paper">
        <Reveal>
          <Media id="media-press" className="border border-line" sizes="100vw" priority />
        </Reveal>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>Press enquiries</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <Heading className="text-3xl md:text-4xl">
              We respond to journalists within one business day.
            </Heading>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              Our engineers and sector leads are available for technical
              commentary — particularly on OSDU adoption, applied AI in
              regulated industries, deepfake detection, and what separates a
              pilot from a production system.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={`mailto:${site.email}`}>Contact press</Button>
              <Button href="/blogs/" variant="outline">
                Read our writing
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <ContactBand
        title="Looking for something specific?"
        body="Company background, leadership bios, and logo assets are available on request."
      />
    </>
  );
}
