"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Headline that resolves word by word.
 *
 * Each word fades and de-blurs on a short stagger — the reference's "expressive
 * typography", pulled well back from kinetic/glitch territory, which would read
 * as a stunt on an enterprise site.
 *
 * The full text is always in the DOM as real text in one heading element, so it
 * is selectable, searchable, and read as a single phrase by assistive tech —
 * the per-word spans are `aria-hidden` decoration around a visually-hidden
 * copy of the whole string. Words scale and fade only; nothing translates.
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

  // Reduced motion skips the staged reveal entirely rather than racing it.
  const shown = instant || ready;

  const words = text.split(" ");

  return (
    <h1 className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className={`inline-block ${
              instant
                ? ""
                : "transition-[opacity,filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            } ${shown ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-[8px] scale-[0.97]"}`}
            style={instant ? undefined : { transitionDelay: `${delay + i * step}s` }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </h1>
  );
}
