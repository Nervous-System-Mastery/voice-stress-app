import { NextRequest, NextResponse } from 'next/server'
import { analyzeVoice } from '@/lib/hume'
import { db, assessments } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File
    const sessionId = formData.get('sessionId') as string
    const duration = parseFloat(formData.get('duration') as string) || 0

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      )
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: 'No session ID provided' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await audioFile.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Analyze with Hume
    const result = await analyzeVoice(buffer)

    // Store in database
    const [assessment] = await db
      .insert(assessments)
      .values({
        sessionId,
        audioDurationSeconds: duration,
        distress: result.stressIndicators.highStress['Distress'] || null,
        anxiety: result.stressIndicators.highStress['Anxiety'] || null,
        fear: result.stressIndicators.highStress['Fear'] || null,
        tension: result.stressIndicators.highStress['Tension'] || null,
        calmness: result.stressIndicators.lowStress['Calmness'] || null,
        tiredness: result.stressIndicators.fatigue['Tiredness'] || null,
        stressScore: result.stressScore,
        stressLevel: result.stressLevel,
        rawProsodyEmotions: result.rawProsodyEmotions,
        rawLanguageEmotions: result.rawLanguageEmotions,
        topEmotions: result.topEmotions,
        notes: result.notes,
      })
      .returning()

    return NextResponse.json({
      id: assessment.id,
      ...result,
    })
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Analysis failed' },
      { status: 500 }
    )
  }
}
