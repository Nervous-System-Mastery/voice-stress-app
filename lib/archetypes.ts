// Executive Presence Archetypes - Definitions and Copy

export type ArchetypeId = 'commander' | 'sage' | 'spark' | 'anchor' | 'diplomat' | 'visionary';
export type ShadowType = 'hyperarousal' | 'hypoarousal' | 'balanced';

export interface ArchetypeDefinition {
  id: ArchetypeId;
  name: string;
  tagline: string;
  groundedDescription: string;
  fullDescription: string;
  hyperarousalShadow: {
    name: string;
    description: string;
  };
  hypoarousalShadow: {
    name: string;
    description: string;
  };
  growthEdge: string;
}

export const ARCHETYPES: Record<ArchetypeId, ArchetypeDefinition> = {
  commander: {
    id: 'commander',
    name: 'The Commander',
    tagline: 'Clarity is your superpower.',
    groundedDescription: "When you're grounded, you bring decisive direction that others instinctively trust.",
    fullDescription: `When you're grounded, you bring decisive direction that others instinctively trust. You don't waste words. You see through complexity and name what matters. People feel safer when you're leading because you seem to know where you're going.`,
    hyperarousalShadow: {
      name: 'The Controller',
      description: `Under pressure, your clarity can become control. You start steamrolling, interrupting, making unilateral decisions. The room gets smaller.`,
    },
    hypoarousalShadow: {
      name: 'The Ice Wall',
      description: `When overwhelmed, you go cold. Icy silence. Rigid withdrawal. You're physically present but energetically gone — and everyone feels the chill.`,
    },
    growthEdge: 'Learning to stay decisive and connected. Authority that includes rather than overrides.',
  },

  sage: {
    id: 'sage',
    name: 'The Sage',
    tagline: 'Your presence speaks before you do.',
    groundedDescription: "When you're grounded, you hold space that others find deeply settling.",
    fullDescription: `When you're grounded, you hold space that others find deeply settling. You're unhurried. You listen fully. People often say they feel understood around you, even when you've said very little. Your wisdom comes through restraint as much as words.`,
    hyperarousalShadow: {
      name: 'The Lecturer',
      description: `Under pressure, spaciousness curdles into superiority. You become preachy, lecturing, subtly condescending — talking at rather than with.`,
    },
    hypoarousalShadow: {
      name: 'The Ghost',
      description: `When depleted, you check out entirely. Aloof. Emotionally absent. Your body is in the room but you've left the building.`,
    },
    growthEdge: 'Staying present without becoming passive. Engaged wisdom rather than detached observation.',
  },

  spark: {
    id: 'spark',
    name: 'The Spark',
    tagline: 'You make people feel possible.',
    groundedDescription: "When you're grounded, your energy is contagious without being overwhelming.",
    fullDescription: `When you're grounded, your energy is contagious without being overwhelming. You bring lightness to heavy rooms. People lean in when you speak because you seem genuinely alive — curious, amused, interested. You remind others that things can be fun.`,
    hyperarousalShadow: {
      name: 'The Strobe',
      description: `Under pressure, your energy scatters. You talk faster, interrupt yourself, start three ideas before finishing one. The spark becomes a strobe light — disorienting rather than illuminating.`,
    },
    hypoarousalShadow: {
      name: 'The Pleaser',
      description: `When collapsed, you go flat. The light goes out. You start people-pleasing, agreeing with everything, laughing at things that aren't funny just to avoid tension.`,
    },
    growthEdge: 'Learning to be bright and slow. Energy that\'s sustainable, not performative.',
  },

  anchor: {
    id: 'anchor',
    name: 'The Anchor',
    tagline: 'People exhale around you.',
    groundedDescription: "When you're grounded, you're the steady presence others orient to.",
    fullDescription: `When you're grounded, you're the steady presence others orient to. Unflappable. Consistent. In chaos, you're the one who doesn't seem rattled — and that calm is genuinely contagious. You don't need to do much; your regulation does the work.`,
    hyperarousalShadow: {
      name: 'The Stone Wall',
      description: `Under pressure, steadiness becomes stubbornness. You dig in. Go passive-aggressive. Refuse to budge even when flexibility would serve everyone.`,
    },
    hypoarousalShadow: {
      name: 'The Fader',
      description: `When overwhelmed, you disappear. Not dramatically — you just... fade. Stop contributing. Become invisible. Let others make decisions you should be part of.`,
    },
    growthEdge: 'Staying grounded without becoming immovable. Steady presence that can still dance.',
  },

  diplomat: {
    id: 'diplomat',
    name: 'The Diplomat',
    tagline: 'You feel the room before you enter it.',
    groundedDescription: "When you're grounded, your attunement is a gift.",
    fullDescription: `When you're grounded, your attunement is a gift. You notice what's unspoken. You bridge divides others don't even see. People feel genuinely felt by you — not analyzed, but met. You create connection without forcing it.`,
    hyperarousalShadow: {
      name: 'The Rescuer',
      description: `Under pressure, attunement becomes over-functioning. You start managing everyone's emotions. Rescuing. Fixing. Working harder than the person with the actual problem.`,
    },
    hypoarousalShadow: {
      name: 'The Chameleon',
      description: `When collapsed, you merge. Lose your own position. Say yes when you mean no. Absorb others' states until you can't find yourself anymore.`,
    },
    growthEdge: 'Staying connected without losing yourself. Attunement that includes your own needs.',
  },

  visionary: {
    id: 'visionary',
    name: 'The Visionary',
    tagline: 'You help people see further.',
    groundedDescription: "When you're grounded, your expansive energy opens new horizons.",
    fullDescription: `When you're grounded, your expansive energy opens new horizons. You think in possibilities others haven't considered. You inspire not through hype but through genuine conviction — people believe because you believe, and your belief is rooted.`,
    hyperarousalShadow: {
      name: 'The Bulldozer',
      description: `Under pressure, vision becomes imposition. You bulldoze nuance. Stop listening. Your enthusiasm overrides everyone else's reality.`,
    },
    hypoarousalShadow: {
      name: 'The Nihilist',
      description: `When collapsed, the vision dies. You become nihilistic, defeated. "What's the point?" Everything feels meaningless, and that despair leaks into the room.`,
    },
    growthEdge: 'Staying expansive without losing the ground. Vision that invites rather than overwhelms.',
  },
};

// Helper to get archetype by ID
export function getArchetype(id: ArchetypeId): ArchetypeDefinition {
  return ARCHETYPES[id];
}

// Get all archetypes as array
export function getAllArchetypes(): ArchetypeDefinition[] {
  return Object.values(ARCHETYPES);
}
