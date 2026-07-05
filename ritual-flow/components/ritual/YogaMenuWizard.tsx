"use client";

import { useMemo, useState } from "react";
import { rituals } from "@/content/data";
import { recommendRitual } from "@/lib/recommendations/scoreRitual";
import type { ExperienceLevel, UserProfile } from "@/lib/types/ritual";
import { RitualCard } from "@/components/ritual/RitualCard";
import { Chip } from "@/components/ui/Chip";

const moods = ["calm", "restless", "creative", "anxious", "heavy"];
const feelings = ["focused", "relaxed", "inspired", "grounded", "energized"];
const experiences: ExperienceLevel[] = ["beginner", "intermediate", "advanced"];

export function YogaMenuWizard() {
  const [profile, setProfile] = useState<UserProfile>({
    mood: "creative",
    energy: 3,
    pain: 1,
    experience: "beginner",
    desiredFeeling: "inspired",
  });

  const recommendation = useMemo(() => recommendRitual(profile, rituals), [profile]);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <section className="rounded-[2rem] border border-forest/10 bg-white/80 p-6 ritual-card-shadow">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-clay">Interactive Yoga Menu</p>
        <h2 className="mt-3 font-serif text-4xl text-forest">Tell us the state you are in.</h2>
        <div className="mt-8 space-y-7">
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-forest">Mood</legend>
            <div className="flex flex-wrap gap-2">
              {moods.map((mood) => <Chip key={mood} active={profile.mood === mood} onClick={() => setProfile({ ...profile, mood })}>{mood}</Chip>)}
            </div>
          </fieldset>
          <label className="block text-sm font-semibold text-forest">
            Energy level: {profile.energy}
            <input className="mt-3 w-full accent-forest" type="range" min="1" max="5" value={profile.energy} onChange={(event) => setProfile({ ...profile, energy: Number(event.target.value) })} />
          </label>
          <label className="block text-sm font-semibold text-forest">
            Pain level: {profile.pain}
            <input className="mt-3 w-full accent-forest" type="range" min="0" max="5" value={profile.pain} onChange={(event) => setProfile({ ...profile, pain: Number(event.target.value) })} />
          </label>
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-forest">Experience</legend>
            <div className="flex flex-wrap gap-2">
              {experiences.map((experience) => <Chip key={experience} active={profile.experience === experience} onClick={() => setProfile({ ...profile, experience })}>{experience}</Chip>)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-forest">Desired feeling</legend>
            <div className="flex flex-wrap gap-2">
              {feelings.map((desiredFeeling) => <Chip key={desiredFeeling} active={profile.desiredFeeling === desiredFeeling} onClick={() => setProfile({ ...profile, desiredFeeling })}>{desiredFeeling}</Chip>)}
            </div>
          </fieldset>
        </div>
      </section>
      <section>
        <RitualCard ritual={recommendation.top} featured />
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {recommendation.alternates.map((ritual) => (
            <div key={ritual.id} className="rounded-3xl border border-forest/10 bg-white/60 p-5">
              <p className="font-serif text-2xl text-forest">{ritual.title}</p>
              <p className="mt-2 text-sm text-forest/70">{ritual.goal} - {ritual.durationMinutes} min</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
