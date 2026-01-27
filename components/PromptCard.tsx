export function PromptCard() {
  return (
    <div className="bg-surface border border-border rounded-2xl p-8 max-w-md mx-auto">
      <div className="text-xs uppercase tracking-widest text-primary mb-4 font-medium">
        Prompt
      </div>
      <p className="text-lg leading-relaxed text-foreground italic">
        "Take a breath, and describe in a few sentences how you're feeling right now — physically and emotionally."
      </p>
    </div>
  )
}
