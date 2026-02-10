const HUME_API_KEY = process.env.HUME_API_KEY!;

export interface EmotionScore {
  name: string;
  score: number;
}

// Simple emotions-only analysis for Executive Presence Assessment
export async function analyzeVoiceEmotions(audioBuffer: Buffer): Promise<EmotionScore[]> {
  const result = await analyzeVoice(audioBuffer);
  return result.emotions;
}

export interface VoiceAnalysisResult {
  emotions: EmotionScore[];
  stressScore: number;
  calmScore: number;
  energyLevel: number;
  timestamp: Date;
}

export async function analyzeVoice(audioBuffer: Buffer): Promise<VoiceAnalysisResult> {
  // Create a Blob from the buffer for multipart upload
  const audioBlob = new Blob([new Uint8Array(audioBuffer)], { type: 'audio/webm' });

  // Create FormData for multipart upload
  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('json', JSON.stringify({
    models: {
      prosody: {},
    },
  }));

  // Start the batch job with file upload
  const response = await fetch('https://api.hume.ai/v0/batch/jobs', {
    method: 'POST',
    headers: {
      'X-Hume-Api-Key': HUME_API_KEY,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Hume API error: ${response.status} - ${errorText}`);
  }

  const jobData = await response.json();
  const jobId = jobData.job_id;

  // Poll for job completion
  let predictions = null;
  let attempts = 0;
  const maxAttempts = 60;

  while (attempts < maxAttempts) {
    await new Promise(resolve => setTimeout(resolve, 1000));

    const statusResponse = await fetch(`https://api.hume.ai/v0/batch/jobs/${jobId}`, {
      headers: {
        'X-Hume-Api-Key': HUME_API_KEY,
      },
    });

    if (!statusResponse.ok) {
      throw new Error(`Failed to get job status: ${statusResponse.status}`);
    }

    const statusData = await statusResponse.json();

    if (statusData.state.status === 'COMPLETED') {
      const predictionsResponse = await fetch(`https://api.hume.ai/v0/batch/jobs/${jobId}/predictions`, {
        headers: {
          'X-Hume-Api-Key': HUME_API_KEY,
        },
      });

      if (!predictionsResponse.ok) {
        throw new Error(`Failed to get predictions: ${predictionsResponse.status}`);
      }

      predictions = await predictionsResponse.json();
      break;
    } else if (statusData.state.status === 'FAILED') {
      throw new Error(`Job failed: ${statusData.state.message || 'Unknown error'}`);
    }

    attempts++;
  }

  if (!predictions) {
    throw new Error('Job timed out');
  }

  const emotions = extractEmotions(predictions);

  return {
    emotions,
    stressScore: calculateStressScore(emotions),
    calmScore: calculateCalmScore(emotions),
    energyLevel: calculateEnergyLevel(emotions),
    timestamp: new Date(),
  };
}

function extractEmotions(predictions: any): EmotionScore[] {
  const emotions: EmotionScore[] = [];

  try {
    const source = predictions[0]?.results?.predictions?.[0];

    if (source?.models?.prosody?.grouped_predictions?.[0]?.predictions) {
      const prosodyPredictions = source.models.prosody.grouped_predictions[0].predictions;

      for (const pred of prosodyPredictions) {
        if (pred.emotions) {
          for (const emotion of pred.emotions) {
            const existing = emotions.find(e => e.name === emotion.name);
            if (existing) {
              existing.score = (existing.score + emotion.score) / 2;
            } else {
              emotions.push({
                name: emotion.name,
                score: emotion.score,
              });
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Error parsing predictions:', error);
  }

  return emotions.sort((a, b) => b.score - a.score);
}

function calculateStressScore(emotions: EmotionScore[]): number {
  const stressIndicators = ['Anxiety', 'Distress', 'Fear', 'Tension', 'Stress', 'Nervousness'];
  const calmIndicators = ['Calmness', 'Contentment', 'Relief', 'Serenity'];

  let stressSum = 0;
  let calmSum = 0;

  for (const emotion of emotions) {
    if (stressIndicators.some(s => emotion.name.toLowerCase().includes(s.toLowerCase()))) {
      stressSum += emotion.score;
    }
    if (calmIndicators.some(c => emotion.name.toLowerCase().includes(c.toLowerCase()))) {
      calmSum += emotion.score;
    }
  }

  const rawScore = (stressSum - calmSum + 1) / 2;
  return Math.max(0, Math.min(100, rawScore * 100));
}

function calculateCalmScore(emotions: EmotionScore[]): number {
  const calmIndicators = ['Calmness', 'Contentment', 'Relief', 'Serenity', 'Relaxation'];

  let sum = 0;
  let count = 0;

  for (const emotion of emotions) {
    if (calmIndicators.some(c => emotion.name.toLowerCase().includes(c.toLowerCase()))) {
      sum += emotion.score;
      count++;
    }
  }

  return count > 0 ? Math.round((sum / count) * 100) : 50;
}

function calculateEnergyLevel(emotions: EmotionScore[]): number {
  const highEnergyIndicators = ['Excitement', 'Enthusiasm', 'Joy', 'Surprise', 'Anger'];
  const lowEnergyIndicators = ['Tiredness', 'Boredom', 'Sadness', 'Fatigue'];

  let highSum = 0;
  let lowSum = 0;

  for (const emotion of emotions) {
    if (highEnergyIndicators.some(h => emotion.name.toLowerCase().includes(h.toLowerCase()))) {
      highSum += emotion.score;
    }
    if (lowEnergyIndicators.some(l => emotion.name.toLowerCase().includes(l.toLowerCase()))) {
      lowSum += emotion.score;
    }
  }

  const rawScore = (highSum - lowSum + 1) / 2;
  return Math.max(0, Math.min(100, rawScore * 100));
}
