'use client'

import { useState, useCallback, useEffect } from 'react'
import { RecordButton } from '@/components/RecordButton'
import { PromptCard } from '@/components/PromptCard'
import { AnalyzingState } from '@/components/AnalyzingState'
import { ResultsDisplay } from '@/components/ResultsDisplay'
import { HistoryList } from '@/components/HistoryList'
import { getOrCreateSessionId } from '@/lib/session'
import type { AnalysisResult } from '@/lib/types'

type AppState = 'ready' | 'analyzing' | 'results'

export default function Home() {
  const [state, setState] = useState<AppState>('ready')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [sessionId, setSessionId] = useState<string>('')

  useEffect(() => {
    setSessionId(getOrCreateSessionId())
  }, [])

  const handleRecordingComplete = useCallback(
    async (audioBlob: Blob, duration: number) => {
      setState('analyzing')
      setError(null)

      try {
        const formData = new FormData()
        formData.append('audio', audioBlob, 'recording.webm')
        formData.append('sessionId', sessionId)
        formData.append('duration', duration.toString())

        const response = await fetch('/api/analyze', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          const err = await response.json()
          throw new Error(err.error || 'Analysis failed')
        }

        const data = await response.json()
        setResult(data.assessment)
        setState('results')
      } catch (err) {
        console.error('Analysis error:', err)
        setError(err instanceof Error ? err.message : 'Something went wrong')
        setState('ready')
      }
    },
    [sessionId]
  )

  const handleNewAssessment = useCallback(() => {
    setState('ready')
    setResult(null)
  }, [])

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Voice Stress Assessment
          </h1>
          <p className="text-muted">
            Analyze stress levels through your voice
          </p>
        </header>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => setShowHistory(false)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !showHistory
                ? 'bg-primary/10 text-primary'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Assessment
          </button>
          <button
            onClick={() => setShowHistory(true)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              showHistory
                ? 'bg-primary/10 text-primary'
                : 'text-muted hover:text-foreground'
            }`}
          >
            History
          </button>
        </div>

        {/* Main Content */}
        {showHistory ? (
          <HistoryList />
        ) : (
          <>
            {state === 'ready' && (
              <div className="space-y-10 animate-fade-in">
                <PromptCard />
                <RecordButton onRecordingComplete={handleRecordingComplete} />
                {error && (
                  <div className="text-center">
                    <p className="text-accent text-sm">{error}</p>
                    <button
                      onClick={() => setError(null)}
                      className="text-muted text-xs mt-2 hover:text-foreground"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            )}

            {state === 'analyzing' && <AnalyzingState />}

            {state === 'results' && result && (
              <ResultsDisplay
                result={result}
                onNewAssessment={handleNewAssessment}
              />
            )}
          </>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-xs text-muted/50">
          Powered by Hume AI Expression Measurement
        </footer>
      </div>
    </main>
  )
}
