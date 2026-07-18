/**
 * Verifies a static export as GitHub Pages would serve it.
 *
 *   BASE_PATH=/repo PORT=4400 node scripts/serve-pages.mjs &
 *   BASE_PATH=/repo node scripts/check-export.mjs
 *
 * Crawls every page and asset reference. Critically, it treats a same-origin
 * URL that falls OUTSIDE basePath as a failure rather than skipping it — that
 * exact blind spot previously hid every `next/image` src 404ing on a project
 * site, because `next/image` does not apply basePath to `src` automatically.
 */
const ORIGIN = process.env.ORIGIN ?? "http://localhost:4400";
const BASE = process.env.BASE_PATH ?? "";

const status = new Map();
const outside = new Map();
const queue = [`${BASE}/`];
const queued = new Set(queue);
const referrers = new Map();

const clean = (h) => {
  if (!h) return null;
  if (/^(mailto:|tel:|#|javascript:|data:)/i.test(h)) return null;
  if (/^https?:\/\//i.test(h)) {
    if (!h.startsWith(ORIGIN)) return null;
    h = h.slice(ORIGIN.length) || "/";
  }
  return h.split("#")[0].split("?")[0] || "/";
};

const note = (map, key, from) => {
  if (!map.has(key)) map.set(key, new Set());
  map.get(key).add(from);
};

while (queue.length) {
  const p = queue.shift();
  let res, body = "";
  try {
    res = await fetch(ORIGIN + p);
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("text/html")) body = await res.text();
  } catch (e) {
    status.set(p, `ERR ${e.message}`);
    continue;
  }
  status.set(p, res.status);
  if (!body) continue;

  for (const m of body.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = clean(m[1]);
    if (!u) continue;

    if (BASE && !u.startsWith(BASE)) {
      // Same-origin but outside the deploy subpath — guaranteed 404 on Pages.
      note(outside, u, p);
      continue;
    }
    note(referrers, u, p);
    if (!queued.has(u)) {
      queued.add(u);
      queue.push(u);
    }
  }
}

const broken = [...status].filter(([, s]) => s !== 200);

console.log(`Crawled ${status.size} URLs under ${BASE || "/"}`);

let failed = false;

if (broken.length) {
  failed = true;
  console.log(`\nBROKEN (${broken.length}):`);
  for (const [u, s] of broken.slice(0, 15)) {
    console.log(`  ${s}  ${u}`);
    console.log(`        linked from: ${[...(referrers.get(u) || ["(entry)"])].slice(0, 3).join(", ")}`);
  }
}

if (outside.size) {
  failed = true;
  console.log(`\nOUTSIDE basePath — these will 404 on a project-site deploy (${outside.size}):`);
  for (const [u, from] of [...outside].slice(0, 15)) {
    console.log(`  ${u}`);
    console.log(`        referenced by: ${[...from].slice(0, 3).join(", ")}`);
  }
}

if (!failed) {
  console.log("PASS: every link and asset resolves under basePath.");
} else {
  process.exitCode = 1;
}
