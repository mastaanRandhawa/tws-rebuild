"use client";

import type { ReactNode } from "react";

/**
 * Page transition.
 *
 * `template.tsx` remounts on every navigation (unlike `layout.tsx`), so this
 * animation replays per route without any router wiring. A short fade and
 * de-blur only — no slide, so content never travels while the reader's eye is
 * already settling on it.
 *
 * `motion-safe:` guards it, and the animation is `both`-filled so a
 * reduced-motion user lands on the final state immediately rather than on a
 * transparent page.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="motion-safe:page-in">{children}</div>;
}
