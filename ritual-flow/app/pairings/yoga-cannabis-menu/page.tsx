import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getPairing, getRitual } from "@/lib/content";

export default function PairingDetailPage() {
  const pairing = getPairing("yoga-cannabis-menu");
  if (!pairing) notFound();
  const pairingRituals = pairing.ritualIds.map((id) => getRitual(id)).filter((ritual) => ritual !== undefined);
  return (
    <>
      <PageHero eyebrow="Pairings" title="Yoga + Cannabis Menu" description="The signature sommelier menu for complete ritual design." />
      <RitualGrid rituals={pairingRituals} />
    </>
  );
}
