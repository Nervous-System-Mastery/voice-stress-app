// Classification Engine - Maps Hume emotions to archetypes and shadows

import { ArchetypeId, ShadowType } from './archetypes';

// Hume emotion type
export interface HumeEmotion {
  name: string;
  score: number;
}

// Emotion clusters based on polyvagal theory
export const EMOTION_CLUSTERS = {
  // Regulation markers (ventral vagal)
  regulation: ['Calmness', 'Contentment', 'Concentration', 'Determination', 'Satisfaction', 'Relief'],

  // Activation markers (sympathetic - hyperarousal)
  activation: ['Anxiety', 'Anger', 'Fear', 'Distress', 'Annoyance', 'Excitement'],

  // Shutdown markers (dorsal vagal - hypoarousal)
  shutdown: ['Tiredness', 'Sadness', 'Boredom', 'Disappointment', 'Shame', 'Doubt'],

  // Social engagement
  social: ['Amusement', 'Interest', 'Enthusiasm', 'Gratitude', 'Joy', 'Love'],

  // Specific marker groups
  contemplative: ['Contemplation', 'Concentration', 'Calmness'],
  directive: ['Determination', 'Concentration', 'Confidence'],
  warm: ['Empathic Pain', 'Gratitude', 'Interest', 'Sympathy'],
  expansive: ['Awe', 'Enthusiasm', 'Determination', 'Excitement'],
};

// Archetype profiles - what emotion patterns suggest each archetype
export const ARCHETYPE_PROFILES: Record<ArchetypeId, {
  high: string[];
  moderate: string[];
  low: string[];
  weight: number;
}> = {
  commander: {
    high: ['Determination', 'Concentration', 'Confidence'],
    moderate: ['Calmness'],
    low: ['Anxiety', 'Sadness', 'Doubt'],
    weight: 1.0,
  },
  sage: {
    high: ['Calmness', 'Contemplation', 'Contentment'],
    moderate: ['Interest'],
    low: ['Excitement', 'Enthusiasm', 'Anxiety'],
    weight: 1.0,
  },
  spark: {
    high: ['Interest', 'Enthusiasm', 'Amusement', 'Joy'],
    moderate: ['Calmness', 'Excitement'],
    low: ['Tiredness', 'Boredom', 'Sadness'],
    weight: 1.0,
  },
  anchor: {
    high: ['Calmness', 'Contentment', 'Satisfaction', 'Relief'],
    moderate: ['Determination'],
    low: ['Anxiety', 'Excitement', 'Fear'],
    weight: 1.0,
  },
  diplomat: {
    high: ['Empathic Pain', 'Gratitude', 'Interest', 'Sympathy'],
    moderate: ['Calmness', 'Love'],
    low: ['Anger', 'Contempt', 'Annoyance'],
    weight: 1.0,
  },
  visionary: {
    high: ['Awe', 'Enthusiasm', 'Determination', 'Interest'],
    moderate: ['Excitement', 'Joy'],
    low: ['Boredom', 'Tiredness', 'Disappointment'],
    weight: 1.0,
  },
};

// Helper to get emotion score from array
function getEmotionScore(emotions: HumeEmotion[], emotionName: string): number {
  const emotion = emotions.find(e => e.name.toLowerCase() === emotionName.toLowerCase());
  return emotion?.score ?? 0;
}

// Calculate average score for a cluster of emotions
function getClusterScore(emotions: HumeEmotion[], cluster: string[]): number {
  const scores = cluster.map(name => getEmotionScore(emotions, name));
  const validScores = scores.filter(s => s > 0);
  if (validScores.length === 0) return 0;
  return validScores.reduce((a, b) => a + b, 0) / validScores.length;
}

// Aggregate emotions from multiple prompts
export function aggregateEmotions(promptEmotions: (HumeEmotion[] | null)[]): HumeEmotion[] {
  const emotionMap = new Map<string, number[]>();

  for (const emotions of promptEmotions) {
    if (!emotions) continue;
    for (const emotion of emotions) {
      const existing = emotionMap.get(emotion.name) || [];
      existing.push(emotion.score);
      emotionMap.set(emotion.name, existing);
    }
  }

  // Average scores across prompts
  const aggregated: HumeEmotion[] = [];
  emotionMap.forEach((scores, name) => {
    aggregated.push({
      name,
      score: scores.reduce((a: number, b: number) => a + b, 0) / scores.length,
    });
  });

  return aggregated.sort((a, b) => b.score - a.score);
}

