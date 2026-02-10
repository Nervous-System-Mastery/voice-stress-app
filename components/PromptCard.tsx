export function PromptCard() {
  return (
    <div className="bg-accent-soft border border-accent/30 rounded-2xl p-8 max-w-md mx-auto">
      <div className="text-xs uppercase tracking-widest text-primary mb-4 font-semibold">
        Prompt
      </div>
      <p className="text-lg leading-relaxed text-foreground">
        "Take a breath, and describe in a few sentences how you're feeling right now — <mark className="bg-accent px-1 rounded">physically and emotionally</mark>."
      </p>
    </div>
  )
}
