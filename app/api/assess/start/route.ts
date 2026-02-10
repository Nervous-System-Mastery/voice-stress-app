import { NextResponse } from 'next/server';
import { createPresenceAssessment } from '@/lib/db';

export async function POST() {
  try {
    const assessment = await createPresenceAssessment();

    return NextResponse.json({
      success: true,
      shareableId: assessment.shareableId,
    });
  } catch (error) {
    console.error('Error creating assessment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create assessment' },
      { status: 500 }
    );
  }
}
