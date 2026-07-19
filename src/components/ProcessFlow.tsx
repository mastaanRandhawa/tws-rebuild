"use client";

import Link from "next/link";
import { useScrollStage } from "@/lib/useScrollProgress";
import { Eyebrow, Arrow } from "./ui";

/**
 * Scroll-driven engagement pipeline.
 *
 * Combines three effects from the reference — scrollytelling, line animation
 * and self-drawing stroke paths — but drives them with real content: the four
 * practices in the order an engagement actually moves through them.
 *
 * The connector rail draws via `stroke-dashoffset` as the section passes the
 * viewport, and stages light up in sequence. Nothing translates vertically;
 * stages change colour and stroke only, so no text shifts while it is being
 * read. Under reduced motion `useScrollStage` reports the final state on mount,
 * so every stage renders active and the rail is fully drawn.
 */

const stages = [
  {
    n: "01",
    label: "Foundation",
    practice: "Data Services",
    href: "/services/data-services/",
    body: "Governance, quality and lineage first. A model on unreliable pipelines produces confident wrong answers.",
  },
  {
    n: "02",
    label: "Intelligence",
    practice: "Advanced Analytics",
    href: "/services/advanced-analytics/",
    body: "Forecasting, vision and language models built against the data that now holds together.",
  },
  {
    n: "03",
    label: "Deployment",
    practice: "Digital & Enterprise",
    href: "/services/digital-enterprise-services/",
    body: "Into the workflow where the decision is made, not parked in a notebook nobody opens.",
  },
  {
    n: "04",
    label: "Operation",
    practice: "Managed Services",
    href: "/services/it-services/",
    body: "Support, monitoring and continuous improvement — the part that decides whether year two works.",
  },
];

export function ProcessFlow() {
  const { ref, progress, active } = useScrollStage<HTMLDivElement>(stages.length, 0.7);

  // Rail draws slightly ahead of the stages so the line always leads the node.
  const drawn = Math.min(1, progress * 1.25);

  return (
    <div ref={ref}>
      <Eyebrow>How an engagement runs</Eyebrow>
      <h2 className="mt-5 max-w-3xl text-3xl md:text-5xl">
        Four practices, in the order they actually happen.
      </h2>

      {/* Desktop rail */}
      <div className="relative mt-16 hidden lg:block">
        <svg
          className="absolute inset-x-0 top-[22px] h-px w-full overflow-visible"
          viewBox="0 0 1000 1"
          preserveAspectRatio="none"
          aria-hidden
        >
          <line x1="0" y1="0.5" x2="1000" y2="0.5" stroke="var(--color-line)" strokeWidth="1" />
          <line
            x1="0"
            y1="0.5"
            x2="1000"
            y2="0.5"
            stroke="var(--color-accent)"
            strokeWidth="2"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawn}
            style={{ transition: "stroke-dashoffset 120ms linear" }}
          />
        </svg>

        <ol className="relative grid grid-cols-4 gap-8">
          {stages.map((s, i) => {
            const on = i <= active;
            return (
              <li key={s.n}>
                {/* Node marker sits on the rail. */}
                <span
                  aria-hidden
                  className={`block h-[11px] w-[11px] transition-colors duration-500 ${
                    on ? "bg-accent" : "bg-line"
                  }`}
                  style={{ marginTop: 17 }}
                />
                <Link href={s.href} className="group mt-7 block">
                  <span
                    className={`text-eyebrow transition-colors duration-500 ${
                      on ? "text-accent-deep" : "text-muted"
                    }`}
                  >
                    {s.n} — {s.label}
                  </span>
                  <span
                    className={`mt-3 block text-2xl transition-colors duration-500 group-hover:text-accent-deep ${
                      on ? "text-ink" : "text-muted"
                    }`}
                  >
                    {s.practice}
                  </span>
                  {/* Body copy stays at full opacity in both states. Dimming it
                      to signal "not yet active" would push 18px text under the
                      AA threshold, and the rail, node, eyebrow and heading
                      already carry the state clearly enough. */}
                  <span className="mt-3 block text-base text-muted">
                    {s.body}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-base text-accent-deep">
                    Explore <Arrow size={16} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile: same sequence on a vertical rail. */}
      <ol className="relative mt-12 lg:hidden">
        <span
          aria-hidden
          className="absolute left-[5px] top-2 bottom-2 w-px bg-line"
        />
        <span
          aria-hidden
          className="absolute left-[5px] top-2 w-px origin-top bg-accent transition-transform duration-200"
          style={{ bottom: 8, transform: `scaleY(${drawn})` }}
        />
        {stages.map((s, i) => {
          const on = i <= active;
          return (
            <li key={s.n} className="relative pl-8 pb-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] transition-colors duration-500 ${
                  on ? "bg-accent" : "bg-line"
                }`}
              />
              <Link href={s.href} className="group block">
                <span
                  className={`text-eyebrow transition-colors duration-500 ${
                    on ? "text-accent-deep" : "text-muted"
                  }`}
                >
                  {s.n} — {s.label}
                </span>
                <span className="mt-2 block text-xl">{s.practice}</span>
                <span className="mt-2 block text-base text-muted">{s.body}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
