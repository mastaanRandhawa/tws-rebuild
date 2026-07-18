/**
 * Legacy URL redirects, shared by next.config.ts and the static shim emitter.
 *
 * On a Node host these are served as real 308s by Next's `redirects()`.
 * GitHub Pages is static-only and cannot issue them, so `emit-redirects.mjs`
 * writes meta-refresh HTML at the same paths after export. Both read this
 * list so the two can never drift.
 */
export const legacyRedirects = [
  {
    from: "/about",
    to: "/about-us-2/",
    why: "Convenience alias; /about-us-2/ stays canonical to preserve rankings.",
  },
  {
    from: "/elementor-6479",
    to: "/blogs/osdu-adoption-ai-ready-data-foundation-for-energy/",
    why: "Legacy Elementor permalink for the OSDU article.",
  },
  {
    from: "/sectors/energy",
    to: "/sectors/energy-2/",
    why: "Old sector slug without the WordPress disambiguation suffix.",
  },
];
