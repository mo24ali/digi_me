import { notFound } from "next/navigation";
import { cafes, getCafe } from "@/lib/cafes";
import MenuExperience from "@/components/MenuExperience";

export const dynamicParams = false;
export function generateStaticParams() { return cafes.map(({ slug }) => ({ slug })); }

export default async function MenuPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cafe = getCafe(slug);
  if (!cafe) notFound();
  return <MenuExperience cafe={cafe} />;
}
