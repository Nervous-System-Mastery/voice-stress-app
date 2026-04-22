import { NextRequest, NextResponse } from 'next/server';
import { getPresenceAssessment, capturePresenceEmail } from '@/lib/db';

const CONVERTKIT_API_KEY = process.env.CONVERTKIT_API_KEY;
const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: shareableId } = params;
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Valid email required' },
        { status: 400 }
      );
    }

    // Get the assessment
    const assessment = await getPresenceAssessment(shareableId);
    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Assessment not found' },
        { status: 404 }
      );
    }

    if (!assessment.archetype) {
      return NextResponse.json(
        { success: false, error: 'Assessment not completed' },
        { status: 400 }
      );
    }

    // Save email to database
    await capturePresenceEmail(shareableId, email);

    // Subscribe to ConvertKit if configured
    if (CONVERTKIT_API_KEY && CONVERTKIT_FORM_ID) {
      try {
        await subscribeToConvertKit(email, {
          archetype: assessment.archetype,
          dominantShadow: assessment.dominantShadow || 'balanced',
          shareableId,
        });
      } catch (ckError) {
        console.error('ConvertKit subscription error:', ckError);
        // Don't fail the request if CK fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Email captured successfully',
    });
  } catch (error) {
    console.error('Error capturing email:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to capture email' },
      { status: 500 }
    );
  }
}

async function subscribeToConvertKit(
  email: string,
  data: {
    archetype: string;
    dominantShadow: string;
    shareableId: string;
  }
) {
  const response = await fetch(
    `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: CONVERTKIT_API_KEY,
        email,
        tags: [
          'executive-presence-assessment',
          `archetype-${data.archetype}`,
          `shadow-${data.dominantShadow}`,
        ],
        fields: {
          presence_archetype: data.archetype,
          presence_shadow: data.dominantShadow,
          presence_result_url: `${process.env.NEXT_PUBLIC_BASE_URL}/results/${data.shareableId}`,
        },
      }),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ConvertKit API error: ${response.status} - ${errorText}`);
  }

  return response.json();
}
