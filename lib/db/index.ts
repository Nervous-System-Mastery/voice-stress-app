import { sql } from '@vercel/postgres';
import { drizzle } from 'drizzle-orm/vercel-postgres';
import { eq, desc } from 'drizzle-orm';
import { assessments } from './schema';

export const db = drizzle(sql);

export { assessments };

export type Assessment = typeof assessments.$inferSelect;
export type NewAssessment = typeof assessments.$inferInsert;

export async function saveAssessment(data: {
  sessionId: string;
  audioDurationSeconds?: number;
  stressScore?: number;
  calmness?: number;
  tiredness?: number;
  stressLevel?: string;
  rawProsodyEmotions?: unknown;
  rawLanguageEmotions?: unknown;
  topEmotions?: unknown;
  notes?: unknown;
  distress?: number | null;
  anxiety?: number | null;
  fear?: number | null;
  tension?: number | null;
}): Promise<Assessment> {
  const [result] = await db
    .insert(assessments)
    .values({
      sessionId: data.sessionId,
      audioDurationSeconds: data.audioDurationSeconds,
      stressScore: data.stressScore,
      calmness: data.calmness,
      tiredness: data.tiredness,
      stressLevel: data.stressLevel,
      rawProsodyEmotions: data.rawProsodyEmotions,
      rawLanguageEmotions: data.rawLanguageEmotions,
      topEmotions: data.topEmotions,
      notes: data.notes,
      distress: data.distress,
      anxiety: data.anxiety,
      fear: data.fear,
      tension: data.tension,
    })
    .returning();

  return result;
}

export async function getAssessmentsBySession(sessionId: string): Promise<Assessment[]> {
  const results = await db
    .select()
    .from(assessments)
    .where(eq(assessments.sessionId, sessionId))
    .orderBy(desc(assessments.createdAt));

  return results;
}
