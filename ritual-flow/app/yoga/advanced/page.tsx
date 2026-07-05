import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Advanced" description="Expressive practices for experienced movers." />
      <GuideGrid guides={getYogaGuides("advanced")} />
    </>
  );
}
