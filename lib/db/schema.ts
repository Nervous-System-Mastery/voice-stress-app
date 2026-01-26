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
