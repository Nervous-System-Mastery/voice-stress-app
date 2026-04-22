import { NextRequest, NextResponse } from 'next/server';
import { getPresenceAssessment } from '@/lib/db';
import { getArchetype } from '@/lib/archetypes';
import { getPractices } from '@/lib/practices';
import type { ShadowType } from '@/lib/archetypes';

export async function GET(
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

    // Check if assessment is complete
    if (!assessment.archetype || !assessment.completedAt) {
      return NextResponse.json({
        success: true,
        status: 'incomplete',
        shareableId: assessment.shareableId,
        completedPrompts: [
          assessment.prompt1Emotions ? 1 : null,
          assessment.prompt2Emotions ? 2 : null,
          assessment.prompt3Emotions ? 3 : null,
          assessment.prompt4Emotions ? 4 : null,
        ].filter(Boolean),
      });
    }

    // Get archetype definition
    const archetypeId = assessment.archetype as keyof typeof import('@/lib/archetypes').ARCHETYPES;
    const archetype = getArchetype(archetypeId);
    const dominantShadow = (assessment.dominantShadow || 'balanced') as ShadowType;

    // Determine if full results should be shown (email captured)
    const hasEmail = !!assessment.email;

    // Base response (teaser)
    const response: Record<string, unknown> = {
      success: true,
      status: 'complete',
      shareableId: assessment.shareableId,
      hasEmail,

      // Archetype info (always shown)
      archetype: {
        id: archetype.id,
        name: archetype.name,
        tagline: archetype.tagline,
        groundedDescription: archetype.groundedDescription,
      },

      archetypeScore: assessment.archetypeScore,
      secondaryArchetype: assessment.secondaryArchetype,
    };

    // Full results (only if email captured)
    if (hasEmail) {
      const practices = getPractices(archetypeId, dominantShadow);

      response.fullArchetype = archetype;
      response.dominantShadow = dominantShadow;
      response.hyperarousalScore = assessment.hyperarousalScore;
      response.hypoarousalScore = assessment.hypoarousalScore;
      response.practices = practices;
      response.topEmotions = (assessment.aggregatedEmotions as Array<{ name: string; score: number }>)?.slice(0, 10);
    } else {
      // Teaser hints
      response.shadowTeaser = {
        dominant: dominantShadow,
        message: dominantShadow === 'hyperarousal'
          ? 'Under pressure, you tend toward activation...'
          : dominantShadow === 'hypoarousal'
          ? 'Under pressure, you tend toward withdrawal...'
          : 'Your nervous system shows good balance...',
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching assessment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assessment' },
      { status: 500 }
    );
  }
}
