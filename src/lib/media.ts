import fs from "node:fs";
import path from "node:path";
import { products, services, sectors, caseStudies, partners, leadership } from "./site";

/**
 * Media slot registry.
 *
 * Every image and video position on the site is declared here. Slots render as
 * labelled, correctly-proportioned placeholders until a real file exists, so
 * layout is final before any asset arrives and nothing shifts when one lands.
 *
 * To fill a slot: drop a file named `<id>.<ext>` into `public/media/`.
 * No code change is needed — `resolveMedia` scans the directory at build time.
 *
 *   image  →  .avif  .webp  .jpg  .jpeg  .png  .svg   (first match wins)
 *   video  →  .webm  .mp4                              (both is ideal)
 *   poster →  `<id>-poster.jpg` (or .png/.webp) for every video
 */

export type MediaKind = "image" | "video";

export type MediaSlot = {
  id: string;
  kind: MediaKind;
  /** CSS aspect-ratio, e.g. "16/9". Reserves space so there is no layout shift. */
  aspect: string;
  /** Intrinsic pixel size to author against. */
  width: number;
  height: number;
  /** Human label shown on the placeholder. */
  label: string;
  /** Art direction: what the asset should actually depict. */
  note: string;
  /** Where it appears, for the asset checklist. */
  page: string;
  /** Slots that are nice-to-have rather than blocking. */
  optional?: boolean;
};

const IMAGE_EXT = [".avif", ".webp", ".jpg", ".jpeg", ".png", ".svg"];
const VIDEO_EXT = [".webm", ".mp4"];
const POSTER_EXT = [".jpg", ".jpeg", ".webp", ".png"];

const MEDIA_DIR = path.join(process.cwd(), "public", "media");

function filesInMediaDir(): string[] {
  try {
    return fs.readdirSync(MEDIA_DIR);
  } catch {
    return [];
  }
}

/**
 * basePath prefix for asset URLs.
 *
 * `next/link` applies basePath automatically, but `next/image` src and raw
 * <video> sources do not — the Next docs are explicit that you must add it
 * yourself. Without this, every image and video 404s on a project-site deploy
 * served from a subpath. Applied here so the one place that builds asset URLs
 * is the one place that has to know.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const assetPath = (p: string) => `${BASE}${p}`;

export type ResolvedMedia = {
  /** Image src, or the primary video src. Null when the slot is still empty. */
  src: string | null;
  /** All video sources, best format first, so <video> can offer both. */
  sources: { src: string; type: string }[];
  poster: string | null;
};

const MIME: Record<string, string> = {
  ".webm": "video/webm",
  ".mp4": "video/mp4",
};

/** Looks for a real file backing this slot. Build-time only (server). */
export function resolveMedia(slot: MediaSlot): ResolvedMedia {
  const files = filesInMediaDir();
  const has = (name: string) => files.includes(name);

  if (slot.kind === "image") {
    for (const ext of IMAGE_EXT) {
      if (has(slot.id + ext)) {
        return { src: assetPath(`/media/${slot.id}${ext}`), sources: [], poster: null };
      }
    }
    return { src: null, sources: [], poster: null };
  }

  const sources = VIDEO_EXT.filter((ext) => has(slot.id + ext)).map((ext) => ({
    src: assetPath(`/media/${slot.id}${ext}`),
    type: MIME[ext],
  }));

  let poster: string | null = null;
  for (const ext of POSTER_EXT) {
    if (has(`${slot.id}-poster${ext}`)) {
      poster = assetPath(`/media/${slot.id}-poster${ext}`);
      break;
    }
  }

  return { src: sources[0]?.src ?? null, sources, poster };
}

/* ------------------------------ Slot definitions ------------------------------ */

const s = (slot: MediaSlot): MediaSlot => slot;

