'use client'

interface ArchetypeData {
  id: string
  name: string
  tagline: string
  groundedDescription: string
  fullDescription?: string
  growthEdge?: string
}

interface ArchetypeCardProps {
  archetype: ArchetypeData
  showFull: boolean
}

export function ArchetypeCard({ archetype, showFull }: ArchetypeCardProps) {
  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-3">
        When You're Grounded
      </h3>
      <p className="text-muted leading-relaxed">
        {showFull && archetype.fullDescription
          ? archetype.fullDescription
          : archetype.groundedDescription}
      </p>

      {showFull && archetype.growthEdge && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-sm uppercase tracking-wider text-primary mb-2">
            Your Growth Edge
          </h4>
          <p className="text-muted">{archetype.growthEdge}</p>
        </div>
      )}
    </div>
  )
}
