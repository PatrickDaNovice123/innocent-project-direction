import { GuideGrid, PageHero } from "@/components/PageSections";
import { getCannabisGuides } from "@/lib/content";

export default function CannabisSectionPage() {
  return (
    <>
      <PageHero eyebrow="Cannabis Guide" title="Consumption Methods" description="Onset, duration, pacing, and why method matters." />
      <GuideGrid guides={getCannabisGuides("consumption-methods")} />
    </>
  );
}
