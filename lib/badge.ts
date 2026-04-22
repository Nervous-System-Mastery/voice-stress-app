// Badge generation using Gemini Nano Banana

import { GoogleGenerativeAI } from '@google/generative-ai';
import { ArchetypeId, getArchetype } from './archetypes';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

// Badge color schemes for each archetype
const ARCHETYPE_COLORS: Record<ArchetypeId, { primary: string; accent: string; mood: string }> = {
  commander: {
    primary: 'deep navy blue',
    accent: 'gold',
    mood: 'powerful and decisive',
  },
  sage: {
    primary: 'deep forest green',
    accent: 'soft gold',
    mood: 'wise and grounded',
  },
  spark: {
    primary: 'vibrant coral orange',
    accent: 'warm yellow',
    mood: 'energetic and alive',
  },
  anchor: {
    primary: 'calm teal',
    accent: 'soft silver',
    mood: 'steady and reliable',
  },
  diplomat: {
    primary: 'warm rose',
    accent: 'soft copper',
    mood: 'warm and connected',
  },
  visionary: {
    primary: 'deep purple',
    accent: 'electric cyan',
    mood: 'expansive and inspiring',
  },
};

export interface BadgeResult {
  imageBase64: string;
  mimeType: string;
}

export async function generateArchetypeBadge(
  archetypeId: ArchetypeId
): Promise<BadgeResult | null> {
  if (!GOOGLE_API_KEY) {
    console.error('GOOGLE_API_KEY not set');
    return null;
  }

  const archetype = getArchetype(archetypeId);
  const colors = ARCHETYPE_COLORS[archetypeId];

  const prompt = `Create a minimalist, elegant badge design for an executive presence archetype called "${archetype.name}".

Design requirements:
- Square format (1:1 aspect ratio)
- Modern, clean aesthetic suitable for social media sharing
- Primary color: ${colors.primary}
- Accent color: ${colors.accent}
- Overall mood: ${colors.mood}
- Include the text "${archetype.name}" prominently
- Include the tagline "${archetype.tagline}" in smaller text below
- Add subtle abstract elements that evoke ${colors.mood} energy
- Include "Executive Presence Assessment" in very small text at the bottom
- Professional, high-end look similar to luxury brand aesthetics
- No busy patterns - keep it sophisticated and minimal
- The design should feel like something someone would proudly share on LinkedIn`;

  try {
    const genAI = new GoogleGenerativeAI(GOOGLE_API_KEY);

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      generationConfig: {
        // @ts-expect-error - responseModalities is valid but not in types yet
        responseModalities: ['Text', 'Image'],
      },
    });

    const response = await model.generateContent(prompt);
    const result = response.response;

    // Extract image from response
    for (const candidate of result.candidates || []) {
      for (const part of candidate.content?.parts || []) {
        if ('inlineData' in part && part.inlineData) {
          return {
            imageBase64: part.inlineData.data,
            mimeType: part.inlineData.mimeType || 'image/png',
          };
        }
      }
    }

    console.error('No image in Gemini response');
    return null;
  } catch (error) {
    console.error('Error generating badge:', error);
    return null;
  }
}

// Fallback: Generate a simple SVG badge if Gemini fails
export function generateFallbackBadge(archetypeId: ArchetypeId): string {
  const archetype = getArchetype(archetypeId);
  const colors = {
    commander: { bg: '#1a365d', text: '#f6e05e' },
    sage: { bg: '#22543d', text: '#c6f6d5' },
    spark: { bg: '#c05621', text: '#fefcbf' },
    anchor: { bg: '#234e52', text: '#e6fffa' },
    diplomat: { bg: '#97266d', text: '#fed7e2' },
    visionary: { bg: '#553c9a', text: '#e9d8fd' },
  };

  const c = colors[archetypeId];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
    <rect width="600" height="600" fill="${c.bg}"/>
    <text x="300" y="260" font-family="system-ui, sans-serif" font-size="48" font-weight="bold" fill="${c.text}" text-anchor="middle">${archetype.name}</text>
    <text x="300" y="320" font-family="system-ui, sans-serif" font-size="20" fill="${c.text}" text-anchor="middle" opacity="0.8">"${archetype.tagline}"</text>
    <text x="300" y="520" font-family="system-ui, sans-serif" font-size="14" fill="${c.text}" text-anchor="middle" opacity="0.6">Executive Presence Assessment</text>
    <text x="300" y="545" font-family="system-ui, sans-serif" font-size="12" fill="${c.text}" text-anchor="middle" opacity="0.4">nsmastery.com</text>
  </svg>`;
}
