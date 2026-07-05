import { notFound } from "next/navigation";
import { getProduct } from "@/lib/content";

export async function generateStaticParams() {
  const { products } = await import("@/content/data");
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <section className="section-shell grid gap-8 py-16 md:grid-cols-[0.9fr_1.1fr]">
      <div className="grid min-h-96 place-items-center rounded-[2.5rem] bg-forest text-cream">
        <p className="font-serif text-5xl">{product.name}</p>
      </div>
      <div className="rounded-[2rem] bg-white/80 p-8 ritual-card-shadow">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">{product.type}</p>
        <h1 className="mt-3 font-serif text-6xl text-forest">{product.name}</h1>
        <p className="mt-5 text-lg leading-8 text-forest/75">{product.description}</p>
        <p className="mt-6 text-3xl font-semibold text-forest">${product.price}</p>
        <form action="/api/checkout" method="POST" className="mt-8">
          <input type="hidden" name="product" value={product.slug} />
          <button className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream" type="submit">Checkout with Stripe</button>
        </form>
      </div>
    </section>
  );
}
