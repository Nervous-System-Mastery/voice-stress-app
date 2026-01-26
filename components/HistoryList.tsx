'use client'

import { useEffect, useState } from 'react'
import { getOrCreateSessionId } from '@/lib/session'
import type { EmotionScore } from '@/lib/types'

interface HistoryItem {
  id: string
  createdAt: string
  stressScore: number
  stressLevel: string
  topEmotions: EmotionScore[]
  notes: string[]
}

const stressLevelColors: Record<string, string> = {
  calm: 'bg-emerald-400',
  neutral: 'bg-blue-400',
  moderate: 'bg-amber-400',
  elevated: 'bg-red-400',
}

export function HistoryList() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const sessionId = getOrCreateSessionId()
    if (!sessionId) return

    fetch(`/api/history?sessionId=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setHistory(data)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="text-center py-12 text-muted">
        Loading history...
      </div>
    )
  }

  if (history.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted mb-2">No assessments yet</p>
        <p className="text-sm text-muted/70">
          Complete your first voice assessment to see your history
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {history.map((item) => (
        <div
          key={item.id}
          className="bg-surface border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-3 h-3 rounded-full ${
                  stressLevelColors[item.stressLevel] || 'bg-gray-400'
                }`}
              />
              <span className="font-medium text-foreground capitalize">
                {item.stressLevel}
              </span>
              <span className="text-2xl font-bold text-foreground">
                {item.stressScore}
              </span>
            </div>
            <span className="text-sm text-muted">
              {new Date(item.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>

          {/* Top 3 emotions */}
          <div className="flex gap-2 flex-wrap">
            {(item.topEmotions || []).slice(0, 3).map((e) => (
              <span
                key={e.emotion}
                className="px-2 py-1 text-xs bg-border rounded-md text-muted"
              >
                {e.emotion} {(e.score * 100).toFixed(0)}%
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
