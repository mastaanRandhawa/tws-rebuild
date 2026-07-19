import { Section, Eyebrow } from "./ui";
import { Reveal } from "./Reveal";
import { Counter } from "./Counter";
import { products, services, sectors, caseStudies, offices } from "@/lib/site";

/**
 * Counted figures describing the shape of the firm.
 *
 * Every number is derived from the site's own content, so it cannot drift and
 * cannot be wrong. The legacy About page shipped unfilled placeholders for
 * clients, years and headcount — those are claims about the business that only
 * ThoughtsWin can supply, and none are invented here. Add them to this band
 * once real figures exist.
 *
 * Rendered as a hairline-divided row rather than boxed cells: five short cells
 * inside boxes on a full-height dark band read as mostly empty space, which is
 * what the first version looked like. Dividers carry the structure instead.
 */
const countries = new Set(offices.map((o) => o.region)).size;

const stats = [
  { value: products.length, label: "Platform products", sub: "Amplifi, DREX, Scaida, Authentify, Voice AI" },
  { value: services.length, label: "Practice areas", sub: "Foundation through steady-state operation" },
  { value: sectors.length, label: "Sectors served", sub: "Energy, finance, healthcare and more" },
  { value: caseStudies.length, label: "Documented engagements", sub: "Each written up with the outcome stated" },
  { value: offices.length, label: "Offices", sub: `Across ${countries} countries` },
];

export function StatsBand({
  tone = "mist",
}: {
  tone?: "paper" | "mist" | "ink";
}) {
  const onDark = tone === "ink";

  return (
    <Section tone={tone} size="compact">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Eyebrow tone={onDark ? "onDark" : "accent"}>By the numbers</Eyebrow>
          <p className={`text-base ${onDark ? "text-muted-dark" : "text-muted"}`}>
            Counts drawn from this site&rsquo;s own content.
          </p>
        </div>
      </Reveal>

      <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.05}>
            <div
              className={`border-t-2 pt-5 ${
                onDark ? "border-line-dark" : "border-line"
              }`}
            >
              <dd
                className={`text-5xl md:text-6xl ${onDark ? "text-paper" : "text-ink"}`}
              >
                <Counter value={s.value} />
              </dd>
              <dt
                className={`mt-3 text-lg ${onDark ? "text-paper" : "text-ink"}`}
              >
                {s.label}
              </dt>
              <p
                className={`mt-1 text-base ${
                  onDark ? "text-muted-dark" : "text-muted"
                }`}
              >
                {s.sub}
              </p>
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
