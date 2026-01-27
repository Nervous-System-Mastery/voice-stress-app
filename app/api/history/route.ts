import { NextRequest, NextResponse } from 'next/server'
import { db, assessments } from '@/lib/db'
import { eq, desc } from 'drizzle-orm'

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('sessionId')

  if (!sessionId) {
    return NextResponse.json(
      { error: 'No session ID provided' },
      { status: 400 }
    )
  }

  try {
    const results = await db
      .select({
        id: assessments.id,
        createdAt: assessments.createdAt,
        stressScore: assessments.stressScore,
        stressLevel: assessments.stressLevel,
        topEmotions: assessments.topEmotions,
        notes: assessments.notes,
        distress: assessments.distress,
        calmness: assessments.calmness,
        tiredness: assessments.tiredness,
      })
      .from(assessments)
      .where(eq(assessments.sessionId, sessionId))
      .orderBy(desc(assessments.createdAt))
      .limit(20)

    return NextResponse.json(results)
  } catch (error) {
    console.error('History fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch history' },
      { status: 500 }
    )
  }
}
