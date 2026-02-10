'use client'

import Link from 'next/link'
import { getAllArchetypes } from '@/lib/archetypes'

export default function PresenceLandingPage() {
  const archetypes = getAllArchetypes()

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase tracking-wider text-primary mb-4 block">
            Free Assessment • 5 Minutes • Science-Backed
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Discover Your
            <br />
            <span className="text-primary">Executive Presence</span> Archetype
          </h1>

          <p className="text-xl text-muted max-w-2xl mx-auto mb-8">
            True authority isn't loud. It's the <mark className="bg-accent px-1 rounded">calm, grounded presence</mark> that makes others feel safe.
            Discover your unique leadership style and what happens when you're under pressure.
          </p>

          <Link
            href="/assess"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 hover:scale-105 uppercase tracking-wide"
          >
            Take the Assessment
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <p className="text-sm text-muted mt-4">
            No signup required to start
          </p>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-16 px-6 bg-surface/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-foreground text-center mb-12">
            What You'll Discover
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Your Archetype</h3>
              <p className="text-sm text-muted">
                Discover which of the six leadership archetypes matches your natural presence style.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Your Shadow Patterns</h3>
              <p className="text-sm text-muted">
                Learn what happens to your presence under pressure — and how to return to center.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Targeted Practices</h3>
              <p className="text-sm text-muted">
                Get specific nervous system practices tailored to your pattern.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-foreground text-center mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: 1, title: 'Record', desc: 'Respond to 4 realistic scenarios' },
              { num: 2, title: 'Analyze', desc: 'AI detects emotional patterns in your voice' },
              { num: 3, title: 'Discover', desc: 'Learn your archetype and shadow tendencies' },
              { num: 4, title: 'Practice', desc: 'Get personalized practices to strengthen presence' },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 font-semibold">
                  {step.num}
                </div>
                <h3 className="font-medium text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 6 Archetypes */}
      <section className="py-16 px-6 bg-surface/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-foreground text-center mb-4">
            The 6 Executive Presence Archetypes
          </h2>
          <p className="text-center text-muted mb-12 max-w-2xl mx-auto">
            Each archetype represents a distinct style of regulated leadership presence.
            Which one are you?
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {archetypes.map((archetype) => (
              <div
                key={archetype.id}
                className="bg-surface border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
              >
                <h3 className="font-semibold text-foreground mb-1">
                  {archetype.name}
                </h3>
                <p className="text-sm text-primary italic mb-3">
                  "{archetype.tagline}"
                </p>
                <p className="text-sm text-muted">
                  {archetype.groundedDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vagal Authority Explainer */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-foreground text-center mb-6">
            What is Vagal Authority?
          </h2>

          <div className="bg-surface border border-border rounded-xl p-6 md:p-8">
            <p className="text-muted leading-relaxed mb-4">
              True authority isn't about volume or force. It's about <span className="text-foreground">regulation</span>.
            </p>
            <p className="text-muted leading-relaxed mb-4">
              When your nervous system is regulated, your voice carries a quality that others instinctively trust.
              You can express yourself calmly, set boundaries clearly, and lead without needing to dominate.
            </p>
            <p className="text-muted leading-relaxed">
              This assessment measures the emotional markers in your voice to reveal how regulated your
              presence actually is — and what happens when you're under pressure.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-foreground mb-6">
            Ready to Discover Your Archetype?
          </h2>
          <p className="text-muted mb-8">
            5 minutes. 4 scenarios. Instant insights.
          </p>
          <Link
            href="/assess"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 uppercase tracking-wide"
          >
            Start the Assessment
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted">
            Powered by Hume AI • Built by{' '}
            <a href="https://nsmastery.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              Nervous System Mastery
            </a>
          </p>
          <div className="flex gap-4 text-sm text-muted">
            <a href="https://nsmastery.com/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Privacy
            </a>
            <a href="https://nsmastery.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              About NSM
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
