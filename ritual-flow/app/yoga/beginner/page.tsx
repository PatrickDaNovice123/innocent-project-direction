import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Beginner" description="Accessible foundations, props, and permission to rest." />
      <GuideGrid guides={getYogaGuides("beginner")} />
    </>
  );
}
