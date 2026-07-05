import { products } from "@/content/data";
import { PageHero, ProductGrid } from "@/components/PageSections";

export default function ShopPage() {
  return (
    <>
      <PageHero eyebrow="Shop" title="Tools for repeatable rituals." description="Journals, audio packs, menu decks, and digital bundles connected to Stripe checkout via environment variables." />
      <ProductGrid products={products} />
    </>
  );
}
