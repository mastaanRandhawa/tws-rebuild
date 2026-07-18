import path from "node:path";
import type { NextConfig } from "next";
import { legacyRedirects } from "./scripts/redirects.mjs";

/**
 * Two deploy targets:
 *
 *   GitHub Pages  — static export. No Node server, so no image optimizer and
 *                   no server-side redirects. Set DEPLOY_TARGET=pages.
 *   Node / Vercel — the default. Full Next behaviour.
 *
 * BASE_PATH is the repo name for a GitHub Pages *project* site
 * (user.github.io/<repo>). Leave empty for a user site or custom domain.
 */
const isPages = process.env.DEPLOY_TARGET === "pages";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  /* A lockfile in the user's home directory otherwise wins root inference. */
  turbopack: { root: path.join(__dirname) },

  /* The legacy site used trailing slashes throughout. Keeping them avoids a
     redirect hop on every inbound link and preserves existing SEO — and on a
     static host it makes every route export as <route>/index.html. */
  trailingSlash: true,

  ...(isPages
    ? {
        output: "export" as const,
        basePath: basePath || undefined,
        /* No optimizer without a server. Assets are SVG, so this costs little. */
        images: { unoptimized: true },
      }
    : {
        /* `redirects()` is unsupported under `output: export`; on Pages the
           same list is emitted as meta-refresh HTML instead. */
        async redirects() {
          return legacyRedirects.map((r) => ({
            source: r.from,
            destination: r.to,
            permanent: true,
          }));
        },
      }),
};

export default nextConfig;
