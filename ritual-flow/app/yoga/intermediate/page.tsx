import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Intermediate" description="Breath-led flows with more transitions and heat." />
      <GuideGrid guides={getYogaGuides("intermediate")} />
    </>
  );
}
