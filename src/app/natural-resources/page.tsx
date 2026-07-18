import type { Metadata } from "next";
import { SectorTemplate } from "@/components/SectorTemplate";
import { sectors } from "@/lib/site";

const sector = sectors.find((s) => s.slug === "natural-resources")!;

export const metadata: Metadata = {
  title: `${sector.name} — ${sector.headline}`,
  description: sector.summary,
  openGraph: { title: sector.name, description: sector.summary },
};

export default function NaturalResourcesPage() {
  return <SectorTemplate sector={sector} />;
}
