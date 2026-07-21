import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";
import { accented } from "@/lib/richText";

/* Inner max-width used by every full-bleed section. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

/* Full-bleed band. `tone` picks one of the surfaces in the system. */
export function Section({
  children,
  tone = "paper",
  className = "",
  id,
  /** `compact` for bands whose content is short — full padding leaves them
      floating in dead space rather than reading as a deliberate break. */
  size = "default",
}: {
  children: ReactNode;
  tone?: "paper" | "mist" | "ink" | "accent";
  className?: string;
  id?: string;
  size?: "default" | "compact";
}) {
  const tones = {
    paper: "bg-paper text-ink",
    mist: "bg-mist text-ink",
    ink: "bg-ink text-paper",
    accent: "bg-accent-soft text-ink",
  };
  const padding =
    size === "compact" ? "py-14 md:py-20" : "py-20 md:py-section";
  return (
    <section id={id} className={`${tones[tone]} ${padding} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

/**
 * 10px uppercase label — the most recognizable element of the system.
 *
 * Defaults to the deep brand cyan, which is AA on light surfaces. On dark
 * bands pass tone="onDark" to get the bright brand cyan, which is 6.5:1
 * there but would only be 2.49:1 on white.
 */
export function Eyebrow({
  children,
  className = "",
  tone = "accent",
}: {
  children: ReactNode;
  className?: string;
  tone?: "accent" | "onDark" | "muted";
}) {
  const tones = {
    accent: "text-accent-deep",
    onDark: "text-accent",
    muted: "text-muted",
  };
  return (
    <p className={`text-eyebrow ${tones[tone]} ${className}`}>{children}</p>
  );
}

/* Bold editorial headings — see globals.css. A string child may carry `*word*`
   markers, which render as italic serif accents. */
export function Heading({
  children,
  level = 2,
  className = "",
}: {
  children: ReactNode;
  level?: 1 | 2 | 3;
  className?: string;
}) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";
  const sizes = {
    1: "text-5xl md:text-6xl lg:text-7xl",
    2: "text-4xl md:text-5xl lg:text-6xl",
    3: "text-xl md:text-2xl",
  };
  const content = typeof children === "string" ? accented(children) : children;
  return <Tag className={`${sizes[level]} ${className}`}>{content}</Tag>;
}

/* Square corners, hairline border. Never rounded. */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "onDark" | "accent";
  className?: string;
}) {
  const variants = {
    /* Brand cyan fill with ink text — the cyan is too light for white text. */
    accent:
      "bg-accent text-ink border border-accent hover:bg-transparent hover:text-accent-deep hover:border-accent-deep",
    solid: "bg-ink text-paper border border-ink hover:bg-transparent hover:text-ink",
    outline:
      "bg-transparent text-ink border border-ink hover:border-accent-deep hover:text-accent-deep",
    onDark:
      "bg-paper text-ink border border-paper hover:bg-accent hover:border-accent",
  };
  return (
    <Link
      href={href}
      className={`btn-sweep inline-flex items-center justify-center border px-5 py-3.5 text-base transition-colors duration-300 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/* Hairline card. No shadow, no radius — the border does the work. */
export function Card({
  href,
  children,
  className = "",
  tone = "paper",
  /** Off when the card supplies its own padding — e.g. a full-bleed image on top. */
  padded = true,
}: {
  href?: string;
  children: ReactNode;
  className?: string;
  tone?: "paper" | "ink";
  padded?: boolean;
}) {
  const base =
    tone === "ink"
      ? "border border-line-dark bg-ink-deep"
      : "border border-line bg-paper";
  const hover = href
    ? "transition-[border-color,background-color] duration-300 ease-out hover:border-accent hover:bg-accent-soft/40"
    : "";
  const cls = `group block h-full ${padded ? "p-6 md:p-8" : ""} ${base} ${hover} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <div className={cls}>{children}</div>;
}

/* Hairline rule matching the section grid. */
export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-line ${className}`} />;
}

/* Arrow that slides right on parent hover. Horizontal only. */
export function Arrow({
  className = "",
  size = 18,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <ArrowRight
      size={size}
      className={`inline-block shrink-0 align-[-0.2em] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 ${className}`}
    />
  );
}

/* ------------------------------- Hue system -------------------------------
   Categorical color for product and sector cards. Text values are AA on
   white; bar values are the brighter counterparts used for the graphic rule
   at the top of each card. Cycled by index so the set stays consistent. */

export const hues = ["cyan", "indigo", "teal", "amber", "violet"] as const;
export type Hue = (typeof hues)[number];

export const hueText: Record<Hue, string> = {
  cyan: "text-hue-cyan",
  indigo: "text-hue-indigo",
  teal: "text-hue-teal",
  amber: "text-hue-amber",
  violet: "text-hue-violet",
};

export const hueBar: Record<Hue, string> = {
  cyan: "bg-bar-cyan",
  indigo: "bg-bar-indigo",
  teal: "bg-bar-teal",
  amber: "bg-bar-amber",
  violet: "bg-bar-violet",
};

export const hueAt = (i: number): Hue => hues[i % hues.length];

/* The colored rule at the top of a categorical card. Sits at partial width and
   opacity at rest, then wipes out to full width from the left on hover. */
export function HueBar({ hue }: { hue: Hue }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-x-0 top-0 h-[3px] origin-left ${hueBar[hue]} scale-x-100 opacity-60 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 motion-safe:scale-x-[0.28] motion-safe:group-hover:scale-x-100`}
    />
  );
}
