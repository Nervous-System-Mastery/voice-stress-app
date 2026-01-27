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

    // Convert file to buffer
    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Analyze with Hume AI
    const result = await analyzeVoice(buffer);

    // Extract top emotions for database storage
    const topEmotions = result.emotions.slice(0, 10);
    const getEmotionScore = (name: string) => {
      const emotion = topEmotions.find(e => 
        e.name.toLowerCase().includes(name.toLowerCase())
      );
      return emotion ? emotion.score : null;
    };

    // Save to database
    const assessment = await saveAssessment({
      sessionId,
      audioDurationSeconds: duration,
      distress: getEmotionScore('distress'),
      anxiety: getEmotionScore('anxiety'),
      fear: getEmotionScore('fear'),
      tension: getEmotionScore('tension'),
      calmness: getEmotionScore('calmness'),
      contentment: getEmotionScore('contentment'),
      tiredness: getEmotionScore('tiredness'),
      excitement: getEmotionScore('excitement'),
      stressScore: result.stressScore,
      calmScore: result.calmScore,
      energyLevel: result.energyLevel,
      rawEmotions: JSON.stringify(result.emotions),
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
