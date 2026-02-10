'use client'

import type { AnalysisResult } from '@/lib/types'

interface ResultsDisplayProps {
  result: AnalysisResult
  onNewAssessment: () => void
}

const stressLevelConfig = {
  calm: {
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400',
    label: 'Calm',
    description: 'Your voice indicates a relaxed, peaceful state',
  },
  neutral: {
    color: 'text-blue-400',
    bgColor: 'bg-blue-400',
    label: 'Neutral',
    description: 'Your voice patterns are balanced',
  },
  moderate: {
    color: 'text-amber-400',
    bgColor: 'bg-amber-400',
    label: 'Moderate',
    description: 'Some stress indicators detected in your voice',
  },
  elevated: {
    color: 'text-red-400',
    bgColor: 'bg-red-400',
    label: 'Elevated',
    description: 'Notable stress patterns detected in your voice',
  },
}

export function ResultsDisplay({ result, onNewAssessment }: ResultsDisplayProps) {
  const config = stressLevelConfig[result.stressLevel] || stressLevelConfig.neutral

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8 animate-fade-in">
      {/* Stress Score Card */}
      <div className="bg-surface border border-border rounded-2xl p-8 text-center">
        <div className="text-xs uppercase tracking-widest text-muted mb-4">
          Stress Level
        </div>

        {/* Score Circle */}
        <div className="relative w-40 h-40 mx-auto mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-border"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${result.stressScore * 2.83} 283`}
              className={config.color}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${config.color}`}>
              {result.stressScore}
            </span>
            <span className="text-xs text-muted">/ 100</span>
          </div>
        </div>

        <h2 className={`text-2xl font-semibold mb-2 ${config.color}`}>
          {config.label}
        </h2>
        <p className="text-muted">{config.description}</p>
      </div>

      {/* Top Emotions */}
      <div className="bg-surface border border-border rounded-2xl p-6">
        <h3 className="text-sm uppercase tracking-widest text-muted mb-4">
          Detected Emotions
        </h3>
        <div className="space-y-3">
          {result.topEmotions.map((item, index) => (
            <div key={item.emotion} className="flex items-center gap-4">
              <span className="w-6 text-muted text-sm">{index + 1}.</span>
              <span className="flex-1 text-foreground">{item.emotion}</span>
              <div className="w-32 h-2 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${item.score * 100}%` }}
                />
              </div>
              <span className="w-12 text-right text-muted text-sm font-mono">
                {(item.score * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Stress Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* High Stress */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h4 className="text-xs uppercase tracking-widest text-red-400 mb-3">
            Stress Markers
          </h4>
          <div className="space-y-2">
            {Object.entries(result.stressIndicators.highStress)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 3)
              .map(([emotion, score]) => (
                <div key={emotion} className="flex justify-between text-sm">
                  <span className="text-muted">{emotion}</span>
                  <span className="text-foreground font-mono">
                    {(score * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Low Stress / Calm */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h4 className="text-xs uppercase tracking-widest text-emerald-400 mb-3">
            Calm Markers
          </h4>
          <div className="space-y-2">
            {Object.entries(result.stressIndicators.lowStress)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 3)
              .map(([emotion, score]) => (
                <div key={emotion} className="flex justify-between text-sm">
                  <span className="text-muted">{emotion}</span>
                  <span className="text-foreground font-mono">
                    {(score * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
          </div>
        </div>

        {/* Fatigue */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <h4 className="text-xs uppercase tracking-widest text-amber-400 mb-3">
            Fatigue Markers
          </h4>
          <div className="space-y-2">
            {Object.entries(result.stressIndicators.fatigue)
              .sort(([, a], [, b]) => b - a)
              .slice(0, 3)
              .map(([emotion, score]) => (
                <div key={emotion} className="flex justify-between text-sm">
                  <span className="text-muted">{emotion}</span>
                  <span className="text-foreground font-mono">
                    {(score * 100).toFixed(0)}%
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Notes */}
      {result.notes.length > 0 && (
        <div className="bg-surface border border-border rounded-xl p-5">
          <h4 className="text-xs uppercase tracking-widest text-muted mb-3">
            Notes
          </h4>
          <ul className="space-y-1">
            {result.notes.map((note, index) => (
              <li key={index} className="text-foreground flex gap-2">
                <span className="text-primary">•</span>
                {note}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* New Assessment Button */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onNewAssessment}
          className="px-8 py-4 bg-primary text-white rounded-full
                     hover:bg-primary-dim transition-colors font-semibold uppercase tracking-wide shadow-lg shadow-primary/20"
        >
          New Assessment →
        </button>
      </div>
    </div>
  )
}
