import { Section, Eyebrow, Heading, Button } from "./ui";
import { site } from "@/lib/site";
import { Mail } from "./icons";

export function ContactBand({
  title = "Empower your data-to-decision journey.",
  body = "Tell us what you are trying to decide and what data you have. We will tell you plainly whether it is enough.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <Section tone="ink">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <Eyebrow tone="onDark">Get in touch</Eyebrow>
          <Heading className="mt-5 max-w-xl">{title}</Heading>
        </div>
        <div>
          <p className="max-w-lg text-lg text-paper/70">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact-us/" variant="onDark">
              Schedule a consultation
            </Button>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-base text-paper/70 transition-colors hover:text-accent"
            >
              <Mail size={16} className="shrink-0" />
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
