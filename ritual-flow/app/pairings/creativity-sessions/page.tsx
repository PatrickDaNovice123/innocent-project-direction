import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getPairing, getRitual } from "@/lib/content";

export default function PairingDetailPage() {
  const pairing = getPairing("creativity-sessions");
  if (!pairing) notFound();
  const pairingRituals = pairing.ritualIds.map((id) => getRitual(id)).filter((ritual) => ritual !== undefined);
  return (
    <>
      <PageHero eyebrow="Pairings" title="Creativity Sessions" description="Hip, spine, and breath practices for ideation and making." />
      <RitualGrid rituals={pairingRituals} />
    </>
  );
}
