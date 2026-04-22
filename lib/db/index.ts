import { sql } from '@vercel/postgres';
import { drizzle } from 'drizzle-orm/vercel-postgres';
import { eq, desc } from 'drizzle-orm';
import { assessments, executivePresenceAssessments } from './schema';
import { nanoid } from 'nanoid';

export const db = drizzle(sql);

export { assessments, executivePresenceAssessments };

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

// ============================================
// Executive Presence Assessment Functions
// ============================================

export type ExecutivePresenceAssessment = typeof executivePresenceAssessments.$inferSelect;

// Generate a short, URL-friendly shareable ID
function generateShareableId(): string {
  return nanoid(10); // 10 chars, URL-safe
}

// Create a new assessment session
export async function createPresenceAssessment(): Promise<ExecutivePresenceAssessment> {
  const [result] = await db
    .insert(executivePresenceAssessments)
    .values({
      shareableId: generateShareableId(),
    })
    .returning();

  return result;
}

// Update emotions for a specific prompt (1-4)
export async function updatePromptEmotions(
  shareableId: string,
  promptNumber: 1 | 2 | 3 | 4,
  emotions: unknown
): Promise<ExecutivePresenceAssessment | null> {
  // Build the update object dynamically based on prompt number
  const updateData: Record<string, unknown> = {};

  if (promptNumber === 1) updateData.prompt1Emotions = emotions;
  else if (promptNumber === 2) updateData.prompt2Emotions = emotions;
  else if (promptNumber === 3) updateData.prompt3Emotions = emotions;
  else if (promptNumber === 4) updateData.prompt4Emotions = emotions;

  const [result] = await db
    .update(executivePresenceAssessments)
    .set(updateData)
    .where(eq(executivePresenceAssessments.shareableId, shareableId))
    .returning();

  return result || null;
}

// Finalize assessment with classification results
export async function finalizePresenceAssessment(
  shareableId: string,
  data: {
    aggregatedEmotions: unknown;
    archetype: string;
    archetypeScore: number;
    secondaryArchetype?: string;
    dominantShadow: string;
    hyperarousalScore: number;
    hypoarousalScore: number;
  }
): Promise<ExecutivePresenceAssessment | null> {
  const [result] = await db
    .update(executivePresenceAssessments)
    .set({
      aggregatedEmotions: data.aggregatedEmotions,
      archetype: data.archetype,
      archetypeScore: data.archetypeScore,
      secondaryArchetype: data.secondaryArchetype,
      dominantShadow: data.dominantShadow,
      hyperarousalScore: data.hyperarousalScore,
      hypoarousalScore: data.hypoarousalScore,
      completedAt: new Date(),
    })
    .where(eq(executivePresenceAssessments.shareableId, shareableId))
    .returning();

  return result || null;
}

// Capture email for full report access
export async function capturePresenceEmail(
  shareableId: string,
  email: string
): Promise<ExecutivePresenceAssessment | null> {
  const [result] = await db
    .update(executivePresenceAssessments)
    .set({
      email: email,
      emailCapturedAt: new Date(),
    })
    .where(eq(executivePresenceAssessments.shareableId, shareableId))
    .returning();

  return result || null;
}

// Get assessment by shareable ID
export async function getPresenceAssessment(
  shareableId: string
): Promise<ExecutivePresenceAssessment | null> {
  const [result] = await db
    .select()
    .from(executivePresenceAssessments)
    .where(eq(executivePresenceAssessments.shareableId, shareableId));

  return result || null;
}
