import Link from "next/link";
import { brand, personas, ritualCategories, rituals } from "@/content/data";
import { RitualCard } from "@/components/ritual/RitualCard";

export default function Home() {
  const featured = rituals.filter((ritual) => ["creative-reset", "evening-exhale", "clear-channel"].includes(ritual.id));

  return (
    <>
      <section className="section-shell grid gap-10 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-clay">Sommelier-style wellness</p>
          <h1 className="mt-4 font-serif text-6xl font-semibold leading-none text-forest md:text-8xl">Yoga, breath, and botanicals in one ritual menu.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-forest/75">{brand.value}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/discover/personalized-ritual" className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream">Discover your flow</Link>
            <Link href="/library" className="rounded-full border border-forest/20 px-6 py-3 text-sm font-semibold text-forest">Browse rituals</Link>
          </div>
        </div>
        <div className="rounded-[2.5rem] border border-forest/10 bg-white/75 p-6 ritual-card-shadow">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay">Featured menu</p>
          <RitualCard ritual={featured[0]} featured />
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {personas.map((persona) => (
            <article key={persona.id} className="rounded-[2rem] border border-forest/10 bg-white/70 p-6">
              <h2 className="font-serif text-3xl text-forest">{persona.name}</h2>
              <p className="mt-3 text-sm leading-6 text-forest/70">{persona.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay">The Ritual Library</p>
            <h2 className="font-serif text-5xl text-forest">Choose a state.</h2>
          </div>
          <Link href="/library" className="text-sm font-semibold text-forest">View all</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ritualCategories.map((category) => (
            <Link key={category.slug} href={`/library/${category.slug}`} className="rounded-[2rem] bg-forest p-6 text-cream transition hover:-translate-y-1">
              <h3 className="font-serif text-3xl">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/75">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell grid gap-6 py-12 md:grid-cols-3">
        {featured.map((ritual) => <RitualCard key={ritual.id} ritual={ritual} />)}
      </section>
    </>
  );
}
