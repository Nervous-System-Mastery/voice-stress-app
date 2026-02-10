'use client'

import { RecordingPrompt as PromptType } from '@/lib/prompts'
import { RecordButton } from './RecordButton'

interface RecordingPromptProps {
  prompt: PromptType
  onRecordingComplete: (audioBlob: Blob, duration: number) => void
  disabled?: boolean
}

export function RecordingPrompt({ prompt, onRecordingComplete, disabled }: RecordingPromptProps) {
  return (
    <div className="flex flex-col items-center text-center max-w-xl mx-auto">
      {/* Prompt title */}
      <div className="mb-2">
        <span className="text-xs uppercase tracking-wider text-muted">Prompt {prompt.id} of 4</span>
      </div>

      <h2 className="text-2xl font-semibold text-foreground mb-4">
        {prompt.title}
      </h2>

      {/* Scenario card */}
      <div className="bg-surface border border-border rounded-xl p-6 mb-6 w-full">
        <p className="text-muted mb-4 italic">
          "{prompt.scenario}"
        </p>
        <p className="text-foreground font-medium">
          {prompt.instruction}
        </p>
      </div>

      {/* Duration hint */}
      <p className="text-sm text-muted mb-8">
        Suggested duration: {prompt.duration}
      </p>

      {/* Record button */}
      <RecordButton
        onRecordingComplete={onRecordingComplete}
        disabled={disabled}
      />
    </div>
  )
}
