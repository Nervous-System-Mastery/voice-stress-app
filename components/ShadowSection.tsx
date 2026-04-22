'use client'

interface ShadowSectionProps {
  archetype: {
    hyperarousalShadow: { name: string; description: string }
    hypoarousalShadow: { name: string; description: string }
  }
  dominantShadow: string
  hyperarousalScore: number
  hypoarousalScore: number
}

export function ShadowSection({
  archetype,
  dominantShadow,
  hyperarousalScore,
  hypoarousalScore,
}: ShadowSectionProps) {
  const isHyperarousalDominant = dominantShadow === 'hyperarousal'
  const isHypoarousalDominant = dominantShadow === 'hypoarousal'
  const isBalanced = dominantShadow === 'balanced'

  return (
    <div className="mt-8 space-y-6">
      <h3 className="text-xl font-semibold text-foreground">
        Your Shadow Patterns
      </h3>

      {/* Dominant shadow callout */}
      {!isBalanced && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-primary">
            <span className="font-medium">Your dominant tendency:</span>{' '}
            {isHyperarousalDominant
              ? 'Under stress, you tend toward activation and overdrive.'
              : 'Under stress, you tend toward withdrawal and shutdown.'}
          </p>
        </div>
      )}

      {isBalanced && (
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
          <p className="text-sm text-primary">
            <span className="font-medium">Balanced response:</span>{' '}
            Your nervous system shows good equilibrium between activation and rest patterns.
          </p>
        </div>
      )}

      {/* Shadow cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Hyperarousal shadow */}
        <div
          className={`
            bg-surface border rounded-xl p-5 transition-all
            ${isHyperarousalDominant
              ? 'border-amber-500/50 ring-1 ring-amber-500/20'
              : 'border-border'
            }
          `}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className={`
              w-2 h-2 rounded-full
              ${isHyperarousalDominant ? 'bg-amber-500' : 'bg-muted'}
            `} />
            <h4 className="font-medium text-foreground">
              {archetype.hyperarousalShadow.name}
            </h4>
            {isHyperarousalDominant && (
              <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded">
                Your pattern
              </span>
            )}
          </div>
          <p className="text-sm text-muted leading-relaxed">
            {archetype.hyperarousalShadow.description}
          </p>

          {/* Score bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted mb-1">
              <span>Activation level</span>
              <span>{Math.round(hyperarousalScore * 100)}%</span>
            </div>
            <div className="h-1.5 bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500/70 rounded-full transition-all duration-500"
                style={{ width: `${hyperarousalScore * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Hypoarousal shadow */}
        <div
          className={`
            bg-surface border rounded-xl p-5 transition-all
            ${isHypoarousalDominant
              ? 'border-blue-500/50 ring-1 ring-blue-500/20'
              : 'border-border'
            }
          `}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className={`
              w-2 h-2 rounded-full
              ${isHypoarousalDominant ? 'bg-blue-500' : 'bg-muted'}
            `} />
            <h4 className="font-medium text-foreground">
              {archetype.hypoarousalShadow.name}
            </h4>
            {isHypoarousalDominant && (
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">
                Your pattern
              </span>
            )}
          </div>
          <p className="text-sm text-muted leading-relaxed">
            {archetype.hypoarousalShadow.description}
          </p>

          {/* Score bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-muted mb-1">
              <span>Shutdown level</span>
              <span>{Math.round(hypoarousalScore * 100)}%</span>
            </div>
            <div className="h-1.5 bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500/70 rounded-full transition-all duration-500"
                style={{ width: `${hypoarousalScore * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
