import { HumeClient } from 'hume'
import type { AnalysisResult, EmotionScore } from './types'

// Stress-related emotions to track
const STRESS_INDICATORS = {
  highStress: ['Distress', 'Anxiety', 'Fear', 'Stress', 'Tension', 'Pain', 'Horror'],
  lowStress: ['Calmness', 'Contentment', 'Relief', 'Serenity', 'Satisfaction'],
  fatigue: ['Tiredness', 'Boredom', 'Sadness'],
}

export async function analyzeVoice(audioBuffer: Buffer): Promise<AnalysisResult> {
  const apiKey = process.env.HUME_API_KEY

  if (!apiKey) {
    throw new Error('HUME_API_KEY is not configured')
  }

  const client = new HumeClient({ apiKey })

  // Convert buffer to blob for the API (use Uint8Array for compatibility)
  const uint8Array = new Uint8Array(audioBuffer)
  const blob = new Blob([uint8Array], { type: 'audio/webm' })

  // Start batch job
  const job = await client.expressionMeasurement.batch.startInferenceJob({
    models: {
      prosody: {},
      language: {},
    },
    files: [blob],
  })

  // Poll until complete
  let status = await client.expressionMeasurement.batch.getJobDetails(job.jobId)

  while (status.state.status === 'QUEUED' || status.state.status === 'IN_PROGRESS') {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    status = await client.expressionMeasurement.batch.getJobDetails(job.jobId)
  }

  if (status.state.status === 'FAILED') {
    throw new Error(`Hume analysis failed: ${JSON.stringify(status.state)}`)
  }

  // Get predictions
  const predictions = await client.expressionMeasurement.batch.getJobPredictions(job.jobId)

  return processResults(predictions)
}

function processResults(predictions: any): AnalysisResult {
  const rawProsodyEmotions: Record<string, number[]> = {}
  const rawLanguageEmotions: Record<string, number[]> = {}

  // Process each file's predictions
  for (const filePred of predictions) {
    if (!filePred.results?.predictions) continue

    for (const prediction of filePred.results.predictions) {
      // Process prosody (voice tone) results
      if (prediction.models?.prosody?.groupedPredictions) {
        for (const group of prediction.models.prosody.groupedPredictions) {
          for (const pred of group.predictions) {
            for (const emotion of pred.emotions) {
              if (!rawProsodyEmotions[emotion.name]) {
                rawProsodyEmotions[emotion.name] = []
              }
              rawProsodyEmotions[emotion.name].push(emotion.score)
            }
          }
        }
      }

      // Process language (word content) results
      if (prediction.models?.language?.groupedPredictions) {
        for (const group of prediction.models.language.groupedPredictions) {
          for (const pred of group.predictions) {
            for (const emotion of pred.emotions) {
              if (!rawLanguageEmotions[emotion.name]) {
                rawLanguageEmotions[emotion.name] = []
              }
              rawLanguageEmotions[emotion.name].push(emotion.score)
            }
          }
        }
      }
    }
  }

  // Average the scores
  const avgProsody: Record<string, number> = {}
  const avgLanguage: Record<string, number> = {}

  for (const [emotion, scores] of Object.entries(rawProsodyEmotions)) {
    avgProsody[emotion] = scores.reduce((a, b) => a + b, 0) / scores.length
  }

  for (const [emotion, scores] of Object.entries(rawLanguageEmotions)) {
    avgLanguage[emotion] = scores.reduce((a, b) => a + b, 0) / scores.length
  }

  // Categorize stress indicators
  const stressIndicators = {
    highStress: {} as Record<string, number>,
    lowStress: {} as Record<string, number>,
    fatigue: {} as Record<string, number>,
  }

  for (const [emotion, score] of Object.entries(avgProsody)) {
    if (STRESS_INDICATORS.highStress.includes(emotion)) {
      stressIndicators.highStress[emotion] = score
    }
    if (STRESS_INDICATORS.lowStress.includes(emotion)) {
      stressIndicators.lowStress[emotion] = score
    }
    if (STRESS_INDICATORS.fatigue.includes(emotion)) {
      stressIndicators.fatigue[emotion] = score
    }
  }

  // Calculate composite stress score (0-100)
  const highStressValues = Object.values(stressIndicators.highStress)
  const lowStressValues = Object.values(stressIndicators.lowStress)

  const avgHighStress =
    highStressValues.length > 0
      ? highStressValues.reduce((a, b) => a + b, 0) / highStressValues.length
      : 0

  const avgLowStress =
    lowStressValues.length > 0
      ? lowStressValues.reduce((a, b) => a + b, 0) / lowStressValues.length
      : 0

  // Composite: high stress contributes positively, calmness negatively
  const rawStressScore = avgHighStress * 100 - avgLowStress * 30
  const stressScore = Math.max(0, Math.min(100, rawStressScore + 30)) // Normalize to 0-100

  // Determine stress level
  let stressLevel: 'calm' | 'neutral' | 'moderate' | 'elevated'
  if (stressScore < 25) {
    stressLevel = 'calm'
  } else if (stressScore < 45) {
    stressLevel = 'neutral'
  } else if (stressScore < 65) {
    stressLevel = 'moderate'
  } else {
    stressLevel = 'elevated'
  }

  // Get top emotions
  const sortedEmotions = Object.entries(avgProsody)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([emotion, score]): EmotionScore => ({ emotion, score }))

  // Generate notes
  const notes: string[] = []

  if (stressLevel === 'elevated') {
    notes.push('Voice patterns suggest elevated stress levels')
  } else if (stressLevel === 'moderate') {
    notes.push('Voice patterns suggest moderate stress')
  } else if (stressLevel === 'calm') {
    notes.push('Voice patterns suggest a calm state')
  } else {
    notes.push('Voice patterns are relatively neutral')
  }

  const fatigueValues = Object.values(stressIndicators.fatigue)
  if (fatigueValues.length > 0 && Math.max(...fatigueValues) > 0.3) {
    notes.push('Fatigue indicators detected in voice')
  }

  return {
    stressScore: Math.round(stressScore),
    stressLevel,
    stressIndicators,
    topEmotions: sortedEmotions,
    notes,
    rawProsodyEmotions: avgProsody,
    rawLanguageEmotions: avgLanguage,
  }
}
