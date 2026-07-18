"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal. Focus-in rather than slide-in: opacity, a small blur, and a
 * fractional scale. Deliberately no vertical translation — nothing on the page
 * shifts up or down as it enters, so text never appears to jump while reading.
 *
 * Deliberately not IntersectionObserver. An IO only fires when the intersection
 * ratio crosses a threshold, so an element the user jumps *past* — anchor link,
 * find-in-page, fast momentum scroll — goes from "below viewport" (ratio 0) to
 * "above viewport" (ratio 0) without ever crossing, and stays invisible
 * permanently. Instead every pending element registers with one shared,
 * rAF-throttled scroll sweep that reveals anything whose top has entered or
 * passed the viewport. One listener for the whole page.
 *
 * Reduced motion is handled globally in globals.css, which collapses the
 * transition duration. A <noscript> block in the layout reveals everything if
 * JS never runs at all.
 */

type Pending = { el: HTMLElement; show: () => void };

const pending = new Set<Pending>();
let listening = false;
let queued = false;

function sweep() {
  queued = false;
  const limit = window.innerHeight - 60;

  for (const entry of [...pending]) {
    if (entry.el.getBoundingClientRect().top < limit) {
      entry.show();
      pending.delete(entry);
    }
  }

  if (pending.size === 0 && listening) {
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    listening = false;
  }
}

function request() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(sweep);
}

function register(entry: Pending) {
  pending.add(entry);

  if (!listening) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    listening = true;
  }

  request();

  return () => {
    pending.delete(entry);
  };
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return register({ el, show: () => setShown(true) });
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={shown ? "shown" : "hidden"}
      className={`motion-safe:transition-[opacity,filter,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown
          ? "opacity-100 blur-0 scale-100"
          : "opacity-0 motion-safe:blur-[6px] motion-safe:scale-[0.99]"
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
