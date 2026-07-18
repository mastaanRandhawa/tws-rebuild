/**
 * Regenerates public/media/README.md — the asset checklist — from the slot
 * registry, so the brief can never drift from the code.
 *
 *   npm run media:manifest
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// The registry is TypeScript; read and evaluate the slot data without a build
// step by shelling the type-stripped module through Node's TS support.
const { mediaStatus } = await import(
  pathToFileURL(path.join(process.cwd(), "src", "lib", "media.ts")).href
);

const { rows, total, filled, generated, real, required, requiredReal } = mediaStatus();

const byPage = new Map();
for (const r of rows) {
  if (!byPage.has(r.page)) byPage.set(r.page, []);
  byPage.get(r.page).push(r);
}

const lines = [];
lines.push("# Media assets");
lines.push("");
lines.push(
  "Drop a file named `<id>.<ext>` into this folder and it appears on the site automatically — no code change needed."
);
lines.push("");
lines.push("- **Images** — `.avif` `.webp` `.jpg` `.png` `.svg` (first match wins). Export at the listed pixel size.");
lines.push("- **Videos** — `.webm` and `.mp4` (ship both). Muted, seamless loop, 8–15s, no audio track.");
lines.push("- **Posters** — every video needs `<id>-poster.jpg`. It is what reduced-motion users see.");
lines.push("");
lines.push(
  `**Status: ${requiredReal}/${required} required assets supplied.**`
);
lines.push("");
lines.push(
  `${generated} slots currently show *interim generated artwork* — abstract SVGs built from the brand palette, not real assets. They are marked \`interim\` below and should still be replaced. ${filled}/${total} slots are non-empty in total.`
);
lines.push("");
lines.push("Until a file exists the site renders a labelled placeholder at the exact aspect ratio, so nothing shifts when the real asset lands.");
lines.push("");

for (const [page, items] of byPage) {
  lines.push(`## \`${page}\``);
  lines.push("");
  lines.push("| Status | File | Size | What it should be |");
  lines.push("|---|---|---|---|");
  for (const r of items) {
    const ext = r.kind === "video" ? "mp4" : "jpg";
    const status = r.real
      ? "done"
      : r.generated
        ? "interim"
        : r.optional
          ? "optional"
          : "needed";
    lines.push(
      `| ${status} | \`${r.id}.${ext}\` | ${r.width}&times;${r.height} | **${r.label}** — ${r.note} |`
    );
  }
  lines.push("");
}

lines.push("## Notes");
lines.push("");
lines.push("- **Hero videos** fall back to the animated hairline grid when absent, not to a placeholder box — a hero never shows an empty slot behind live text.");
lines.push("- **Leadership headshots are all-or-nothing.** The About page only switches to the photo layout once all ten exist; a mix of photos and blanks looks worse than the text list, which is a deliberate design choice.");
lines.push("- Keep client-identifying detail out of product screenshots and case-study images. Confirm permission before publishing anything showing a client site.");
lines.push("");

const out = path.join(process.cwd(), "public", "media", "README.md");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${out}`);
console.log(`${requiredReal}/${required} required real assets supplied; ${generated} slots on interim generated art.`);
