"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Progress of an element through the viewport, 0 → 1.
 *
 * Shared rAF-throttled scroll listener, same pattern as Reveal: one listener
 * for the whole page rather than one per consumer, and it reads layout inside
 * the frame callback so it never thrashes.
 *
 * Returns 0 under `prefers-reduced-motion` consumers should treat as "done" —
 * see `useScrollStage`, which snaps straight to the final state instead.
 */

type Sub = { el: HTMLElement; set: (v: number) => void; offset: number };

const subs = new Set<Sub>();
let listening = false;
let queued = false;

function measure() {
  queued = false;
  const vh = window.innerHeight;

  for (const s of subs) {
    const r = s.el.getBoundingClientRect();
    // 0 when the top edge reaches the trigger line, 1 when the bottom does.
    const span = r.height + vh * s.offset;
    const travelled = vh * s.offset - r.top + r.height * 0;
    const p = span <= 0 ? 1 : travelled / span;
    s.set(Math.max(0, Math.min(1, p)));
  }
}

function request() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(measure);
}

function subscribe(sub: Sub) {
  subs.add(sub);
  if (!listening) {
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    listening = true;
  }
  request();

  return () => {
    subs.delete(sub);
    if (subs.size === 0 && listening) {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      listening = false;
    }
  };
}

export function useScrollProgress<T extends HTMLElement>(offset = 0.75) {
  const ref = useRef<T>(null);
  const [raw, setRaw] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    // Reduced motion never subscribes; progress is derived as 1 below.
    if (!el || reduced) return;
    return subscribe({ el, set: setRaw, offset });
  }, [offset, reduced]);

  return { ref, progress: reduced ? 1 : raw };
}

/**
 * Progress quantised into `count` discrete stages.
 * Under reduced motion every stage is active immediately.
 */
export function useScrollStage<T extends HTMLElement>(count: number, offset = 0.75) {
  const { ref, progress } = useScrollProgress<T>(offset);
  const active = Math.min(count - 1, Math.floor(progress * count * 1.15));
  return { ref, progress, active };
}
