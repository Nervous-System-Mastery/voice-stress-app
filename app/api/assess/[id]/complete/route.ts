import { NextRequest, NextResponse } from 'next/server';
import { getPresenceAssessment, finalizePresenceAssessment } from '@/lib/db';
import { classifyFromPrompts, HumeEmotion } from '@/lib/classification';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: shareableId } = params;

    // Get the assessment
    const assessment = await getPresenceAssessment(shareableId);
    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Assessment not found' },
        { status: 404 }
      );
    }

    // Check all prompts are completed
    const promptEmotions = [
      assessment.prompt1Emotions as HumeEmotion[] | null,
      assessment.prompt2Emotions as HumeEmotion[] | null,
      assessment.prompt3Emotions as HumeEmotion[] | null,
      assessment.prompt4Emotions as HumeEmotion[] | null,
    ];

    const completedPrompts = promptEmotions.filter(e => e !== null).length;
    if (completedPrompts < 4) {
      return NextResponse.json(
        { success: false, error: `Only ${completedPrompts}/4 prompts completed` },
        { status: 400 }
      );
    }

    // Run classification
    const classification = classifyFromPrompts(promptEmotions);

    // Save to database
    const updated = await finalizePresenceAssessment(shareableId, {
      aggregatedEmotions: classification.aggregatedEmotions,
      archetype: classification.archetype,
      archetypeScore: classification.archetypeScore,
      secondaryArchetype: classification.secondaryArchetype || undefined,
      dominantShadow: classification.dominantShadow,
      hyperarousalScore: classification.hyperarousalScore,
      hypoarousalScore: classification.hypoarousalScore,
    });

    return NextResponse.json({
      success: true,
      archetype: classification.archetype,
      archetypeScore: classification.archetypeScore,
      secondaryArchetype: classification.secondaryArchetype,
      dominantShadow: classification.dominantShadow,
    });
  } catch (error) {
    console.error('Error completing assessment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to complete assessment' },
      { status: 500 }
    );
  }
}
