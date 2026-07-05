export type RitualCategory =
  | "energize"
  | "focus"
  | "recover"
  | "sleep"
  | "creativity"
  | "anxiety-relief";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type UserProfile = {
  mood: string;
  energy: number;
  pain: number;
  experience: ExperienceLevel;
  desiredFeeling: string;
};

export type Ritual = {
  id: string;
  title: string;
  goal: string;
  category: RitualCategory;
  yogaPoses: string[];
  breathwork: string;
  cannabisProfile: string;
  terpenes: string[];
  playlistUrl: string;
  durationMinutes: number;
  journalPrompt: string;
  premium?: boolean;
  tags: {
    moods: string[];
    energyRange: [number, number];
    painFriendly: boolean;
    experience: ExperienceLevel[];
    feelings: string[];
    category: RitualCategory;
  };
};

export type GuideArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string;
  effects?: string[];
  relatedRituals?: string[];
};

export type Pairing = {
  slug: string;
  title: string;
  session: string;
  description: string;
  ritualIds: string[];
};

export type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  type: "physical" | "digital";
  stripePriceEnv: string;
};

export type QuizOption = {
  label: string;
  value: string;
  persona: string;
};

export type Quiz = {
  slug: string;
  title: string;
  description: string;
  questions: Array<{
    prompt: string;
    options: QuizOption[];
  }>;
};
