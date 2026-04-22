// Practice recommendations by archetype and shadow type

import { ArchetypeId, ShadowType } from './archetypes';

export interface Practice {
  name: string;
  description: string;
  duration?: string;
}

export interface PracticeSet {
  intro: string;
  practices: Practice[];
}

// Practices for each archetype's hyperarousal shadow
const HYPERAROUSAL_PRACTICES: Record<ArchetypeId, PracticeSet> = {
  commander: {
    intro: 'When you notice yourself shifting into control mode, these practices help you stay decisive while remaining connected.',
    practices: [
      {
        name: 'The 3-Second Pause',
        description: 'Before responding to anything that triggers urgency, take a full 3-second pause. This brief gap interrupts the control reflex and creates space for connection.',
        duration: '3 seconds, multiple times daily',
      },
      {
        name: 'Extended Exhale Breathing',
        description: 'Breathe in for 4 counts, out for 8 counts. The extended exhale activates your parasympathetic nervous system and softens the grip of command mode.',
        duration: '2 minutes when stressed',
      },
      {
        name: '"What Am I Not Seeing?" Inquiry',
        description: 'When you feel certain about a decision, pause and genuinely ask: "What perspective am I missing?" This practice keeps your clarity humble.',
      },
    ],
  },
  sage: {
    intro: 'When wisdom tips into superiority, these practices help you stay engaged without becoming preachy.',
    practices: [
      {
        name: 'Curious Questions Only',
        description: 'For one conversation per day, commit to only asking genuine questions — no statements disguised as questions, no rhetorical questions. Just curiosity.',
      },
      {
        name: 'Body-Based Listening',
        description: 'While someone is speaking, notice three sensations in your own body. This keeps you present rather than mentally preparing your wise response.',
      },
      {
        name: '"I Might Be Wrong" Practice',
        description: 'Once daily, voice something you believe and follow it with "...and I might be wrong about this." Feel the relief of not having to be the expert.',
      },
    ],
  },
  spark: {
    intro: 'When your energy starts scattering, these practices help you stay bright without burning out.',
    practices: [
      {
        name: 'Physiological Sigh Before Speaking',
        description: 'Before contributing in a meeting or conversation, take one physiological sigh (double inhale through nose, long exhale through mouth). This grounds your energy before you share it.',
        duration: '5 seconds',
      },
      {
        name: 'One Thought, Complete',
        description: 'Practice finishing one complete thought before starting another. If you notice yourself interrupting your own sentence, pause and complete it.',
      },
      {
        name: 'The 20% Slowdown',
        description: 'Consciously speak and move 20% slower than feels natural. Your "slow" is probably still plenty energized for everyone else.',
      },
    ],
  },
  anchor: {
    intro: 'When steadiness hardens into stubbornness, these practices help you stay grounded while remaining flexible.',
    practices: [
      {
        name: 'Mobilization Breaks',
        description: 'Every hour, spend 30 seconds shaking your body, stretching, or walking. Steadiness that doesn\'t move becomes rigidity.',
        duration: '30 seconds hourly',
      },
      {
        name: 'Voice One Opinion',
        description: 'Once daily, voice an honest opinion before being asked. Your stability can make you invisible; this keeps you actively present.',
      },
      {
        name: '"What Am I Avoiding?" Check',
        description: 'When you feel yourself digging in, ask: "Am I being steady or am I avoiding something uncomfortable?" Let the answer guide your next move.',
      },
    ],
  },
  diplomat: {
    intro: 'When attunement becomes over-functioning, these practices help you stay connected without losing yourself.',
    practices: [
      {
        name: 'Hand on Heart + "What Do I Need?"',
        description: 'Place your hand on your heart and ask yourself: "What do I actually need right now?" Practice distinguishing your needs from others\' needs.',
        duration: '1 minute, several times daily',
      },
      {
        name: 'The Clean No',
        description: 'Practice one clean "no" per day — without excessive explanation, without apologizing, without offering an alternative. Just no.',
      },
      {
        name: '5 Minutes Alone After Intensity',
        description: 'After any intense emotional interaction, take 5 minutes alone to discharge what you may have absorbed. Shake, breathe, or simply be still.',
        duration: '5 minutes',
      },
    ],
  },
  visionary: {
    intro: 'When vision becomes imposition, these practices help you stay expansive while remaining grounded.',
    practices: [
      {
        name: 'Box Breathing',
        description: 'Inhale for 4 counts, hold for 4, exhale for 4, hold for 4. This structured rhythm grounds expansive energy without diminishing it.',
        duration: '2-3 minutes',
      },
      {
        name: '"What\'s True Right Now?" Inquiry',
        description: 'When you\'re energized about possibilities, pause and ask: "What is actually true right now?" Ground your vision in current reality.',
      },
      {
        name: 'Listen for 2 Minutes',
        description: 'In your next conversation, commit to listening for 2 full minutes without adding anything — no "yes, and...", no building on their point. Just receive.',
        duration: '2 minutes',
      },
    ],
  },
};

