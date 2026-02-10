'use client'

import { RECORDING_PROMPTS } from '@/lib/prompts'

interface PromptStepperProps {
  currentPrompt: number
  completedPrompts: number[]
}

export function PromptStepper({ currentPrompt, completedPrompts }: PromptStepperProps) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {RECORDING_PROMPTS.map((prompt, index) => {
        const promptNum = prompt.id
        const isCompleted = completedPrompts.includes(promptNum)
        const isCurrent = currentPrompt === promptNum
        const isPending = !isCompleted && !isCurrent

        return (
          <div key={promptNum} className="flex items-center">
            {/* Step circle */}
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center
                text-sm font-medium transition-all duration-300
                ${isCompleted
                  ? 'bg-primary text-white'
                  : isCurrent
                  ? 'bg-primary/20 text-primary border-2 border-primary'
                  : 'bg-surface text-muted border border-border'
                }
              `}
            >
              {isCompleted ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                promptNum
              )}
            </div>

            {/* Connector line */}
            {index < RECORDING_PROMPTS.length - 1 && (
              <div
                className={`
                  w-8 h-0.5 mx-1 transition-colors duration-300
                  ${isCompleted ? 'bg-primary' : 'bg-border'}
                `}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
