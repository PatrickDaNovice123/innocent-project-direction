import type { GuideArticle, Pairing, Product, Quiz, Ritual } from "@/lib/types/ritual";

export const brand = {
  name: "Ritual Flow",
  mission: "Bridge intentional movement and mindful cannabis education through personalized wellness rituals.",
  story: "A sommelier-style wellness platform pairing yoga, breathwork, terpenes, playlists, and journal prompts.",
  targetCustomer: "Wellness-curious adults 25-45 who want cannabis and yoga to feel intentional, informed, and repeatable.",
  value: "Personalized ritual menus that unite movement, breath, botanicals, music, and reflection in one experience.",
};

export const personas = [
  { id: "recoverer", name: "The Recoverer", focus: "Pain, sleep, and nervous system repair", categories: ["recover", "sleep"] },
  { id: "creator", name: "The Creator", focus: "Focus, ideas, and expressive flow", categories: ["creativity", "focus"] },
  { id: "grounded", name: "The Grounded", focus: "Anxiety relief, presence, and evening rituals", categories: ["anxiety-relief", "sleep"] },
];

export const ritualCategories = [
  {
    "slug": "energize",
    "name": "Energize",
    "description": "Lift your body, brighten your breath, and start with momentum."
  },
  {
    "slug": "focus",
    "name": "Focus",
    "description": "Quiet the noise and settle into one clear line of attention."
  },
  {
    "slug": "recover",
    "name": "Recover",
    "description": "Support tired muscles, tender joints, and nervous system repair."
  },
  {
    "slug": "sleep",
    "name": "Sleep",
    "description": "Prepare the body for rest with grounded breath and slow movement."
  },
  {
    "slug": "creativity",
    "name": "Creativity",
    "description": "Open the hips, spine, and imagination for fresh ideas."
  },
  {
    "slug": "anxiety-relief",
    "name": "Anxiety Relief",
    "description": "Create steadiness through accessible breath and low-pressure movement."
  }
] as const;

