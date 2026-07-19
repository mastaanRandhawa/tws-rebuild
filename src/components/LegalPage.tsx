import { Section } from "./ui";
import { PageHero } from "./PageHero";

/**
 * Legal shell. Copy below is placeholder scaffolding — it must be replaced
 * with text reviewed by counsel before launch.
 */
export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <PageHero variant="rule" eyebrow={eyebrow} title={title} body={intro} />
      <Section tone="paper">
        <div className="mx-auto max-w-3xl">
          {sections.map((s) => (
            <div key={s.heading} className="border-t border-line py-10 first:border-t-0 first:pt-0">
              <h2 className="text-2xl">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-4 text-lg text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
