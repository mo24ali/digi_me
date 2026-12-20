import { notFound } from "next/navigation";
import { cafes, getCafe } from "@/lib/cafes";
import ReviewExperience from "@/components/ReviewExperience";

export const dynamicParams = false;
export function generateStaticParams() { return cafes.map(({ slug }) => ({ slug })); }

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cafe = getCafe(slug);
  if (!cafe) notFound();
  return <ReviewExperience cafe={cafe}/>;
}
