import { sql } from '@vercel/postgres';
import { drizzle } from 'drizzle-orm/vercel-postgres';
import { assessments } from './schema';

export const db = drizzle(sql);

export { assessments };

export type Assessment = typeof assessments.$inferSelect;
export type NewAssessment = typeof assessments.$inferInsert;

export async function saveAssessment(data: {
  sessionId: string;
  audioDurationSeconds?: number;
  stressScore?: number;
  calmScore?: number;
  energyLevel?: number;
  rawEmotions?: string;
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
      calmScore: data.calmScore,
      energyLevel: data.energyLevel,
      rawEmotions: data.rawEmotions,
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
    .where(sql`${assessments.sessionId} = ${sessionId}`)
    .orderBy(sql`${assessments.createdAt} DESC`);

  return results;
}
