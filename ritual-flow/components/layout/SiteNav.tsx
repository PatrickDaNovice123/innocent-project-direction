import Link from "next/link";

const groups = [
  {
    label: "Discover Your Flow",
    href: "/discover",
    links: [
      ["Cannabis Quiz", "/discover/cannabis-quiz"],
      ["Yoga Quiz", "/discover/yoga-quiz"],
      ["Personalized Ritual", "/discover/personalized-ritual"],
    ],
  },
  {
    label: "The Ritual Library",
    href: "/library",
    links: [
      ["Energize", "/library/energize"],
      ["Focus", "/library/focus"],
      ["Recover", "/library/recover"],
      ["Sleep", "/library/sleep"],
      ["Creativity", "/library/creativity"],
      ["Anxiety Relief", "/library/anxiety-relief"],
    ],
  },
  {
    label: "Cannabis Guide",
    href: "/cannabis",
    links: [
      ["Terpenes", "/cannabis/terpenes"],
      ["Cannabinoids", "/cannabis/cannabinoids"],
      ["Consumption Methods", "/cannabis/consumption-methods"],
      ["Dosage", "/cannabis/dosage"],
    ],
  },
  {
    label: "Yoga Library",
    href: "/yoga",
    links: [
      ["Beginner", "/yoga/beginner"],
      ["Intermediate", "/yoga/intermediate"],
      ["Advanced", "/yoga/advanced"],
      ["Mobility", "/yoga/mobility"],
      ["Breathwork", "/yoga/breathwork"],
      ["Meditation", "/yoga/meditation"],
    ],
  },
  {
    label: "Pairings",
    href: "/pairings",
    links: [
      ["Yoga + Cannabis Menu", "/pairings/yoga-cannabis-menu"],
      ["Evening Rituals", "/pairings/evening-rituals"],
      ["Morning Rituals", "/pairings/morning-rituals"],
      ["Creativity Sessions", "/pairings/creativity-sessions"],
      ["Recovery Sessions", "/pairings/recovery-sessions"],
    ],
  },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur">
      <div className="section-shell flex items-center justify-between py-4">
        <Link href="/" className="font-serif text-3xl font-semibold tracking-tight text-forest">
          Ritual Flow
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-forest lg:flex">
          {groups.map((group) => (
            <div key={group.href} className="group relative py-3">
              <Link href={group.href} className="hover:text-clay">
                {group.label}
              </Link>
              <div className="invisible absolute left-0 top-10 w-64 rounded-3xl border border-forest/10 bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                {group.links.map(([label, href]) => (
                  <Link key={href} href={href} className="block rounded-2xl px-4 py-2 text-forest/80 hover:bg-cream hover:text-forest">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/membership" className="hover:text-clay">Membership</Link>
          <Link href="/community" className="hover:text-clay">Community</Link>
          <Link href="/shop" className="rounded-full bg-forest px-4 py-2 text-cream hover:bg-forest/90">Shop</Link>
        </nav>
      </div>
    </header>
  );
}