// Practices for each archetype's hypoarousal shadow
const HYPOAROUSAL_PRACTICES: Record<ArchetypeId, PracticeSet> = {
  commander: {
    intro: 'When you notice yourself withdrawing into cold silence, these practices help you return to engaged clarity.',
    practices: [
      {
        name: 'Gentle Movement Thinking',
        description: 'When facing a decision, walk while thinking rather than sitting in stillness. Movement prevents the freeze response from taking hold.',
        duration: '5-10 minutes',
      },
      {
        name: 'Reach Out to One Person',
        description: 'When you feel yourself going cold, reach out to one trusted person — not to solve anything, just to connect. Warmth melts ice.',
      },
      {
        name: 'Name One Feeling Aloud',
        description: 'Speak one feeling out loud, even if just to yourself: "I feel frustrated" or "I feel overwhelmed." This interrupts the numbing pattern.',
      },
    ],
  },
  sage: {
    intro: 'When presence becomes absence, these practices help you return to engaged wisdom.',
    practices: [
      {
        name: '5-Senses Orienting',
        description: 'Name 5 things you see, 4 you hear, 3 you can touch, 2 you smell, 1 you taste. This brings you back into the room when you\'ve checked out.',
        duration: '1-2 minutes',
      },
      {
        name: 'Gentle Spinal Movement',
        description: 'Slowly roll your spine up and down, or gently twist side to side. Physical engagement prevents energetic absence.',
        duration: '1 minute',
      },
      {
        name: 'Initiate One Small Connection',
        description: 'Send one text, make one brief call, or offer one genuine comment. Small connections prevent complete withdrawal.',
      },
    ],
  },
  spark: {
    intro: 'When your light dims and you start people-pleasing, these practices help you return to authentic brightness.',
    practices: [
      {
        name: 'Morning Sunlight + Movement',
        description: 'Within an hour of waking, get natural light and move your body. This activates your system in a sustainable way.',
        duration: '10-15 minutes',
      },
      {
        name: 'Music That Activates',
        description: 'Create a playlist of songs that reliably lift your energy. Use it intentionally when you feel yourself going flat.',
      },
      {
        name: '"What Do I Actually Want?" Inquiry',
        description: 'When you notice yourself agreeing with everything, pause and ask: "What do I actually want here?" Let yourself want things.',
      },
    ],
  },
  anchor: {
    intro: 'When stability becomes invisibility, these practices help you return to engaged presence.',
    practices: [
      {
        name: 'Social Engagement Call',
        description: 'Call or voice-message someone you care about. Social engagement activates your ventral vagal system and brings you back online.',
        duration: '5-10 minutes',
      },
      {
        name: 'Playful Movement',
        description: 'Do something physically playful — dance to one song, throw a ball, skip instead of walk. Play is the opposite of fade.',
        duration: '3-5 minutes',
      },
      {
        name: 'Express One Preference',
        description: 'When someone asks "What do you want?", resist saying "I don\'t mind." Voice one actual preference, however small.',
      },
    ],
  },
  diplomat: {
    intro: 'When connection becomes merging, these practices help you return to attuned presence with clear boundaries.',
    practices: [
      {
        name: 'Grounding Through Feet',
        description: 'Feel your feet on the floor. Press down slightly. This physical boundary reminds you where you end and others begin.',
        duration: '30 seconds, as needed',
      },
      {
        name: 'Name Your Position First',
        description: 'In conversations, practice stating your own view before asking others for theirs. Lead with your perspective.',
      },
      {
        name: 'Physical Boundary Practice',
        description: 'Practice taking up physical space — arms on armrests, feet planted wide, shoulders back. External boundaries support internal ones.',
      },
    ],
  },
  visionary: {
    intro: 'When vision collapses into nihilism, these practices help you return to grounded possibility.',
    practices: [
      {
        name: 'Structured Small Wins',
        description: 'Complete one small, concrete task — make bed, send one email, clean one surface. Completion combats meaninglessness.',
        duration: '5-10 minutes',
      },
      {
        name: 'Connect Vision to One Next Step',
        description: 'Take your biggest vision and identify just one tiny next step. Ground expansiveness in action.',
      },
      {
        name: 'Move the Body with Intention',
        description: 'Do a short workout, yoga flow, or vigorous walk. Physical vitality restores energetic vitality.',
        duration: '15-30 minutes',
      },
    ],
  },
};

// Get practices for a specific archetype and shadow type
export function getPractices(archetype: ArchetypeId, shadow: ShadowType): PracticeSet | null {
  if (shadow === 'balanced') {
    // For balanced shadows, return a mix or general practices
    return {
      intro: 'Your nervous system shows good balance between activation and rest. These practices will help you maintain that equilibrium.',
      practices: [
        HYPERAROUSAL_PRACTICES[archetype].practices[0],
        HYPOAROUSAL_PRACTICES[archetype].practices[0],
      ],
    };
  }

  if (shadow === 'hyperarousal') {
    return HYPERAROUSAL_PRACTICES[archetype];
  }

  if (shadow === 'hypoarousal') {
    return HYPOAROUSAL_PRACTICES[archetype];
  }

  return null;
}

// Get all practices for an archetype (both shadows)
export function getAllPracticesForArchetype(archetype: ArchetypeId) {
  return {
    hyperarousal: HYPERAROUSAL_PRACTICES[archetype],
    hypoarousal: HYPOAROUSAL_PRACTICES[archetype],
  };
}
