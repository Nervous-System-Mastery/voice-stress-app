export interface EmotionScore {
  emotion: string
  score: number
}

export interface StressIndicators {
  highStress: Record<string, number>
  lowStress: Record<string, number>
  fatigue: Record<string, number>
}

export interface AnalysisResult {
  stressScore: number
  stressLevel: 'calm' | 'neutral' | 'moderate' | 'elevated'
  stressIndicators: StressIndicators
  topEmotions: EmotionScore[]
  notes: string[]
  rawProsodyEmotions: Record<string, number>
  rawLanguageEmotions: Record<string, number>
  audioDurationSeconds?: number
}

export interface AssessmentRecord {
  id: string
  sessionId: string
  createdAt: Date
  stressScore: number
  stressLevel: string
  topEmotions: EmotionScore[]
  notes: string[]
}
