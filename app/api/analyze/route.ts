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

    const assessment = await saveAssessment({
      sessionId,
      audioDurationSeconds: duration,
      stressScore: result.stressScore,
      calmScore: result.calmScore,
      energyLevel: result.energyLevel,
      rawEmotions: JSON.stringify(result.emotions),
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
        emotions: result.emotions,
        timestamp: result.timestamp,
      },
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze voice' },
      { status: 500 }
    );
  }
}
