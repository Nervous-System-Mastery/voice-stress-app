'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { PromptStepper } from '@/components/PromptStepper'
import { RecordingPrompt } from '@/components/RecordingPrompt'
import { AnalyzingState } from '@/components/AnalyzingState'
import { getPrompt, getTotalPrompts } from '@/lib/prompts'

type AssessmentState =
  | 'starting'
  | 'recording'
  | 'analyzing'
  | 'classifying'
  | 'complete'
  | 'error'

export default function AssessPage() {
  const router = useRouter()
  const [state, setState] = useState<AssessmentState>('starting')
  const [shareableId, setShareableId] = useState<string | null>(null)
  const [currentPromptNum, setCurrentPromptNum] = useState(1)
  const [completedPrompts, setCompletedPrompts] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)

  // Start the assessment
  const startAssessment = useCallback(async () => {
    try {
      setState('starting')
      const response = await fetch('/api/assess/start', { method: 'POST' })
      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to start assessment')
      }

      setShareableId(data.shareableId)
      setState('recording')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start')
      setState('error')
    }
  }, [])

  // Handle recording completion
  const handleRecordingComplete = useCallback(async (audioBlob: Blob, duration: number) => {
    if (!shareableId) return

    setState('analyzing')

    try {
      // Create form data with audio
      const formData = new FormData()
      formData.append('audio', audioBlob, 'recording.webm')

      // Submit to API
      const response = await fetch(
        `/api/assess/${shareableId}/prompt/${currentPromptNum}`,
        {
          method: 'POST',
          body: formData,
        }
      )

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to analyze recording')
      }

      // Mark prompt as completed
      const newCompleted = [...completedPrompts, currentPromptNum]
      setCompletedPrompts(newCompleted)

      // Check if all prompts are done
      if (newCompleted.length >= getTotalPrompts()) {
        // Finalize the assessment
        setState('classifying')
        await finalizeAssessment()
      } else {
        // Move to next prompt
        setCurrentPromptNum(currentPromptNum + 1)
        setState('recording')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed')
      setState('error')
    }
  }, [shareableId, currentPromptNum, completedPrompts])

  // Finalize and get classification
  const finalizeAssessment = useCallback(async () => {
    if (!shareableId) return

    try {
      const response = await fetch(`/api/assess/${shareableId}/complete`, {
        method: 'POST',
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to complete assessment')
      }

      // Redirect to results
      setState('complete')
      router.push(`/results/${shareableId}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Classification failed')
      setState('error')
    }
  }, [shareableId, router])

  // Start automatically on mount
  useEffect(() => {
    startAssessment()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const currentPrompt = getPrompt(currentPromptNum)

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Executive Presence Assessment
          </h1>
          <p className="text-muted">
            {state === 'starting' && 'Setting up your assessment...'}
            {state === 'recording' && 'Record your response to each scenario'}
            {state === 'analyzing' && 'Analyzing your vocal patterns...'}
            {state === 'classifying' && 'Determining your archetype...'}
          </p>
        </div>

        {/* Error state */}
        {state === 'error' && (
          <div className="text-center">
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-6">
              <p className="text-red-400">{error}</p>
            </div>
            <button
              onClick={() => {
                setError(null)
                startAssessment()
              }}
              className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-dim transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Starting state */}
        {state === 'starting' && (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Recording state */}
        {state === 'recording' && currentPrompt && (
          <>
            <PromptStepper
              currentPrompt={currentPromptNum}
              completedPrompts={completedPrompts}
            />
            <RecordingPrompt
              prompt={currentPrompt}
              onRecordingComplete={handleRecordingComplete}
            />
          </>
        )}

        {/* Analyzing state */}
        {(state === 'analyzing' || state === 'classifying') && (
          <div className="py-12">
            <AnalyzingState />
            <p className="text-center text-muted mt-6">
              {state === 'analyzing'
                ? `Analyzing prompt ${currentPromptNum} of ${getTotalPrompts()}...`
                : 'Calculating your Executive Presence archetype...'}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
