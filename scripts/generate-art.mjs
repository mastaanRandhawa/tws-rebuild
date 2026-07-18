/**
 * Generates abstract, on-brand SVG artwork for the media slots that do not
 * require real photography.
 *
 *   npm run media:art
 *
 * Why generated rather than stock: the design system is near-monochrome with a
 * single brand cyan and a five-hue categorical set. Generic stock photography
 * fights that; flat geometric artwork built from the same palette does not. It
 * also carries no licensing or model-release exposure.
 *
 * Deliberately NOT generated:
 *   - Hero and reel videos  — these are video slots; they fall back to the grid.
 *   - Team / culture / press / positioning — photographs of the real company.
 *     Abstract art there would be filler pretending to be documentary.
 *   - Partner logos — trademarks. Never synthesise these.
 *   - Leadership headshots — real people.
 *
 * Output is deterministic: the seed is derived from the slot id, so re-running
 * reproduces byte-identical files and does not churn git history.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "media");

/* ------------------------------- palette ------------------------------- */

const INK = "#1e2124";
const LINE = "#dbdbdb";
const FAINT = "#ededed";
const PAPER = "#ffffff";
const MIST = "#f3f3f3";

const HUES = ["#06b0ed", "#4f5bd5", "#0e9a8a", "#e08a00", "#7c4dff"];

/* --------------------------- deterministic rng --------------------------- */

function seedFrom(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n) => Math.round(n * 100) / 100;

/* ------------------------------- helpers ------------------------------- */

const rect = (x, y, w, h, fill, extra = "") =>
  `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="${fill}"${extra}/>`;

const line = (x1, y1, x2, y2, stroke, sw = 1) =>
  `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="${stroke}" stroke-width="${sw}"/>`;

/** Marker lets the manifest distinguish interim generated art from a real asset. */
export const ART_MARKER = "tws-generated-art";

const wrap = (w, h, body) =>
  `<!-- ${ART_MARKER}: interim artwork, replace with a real asset -->\n` +
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">\n${body}\n</svg>\n`;

/** Faint hairline grid used as a base layer across every archetype. */
function grid(w, h, step) {
  const out = [];
  for (let x = step; x < w; x += step) out.push(line(x, 0, x, h, FAINT));
  for (let y = step; y < h; y += step) out.push(line(0, y, w, y, FAINT));
  return out.join("");
}

/* ------------------------- archetype: UI mockup ------------------------- */
/* Abstract product interface: chrome, sidebar, chart panel, stat tiles, table. */

function uiMockup(id, w, h, hue) {
  const rand = rng(seedFrom(id));
  const p = [];

  p.push(rect(0, 0, w, h, PAPER));

  const barH = h * 0.062;
  const sideW = w * 0.17;
  const pad = w * 0.028;

  // top chrome
  p.push(rect(0, 0, w, barH, MIST));
  p.push(line(0, barH, w, barH, LINE));
  for (let i = 0; i < 3; i++) p.push(rect(pad + i * 22, barH / 2 - 5, 10, 10, LINE));
  p.push(rect(pad + 90, barH / 2 - 6, 130, 12, LINE));
  p.push(rect(w - pad - 70, barH / 2 - 9, 70, 18, hue));

  // sidebar
  p.push(line(sideW, barH, sideW, h, LINE));
  let sy = barH + pad;
  for (let i = 0; i < 7; i++) {
    const wide = 40 + rand() * (sideW - pad * 2 - 50);
    if (i === 1) p.push(rect(0, sy - 8, 3, 26, hue));
    p.push(rect(pad, sy, wide, 9, i === 1 ? INK : LINE));
    sy += 34;
  }

  // main chart panel
  const cx = sideW + pad;
  const cy = barH + pad;
  const cw = w - cx - pad;
  const ch = h * 0.44;
  p.push(rect(cx, cy, cw, ch, PAPER, ` stroke="${LINE}" stroke-width="1"`));
  p.push(rect(cx + 18, cy + 16, 110, 9, LINE));

  // gridlines + area series
  const plotX = cx + 18;
  const plotY = cy + 44;
  const plotW = cw - 36;
  const plotH = ch - 62;
  for (let i = 1; i < 4; i++)
    p.push(line(plotX, plotY + (plotH / 4) * i, plotX + plotW, plotY + (plotH / 4) * i, FAINT));

  const pts = [];
  const n = 14;
  let v = 0.45;
  for (let i = 0; i <= n; i++) {
    v = Math.max(0.12, Math.min(0.94, v + (rand() - 0.42) * 0.26));
    pts.push([plotX + (plotW / n) * i, plotY + plotH - v * plotH]);
  }
  const poly = pts.map(([x, y]) => `${r2(x)},${r2(y)}`).join(" ");
  p.push(
    `<polygon points="${r2(plotX)},${r2(plotY + plotH)} ${poly} ${r2(plotX + plotW)},${r2(plotY + plotH)}" fill="${hue}" fill-opacity="0.10"/>`
  );
  p.push(`<polyline points="${poly}" fill="none" stroke="${hue}" stroke-width="2.5"/>`);
  pts.forEach(([x, y], i) => {
    if (i % 4 === 0) p.push(rect(x - 3, y - 3, 6, 6, hue));
  });

  // stat tiles
  const ty = cy + ch + pad;
  const tw = (cw - pad * 2) / 3;
  for (let i = 0; i < 3; i++) {
    const tx = cx + i * (tw + pad);
    const thh = h * 0.14;
    p.push(rect(tx, ty, tw, thh, PAPER, ` stroke="${LINE}" stroke-width="1"`));
    p.push(rect(tx, ty, tw, 3, HUES[(HUES.indexOf(hue) + i) % HUES.length]));
    p.push(rect(tx + 16, ty + 22, 60, 8, LINE));
    p.push(rect(tx + 16, ty + 42, 96 + rand() * 40, 20, INK));
  }

  // table rows
  let ry = ty + h * 0.14 + pad;
  while (ry < h - 26) {
    p.push(line(cx, ry, cx + cw, ry, LINE));
    p.push(rect(cx + 14, ry + 12, 120 + rand() * 190, 9, LINE));
    p.push(rect(cx + cw - 150, ry + 12, 60 + rand() * 60, 9, FAINT));
    ry += 40;
  }

  return wrap(w, h, p.join("\n"));
}

