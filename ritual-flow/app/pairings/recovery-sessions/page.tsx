import { notFound } from "next/navigation";
import { PageHero, RitualGrid } from "@/components/PageSections";
import { getPairing, getRitual } from "@/lib/content";

export default function PairingDetailPage() {
  const pairing = getPairing("recovery-sessions");
  if (!pairing) notFound();
  const pairingRituals = pairing.ritualIds.map((id) => getRitual(id)).filter((ritual) => ritual !== undefined);
  return (
    <>
      <PageHero eyebrow="Pairings" title="Recovery Sessions" description="Body-first sessions for post-training or tender days." />
      <RitualGrid rituals={pairingRituals} />
    </>
  );
}
