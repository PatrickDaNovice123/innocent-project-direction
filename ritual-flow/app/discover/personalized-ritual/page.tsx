import { YogaMenuWizard } from "@/components/ritual/YogaMenuWizard";
import { PageHero } from "@/components/PageSections";

export default function PersonalizedRitualPage() {
  return (
    <>
      <PageHero eyebrow="Interactive Yoga Menu" title="A sommelier menu for movement, breath, and botanicals." description="Select your mood, energy, pain level, experience, and desired feeling. The menu recommends a complete ritual card." />
      <section className="section-shell">
        <YogaMenuWizard />
      </section>
    </>
  );
}
