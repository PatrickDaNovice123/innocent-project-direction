import { yogaGuides } from "@/content/data";
import { GuideGrid, PageHero } from "@/components/PageSections";

export default function YogaPage() {
  return (
    <>
      <PageHero eyebrow="Yoga Library" title="Movement menus for every state." description="Beginner, intermediate, advanced, mobility, breathwork, and meditation resources for ritual building." />
      <GuideGrid guides={yogaGuides} />
    </>
  );
}
