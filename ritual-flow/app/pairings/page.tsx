import { pairings } from "@/content/data";
import { PageHero, PairingGrid } from "@/components/PageSections";

export default function PairingsPage() {
  return (
    <>
      <PageHero eyebrow="Pairings" title="Curated sessions for morning, evening, creativity, and recovery." description="Each pairing collects rituals into a larger practice menu with movement, breath, terpene education, and reflection." />
      <PairingGrid pairings={pairings} />
    </>
  );
}
