import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-forest/10 bg-forest text-cream">
      <div className="section-shell grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">Ritual Flow</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-cream/75">
            Educational cannabis and yoga content for adults. Ritual Flow does not provide medical advice, sell cannabis, or guarantee outcomes.
          </p>
        </div>
        <div className="grid gap-2 text-sm text-cream/75">
          <Link href="/discover/personalized-ritual">Personalized Ritual</Link>
          <Link href="/library">Ritual Library</Link>
          <Link href="/cannabis">Cannabis Guide</Link>
          <Link href="/yoga">Yoga Library</Link>
        </div>
        <div className="text-sm leading-6 text-cream/75">
          Cannabis laws vary by location. Use only where legal and if you are of legal age. Start low, go slow, and consult a qualified professional for health concerns.
        </div>
      </div>
    </footer>
  );
}
