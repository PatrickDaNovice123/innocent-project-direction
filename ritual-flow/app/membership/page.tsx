import { membershipTiers } from "@/content/data";
import { PageHero } from "@/components/PageSections";

export default function MembershipPage() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Save rituals, unlock premium menus, and join the community." description="Supabase auth and Stripe billing are wired through environment variables so the experience can move from static preview to production membership." />
      <section className="section-shell grid gap-5 md:grid-cols-3">
        {membershipTiers.map((tier) => (
          <article key={tier.name} className="rounded-[2rem] border border-forest/10 bg-white/80 p-6 ritual-card-shadow">
            <h2 className="font-serif text-4xl text-forest">{tier.name}</h2>
            <p className="mt-2 text-2xl font-semibold text-clay">{tier.price}</p>
            <ul className="mt-5 space-y-2 text-sm leading-6 text-forest/75">
              {tier.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <form action="/api/checkout" method="POST" className="mt-6">
              <input type="hidden" name="tier" value={tier.name.toLowerCase()} />
              <button className="w-full rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream" type="submit">
                {tier.name === "Free" ? "Create free account" : "Start membership"}
              </button>
            </form>
          </article>
        ))}
      </section>
      <section className="section-shell mt-8 rounded-[2rem] bg-forest p-6 text-cream">
        <p className="text-sm leading-6 text-cream/80">Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enable auth. Set STRIPE_SECRET_KEY and tier price IDs to enable checkout sessions.</p>
      </section>
    </>
  );
}
