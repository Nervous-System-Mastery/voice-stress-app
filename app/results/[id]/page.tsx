'use client'

import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'next/navigation'
import { ArchetypeCard } from '@/components/ArchetypeCard'
import { ShadowSection } from '@/components/ShadowSection'
import { PracticeCard } from '@/components/PracticeCard'
import { EmailCapture } from '@/components/EmailCapture'
import { ShareButton } from '@/components/ShareButton'

interface AssessmentResult {
  success: boolean
  status: 'incomplete' | 'complete'
  shareableId: string
  hasEmail: boolean
  archetype?: {
    id: string
    name: string
    tagline: string
    groundedDescription: string
  }
  archetypeScore?: number
  secondaryArchetype?: string
  shadowTeaser?: {
    dominant: string
    message: string
  }
  // Full results (when hasEmail)
  fullArchetype?: {
    id: string
    name: string
    tagline: string
    groundedDescription: string
    fullDescription: string
    hyperarousalShadow: { name: string; description: string }
    hypoarousalShadow: { name: string; description: string }
    growthEdge: string
  }
  dominantShadow?: string
  hyperarousalScore?: number
  hypoarousalScore?: number
  practices?: {
    intro: string
    practices: Array<{
      name: string
      description: string
      duration?: string
    }>
  }
  topEmotions?: Array<{ name: string; score: number }>
}

export default function ResultsPage() {
  const params = useParams()
  const shareableId = params.id as string

  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showEmailCapture, setShowEmailCapture] = useState(false)

  const fetchResults = useCallback(async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/assess/${shareableId}`)
      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Failed to load results')
      }

      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load results')
    } finally {
      setLoading(false)
    }
  }, [shareableId])

  useEffect(() => {
    fetchResults()
  }, [fetchResults])

  const handleEmailCaptured = useCallback(() => {
    setShowEmailCapture(false)
    fetchResults() // Reload to get full results
  }, [fetchResults])

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </main>
    )
  }

  if (error || !result) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Results Not Found
          </h1>
          <p className="text-muted mb-6">{error || 'Could not load your results.'}</p>
          <a
            href="/"
            className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dim transition-colors inline-block shadow-lg shadow-primary/20"
          >
            Take the Assessment
          </a>
        </div>
      </main>
    )
  }

  if (result.status === 'incomplete') {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Assessment In Progress
          </h1>
          <p className="text-muted mb-6">
            This assessment hasn't been completed yet.
          </p>
          <a
            href={`/assess?resume=${shareableId}`}
            className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dim transition-colors inline-block shadow-lg shadow-primary/20"
          >
            Continue Assessment
          </a>
        </div>
      </main>
    )
  }

  const hasFullAccess = result.hasEmail

  return (
    <main className="min-h-screen bg-background py-12 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-xs uppercase tracking-wider text-primary mb-2 block">
            Your Executive Presence Archetype
          </span>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            {result.archetype?.name}
          </h1>
          <p className="text-xl text-primary italic">
            "{result.archetype?.tagline}"
          </p>
        </div>

        {/* Archetype Card */}
        {result.archetype && (
          <ArchetypeCard
            archetype={hasFullAccess && result.fullArchetype ? result.fullArchetype : result.archetype}
            showFull={hasFullAccess}
          />
        )}

        {/* Teaser Content (no email) */}
        {!hasFullAccess && (
          <>
            {/* Shadow teaser */}
            <div className="mt-8 bg-surface border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Your Shadow Tendency
              </h3>
              <p className="text-muted">{result.shadowTeaser?.message}</p>

              {/* Blurred preview */}
              <div className="mt-4 relative">
                <div className="blur-sm opacity-50 pointer-events-none">
                  <div className="bg-background/50 rounded-lg p-4 mb-3">
                    <h4 className="font-medium text-foreground">Under pressure, you might...</h4>
                    <p className="text-muted text-sm mt-2">
                      Discover your specific shadow patterns and how they show up...
                    </p>
                  </div>
                  <div className="bg-background/50 rounded-lg p-4">
                    <h4 className="font-medium text-foreground">Practices for you</h4>
                    <p className="text-muted text-sm mt-2">
                      Get personalized practices to strengthen your presence...
                    </p>
                  </div>
                </div>

                {/* Unlock overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setShowEmailCapture(true)}
                    className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dim transition-all shadow-lg shadow-primary/20"
                  >
                    Unlock Your Full Profile
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Full Content (has email) */}
        {hasFullAccess && result.fullArchetype && (
          <>
            {/* Shadow sections */}
            <ShadowSection
              archetype={result.fullArchetype}
              dominantShadow={result.dominantShadow || 'balanced'}
              hyperarousalScore={result.hyperarousalScore || 0}
              hypoarousalScore={result.hypoarousalScore || 0}
            />

            {/* Practices */}
            {result.practices && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Practices for Your Pattern
                </h3>
                <p className="text-muted mb-6">{result.practices.intro}</p>

                <div className="space-y-4">
                  {result.practices.practices.map((practice, index) => (
                    <PracticeCard key={index} practice={practice} />
                  ))}
                </div>
              </div>
            )}

            {/* Share button */}
            <div className="mt-8 flex justify-center">
              <ShareButton
                shareableId={shareableId}
                archetypeName={result.fullArchetype.name}
              />
            </div>

            {/* NSM CTA */}
            <div className="mt-12 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Want to Build Lasting Vagal Authority?
              </h3>
              <p className="text-muted mb-6 max-w-md mx-auto">
                Nervous System Mastery is a 5-week cohort that helps you cultivate deep, embodied calm under pressure.
              </p>
              <a
                href="https://nsmastery.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-dim transition-colors shadow-lg shadow-primary/20"
              >
                Learn More
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </>
        )}

        {/* Email capture modal */}
        {showEmailCapture && (
          <EmailCapture
            shareableId={shareableId}
            onClose={() => setShowEmailCapture(false)}
            onSuccess={handleEmailCaptured}
          />
        )}
      </div>
    </main>
  )
}