export const mediaSlots: MediaSlot[] = [
  /* ---- Homepage ---- */
  s({
    id: "home-hero",
    kind: "video",
    aspect: "16/9",
    width: 1920,
    height: 1080,
    label: "Homepage hero loop",
    note: "Muted ambient loop behind the headline, 8–15s, seamless. Abstract data motion, pipelines, or slow drone over infrastructure. Must stay legible under text — low contrast, no busy centre. Falls back to the hairline grid if absent.",
    page: "/",
  }),
  s({
    id: "home-platform",
    kind: "video",
    aspect: "16/9",
    width: 1600,
    height: 900,
    label: "Platform overview reel",
    note: "Short product reel cutting between Amplifi, DREX, Scaida and Authentify interfaces. Screen-recorded UI is fine; no voiceover.",
    page: "/",
  }),
  s({
    id: "home-positioning",
    kind: "image",
    aspect: "4/5",
    width: 1000,
    height: 1250,
    label: "Positioning portrait",
    note: "Portrait-orientation shot for the dark 'Most AI pilots fail on data' band. Engineers at work, a control room, or an operations floor. Will sit on #1E2124 — shoot or grade dark.",
    page: "/",
  }),

  /* ---- Products: hero loop + interface still for each ---- */
  ...products.flatMap((p) => [
    s({
      id: `product-${p.slug}-hero`,
      kind: "video",
      aspect: "16/9",
      width: 1920,
      height: 1080,
      label: `${p.name} — hero loop`,
      note: `Ambient loop for the ${p.name} hero. ${p.kicker}. Same treatment as the homepage hero: low contrast, seamless, no centre detail.`,
      page: `/${p.slug}/`,
    }),
    s({
      id: `product-${p.slug}-ui`,
      kind: "image",
      aspect: "16/10",
      width: 2000,
      height: 1250,
      label: `${p.name} — interface`,
      note: `Real screenshot of the ${p.name} interface at 2x. Crop to the part that demonstrates what it does — ${p.kicker}. Redact any client data before export.`,
      page: `/${p.slug}/`,
    }),
  ]),

  /* ---- Services ---- */
  ...services.map((sv) =>
    s({
      id: `service-${sv.slug}`,
      kind: "image",
      aspect: "16/9",
      width: 1600,
      height: 900,
      label: `${sv.name} — visual`,
      note: `Supporting image for ${sv.name}. Architecture diagram, dashboard, or team-at-work shot. Avoid stock-photo handshakes.`,
      page: sv.path,
    })
  ),

  /* ---- Sectors ---- */
  ...sectors.map((sc) =>
    s({
      id: `sector-${sc.slug}`,
      kind: "image",
      aspect: "3/2",
      width: 1600,
      height: 1067,
      label: `${sc.name} — sector image`,
      note: `Environment shot for ${sc.name.toLowerCase()}: real operating context, not metaphor. ${sc.headline}`,
      page: sc.path,
    })
  ),

  /* ---- Case studies ---- */
  ...caseStudies.map((c) =>
    s({
      id: `case-${c.slug}`,
      kind: "image",
      aspect: "16/9",
      width: 1600,
      height: 900,
      label: `Case study — ${c.sector}`,
      note: `Header image for "${c.title}". Client site, the delivered interface, or the asset class involved. Confirm client permission before use.`,
      page: `/case-study/${c.slug}/`,
    })
  ),

  /* ---- Blog ---- */
  ...["osdu-adoption-ai-ready-data-foundation-for-energy",
      "optimizing-the-crude-oil-supply-chain-in-canada",
      "why-most-ai-pilots-never-reach-production"].map((slug) =>
    s({
      id: `blog-${slug}`,
      kind: "image",
      aspect: "16/9",
      width: 1600,
      height: 900,
      label: "Article header",
      note: "Header image for the article. Diagrams and charts work better than photography here.",
      page: `/blogs/${slug}/`,
    })
  ),

  /* ---- Company ---- */
  s({
    id: "about-team",
    kind: "image",
    aspect: "16/9",
    width: 1920,
    height: 1080,
    label: "Team / office",
    note: "Wide shot of the team or an office. Candid over posed. Used at the top of the About page.",
    page: "/about-us-2/",
  }),
  s({
    id: "careers-culture",
    kind: "image",
    aspect: "3/2",
    width: 1600,
    height: 1067,
    label: "Culture image",
    note: "People actually working — pairing at a screen, a whiteboard, the Jaipur or Surrey office. Sets the tone for candidates.",
    page: "/careers/",
  }),
  s({
    id: "media-press",
    kind: "image",
    aspect: "16/9",
    width: 1600,
    height: 900,
    label: "Press image",
    note: "Approved press photo — leadership headshot at speaking engagement, or office exterior. Downloadable by journalists.",
    page: "/media/",
  }),

  /* ---- Partner logos ---- */
  ...partners.map((pt) =>
    s({
      id: `partner-${pt.name.toLowerCase()}`,
      kind: "image",
      aspect: "5/2",
      width: 500,
      height: 200,
      label: `${pt.name} logo`,
      note: `${pt.name} wordmark as monochrome SVG, cleared for partner use. Sits on white and on #F3F3F3.`,
      page: "/alliances/",
    })
  ),

  /* ---- Leadership headshots (optional by design) ---- */
  ...leadership.map((l) =>
    s({
      id: `leader-${l.name.toLowerCase().replace(/[^a-z]+/g, "-")}`,
      kind: "image",
      aspect: "1/1",
      width: 800,
      height: 800,
      label: l.name,
      note: `Square headshot, consistent crop and background across all ten. ${l.title}. Leave every slot empty rather than filling some — the list is designed to read well without photos.`,
      page: "/about-us-2/",
      optional: true,
    })
  ),
];

