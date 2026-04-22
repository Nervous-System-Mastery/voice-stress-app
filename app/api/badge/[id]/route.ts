import { NextRequest, NextResponse } from 'next/server';
import { getPresenceAssessment } from '@/lib/db';
import { generateArchetypeBadge, generateFallbackBadge } from '@/lib/badge';
import type { ArchetypeId } from '@/lib/archetypes';

// Cache generated badges in memory (in production, use Redis or similar)
const badgeCache = new Map<string, { data: string; mimeType: string; timestamp: number }>();
const CACHE_TTL = 1000 * 60 * 60; // 1 hour

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: shareableId } = params;

    // Check cache first
    const cached = badgeCache.get(shareableId);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      const buffer = Buffer.from(cached.data, 'base64');
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': cached.mimeType,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // Get the assessment
    const assessment = await getPresenceAssessment(shareableId);
    if (!assessment || !assessment.archetype) {
      return NextResponse.json(
        { error: 'Assessment not found or incomplete' },
        { status: 404 }
      );
    }

    const archetypeId = assessment.archetype as ArchetypeId;

    // Try to generate with Gemini
    const badge = await generateArchetypeBadge(archetypeId);

    if (badge) {
      // Cache the result
      badgeCache.set(shareableId, {
        data: badge.imageBase64,
        mimeType: badge.mimeType,
        timestamp: Date.now(),
      });

      const buffer = Buffer.from(badge.imageBase64, 'base64');
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': badge.mimeType,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    // Fallback to SVG if Gemini fails
    const fallbackSvg = generateFallbackBadge(archetypeId);

    // Cache the fallback
    badgeCache.set(shareableId, {
      data: Buffer.from(fallbackSvg).toString('base64'),
      mimeType: 'image/svg+xml',
      timestamp: Date.now(),
    });

    return new NextResponse(fallbackSvg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Error generating badge:', error);
    return NextResponse.json(
      { error: 'Failed to generate badge' },
      { status: 500 }
    );
  }
}
