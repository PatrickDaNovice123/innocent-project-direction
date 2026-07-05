import Link from "next/link";
import { PageHero } from "@/components/PageSections";

const cards = [
  ["Cannabis Quiz", "/discover/cannabis-quiz", "Find an educational terpene and cannabinoid direction."],
  ["Yoga Quiz", "/discover/yoga-quiz", "Match your body state to a movement library path."],
  ["Personalized Ritual", "/discover/personalized-ritual", "Use the full Interactive Yoga Menu."],
];

export default function DiscoverPage() {
  return (
    <>
      <PageHero eyebrow="Discover Your Flow" title="Start with your state, then let the ritual assemble." description="Mood, energy, pain, experience, and desired feeling become a personalized yoga, breathwork, cannabis education, playlist, and journal menu." />
      <section className="section-shell grid gap-5 md:grid-cols-3">
        {cards.map(([title, href, description]) => (
          <Link key={href} href={href} className="rounded-[2rem] bg-white/75 p-6 ritual-card-shadow">
            <h2 className="font-serif text-3xl text-forest">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-forest/70">{description}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
