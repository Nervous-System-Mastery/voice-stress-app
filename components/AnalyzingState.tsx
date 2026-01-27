export function AnalyzingState() {
  return (
    <div className="flex flex-col items-center gap-6 py-12 animate-fade-in">
      {/* Animated rings */}
      <div className="relative w-32 h-32">
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" />
        <div className="absolute inset-2 rounded-full border-2 border-primary/50 animate-ping animation-delay-200" />
        <div className="absolute inset-4 rounded-full border-2 border-primary/70 animate-ping animation-delay-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-primary animate-pulse"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
            />
          </svg>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-xl font-medium text-foreground mb-2">
          Analyzing your voice...
        </h3>
        <p className="text-muted text-sm">
          Detecting emotional patterns in tone, rhythm, and expression
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 bg-border rounded-full overflow-hidden">
        <div className="h-full w-1/4 bg-primary rounded-full progress-indeterminate" />
      </div>
    </div>
  )
}
