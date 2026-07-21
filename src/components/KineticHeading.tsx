"use client";

import { Fragment, useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { plain } from "@/lib/richText";

/**
 * Display headline that resolves word by word.
 *
 * Each word fades and de-blurs on a short stagger. A word wrapped in asterisks —
 * `*already*` — renders as an italic Didone accent, the reference posters' move
 * of setting one word of a heavy grotesque line in a contrasting serif.
 *
 * The full plain text sits in the DOM once as `sr-only`, so assistive tech and
 * crawlers read a single clean phrase; the animated per-word spans are
 * decorative. Words scale and fade only — nothing translates.
 */
export function KineticHeading({
  text,
  className = "",
  delay = 0.15,
  step = 0.055,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
}) {
  const [ready, setReady] = useState(false);
  const instant = useReducedMotion();

  useEffect(() => {
    if (instant) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [instant]);

  const shown = instant || ready;
  const words = text.split(" ");

  return (
    <h1 className={className}>
      <span className="sr-only">{plain(text)}</span>
      <span aria-hidden>
        {words.map((word, i) => {
          const isAccent = word.startsWith("*") && word.endsWith("*");
          const label = isAccent ? word.slice(1, -1) : word;
          return (
            <Fragment key={`${word}-${i}`}>
              <span
                className={`inline-block ${isAccent ? "serif-accent" : ""} ${
                  instant
                    ? ""
                    : "transition-[opacity,filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                } ${shown ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-[8px] scale-[0.97]"}`}
                style={instant ? undefined : { transitionDelay: `${delay + i * step}s` }}
              >
                {label}
              </span>
              {i < words.length - 1 ? " " : ""}
            </Fragment>
          );
        })}
      </span>
    </h1>
  );
}