export const rituals: Ritual[] = [
  {
    "id": "morning-spark",
    "title": "Morning Spark",
    "goal": "Wake the body gently",
    "category": "energize",
    "yogaPoses": [
      "Sun Breaths",
      "Chair Pose",
      "Crescent Lunge",
      "Standing Twist"
    ],
    "breathwork": "Three-Part Breath",
    "cannabisProfile": "Uplifting, low-dose profile with citrus-forward terpenes",
    "terpenes": [
      "Limonene",
      "Pinene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 18,
    "journalPrompt": "What would make today feel alive?",
    "premium": false,
    "tags": {
      "moods": [
        "calm",
        "heavy"
      ],
      "energyRange": [
        3,
        5
      ],
      "painFriendly": false,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "energized",
        "inspired"
      ],
      "category": "energize"
    }
  },
  {
    "id": "bright-start",
    "title": "Bright Start",
    "goal": "Move from fog to momentum",
    "category": "energize",
    "yogaPoses": [
      "Cat-Cow",
      "Down Dog",
      "Low Lunge",
      "Half Split"
    ],
    "breathwork": "Bellows Breath",
    "cannabisProfile": "Sativa-leaning profile with clear, bright aromatics",
    "terpenes": [
      "Terpinolene",
      "Limonene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 22,
    "journalPrompt": "Name one small action that creates momentum.",
    "premium": false,
    "tags": {
      "moods": [
        "calm",
        "heavy"
      ],
      "energyRange": [
        3,
        5
      ],
      "painFriendly": false,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "energized",
        "inspired"
      ],
      "category": "energize"
    }
  },
  {
    "id": "solar-flow",
    "title": "Solar Flow",
    "goal": "Build warmth without strain",
    "category": "energize",
    "yogaPoses": [
      "Sun Salutation A",
      "Warrior II",
      "Triangle",
      "Wide Fold"
    ],
    "breathwork": "Victorious Breath",
    "cannabisProfile": "Balanced hybrid profile for light body energy",
    "terpenes": [
      "Pinene",
      "Caryophyllene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 30,
    "journalPrompt": "Where does confidence live in your body?",
    "premium": false,
    "tags": {
      "moods": [
        "calm",
        "heavy"
      ],
      "energyRange": [
        3,
        5
      ],
      "painFriendly": false,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "energized",
        "inspired"
      ],
      "category": "energize"
    }
  },
  {
    "id": "quick-rise",
    "title": "Quick Rise",
    "goal": "Reset energy between tasks",
    "category": "energize",
    "yogaPoses": [
      "Mountain Pose",
      "Forward Fold",
      "Plank",
      "Sphinx"
    ],
    "breathwork": "Energizing Breath Count",
    "cannabisProfile": "Low-dose daytime profile with clean focus",
    "terpenes": [
      "Limonene",
      "Humulene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 12,
    "journalPrompt": "What deserves your first yes today?",
    "premium": true,
    "tags": {
      "moods": [
        "calm",
        "heavy"
      ],
      "energyRange": [
        3,
        5
      ],
      "painFriendly": false,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "energized",
        "inspired"
      ],
      "category": "energize"
    }
  },
  {
    "id": "clear-channel",
    "title": "Clear Channel",
    "goal": "Find one steady point",
    "category": "focus",
    "yogaPoses": [
      "Easy Seat",
      "Neck Rolls",
      "Thread the Needle",
      "Seated Twist"
    ],
    "breathwork": "Box Breathing",
    "cannabisProfile": "Focus-friendly profile with pine and pepper notes",
    "terpenes": [
      "Pinene",
      "Caryophyllene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 20,
    "journalPrompt": "What can wait until later?",
    "premium": false,
    "tags": {
      "moods": [
        "restless",
        "heavy"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": false,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "focused",
        "grounded"
      ],
      "category": "focus"
    }
  },
  {
    "id": "deep-work-flow",
    "title": "Deep Work Flow",
    "goal": "Prepare for uninterrupted work",
    "category": "focus",
    "yogaPoses": [
      "Child Pose",
      "Low Lunge",
      "Half Split",
      "Eagle Arms"
    ],
    "breathwork": "Alternate Nostril Breath",
    "cannabisProfile": "Balanced hybrid profile for calm concentration",
    "terpenes": [
      "Pinene",
      "Linalool"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 28,
    "journalPrompt": "What is the single outcome for this session?",
    "premium": false,
    "tags": {
      "moods": [
        "restless",
        "heavy"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": false,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "focused",
        "grounded"
      ],
      "category": "focus"
    }
  },
  {
    "id": "steady-lens",
    "title": "Steady Lens",
    "goal": "Reduce scattered attention",
    "category": "focus",
    "yogaPoses": [
      "Cat-Cow",
      "Tabletop Balance",
      "Puppy Pose",
      "Supine Twist"
    ],
    "breathwork": "Four-Seven-Eight Breath",
    "cannabisProfile": "Low-THC or CBD-forward profile for steadiness",
    "terpenes": [
      "Linalool",
      "Myrcene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 24,
    "journalPrompt": "What distraction is asking for compassion?",
    "premium": false,
    "tags": {
      "moods": [
        "restless",
        "heavy"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": false,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "focused",
        "grounded"
      ],
      "category": "focus"
    }
  },
  {
    "id": "one-thing",
    "title": "One Thing",
    "goal": "Return to essentials",
    "category": "focus",
    "yogaPoses": [
      "Mountain Pose",
      "Chair Pose",
      "Warrior I",
      "Tree Pose"
    ],
    "breathwork": "Equal Breathing",
    "cannabisProfile": "Clear-headed profile with gentle uplifting notes",
    "terpenes": [
      "Pinene",
      "Limonene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 16,
    "journalPrompt": "What one thing matters most now?",
    "premium": true,
    "tags": {
      "moods": [
        "restless",
        "heavy"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": false,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "focused",
        "grounded"
      ],
      "category": "focus"
    }
  },
  {
    "id": "soft-landing",
    "title": "Soft Landing",
    "goal": "Ease sore muscles",
    "category": "recover",
    "yogaPoses": [
      "Supported Child Pose",
      "Low Lunge",
      "Reclined Pigeon",
      "Legs Up the Wall"
    ],
    "breathwork": "Coherent Breathing",
    "cannabisProfile": "CBD-forward or balanced profile for body ease",
    "terpenes": [
      "Myrcene",
      "Caryophyllene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 35,
    "journalPrompt": "What part of you is asking for recovery?",
    "premium": false,
    "tags": {
      "moods": [
        "heavy",
        "calm"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "recover"
    }
  },
  {
    "id": "hips-and-hamstrings",
    "title": "Hips and Hamstrings",
    "goal": "Create space after training",
    "category": "recover",
    "yogaPoses": [
      "Half Split",
      "Lizard",
      "Pigeon",
      "Supine Hamstring Stretch"
    ],
    "breathwork": "Extended Exhale Breath",
    "cannabisProfile": "Body-focused hybrid profile for post-movement care",
    "terpenes": [
      "Myrcene",
      "Linalool"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 32,
    "journalPrompt": "What effort are you ready to release?",
    "premium": false,
    "tags": {
      "moods": [
        "heavy",
        "calm"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "recover"
    }
  },
  {
    "id": "neck-shoulder-reset",
    "title": "Neck Shoulder Reset",
    "goal": "Unwind desk tension",
    "category": "recover",
    "yogaPoses": [
      "Neck Rolls",
      "Eagle Arms",
      "Thread the Needle",
      "Supported Fish"
    ],
    "breathwork": "Sighing Breath",
    "cannabisProfile": "Balanced profile with anti-tension terpene notes",
    "terpenes": [
      "Caryophyllene",
      "Linalool"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 21,
    "journalPrompt": "Where are you carrying more than necessary?",
    "premium": false,
    "tags": {
      "moods": [
        "heavy",
        "calm"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "recover"
    }
  },
  {
    "id": "afterglow-recovery",
    "title": "Afterglow Recovery",
    "goal": "Integrate exertion and rest",
    "category": "recover",
    "yogaPoses": [
      "Constructive Rest",
      "Supine Twist",
      "Happy Baby",
      "Savasana"
    ],
    "breathwork": "Body Scan Breath",
    "cannabisProfile": "Low-dose body profile for gentle recovery",
    "terpenes": [
      "Myrcene",
      "Humulene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 26,
    "journalPrompt": "What did your body do well today?",
    "premium": true,
    "tags": {
      "moods": [
        "heavy",
        "calm"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "recover"
    }
  },
  {
    "id": "evening-exhale",
    "title": "Evening Exhale",
    "goal": "Signal the body to rest",
    "category": "sleep",
    "yogaPoses": [
      "Child Pose",
      "Forward Fold",
      "Reclined Bound Angle",
      "Legs Up the Wall"
    ],
    "breathwork": "Four-Seven-Eight Breath",
    "cannabisProfile": "Sleep-oriented profile with grounding terpene notes",
    "terpenes": [
      "Myrcene",
      "Linalool"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 30,
    "journalPrompt": "What can be completed by being set down?",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "heavy"
      ],
      "energyRange": [
        1,
        2
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "sleep"
    }
  },
  {
    "id": "moon-melt",
    "title": "Moon Melt",
    "goal": "Move slowly toward bed",
    "category": "sleep",
    "yogaPoses": [
      "Cat-Cow",
      "Puppy Pose",
      "Supported Bridge",
      "Supine Twist"
    ],
    "breathwork": "Left Nostril Breathing",
    "cannabisProfile": "Indica-leaning or CBD-forward profile for evening ease",
    "terpenes": [
      "Myrcene",
      "Nerolidol"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 35,
    "journalPrompt": "What did today teach you?",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "heavy"
      ],
      "energyRange": [
        1,
        2
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "sleep"
    }
  },
  {
    "id": "nervous-system-tuck-in",
    "title": "Nervous System Tuck In",
    "goal": "Downshift gently",
    "category": "sleep",
    "yogaPoses": [
      "Constructive Rest",
      "Knees to Chest",
      "Reclined Pigeon",
      "Savasana"
    ],
    "breathwork": "Coherent Breathing",
    "cannabisProfile": "Low-dose calming profile with floral aromatics",
    "terpenes": [
      "Linalool",
      "Bisabolol"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 25,
    "journalPrompt": "What does safety feel like tonight?",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "heavy"
      ],
      "energyRange": [
        1,
        2
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "sleep"
    }
  },
  {
    "id": "lights-low",
    "title": "Lights Low",
    "goal": "Close the day softly",
    "category": "sleep",
    "yogaPoses": [
      "Seated Forward Fold",
      "Butterfly",
      "Supported Twist",
      "Yoga Nidra Rest"
    ],
    "breathwork": "Counting Back Breath",
    "cannabisProfile": "Very low-dose evening profile; avoid stimulating terpenes",
    "terpenes": [
      "Linalool",
      "Myrcene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 40,
    "journalPrompt": "What are you grateful to leave unfinished?",
    "premium": true,
    "tags": {
      "moods": [
        "anxious",
        "heavy"
      ],
      "energyRange": [
        1,
        2
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "relaxed",
        "grounded"
      ],
      "category": "sleep"
    }
  },
  {
    "id": "creative-reset",
    "title": "Creative Reset",
    "goal": "Unlock ideas",
    "category": "creativity",
    "yogaPoses": [
      "Cat-Cow",
      "Low Lunge",
      "Pigeon",
      "Twist"
    ],
    "breathwork": "Box Breathing (4-4-4-4)",
    "cannabisProfile": "Sativa-leaning hybrid, low dose",
    "terpenes": [
      "Limonene",
      "Pinene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 25,
    "journalPrompt": "What idea have you been avoiding? Write it in one sentence, then expand.",
    "premium": false,
    "tags": {
      "moods": [
        "creative",
        "restless"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "inspired",
        "focused"
      ],
      "category": "creativity"
    }
  },
  {
    "id": "open-canvas",
    "title": "Open Canvas",
    "goal": "Invite imaginative movement",
    "category": "creativity",
    "yogaPoses": [
      "Sun Breaths",
      "Skandasana",
      "Wild Thing Prep",
      "Seated Twist"
    ],
    "breathwork": "Lion Breath",
    "cannabisProfile": "Bright profile for playful idea generation",
    "terpenes": [
      "Limonene",
      "Terpinolene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 33,
    "journalPrompt": "What would you make if nobody judged it?",
    "premium": false,
    "tags": {
      "moods": [
        "creative",
        "restless"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "inspired",
        "focused"
      ],
      "category": "creativity"
    }
  },
  {
    "id": "story-spine",
    "title": "Story Spine",
    "goal": "Find narrative flow",
    "category": "creativity",
    "yogaPoses": [
      "Cat-Cow",
      "Thread the Needle",
      "Crescent Lunge",
      "Half Lord of the Fishes"
    ],
    "breathwork": "Wave Breath",
    "cannabisProfile": "Clear creative profile with pine and citrus notes",
    "terpenes": [
      "Pinene",
      "Limonene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 27,
    "journalPrompt": "What is the first line?",
    "premium": false,
    "tags": {
      "moods": [
        "creative",
        "restless"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "inspired",
        "focused"
      ],
      "category": "creativity"
    }
  },
  {
    "id": "blue-sky-hips",
    "title": "Blue Sky Hips",
    "goal": "Loosen stuck thinking",
    "category": "creativity",
    "yogaPoses": [
      "Malasana",
      "Pigeon",
      "Lizard",
      "Happy Baby"
    ],
    "breathwork": "Open-Mouth Exhale",
    "cannabisProfile": "Low-dose euphoric profile for relaxed ideation",
    "terpenes": [
      "Limonene",
      "Ocimene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 29,
    "journalPrompt": "What wants more room?",
    "premium": true,
    "tags": {
      "moods": [
        "creative",
        "restless"
      ],
      "energyRange": [
        2,
        4
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "inspired",
        "focused"
      ],
      "category": "creativity"
    }
  },
  {
    "id": "ground-and-glow",
    "title": "Ground and Glow",
    "goal": "Come back to the room",
    "category": "anxiety-relief",
    "yogaPoses": [
      "Mountain Pose",
      "Child Pose",
      "Supported Lunge",
      "Supine Twist"
    ],
    "breathwork": "Five-Four-Three-Two-One Breath",
    "cannabisProfile": "CBD-forward profile with calming terpene support",
    "terpenes": [
      "Linalool",
      "Caryophyllene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 24,
    "journalPrompt": "Name five steady things around you.",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "restless"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "grounded",
        "relaxed"
      ],
      "category": "anxiety-relief"
    }
  },
  {
    "id": "steady-heart",
    "title": "Steady Heart",
    "goal": "Reduce urgency",
    "category": "anxiety-relief",
    "yogaPoses": [
      "Easy Seat",
      "Cat-Cow",
      "Puppy Pose",
      "Legs Up the Wall"
    ],
    "breathwork": "Extended Exhale Breath",
    "cannabisProfile": "Low-THC calming profile; avoid high-dose stimulation",
    "terpenes": [
      "Linalool",
      "Myrcene"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 28,
    "journalPrompt": "What is true right now, not feared?",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "restless"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "beginner",
        "intermediate"
      ],
      "feelings": [
        "grounded",
        "relaxed"
      ],
      "category": "anxiety-relief"
    }
  },
  {
    "id": "safe-harbor",
    "title": "Safe Harbor",
    "goal": "Create a gentle container",
    "category": "anxiety-relief",
    "yogaPoses": [
      "Constructive Rest",
      "Reclined Bound Angle",
      "Supported Twist",
      "Savasana"
    ],
    "breathwork": "Hand-on-Heart Breath",
    "cannabisProfile": "CBD or balanced profile with body-first calm",
    "terpenes": [
      "Caryophyllene",
      "Bisabolol"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 32,
    "journalPrompt": "What would support feel like?",
    "premium": false,
    "tags": {
      "moods": [
        "anxious",
        "restless"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "grounded",
        "relaxed"
      ],
      "category": "anxiety-relief"
    }
  },
  {
    "id": "slow-return",
    "title": "Slow Return",
    "goal": "Ease back into presence",
    "category": "anxiety-relief",
    "yogaPoses": [
      "Child Pose",
      "Tabletop Rocking",
      "Low Lunge",
      "Forward Fold"
    ],
    "breathwork": "Coherent Breathing",
    "cannabisProfile": "Gentle profile with soft floral notes",
    "terpenes": [
      "Linalool",
      "Nerolidol"
    ],
    "playlistUrl": "https://open.spotify.com/",
    "durationMinutes": 19,
    "journalPrompt": "What is one thing you can do slowly?",
    "premium": true,
    "tags": {
      "moods": [
        "anxious",
        "restless"
      ],
      "energyRange": [
        1,
        3
      ],
      "painFriendly": true,
      "experience": [
        "intermediate",
        "advanced"
      ],
      "feelings": [
        "grounded",
        "relaxed"
      ],
      "category": "anxiety-relief"
    }
  }
];

export const cannabisGuides: GuideArticle[] = [
  { slug: "limonene", title: "Limonene", category: "terpenes", summary: "A citrus-forward terpene often associated with brightness and mood lift.", effects: ["uplifting", "creative"], relatedRituals: ["creative-reset", "morning-spark"], body: "Limonene is common in citrus peels and many cannabis cultivars. Ritual Flow uses it as an educational signal for brighter daytime pairings." },
  { slug: "pinene", title: "Pinene", category: "terpenes", summary: "A pine-scented terpene frequently paired with clarity and focus rituals.", effects: ["focus", "clarity"], relatedRituals: ["clear-channel", "creative-reset"], body: "Pinene appears in pine, rosemary, and cannabis. It is a helpful marker for rituals built around attention and open breathing." },
  { slug: "myrcene", title: "Myrcene", category: "terpenes", summary: "An earthy terpene commonly used in evening and recovery profiles.", effects: ["rest", "body ease"], relatedRituals: ["evening-exhale", "soft-landing"], body: "Myrcene is often described as grounding. The platform pairs it with slower poses, longer exhales, and bedtime rituals." },
  { slug: "linalool", title: "Linalool", category: "terpenes", summary: "A floral terpene associated with lavender and calming sensory cues.", effects: ["calm", "sleep"], relatedRituals: ["steady-heart", "moon-melt"], body: "Linalool supports the language of calm in this educational content. It appears in anxiety relief and sleep pairings." },
  { slug: "thc-and-cbd", title: "THC and CBD", category: "cannabinoids", summary: "A practical primer on the two best-known cannabinoids.", body: "THC is intoxicating and CBD is non-intoxicating. Ritual Flow keeps guidance educational and encourages low, mindful dosing." },
  { slug: "minor-cannabinoids", title: "Minor Cannabinoids", category: "cannabinoids", summary: "CBG, CBN, CBC, and why labels can be confusing.", body: "Minor cannabinoids are emerging areas of consumer interest. Content here avoids medical claims and focuses on literacy." },
  { slug: "inhalation", title: "Inhalation", category: "consumption-methods", summary: "Fast onset, short duration, and why pacing matters.", body: "Inhalation usually has a faster onset than edibles. Users should understand local laws and personal tolerance." },
  { slug: "edibles", title: "Edibles", category: "consumption-methods", summary: "Longer onset and duration require extra patience.", body: "Edibles can take much longer to feel. Ritual Flow recommends educational caution and never frames dosing as medical advice." },
  { slug: "start-low", title: "Start Low, Go Slow", category: "dosage", summary: "The core pacing principle for mindful cannabis rituals.", body: "The safest general education pattern is to begin with low amounts, wait, and avoid stacking doses." },
  { slug: "set-and-setting", title: "Set and Setting", category: "dosage", summary: "Why environment, mood, and intention matter.", body: "Ritual Flow treats dose as only one part of the ritual. Mood, energy, pain, and environment all shape the experience." },
  { slug: "terpene-literacy", title: "Terpene Literacy", category: "terpenes", summary: "How to read terpene language without treating it as a guarantee.", body: "Terpene profiles are educational signals, not promises. The same profile can feel different across people and contexts." },
  { slug: "balanced-products", title: "Balanced Products", category: "cannabinoids", summary: "Why some rituals point toward balanced or CBD-forward profiles.", body: "Balanced profiles are included to keep rituals approachable, especially for anxiety relief, recovery, and sleep content." },
];

export const yogaGuides: GuideArticle[] = [
  { slug: "beginner-foundations", title: "Beginner Foundations", category: "beginner", summary: "A friendly entry point for breath-led movement.", body: "Beginner flows emphasize clear shapes, optional props, and permission to rest." },
  { slug: "standing-sequence", title: "Standing Sequence", category: "intermediate", summary: "Build heat with lunges, warriors, and balance.", body: "Intermediate flows add transitions while keeping breath as the anchor." },
  { slug: "creative-vinyasa", title: "Creative Vinyasa", category: "advanced", summary: "A more expressive practice for experienced movers.", body: "Advanced practices include deeper transitions and should be adapted to the user's body." },
  { slug: "hips-and-spine", title: "Hips and Spine", category: "mobility", summary: "Mobility work for desk bodies and creative resets.", body: "Mobility sessions pair slow joint movement with longer pauses." },
  { slug: "box-breathing", title: "Box Breathing", category: "breathwork", summary: "A simple four-part breath for focus and creative reset.", body: "Inhale, hold, exhale, hold. Keep the count comfortable and never force the breath." },
  { slug: "body-scan", title: "Body Scan Meditation", category: "meditation", summary: "A grounding practice for recovery and sleep.", body: "Body scan meditation brings attention through the body without needing to change anything." },
  { slug: "yin-evening", title: "Yin Evening", category: "beginner", summary: "Longer holds and soft shapes before bed.", body: "Yin-style pacing works well with sleep and anxiety relief rituals." },
  { slug: "chair-yoga", title: "Chair Yoga", category: "mobility", summary: "Accessible movement for work breaks and tender days.", body: "Chair practices keep the ritual available when floor practice is not realistic." },
  { slug: "alternate-nostril", title: "Alternate Nostril Breath", category: "breathwork", summary: "A balancing breath for attention and steadiness.", body: "This practice is often used before focus work and should be kept gentle." },
  { slug: "loving-kindness", title: "Loving-Kindness Meditation", category: "meditation", summary: "A compassionate close for anxious or heavy moods.", body: "Short phrases of care can help soften the edges of a difficult day." },
  { slug: "core-fire", title: "Core Fire", category: "advanced", summary: "A heat-building practice for strong days.", body: "Advanced energetic work belongs on high-energy days, never as a requirement." },
  { slug: "flow-basics", title: "Flow Basics", category: "intermediate", summary: "How to link breath and movement safely.", body: "Flow is less about speed and more about steady transitions that match the breath." },
];

export const pairings: Pairing[] = [
  { slug: "yoga-cannabis-menu", title: "Yoga + Cannabis Menu", session: "Signature", description: "A complete menu of movement, breath, terpene profiles, playlists, and reflection.", ritualIds: ["creative-reset", "clear-channel", "soft-landing"] },
  { slug: "evening-rituals", title: "Evening Rituals", session: "Evening", description: "Slow practices for downshifting into rest.", ritualIds: ["evening-exhale", "moon-melt", "lights-low"] },
  { slug: "morning-rituals", title: "Morning Rituals", session: "Morning", description: "Bright, low-pressure starts for body and mind.", ritualIds: ["morning-spark", "bright-start", "quick-rise"] },
  { slug: "creativity-sessions", title: "Creativity Sessions", session: "Studio", description: "Open hip and spine pairings for ideation and making.", ritualIds: ["creative-reset", "open-canvas", "story-spine"] },
  { slug: "recovery-sessions", title: "Recovery Sessions", session: "Recovery", description: "Body-first sessions for tender muscles and tired systems.", ritualIds: ["soft-landing", "hips-and-hamstrings", "afterglow-recovery"] },
];

export const products: Product[] = [
  { slug: "ritual-journal", name: "Ritual Journal", description: "A guided print journal for tracking mood, movement, terpenes, and prompts.", price: 28, type: "physical", stripePriceEnv: "STRIPE_PRICE_RITUAL_JOURNAL" },
  { slug: "breathwork-audio-pack", name: "Breathwork Audio Pack", description: "Downloadable breathwork sessions for focus, recovery, sleep, and creativity.", price: 19, type: "digital", stripePriceEnv: "STRIPE_PRICE_BREATHWORK_PACK" },
  { slug: "sommelier-menu-deck", name: "Sommelier Menu Deck", description: "Cards for pairing yoga, terpenes, playlists, and journal prompts offline.", price: 34, type: "physical", stripePriceEnv: "STRIPE_PRICE_MENU_DECK" },
  { slug: "evening-reset-bundle", name: "Evening Reset Bundle", description: "Journal prompts, audio practices, and printable ritual cards for bedtime.", price: 49, type: "digital", stripePriceEnv: "STRIPE_PRICE_EVENING_BUNDLE" },
  { slug: "studio-playlist-pass", name: "Studio Playlist Pass", description: "Curated playlist collection for each ritual category.", price: 12, type: "digital", stripePriceEnv: "STRIPE_PRICE_PLAYLIST_PASS" },
];

export const quizzes: Quiz[] = [
  {
    slug: "cannabis-quiz",
    title: "Cannabis Quiz",
    description: "Find an educational cannabis profile that fits your desired ritual tone.",
    questions: [
      { prompt: "What do you want cannabis education to support today?", options: [{ label: "Clear focus", value: "focus", persona: "creator" }, { label: "Body recovery", value: "recover", persona: "recoverer" }, { label: "Calm presence", value: "calm", persona: "grounded" }] },
      { prompt: "Which profile sounds most approachable?", options: [{ label: "CBD-forward", value: "cbd", persona: "grounded" }, { label: "Balanced hybrid", value: "balanced", persona: "recoverer" }, { label: "Bright daytime", value: "daytime", persona: "creator" }] },
      { prompt: "How cautious do you want the ritual to feel?", options: [{ label: "Very gentle", value: "gentle", persona: "grounded" }, { label: "Body-aware", value: "body", persona: "recoverer" }, { label: "Light and creative", value: "creative", persona: "creator" }] },
    ],
  },
  {
    slug: "yoga-quiz",
    title: "Yoga Quiz",
    description: "Match your movement style to a ritual category and practice level.",
    questions: [
      { prompt: "How does your body feel right now?", options: [{ label: "Heavy or sore", value: "sore", persona: "recoverer" }, { label: "Restless", value: "restless", persona: "creator" }, { label: "Tender or anxious", value: "tender", persona: "grounded" }] },
      { prompt: "What kind of movement feels right?", options: [{ label: "Slow and supported", value: "slow", persona: "recoverer" }, { label: "Flowing and expressive", value: "flow", persona: "creator" }, { label: "Grounding and simple", value: "ground", persona: "grounded" }] },
      { prompt: "Where should the practice end?", options: [{ label: "Rest", value: "rest", persona: "recoverer" }, { label: "New ideas", value: "ideas", persona: "creator" }, { label: "Steady breath", value: "steady", persona: "grounded" }] },
    ],
  },
];

export const membershipTiers = [
  { name: "Free", price: "$0", features: ["Yoga Menu recommendations", "Public guides", "8 starter rituals"] },
  { name: "Ritual", price: "$9/mo", features: ["Save rituals", "Premium ritual library", "Full playlists", "Community posting"] },
  { name: "Sommelier", price: "$19/mo", features: ["Everything in Ritual", "Monthly pairing drops", "Live community sessions", "Shop discounts"] },
];

export const communityPosts = [
  { author: "Maya", title: "My evening exhale ritual", body: "Legs up the wall plus a longer exhale helped me close the day without rushing." },
  { author: "Andre", title: "Creative reset before sketching", body: "Low lunge and pigeon made the journal prompt feel less intimidating." },
  { author: "Sam", title: "Desk recovery win", body: "The neck shoulder reset was short enough to actually use between calls." },
];
