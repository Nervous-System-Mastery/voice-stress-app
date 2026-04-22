'use client'

interface PracticeCardProps {
  practice: {
    name: string
    description: string
    duration?: string
  }
}

export function PracticeCard({ practice }: PracticeCardProps) {
  return (
    <div className="bg-surface border border-border rounded-xl p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-medium text-foreground mb-2">
            {practice.name}
          </h4>
          <p className="text-sm text-muted leading-relaxed">
            {practice.description}
          </p>
        </div>

        {practice.duration && (
          <div className="flex-shrink-0">
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
              {practice.duration}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
