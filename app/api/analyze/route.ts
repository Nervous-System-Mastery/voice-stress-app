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

    // Build stress indicators from emotions
    const stressIndicators = {
      highStress: {} as Record<string, number>,
      lowStress: {} as Record<string, number>,
      fatigue: {} as Record<string, number>,
    };

    const highStressNames = ['anxiety', 'distress', 'fear', 'tension', 'stress', 'nervousness'];
    const lowStressNames = ['calmness', 'contentment', 'relief', 'serenity', 'relaxation'];
    const fatigueNames = ['tiredness', 'boredom', 'sadness', 'fatigue'];

    for (const emotion of result.emotions) {
      const name = emotion.name.toLowerCase();
      if (highStressNames.some(h => name.includes(h))) {
        stressIndicators.highStress[emotion.name] = emotion.score;
      }
      if (lowStressNames.some(l => name.includes(l))) {
        stressIndicators.lowStress[emotion.name] = emotion.score;
      }
      if (fatigueNames.some(f => name.includes(f))) {
        stressIndicators.fatigue[emotion.name] = emotion.score;
      }
    }

    // Generate notes based on analysis
    const notes: string[] = [];
    if (result.stressScore < 25) {
      notes.push('Your voice patterns indicate a calm, relaxed state.');
    } else if (result.stressScore > 75) {
      notes.push('Consider taking a few deep breaths to help reduce tension.');
    }

    return NextResponse.json({
      success: true,
      assessment: {
        id: assessment.id,
        stressScore: Math.round(result.stressScore),
        stressLevel: assessment.stressLevel,
        topEmotions,
        stressIndicators,
        notes,
        rawProsodyEmotions: Object.fromEntries(result.emotions.map(e => [e.name, e.score])),
        rawLanguageEmotions: {},
        audioDurationSeconds: duration,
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
