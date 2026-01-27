import { NextRequest, NextResponse } from 'next/server';
import { analyzeVoice } from '@/lib/hume';
import { saveAssessment } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;
    const sessionId = formData.get('sessionId') as string;
    const duration = parseFloat(formData.get('duration') as string) || 0;

    if (!audioFile) {
      return NextResponse.json(
        { error: 'No audio file provided' },
        { status: 400 }
      );
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await analyzeVoice(buffer);

    const getEmotionScore = (name: string) => {
      const emotion = result.emotions.find(e =>
        e.name.toLowerCase().includes(name.toLowerCase())
      );
      return emotion ? emotion.score : null;
    };

    // Determine stress level category based on score
    const getStressLevel = (score: number): string => {
      if (score < 25) return 'calm';
      if (score < 50) return 'neutral';
      if (score < 75) return 'moderate';
      return 'elevated';
    };

    // Get top 5 emotions for storage
    const topEmotions = result.emotions.slice(0, 5).map(e => ({
      emotion: e.name,
      score: e.score,
    }));

    const assessment = await saveAssessment({
      sessionId,
      audioDurationSeconds: duration,
      stressScore: result.stressScore,
      calmness: getEmotionScore('calmness') ?? undefined,
      tiredness: getEmotionScore('tiredness') ?? undefined,
      stressLevel: getStressLevel(result.stressScore),
      rawProsodyEmotions: result.emotions,
      topEmotions,
      distress: getEmotionScore('distress'),
      anxiety: getEmotionScore('anxiety'),
      fear: getEmotionScore('fear'),
      tension: getEmotionScore('tension'),
    });

    return NextResponse.json({
      success: true,
      assessment: {
        id: assessment.id,
        stressScore: result.stressScore,
        calmScore: result.calmScore,
        energyLevel: result.energyLevel,
        stressLevel: assessment.stressLevel,
        emotions: result.emotions,
        timestamp: result.timestamp,
      },
    });
  } catch (error) {
    console.error('Analysis error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Failed to analyze voice', details: errorMessage },
      { status: 500 }
    );
  }
}
