"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Counts up to `value` once when scrolled into view.
 *
 * Renders the final value in the markup from the first paint and only animates
 * after mount, so the number is correct for crawlers, for reduced-motion users,
 * and if JS never runs. `tabular-nums` keeps the glyph width fixed so the
 * surrounding layout cannot jitter while it ticks.
 */
export function Counter({
  value,
  duration = 1100,
  className = "",
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    // Reduced motion leaves the final value rendered and never animates.
    if (!el || reduced) return;

    const run = () => {
      if (started.current) return;
      started.current = true;
      setDisplay(0);
      const t0 = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / duration);
        // easeOutExpo — fast start, long settle, reads as decisive.
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setDisplay(Math.round(eased * value));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          run();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );

    io.observe(el);

    // Safety net for the jump-past case an IntersectionObserver cannot see:
    // ratio 0 → ratio 0 never crosses a threshold, so no callback fires.
    const onScroll = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        run();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [value, duration, reduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}
