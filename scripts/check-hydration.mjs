/**
 * Hydration check.
 *
 *   npm run check:hydration
 *
 * Runs against a **dev server**, in both motion modes, because a hydration
 * mismatch needs both conditions to surface:
 *
 *   1. Development — React only emits the mismatch warning in dev builds.
 *      A production build stays silent, so `next start` can never catch it.
 *   2. prefers-reduced-motion — a component that branches its markup on that
 *      query renders the same branch as the server in the default pass and
 *      only diverges when the preference is on.
 *
 * Every other check in this repo runs against the production build, which is
 * exactly why a real mismatch in GridField reached the browser. This script
 * boots its own dev server on a spare port so it never collides with a preview.
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";

const PORT = Number(process.env.HYDRATION_PORT ?? 3009);
const ORIGIN = `http://localhost:${PORT}`;

const PAGES = [
  "/",
  "/amplifi/",
  "/about-us-2/",
  "/case-study/",
  "/sectors/energy-2/",
  "/services/data-services/",
  "/blogs/",
  "/contact-us/",
  "/careers/",
];

/** Warnings that indicate a server/client render divergence. */
const HYDRATION_SIGNS = [
  "hydrated but some attributes",
  "hydration",
  "did not match",
  "server rendered HTML",
  "Text content does not match",
];

const isHydration = (text) =>
  HYDRATION_SIGNS.some((s) => text.toLowerCase().includes(s.toLowerCase()));

console.log(`Starting dev server on :${PORT} …`);
// `shell: true` on Windows so the .cmd shim resolves; keep stdio piped so a
// startup failure is reportable instead of silent.
const dev = spawn("npx next dev -p " + PORT, {
  stdio: ["ignore", "pipe", "pipe"],
  shell: true,
  // Detached on POSIX so the whole group can be signalled; see stop().
  detached: process.platform !== "win32",
  // Scratch build dir: a production server may be serving from .next, and two
  // Next processes writing the same directory corrupts the running one.
  env: { ...process.env, NEXT_DIST_DIR: ".next-hydration" },
});

let devLog = "";
dev.stdout.on("data", (d) => (devLog += d));
dev.stderr.on("data", (d) => (devLog += d));

/**
 * Kill the whole process tree.
 *
 * `spawn(..., { shell: true })` returns the PID of the shell wrapper, not of
 * the Next server it launches. Calling `dev.kill()` reaps only the wrapper and
 * orphans the server, which keeps holding the port — so the next run dies with
 * EADDRINUSE. Windows needs `taskkill /T`; POSIX needs a detached process group.
 */
const stop = () => {
  if (dev.exitCode !== null || dev.signalCode !== null) return;
  try {
    if (process.platform === "win32") {
      spawn("taskkill", ["/pid", String(dev.pid), "/T", "/F"], { stdio: "ignore" });
    } else {
      process.kill(-dev.pid, "SIGTERM");
    }
  } catch {}
};
process.on("exit", stop);
process.on("SIGINT", () => {
  stop();
  process.exit(130);
});

// Wait for it to answer.
const deadline = Date.now() + 90_000;
let up = false;
while (Date.now() < deadline) {
  try {
    const r = await fetch(ORIGIN + "/");
    if (r.ok) {
      up = true;
      break;
    }
  } catch {}
  await new Promise((r) => setTimeout(r, 1500));
}
if (!up) {
  stop();
  // Next refuses to run two dev servers for the same directory, so a developer
  // with `npm run dev` open would otherwise get an opaque timeout here.
  if (/Another next dev server is already running/i.test(devLog)) {
    const pid = devLog.match(/PID:\s*(\d+)/)?.[1];
    console.error(
      "A dev server is already running for this project, and Next allows only one."
    );
    console.error(
      `Stop it first${pid ? ` (PID ${pid})` : ""}, then re-run this check.`
    );
  } else {
    console.error("Dev server did not start in time. Output:");
    console.error(devLog.slice(-1200) || "(no output captured)");
  }
  process.exit(1);
}

const browser = await chromium.launch();
let failures = 0;

for (const mode of ["default", "reduce"]) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ...(mode === "reduce" ? { reducedMotion: "reduce" } : {}),
  });
  console.log(`\n--- prefers-reduced-motion: ${mode} ---`);

  for (const path of PAGES) {
    const page = await ctx.newPage();
    const hits = [];
    page.on("console", (m) => {
      const t = m.text();
      if ((m.type() === "error" || m.type() === "warning") && isHydration(t)) hits.push(t);
    });
    page.on("pageerror", (e) => {
      if (isHydration(e.message)) hits.push(e.message);
    });

    await page.goto(ORIGIN + path, { waitUntil: "networkidle", timeout: 60_000 });
    await page.waitForTimeout(1200);

    if (hits.length) {
      failures += hits.length;
      console.log(`  MISMATCH  ${path}`);
      console.log(`      ${hits[0].split("\n")[0].slice(0, 160)}`);
    } else {
      console.log(`  clean     ${path}`);
    }
    await page.close();
  }
  await ctx.close();
}

await browser.close();
stop();

if (failures) {
  console.log(`\n${failures} hydration mismatch(es). Markup must not branch on a client-only value during the first render.`);
  process.exitCode = 1;
} else {
  console.log("\nNo hydration mismatches in either motion mode.");
}
