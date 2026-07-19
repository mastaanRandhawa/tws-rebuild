const ORIGIN = "http://localhost:3000";
const seen = new Map();      // url -> status
const queue = ["/"];
const linkSources = new Map(); // url -> Set(pages linking to it)
const inQueue = new Set(["/"]);

function norm(href) {
  if (!href) return null;
  if (/^(mailto:|tel:|#|javascript:)/i.test(href)) return null;
  if (/^https?:\/\//i.test(href)) {
    if (!href.startsWith(ORIGIN)) return null;
    href = href.slice(ORIGIN.length) || "/";
  }
  return href.split("#")[0].split("?")[0] || "/";
}

while (queue.length) {
  const path = queue.shift();
  let res, html = "";
  try {
    res = await fetch(ORIGIN + path, { redirect: "follow" });
    html = await res.text();
  } catch (e) {
    seen.set(path, "FETCH_ERROR " + e.message);
    continue;
  }
  seen.set(path, res.status);
  if (!String(res.headers.get("content-type") || "").includes("text/html")) continue;

  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const u = norm(m[1]);
    if (!u) continue;
    if (!linkSources.has(u)) linkSources.set(u, new Set());
    linkSources.get(u).add(path);
    if (!inQueue.has(u)) { inQueue.add(u); queue.push(u); }
  }
}

const bad = [...seen.entries()].filter(([, s]) => s !== 200);
console.log(`Crawled ${seen.size} unique internal URLs from ${ORIGIN}`);
console.log(`OK: ${seen.size - bad.length}   Problems: ${bad.length}`);
if (bad.length) {
  // Exit non-zero so `check:all` actually gates on this instead of narrating.
  process.exitCode = 1;
  console.log("\n--- NON-200 ---");
  for (const [u, s] of bad) {
    console.log(`${s}  ${u}`);
    console.log(`      linked from: ${[...(linkSources.get(u) || ["(entry)"])].join(", ")}`);
  }
}
