import type { Metadata } from "next";
import { Section, Eyebrow, Heading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "@/components/PageHero";
import { ContactBand } from "@/components/ContactBand";

export const metadata: Metadata = {
  title: "Security Practices",
  description:
    "How ThoughtsWin Systems handles client data: encryption, access control, sovereignty, and auditability.",
};

const practices = [
  {
    name: "Encryption",
    body: "Data encrypted in transit and at rest across every environment we operate, using platform-native key management.",
  },
  {
    name: "Access control",
    body: "Role-based access with least privilege by default. Access is granted per engagement and revoked at close.",
  },
  {
    name: "Data sovereignty",
    body: "Deployments pinned to the jurisdiction your regulatory regime requires, including private cloud and on-premise.",
  },
  {
    name: "Auditability",
    body: "Activity logging across pipelines and platforms, with retention aligned to your compliance obligations.",
  },
  {
    name: "Segregation",
    body: "Client environments are isolated. No shared data planes and no cross-tenant model training.",
  },
  {
    name: "Secure development",
    body: "Version-controlled infrastructure, peer review on changes, and dependency scanning in the delivery pipeline.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        variant="arc"
        eyebrow="Security"
        title="Your data stays yours."
        body="Security posture is set by the most regulated client in the portfolio, then applied to everyone. These are the practices we hold across engagements."
      />

      <Section tone="mist">
        <Reveal>
          <Eyebrow>Practices</Eyebrow>
          <Heading className="mt-5 max-w-3xl">How we handle client data.</Heading>
        </Reveal>
        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <div className="h-full bg-mist p-7">
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-2 text-base text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>AI and model governance</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-6 text-lg text-muted">
              <p>
                Model deployments carry the same controls as any other system
                touching client data. Prompts, retrievals, and outputs are
                logged where the engagement requires it, and traceability is
                built in rather than added after an audit asks for it.
              </p>
              <p>
                Client data is not used to train shared models. Where an
                engagement calls for fine-tuning, the resulting weights belong to
                that engagement.
              </p>
              <p>
                Specific certification requirements, questionnaires, and DPAs are
                handled per engagement — ask and we will send our current
                documentation.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <ContactBand
        title="Need our security documentation?"
        body="Send us your questionnaire or DPA and we will turn it around with the current control set."
      />
    </>
  );
}
