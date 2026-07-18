/**
 * Emits static redirect shims into `out/` after a static export.
 *
 * GitHub Pages serves files, not logic — it cannot issue a 308, so Next's
 * `redirects()` is inert under `output: export`. Without this, the three legacy
 * URLs would start 404ing and quietly lose whatever SEO they carry.
 *
 * Each shim uses all three mechanisms a static host can offer:
 *   - <link rel="canonical">   so crawlers attribute the page to its target
 *   - <meta http-equiv=refresh> for the actual navigation
 *   - a location.replace()     so it does not add a history entry
 *
 * Also writes `.nojekyll`: GitHub Pages runs Jekyll by default, and Jekyll
 * silently drops directories beginning with an underscore — which would delete
 * the entire `_next` bundle and serve an unstyled site.
 */
import fs from "node:fs";
import path from "node:path";
import { legacyRedirects } from "./redirects.mjs";

const OUT = path.join(process.cwd(), "out");
const basePath = process.env.BASE_PATH ?? "";

if (!fs.existsSync(OUT)) {
  console.error("No out/ directory — run the static export first.");
  process.exit(1);
}

const shim = (target, why) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${target}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<!-- ${why} -->
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body>
<p>Redirecting to <a href="${target}">${target}</a>.</p>
</body>
</html>
`;

let written = 0;
for (const r of legacyRedirects) {
  const target = `${basePath}${r.to}`;
  const dir = path.join(OUT, r.from.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), shim(target, r.why), "utf8");
  console.log(`  ${r.from}/ -> ${target}`);
  written++;
}

fs.writeFileSync(path.join(OUT, ".nojekyll"), "", "utf8");

/**
 * Flatten RSC segment-prefetch payloads.
 *
 * The router requests these dot-separated:
 *   /amplifi/__next.!KHByb2R1Y3RzKQ.$d$product.__PAGE__.txt
 * but the export writes them as nested directories:
 *   out/amplifi/__next.!KHByb2R1Y3RzKQ/$d$product/__PAGE__.txt
 *
 * A static host serves what is on disk, so every prefetch 404s — harmless
 * (navigation falls back to a full load) but it fills the console with errors
 * on every page. We write flat aliases alongside the nested files.
 *
 * Conditional by design: if a build emits these flat already, no `__next.*`
 * directories exist and this does nothing.
 */
function flattenSegmentPayloads(dir) {
  let made = 0;

  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (!entry.isDirectory()) continue;

      if (entry.name.startsWith("__next.")) {
        // Copy every descendant out to `<parent>/<dot.joined.path>`.
        const collect = (node, segments) => {
          for (const child of fs.readdirSync(node, { withFileTypes: true })) {
            const childPath = path.join(node, child.name);
            if (child.isDirectory()) {
              collect(childPath, [...segments, child.name]);
            } else {
              const flat = path.join(current, [...segments, child.name].join("."));
              if (!fs.existsSync(flat)) {
                fs.copyFileSync(childPath, flat);
                made++;
              }
            }
          }
        };
        collect(full, [entry.name]);
      } else {
        walk(full);
      }
    }
  };

  walk(dir);
  return made;
}

const flattened = flattenSegmentPayloads(OUT);

console.log(`Wrote ${written} redirect shims and .nojekyll into out/`);
console.log(
  flattened
    ? `Flattened ${flattened} RSC prefetch payloads for static hosting.`
    : "No nested RSC payloads found — nothing to flatten."
);
