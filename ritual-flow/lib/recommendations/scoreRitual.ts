import type { Ritual, UserProfile } from "@/lib/types/ritual";

function energyScore(profileEnergy: number, ritual: Ritual) {
  const [min, max] = ritual.tags.energyRange;
  if (profileEnergy >= min && profileEnergy <= max) return 2;
  const distance = Math.min(Math.abs(profileEnergy - min), Math.abs(profileEnergy - max));
  return Math.max(0, 2 - distance);
}

export function scoreRituals(profile: UserProfile, rituals: Ritual[]) {
  const eligible = rituals.filter((ritual) => {
    const matchesExperience = ritual.tags.experience.includes(profile.experience);
    const matchesPain = profile.pain > 2 ? ritual.tags.painFriendly : true;
    return matchesExperience && matchesPain;
  });

  return eligible
    .map((ritual) => {
      const score =
        (ritual.tags.moods.includes(profile.mood) ? 3 : 0) +
        (ritual.tags.feelings.includes(profile.desiredFeeling) ? 3 : 0) +
        energyScore(profile.energy, ritual) +
        (profile.desiredFeeling === "energized" && ritual.category === "energize" ? 1 : 0) +
        (profile.desiredFeeling === "inspired" && ritual.category === "creativity" ? 1 : 0) +
        (profile.desiredFeeling === "relaxed" && ritual.category === "sleep" ? 1 : 0) +
        (profile.desiredFeeling === "grounded" && ritual.category === "anxiety-relief" ? 1 : 0);

      return { ritual, score };
    })
    .sort((a, b) => b.score - a.score);
}

export function recommendRitual(profile: UserProfile, rituals: Ritual[]) {
  const scored = scoreRituals(profile, rituals);
  return {
    top: scored[0]?.ritual ?? rituals[0],
    alternates: scored.slice(1, 3).map((result) => result.ritual),
  };
}
