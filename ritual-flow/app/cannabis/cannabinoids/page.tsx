import { GuideGrid, PageHero } from "@/components/PageSections";
import { getCannabisGuides } from "@/lib/content";

export default function CannabisSectionPage() {
  return (
    <>
      <PageHero eyebrow="Cannabis Guide" title="Cannabinoids" description="THC, CBD, and minor cannabinoids explained in plain language." />
      <GuideGrid guides={getCannabisGuides("cannabinoids")} />
    </>
  );
}