export const slotsById = new Map(mediaSlots.map((m) => [m.id, m]));

/** Look up a slot by id. Throws at build time on a typo rather than failing silently. */
export function slot(id: string): MediaSlot {
  const found = slotsById.get(id);
  if (!found) throw new Error(`Unknown media slot: "${id}"`);
  return found;
}

export const leaderSlotId = (name: string) =>
  `leader-${name.toLowerCase().replace(/[^a-z]+/g, "-")}`;

/**
 * Leadership headshots are all-or-nothing.
 *
 * A grid where three people have photos and seven have dashed boxes looks worse
 * than no photos at all, and the text-only list is a deliberate design choice
 * (the reference site uses no headshots). So the About page only switches to the
 * photo layout once every leader has an image; until then it renders the list
 * unchanged rather than showing ten placeholders.
 */
export function leadershipPhotosReady(): boolean {
  const slots = mediaSlots.filter((m) => m.id.startsWith("leader-"));
  return slots.length > 0 && slots.every((m) => resolveMedia(m).src !== null);
}

/** Marker written into interim artwork by scripts/generate-art.mjs. */
const ART_MARKER = "tws-generated-art";

/**
 * True when the file backing a slot is interim generated artwork rather than a
 * real supplied asset. Kept separate in the checklist so 28 generated SVGs do
 * not read as 28 finished assets.
 */
function isGeneratedArt(src: string | null): boolean {
  if (!src || !src.endsWith(".svg")) return false;
  try {
    // src carries the basePath prefix; strip it to get back to a disk path.
    const rel = (BASE && src.startsWith(BASE) ? src.slice(BASE.length) : src).replace(/^\//, "");
    const file = path.join(process.cwd(), "public", rel);
    return fs.readFileSync(file, "utf8").includes(ART_MARKER);
  } catch {
    return false;
  }
}

/** Build-time asset inventory, used by the media manifest script. */
export function mediaStatus() {
  const rows = mediaSlots.map((m) => {
    const src = resolveMedia(m).src;
    const generated = isGeneratedArt(src);
    return { ...m, filled: src !== null, generated, real: src !== null && !generated };
  });
  return {
    rows,
    total: rows.length,
    filled: rows.filter((r) => r.filled).length,
    generated: rows.filter((r) => r.generated).length,
    real: rows.filter((r) => r.real).length,
    required: rows.filter((r) => !r.optional).length,
    requiredReal: rows.filter((r) => !r.optional && r.real).length,
  };
}
