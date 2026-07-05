import { brand, personas } from "@/content/data";
import { PageHero } from "@/components/PageSections";

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Product vision" title="A ritual platform for intentional movement and mindful cannabis education." description={brand.story} />
      <section className="section-shell grid gap-6 md:grid-cols-2">
        <article className="rounded-[2rem] bg-white/75 p-6">
          <h2 className="font-serif text-4xl text-forest">Mission</h2>
          <p className="mt-4 leading-7 text-forest/75">{brand.mission}</p>
        </article>
        <article className="rounded-[2rem] bg-white/75 p-6">
          <h2 className="font-serif text-4xl text-forest">Target customer</h2>
          <p className="mt-4 leading-7 text-forest/75">{brand.targetCustomer}</p>
        </article>
      </section>
      <section className="section-shell mt-8 grid gap-5 md:grid-cols-3">
        {personas.map((persona) => (
          <article key={persona.id} className="rounded-[2rem] border border-forest/10 bg-white/75 p-6">
            <h3 className="font-serif text-3xl text-forest">{persona.name}</h3>
            <p className="mt-3 text-sm leading-6 text-forest/70">{persona.focus}</p>
          </article>
        ))}
      </section>
    </>
  );
}
