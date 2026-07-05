import { ritualCategories, rituals } from "@/content/data";
import { PageHero, RitualGrid } from "@/components/PageSections";

export default function LibraryPage() {
  return (
    <>
      <PageHero eyebrow="The Ritual Library" title="Rituals by state, not by strain." description="Browse energizing, focusing, recovering, sleeping, creative, and anxiety relief menus." ctaHref="/discover/personalized-ritual" ctaLabel="Find my ritual" />
      <section className="section-shell mb-8 flex flex-wrap gap-2">
        {ritualCategories.map((category) => <a key={category.slug} href={`/library/${category.slug}`} className="rounded-full border border-forest/20 px-4 py-2 text-sm text-forest">{category.name}</a>)}
      </section>
      <RitualGrid rituals={rituals} />
    </>
  );
}
