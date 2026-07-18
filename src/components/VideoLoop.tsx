"use client";

import { useEffect, useRef } from "react";

/**
 * Muted ambient loop.
 *
 * Under `prefers-reduced-motion` the video is paused and the poster frame is
 * shown instead — an autoplaying background loop is exactly the kind of motion
 * that setting exists to suppress. Nothing here translates vertically.
 */
export function VideoLoop({
  sources,
  poster,
  className = "",
  cover = true,
}: {
  sources: { src: string; type: string }[];
  poster: string | null;
  className?: string;
  cover?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      if (query.matches) {
        el.pause();
        el.removeAttribute("autoplay");
      } else {
        // play() rejects when the tab is backgrounded or autoplay is blocked;
        // the poster stays visible in that case, which is the correct fallback.
        el.play().catch(() => {});
      }
    };

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className={`${cover ? "h-full w-full object-cover" : "w-full"} ${className}`}
      poster={poster ?? undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
      tabIndex={-1}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} type={s.type} />
      ))}
    </video>
  );
}