/* ------------------------- archetype: flow diagram ------------------------- */
/* Layered nodes with connectors — reads as an architecture or pipeline. */

function diagram(id, w, h, hue) {
  const rand = rng(seedFrom(id));
  const p = [];
  p.push(rect(0, 0, w, h, PAPER));
  p.push(grid(w, h, 50));

  const cols = 4;
  const colX = [];
  const marginX = w * 0.1;
  for (let i = 0; i < cols; i++) colX.push(marginX + ((w - marginX * 2) / (cols - 1)) * i);

  const counts = [2, 3, 3, 2];
  const nodes = [];
  const nw = w * 0.115;
  const nh = h * 0.115;

  counts.forEach((count, ci) => {
    const layer = [];
    for (let i = 0; i < count; i++) {
      const cy = (h / (count + 1)) * (i + 1);
      layer.push({ x: colX[ci] - nw / 2, y: cy - nh / 2, cx: colX[ci], cy });
    }
    nodes.push(layer);
  });

  // connectors first so nodes sit on top
  for (let ci = 0; ci < nodes.length - 1; ci++) {
    for (const a of nodes[ci]) {
      for (const b of nodes[ci + 1]) {
        if (rand() > 0.45) {
          const mx = (a.cx + nw / 2 + (b.cx - nw / 2)) / 2;
          p.push(
            `<path d="M ${r2(a.cx + nw / 2)} ${r2(a.cy)} L ${r2(mx)} ${r2(a.cy)} L ${r2(mx)} ${r2(b.cy)} L ${r2(b.cx - nw / 2)} ${r2(b.cy)}" fill="none" stroke="${LINE}" stroke-width="1.5"/>`
          );
        }
      }
    }
  }

  nodes.forEach((layer, ci) => {
    layer.forEach((nd, i) => {
      const accent = (ci + i) % 3 === 0;
      p.push(rect(nd.x, nd.y, nw, nh, PAPER, ` stroke="${accent ? hue : LINE}" stroke-width="${accent ? 2 : 1}"`));
      p.push(rect(nd.x, nd.y, nw, 3, accent ? hue : LINE));
      p.push(rect(nd.x + 12, nd.y + nh / 2 - 10, nw * 0.55, 8, INK));
      p.push(rect(nd.x + 12, nd.y + nh / 2 + 4, nw * 0.35, 6, LINE));
    });
  });

  return wrap(w, h, p.join("\n"));
}

/* ------------------------- archetype: layered field ------------------------- */
/* Stacked contour bands — an abstract terrain / operating environment. */

function field(id, w, h, hue) {
  const rand = rng(seedFrom(id));
  const p = [];
  p.push(rect(0, 0, w, h, PAPER));
  p.push(grid(w, h, 56));

  const layers = 6;
  for (let l = layers; l >= 1; l--) {
    const base = h * (0.36 + (l / layers) * 0.6);
    const amp = h * 0.055 * (l / layers + 0.5);
    const step = w / 12;
    let d = `M 0 ${r2(base)}`;
    for (let x = step; x <= w; x += step) {
      const y = base - amp * (rand() - 0.5) * 2;
      d += ` L ${r2(x)} ${r2(y)}`;
    }
    d += ` L ${w} ${h} L 0 ${h} Z`;
    const t = l / layers;
    p.push(`<path d="${d}" fill="${hue}" fill-opacity="${r2(0.05 + t * 0.1)}" stroke="${hue}" stroke-opacity="${r2(0.25 + t * 0.35)}" stroke-width="1.5"/>`);
  }

  // plotted readings above the field
  for (let i = 0; i < 9; i++) {
    const x = w * (0.08 + rand() * 0.84);
    const y = h * (0.08 + rand() * 0.26);
    p.push(rect(x - 4, y - 4, 8, 8, i % 3 === 0 ? hue : LINE));
    p.push(line(x, y + 4, x, y + 20 + rand() * 40, LINE));
  }

  return wrap(w, h, p.join("\n"));
}

