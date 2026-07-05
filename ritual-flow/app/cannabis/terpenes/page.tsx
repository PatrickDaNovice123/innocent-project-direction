import { GuideGrid, PageHero } from "@/components/PageSections";
import { getCannabisGuides } from "@/lib/content";

export default function CannabisSectionPage() {
  return (
    <>
      <PageHero eyebrow="Cannabis Guide" title="Terpenes" description="Aroma compounds used as educational signals for ritual tone." />
      <GuideGrid guides={getCannabisGuides("terpenes")} />
    </>
  );
}
