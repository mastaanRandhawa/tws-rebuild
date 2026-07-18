import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectorTemplate } from "@/components/SectorTemplate";
import { sectors } from "@/lib/site";

/* Sectors living under /sectors/. Natural Resources sits at the root and
   has its own route file. */
const nested = sectors.filter((s) => s.path.startsWith("/sectors/"));

/* URL segment is the last part of the stored path, e.g. "energy-2". */
const segmentOf = (path: string) => path.replace(/^\/sectors\//, "").replace(/\/$/, "");

export function generateStaticParams() {
  return nested.map((s) => ({ sector: segmentOf(s.path) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sector: string }>;
}): Promise<Metadata> {
  const { sector } = await params;
  const s = nested.find((x) => segmentOf(x.path) === sector);
  if (!s) return {};
  return {
    title: `${s.name} — ${s.headline}`,
    description: s.summary,
    openGraph: { title: s.name, description: s.summary },
  };
}

export default async function SectorPage({
  params,
}: {
  params: Promise<{ sector: string }>;
}) {
  const { sector } = await params;
  const s = nested.find((x) => segmentOf(x.path) === sector);
  if (!s) notFound();

  return <SectorTemplate sector={s} />;
}
