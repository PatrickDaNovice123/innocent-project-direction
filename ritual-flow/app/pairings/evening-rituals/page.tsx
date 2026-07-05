import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getPairing, getRitual } from "@/lib/content";

export default function PairingDetailPage() {
  const pairing = getPairing("evening-rituals");
  if (!pairing) notFound();
  const pairingRituals = pairing.ritualIds.map((id) => getRitual(id)).filter((ritual) => ritual !== undefined);
  return (
    <>
      <PageHero eyebrow="Pairings" title="Evening Rituals" description="Wind-down menus for lower light, longer exhales, and sleep preparation." />
      <RitualGrid rituals={pairingRituals} />
    </>
  );
}
