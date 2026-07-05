import { GuideGrid, PageHero } from "@/components/PageSections";
import { getYogaGuides } from "@/lib/content";

export default function YogaSectionPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Meditation" description="Grounding, sleep, and compassion practices." />
      <GuideGrid guides={getYogaGuides("meditation")} />
    </>
  );
}
