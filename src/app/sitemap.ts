import type { MetadataRoute } from "next";
import { site, products, services, sectors, caseStudies } from "@/lib/site";
import { getPosts } from "@/lib/content";

/* Required by `output: export` — these are generated once at build time. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (p: string) => `${site.url}${p}`;

  const statics = [
    "/",
    "/about-us-2/",
    "/careers/",
    "/security-practices/",
    "/alliances/",
    "/blogs/",
    "/case-study/",
    "/media/",
    "/contact-us/",
    "/terms-of-service/",
    "/privacy-policy/",
    "/cookies/",
  ];

  return [
    ...statics.map((p) => ({
      url: url(p),
      lastModified: now,
      priority: p === "/" ? 1 : 0.7,
    })),
    ...products.map((p) => ({ url: url(`/${p.slug}/`), lastModified: now, priority: 0.9 })),
    ...services.map((s) => ({ url: url(s.path), lastModified: now, priority: 0.8 })),
    ...sectors.map((s) => ({ url: url(s.path), lastModified: now, priority: 0.8 })),
    ...caseStudies.map((c) => ({
      url: url(`/case-study/${c.slug}/`),
      lastModified: now,
      priority: 0.6,
    })),
    ...getPosts().map((p) => ({
      url: url(`/blogs/${p.slug}/`),
      lastModified: new Date(p.date),
      priority: 0.6,
    })),
  ];
}
