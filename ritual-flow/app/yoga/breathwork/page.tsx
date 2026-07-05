import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Breathwork" description="Simple breathing practices matched to ritual outcomes." />
      <GuideGrid guides={getYogaGuides("breathwork")} />
    </>
  );
}