/* ------------------------- archetype: chart plate ------------------------- */
/* Bar series with an overlaid trend line — a result, abstracted. */

function chart(id, w, h, hue) {
  const rand = rng(seedFrom(id));
  const p = [];
  p.push(rect(0, 0, w, h, PAPER));

  const mx = w * 0.09;
  const my = h * 0.14;
  const pw = w - mx * 2;
  const ph = h - my * 2;

  for (let i = 0; i <= 4; i++) {
    const y = my + (ph / 4) * i;
    p.push(line(mx, y, mx + pw, y, i === 4 ? LINE : FAINT));
  }

  const bars = 11;
  const gap = pw / bars;
  const bw = gap * 0.5;
  const peak = 3 + Math.floor(rand() * (bars - 4));
  const tops = [];

  for (let i = 0; i < bars; i++) {
    const t = i === peak ? 0.72 + rand() * 0.24 : 0.16 + rand() * 0.52;
    const bh = ph * t;
    const x = mx + gap * i + (gap - bw) / 2;
    const y = my + ph - bh;
    tops.push([x + bw / 2, y]);
    p.push(rect(x, y, bw, bh, i === peak ? hue : LINE, i === peak ? "" : ' fill-opacity="0.75"'));
  }

  const poly = tops.map(([x, y]) => `${r2(x)},${r2(y - h * 0.05)}`).join(" ");
  p.push(`<polyline points="${poly}" fill="none" stroke="${INK}" stroke-width="2" stroke-opacity="0.55"/>`);
  tops.forEach(([x, y], i) => {
    if (i % 2 === 0) p.push(rect(x - 3.5, y - h * 0.05 - 3.5, 7, 7, INK));
  });

  // axis ticks
  for (let i = 0; i < bars; i++) {
    const x = mx + gap * i + gap / 2;
    p.push(rect(x - 12, my + ph + 14, 24, 6, FAINT));
  }
  p.push(rect(mx, my - h * 0.075, 120, 10, LINE));

  return wrap(w, h, p.join("\n"));
}

/* --------------------------------- run --------------------------------- */

const { mediaSlots } = await import(
  new URL("../src/lib/media.ts", import.meta.url).href
);
const { products, services, sectors, caseStudies } = await import(
  new URL("../src/lib/site.ts", import.meta.url).href
);

/**
 * Hue is assigned by position, not by hashing the id, for two reasons: a hash
 * collides (two adjacent case-study cards drew the same colour), and it drifts
 * from the site, where `hueAt(i)` cycles the same five hues by index. Amplifi's
 * card rule is cyan, so Amplifi's artwork must be cyan too.
 */
const hueIndex = new Map();
products.forEach((p, i) => hueIndex.set(`product-${p.slug}-ui`, i));
services.forEach((s, i) => hueIndex.set(`service-${s.slug}`, i));
sectors.forEach((s, i) => hueIndex.set(`sector-${s.slug}`, i));
caseStudies.forEach((c, i) => hueIndex.set(`case-${c.slug}`, i));

/** Slots that must carry real photography or a real trademark — never synthesised. */
const NEVER = new Set([
  "home-positioning",
  "about-team",
  "careers-culture",
  "media-press",
]);
const isExcluded = (id) =>
  NEVER.has(id) || id.startsWith("partner-") || id.startsWith("leader-");

function archetypeFor(id) {
  if (id.startsWith("product-") && id.endsWith("-ui")) return uiMockup;
  if (id.startsWith("service-")) return diagram;
  if (id.startsWith("sector-")) return field;
  if (id.startsWith("case-") || id.startsWith("blog-")) return chart;
  return null;
}

fs.mkdirSync(OUT, { recursive: true });

let written = 0;
const skipped = [];
let blogSeq = 0;

for (const s of mediaSlots) {
  if (s.kind !== "image" || isExcluded(s.id)) {
    skipped.push(s.id);
    continue;
  }
  const make = archetypeFor(s.id);
  if (!make) {
    skipped.push(s.id);
    continue;
  }
  const idx = hueIndex.has(s.id)
    ? hueIndex.get(s.id)
    : s.id.startsWith("blog-")
      ? blogSeq++
      : seedFrom(s.id);
  const hue = HUES[idx % HUES.length];
  const svg = make(s.id, s.width, s.height, hue);
  fs.writeFileSync(path.join(OUT, `${s.id}.svg`), svg, "utf8");
  written++;
}

console.log(`Generated ${written} SVGs into public/media/`);
console.log(`Left ${skipped.length} slots for real assets (photography, trademarks, video).`);
