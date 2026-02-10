import { NextRequest, NextResponse } from 'next/server';
import { analyzeVoiceEmotions } from '@/lib/hume';
import { updatePromptEmotions, getPresenceAssessment } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string; num: string } }
) {
  try {
    const { id: shareableId, num } = params;
    const promptNumber = parseInt(num, 10) as 1 | 2 | 3 | 4;

    // Validate prompt number
    if (![1, 2, 3, 4].includes(promptNumber)) {
      return NextResponse.json(
        { success: false, error: 'Invalid prompt number' },
        { status: 400 }
      );
    }

    // Check assessment exists
    const assessment = await getPresenceAssessment(shareableId);
    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Assessment not found' },
        { status: 404 }
      );
    }

    // Get audio from form data
    const formData = await request.formData();
    const audioFile = formData.get('audio') as File;

    if (!audioFile) {
      return NextResponse.json(
        { success: false, error: 'No audio file provided' },
        { status: 400 }
      );
    }

    // Convert to buffer
    const arrayBuffer = await audioFile.arrayBuffer();
    const audioBuffer = Buffer.from(arrayBuffer);

    // Analyze with Hume
    const emotions = await analyzeVoiceEmotions(audioBuffer);

    // Update assessment with emotions for this prompt
    await updatePromptEmotions(shareableId, promptNumber, emotions);

    return NextResponse.json({
      success: true,
      promptNumber,
      emotionCount: emotions.length,
      topEmotions: emotions.slice(0, 5),
    });
  } catch (error) {
    console.error('Error processing prompt:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process recording' },
      { status: 500 }
    );
  }
}
