import { notFound } from "next/navigation";
import { RitualCard } from "@/components/ritual/RitualCard";
import { getRitual } from "@/lib/content";

export async function generateStaticParams() {
  const { rituals } = await import("@/content/data");
  return rituals.map((ritual) => ({ category: ritual.category, slug: ritual.id }));
}

export default async function RitualDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug } = await params;
  const ritual = getRitual(slug);
  if (!ritual) notFound();
  return <section className="section-shell py-16"><RitualCard ritual={ritual} featured /></section>;
}
