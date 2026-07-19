"use client";

import { useEffect, useState } from "react";

/**
 * Hairline read-progress bar pinned under the header.
 *
 * Scales on the X axis only, so it costs one composited transform per frame
 * and never triggers layout. Hidden under reduced motion — a bar that tracks
 * the scroll position is motion by definition, and it carries no information
 * the scrollbar doesn't already give.
 */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyPref = () => setEnabled(!query.matches);
    applyPref();
    query.addEventListener("change", applyPref);

    let queued = false;
    const measure = () => {
      queued = false;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setProgress(scrollable <= 0 ? 0 : window.scrollY / scrollable);
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };

    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    return () => {
      query.removeEventListener("change", applyPref);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-transparent"
    >
      <div
        className="h-full origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
