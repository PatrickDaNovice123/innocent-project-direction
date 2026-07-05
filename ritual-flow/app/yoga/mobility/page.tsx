import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Mobility" description="Joint-friendly movement for hips, spine, shoulders, and desk bodies." />
      <GuideGrid guides={getYogaGuides("mobility")} />
    </>
  );
}
