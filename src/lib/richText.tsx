import { Fragment, type ReactNode } from "react";

/**
 * Renders a headline string, turning `*word*` spans into italic Didone accents.
 *
 *   accented("How we *scale*.")  →  How we <em class="serif-accent">scale</em>.
 *
 * This is the reference posters' core typographic move — a heavy grotesque line
 * with one word set in an italic serif. Kept as plain markup (no parser state)
 * so it works in server components and stays copy-pasteable in content.
 */
export function accented(text: string): ReactNode {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={i} className="serif-accent">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Strips the `*` markers — for aria-labels, titles, and plain-text needs. */
export function plain(text: string): string {
  return text.replace(/\*/g, "");
}
