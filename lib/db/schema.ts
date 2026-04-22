import { pgTable, text, timestamp, jsonb, uuid, real } from 'drizzle-orm/pg-core'

export const assessments = pgTable('assessments', {
  id: uuid('id').defaultRandom().primaryKey(),
  sessionId: text('session_id').notNull(), // Anonymous device/session identifier
  createdAt: timestamp('created_at').defaultNow().notNull(),

  // Audio metadata
  audioDurationSeconds: real('audio_duration_seconds'),

  // Stress indicators (averaged scores 0-1)
  distress: real('distress'),
  anxiety: real('anxiety'),
  fear: real('fear'),
  tension: real('tension'),
  calmness: real('calmness'),
  tiredness: real('tiredness'),

  // Computed composite score (0-100, higher = more stressed)
  stressScore: real('stress_score'),

  // Overall stress level category
  stressLevel: text('stress_level'), // 'calm' | 'neutral' | 'moderate' | 'elevated'

  // Full results from Hume API (for detailed analysis)
  rawProsodyEmotions: jsonb('raw_prosody_emotions'),
  rawLanguageEmotions: jsonb('raw_language_emotions'),

  // Top detected emotions
  topEmotions: jsonb('top_emotions'), // Array of {emotion, score}

  // Notes generated from analysis
  notes: jsonb('notes'), // Array of strings
})

export type Assessment = typeof assessments.$inferSelect
export type NewAssessment = typeof assessments.$inferInsert

// Executive Presence Assessment table
export const executivePresenceAssessments = pgTable('executive_presence_assessments', {
  id: uuid('id').defaultRandom().primaryKey(),
  shareableId: text('shareable_id').unique().notNull(), // Short ID for shareable URL
  email: text('email'), // Captured after teaser
  createdAt: timestamp('created_at').defaultNow().notNull(),

  // Recording data (4 prompts) - stores Hume emotion outputs
  prompt1Emotions: jsonb('prompt1_emotions'),
  prompt2Emotions: jsonb('prompt2_emotions'),
  prompt3Emotions: jsonb('prompt3_emotions'),
  prompt4Emotions: jsonb('prompt4_emotions'),

  // Aggregated emotion scores across all prompts
  aggregatedEmotions: jsonb('aggregated_emotions'),

  // Classification results
  archetype: text('archetype'), // commander|sage|spark|anchor|diplomat|visionary
  archetypeScore: real('archetype_score'), // Confidence 0-1
  secondaryArchetype: text('secondary_archetype'),

  // Shadow analysis
  dominantShadow: text('dominant_shadow'), // hyperarousal|hypoarousal|balanced
  hyperarousalScore: real('hyperarousal_score'),
  hypoarousalScore: real('hypoarousal_score'),

  // Metadata
  completedAt: timestamp('completed_at'),
  emailCapturedAt: timestamp('email_captured_at'),
})

export type ExecutivePresenceAssessment = typeof executivePresenceAssessments.$inferSelect
export type NewExecutivePresenceAssessment = typeof executivePresenceAssessments.$inferInsert
