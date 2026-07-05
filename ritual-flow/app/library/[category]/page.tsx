import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getCategory, getRitualsByCategory } from "@/lib/content";

export async function generateStaticParams() {
  const { ritualCategories } = await import("@/content/data");
  return ritualCategories.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const meta = getCategory(category);
  if (!meta) notFound();
  const categoryRituals = getRitualsByCategory(category);
  return (
    <>
      <PageHero eyebrow="Ritual Library" title={meta.name} description={meta.description} ctaHref="/discover/personalized-ritual" ctaLabel="Use the Yoga Menu" />
      <RitualGrid rituals={categoryRituals} />
    </>
  );
}
