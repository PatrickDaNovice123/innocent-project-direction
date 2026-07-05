import { cannabisGuides } from "@/content/data";
import { GuideGrid, PageHero } from "@/components/PageSections";

export default function CannabisPage() {
  return (
    <>
      <PageHero eyebrow="Cannabis Guide" title="Cannabis education for ritual design." description="Learn terpenes, cannabinoids, consumption methods, and dosage language without medical claims or sales pressure." />
      <GuideGrid guides={cannabisGuides} />
    </>
  );
}