// Calculate archetype scores
export function calculateArchetypeScores(emotions: HumeEmotion[]): Record<ArchetypeId, number> {
  const scores: Record<ArchetypeId, number> = {
    commander: 0,
    sage: 0,
    spark: 0,
    anchor: 0,
    diplomat: 0,
    visionary: 0,
  };

  for (const [archetypeId, profile] of Object.entries(ARCHETYPE_PROFILES)) {
    let score = 0;

    // High emotions contribute positively (weight: 1.0)
    for (const emotionName of profile.high) {
      score += getEmotionScore(emotions, emotionName) * 1.0;
    }

    // Moderate emotions contribute slightly (weight: 0.5)
    for (const emotionName of profile.moderate) {
      score += getEmotionScore(emotions, emotionName) * 0.5;
    }

    // Low emotions should be low - subtract if present (weight: -0.5)
    for (const emotionName of profile.low) {
      score -= getEmotionScore(emotions, emotionName) * 0.5;
    }

    // Normalize to 0-1 range (roughly)
    scores[archetypeId as ArchetypeId] = Math.max(0, Math.min(1, (score + 0.5) / 2));
  }

  return scores;
}

// Determine primary and secondary archetype
export function classifyArchetype(emotions: HumeEmotion[]): {
  primary: ArchetypeId;
  primaryScore: number;
  secondary: ArchetypeId | null;
  secondaryScore: number;
  allScores: Record<ArchetypeId, number>;
} {
  const scores = calculateArchetypeScores(emotions);

  // Sort archetypes by score
  const sorted = Object.entries(scores)
    .sort(([, a], [, b]) => b - a) as [ArchetypeId, number][];

  const [primary, primaryScore] = sorted[0];
  const [secondary, secondaryScore] = sorted[1];

  return {
    primary,
    primaryScore,
    secondary: secondaryScore > 0.3 ? secondary : null, // Only include if significant
    secondaryScore,
    allScores: scores,
  };
}

// Detect shadow tendency (hyperarousal vs hypoarousal)
export function detectShadow(emotions: HumeEmotion[]): {
  dominant: ShadowType;
  hyperarousalScore: number;
  hypoarousalScore: number;
} {
  const hyperarousalScore = getClusterScore(emotions, EMOTION_CLUSTERS.activation);
  const hypoarousalScore = getClusterScore(emotions, EMOTION_CLUSTERS.shutdown);

  // Determine dominant shadow
  const difference = Math.abs(hyperarousalScore - hypoarousalScore);
  const threshold = 0.05; // 5% difference threshold for "balanced"

  let dominant: ShadowType;
  if (difference < threshold) {
    dominant = 'balanced';
  } else if (hyperarousalScore > hypoarousalScore) {
    dominant = 'hyperarousal';
  } else {
    dominant = 'hypoarousal';
  }

  return {
    dominant,
    hyperarousalScore,
    hypoarousalScore,
  };
}

// Full classification from prompt emotions
export function classifyFromPrompts(promptEmotions: (HumeEmotion[] | null)[]): {
  aggregatedEmotions: HumeEmotion[];
  archetype: ArchetypeId;
  archetypeScore: number;
  secondaryArchetype: ArchetypeId | null;
  dominantShadow: ShadowType;
  hyperarousalScore: number;
  hypoarousalScore: number;
} {
  const aggregated = aggregateEmotions(promptEmotions);
  const archetypeResult = classifyArchetype(aggregated);
  const shadowResult = detectShadow(aggregated);

  return {
    aggregatedEmotions: aggregated,
    archetype: archetypeResult.primary,
    archetypeScore: archetypeResult.primaryScore,
    secondaryArchetype: archetypeResult.secondary,
    dominantShadow: shadowResult.dominant,
    hyperarousalScore: shadowResult.hyperarousalScore,
    hypoarousalScore: shadowResult.hypoarousalScore,
  };
}
