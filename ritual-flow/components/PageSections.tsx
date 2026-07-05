import Link from "next/link";
import { RitualCard } from "@/components/ritual/RitualCard";
import type { GuideArticle, Pairing, Product, Ritual } from "@/lib/types/ritual";

export function PageHero({ eyebrow, title, description, ctaHref, ctaLabel }: { eyebrow: string; title: string; description: string; ctaHref?: string; ctaLabel?: string }) {
  return (
    <section className="section-shell py-16 md:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-clay">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-serif text-5xl font-semibold leading-none text-forest md:text-7xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-forest/75">{description}</p>
      {ctaHref && ctaLabel && <Link className="mt-8 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream" href={ctaHref}>{ctaLabel}</Link>}
    </section>
  );
}

export function RitualGrid({ rituals }: { rituals: Ritual[] }) {
  return <div className="section-shell grid gap-6 md:grid-cols-2 xl:grid-cols-3">{rituals.map((ritual) => <RitualCard key={ritual.id} ritual={ritual} />)}</div>;
}

export function GuideGrid({ guides }: { guides: GuideArticle[] }) {
  return (
    <div className="section-shell grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {guides.map((guide) => (
        <article key={guide.slug} className="rounded-[2rem] border border-forest/10 bg-white/75 p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">{guide.category}</p>
          <h2 className="mt-2 font-serif text-3xl text-forest">{guide.title}</h2>
          <p className="mt-3 text-sm leading-6 text-forest/70">{guide.summary}</p>
          {guide.effects && <div className="mt-4 flex flex-wrap gap-2">{guide.effects.map((effect) => <span key={effect} className="rounded-full bg-sage/20 px-3 py-1 text-xs text-forest">{effect}</span>)}</div>}
        </article>
      ))}
    </div>
  );
}

export function PairingGrid({ pairings }: { pairings: Pairing[] }) {
  return (
    <div className="section-shell grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {pairings.map((pairing) => (
        <Link key={pairing.slug} href={`/pairings/${pairing.slug}`} className="rounded-[2rem] border border-forest/10 bg-white/75 p-6 transition hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">{pairing.session}</p>
          <h2 className="mt-2 font-serif text-3xl text-forest">{pairing.title}</h2>
          <p className="mt-3 text-sm leading-6 text-forest/70">{pairing.description}</p>
        </Link>
      ))}
    </div>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="section-shell grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <Link key={product.slug} href={`/shop/${product.slug}`} className="rounded-[2rem] border border-forest/10 bg-white/75 p-6 transition hover:-translate-y-1 hover:shadow-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">{product.type}</p>
          <h2 className="mt-2 font-serif text-3xl text-forest">{product.name}</h2>
          <p className="mt-3 text-sm leading-6 text-forest/70">{product.description}</p>
          <p className="mt-5 text-lg font-semibold text-forest">${product.price}</p>
        </Link>
      ))}
    </div>
  );
}
