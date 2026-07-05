import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getPairing, getRitual } from "@/lib/content";

export default function PairingDetailPage() {
  const pairing = getPairing("morning-rituals");
  if (!pairing) notFound();
  const pairingRituals = pairing.ritualIds.map((id) => getRitual(id)).filter((ritual) => ritual !== undefined);
  return (
    <>
      <PageHero eyebrow="Pairings" title="Morning Rituals" description="Low-pressure starts for bright energy and clear intention." />
      <RitualGrid rituals={pairingRituals} />
    </>
  );
}
