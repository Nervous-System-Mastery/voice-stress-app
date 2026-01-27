import { sql } from '@vercel/postgres';
import { drizzle } from 'drizzle-orm/vercel-postgres';
import { assessments } from './schema';

export const db = drizzle(sql);

export { assessments };

export type Assessment = typeof assessments.$inferSelect;
export type NewAssessment = typeof assessments.$inferInsert;

export async function saveAssessment(data: {
  sessionId: string;
  audioDurationSeconds: number;
  distress: number | null;
  anxiety: number | null;
  fear: number | null;
  tension: number | null;
  calmness: number | null;
  contentment: number | null;
  tiredness: number | null;
  excitement: number | null;
  stressScore: number;
  calmScore: number;
  energyLevel: number;
  rawEmotions: string;
}): Promise<Assessment> {
  const [result] = await db
    .insert(assessments)
    .values({
      sessionId: data.sessionId,
      audioDurationSeconds: data.audioDurationSeconds,
      distress: data.distress,
      anxiety: data.anxiety,
      fear: data.fear,
      tension: data.tension,
      calmness: data.calmness,
      contentment: data.contentment,
      tiredness: data.tiredness,
      excitement: data.excitement,
      stressScore: data.stressScore,
      calmScore: data.calmScore,
      energyLevel: data.energyLevel,
      rawEmotions: data.rawEmotions,
    })
    .returning();

  return result;
}

export async function getAssessmentsBySession(sessionId: string): Promise<Assessment[]> {
  const results = await db
    .select()
    .from(assessments)
    .where(sql`${assessments.sessionId} = ${sessionId}`)
    .orderBy(sql`${assessments.createdAt} DESC`);

  return results;
}
