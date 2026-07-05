import Link from "next/link";
import type { Ritual } from "@/lib/types/ritual";

export function RitualCard({ ritual, featured = false }: { ritual: Ritual; featured?: boolean }) {
  return (
    <article className={`rounded-[2rem] border border-forest/10 bg-white/80 p-6 ritual-card-shadow ${featured ? "md:p-8" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-clay">{ritual.category.replace("-", " ")}</p>
          <h3 className="mt-2 font-serif text-3xl font-semibold text-forest">{ritual.title}</h3>
          <p className="mt-2 text-sm text-forest/70">Goal: {ritual.goal}</p>
        </div>
        <span className="rounded-full bg-gold/20 px-3 py-1 text-sm font-semibold text-forest">{ritual.durationMinutes} min</span>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest/50">Yoga flow</p>
          <ol className="mt-2 space-y-1 text-sm text-forest/75">
            {ritual.yogaPoses.map((pose) => <li key={pose}>{pose}</li>)}
          </ol>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest/50">Cannabis profile</p>
          <p className="mt-2 text-sm leading-6 text-forest/75">{ritual.cannabisProfile}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {ritual.terpenes.map((terpene) => (
              <Link key={terpene} href="/cannabis/terpenes" className="rounded-full bg-sage/20 px-3 py-1 text-xs font-semibold text-forest">
                {terpene}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-3xl bg-cream p-4 text-sm leading-6 text-forest/75">
        <strong className="text-forest">Breathwork:</strong> {ritual.breathwork}
        <br />
        <strong className="text-forest">Journal prompt:</strong> {ritual.journalPrompt}
      </div>
      {ritual.premium && <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-clay">Premium ritual</p>}
    </article>
  );
}
