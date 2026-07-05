import { GuideGrid, PageHero } from "@/components/PageSections";
import { getCannabisGuides } from "@/lib/content";

export default function CannabisSectionPage() {
  return (
    <>
      <PageHero eyebrow="Cannabis Guide" title="Dosage" description="Start-low-go-slow education for mindful adults." />
      <GuideGrid guides={getCannabisGuides("dosage")} />
    </>
  );
}
