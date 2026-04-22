'use client'

import { useState } from 'react'

interface ShareButtonProps {
  shareableId: string
  archetypeName: string
}

export function ShareButton({ shareableId, archetypeName }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/results/${shareableId}`
    : `/results/${shareableId}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `I'm ${archetypeName} - Executive Presence Assessment`,
          text: `I just discovered my Executive Presence archetype. Take the assessment to find yours!`,
          url: shareUrl,
        })
      } catch (err) {
        // User cancelled or share failed
        handleCopyLink()
      }
    } else {
      handleCopyLink()
    }
  }

  const handleDownloadBadge = async () => {
    setDownloading(true)
    try {
      const response = await fetch(`/api/badge/${shareableId}`)
      if (!response.ok) throw new Error('Failed to generate badge')

      const blob = await response.blob()
      const contentType = response.headers.get('Content-Type') || 'image/png'
      const extension = contentType.includes('svg') ? 'svg' : 'png'

      // Create download link
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `executive-presence-${archetypeName.toLowerCase().replace(/\s+/g, '-')}.${extension}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Failed to download badge:', err)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3">
      {/* Download badge button */}
      <button
        onClick={handleDownloadBadge}
        disabled={downloading}
        className="flex items-center gap-2 px-5 py-2.5 bg-primary text-background rounded-lg font-medium hover:bg-primary-dim transition-colors disabled:opacity-50"
      >
        {downloading ? (
          <>
            <div className="w-4 h-4 border-2 border-background border-t-transparent rounded-full animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Badge
          </>
        )}
      </button>

      {/* Share button */}
      <button
        onClick={handleShare}
        className="flex items-center gap-2 px-5 py-2.5 bg-surface border border-border rounded-lg text-foreground hover:bg-background transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
        Share Result
      </button>

      {/* Copy link button */}
      <button
        onClick={handleCopyLink}
        className="flex items-center gap-2 px-5 py-2.5 bg-surface border border-border rounded-lg text-foreground hover:bg-background transition-colors"
      >
        {copied ? (
          <>
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-primary">Copied!</span>
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
            </svg>
            Copy Link
          </>
        )}
      </button>
    </div>
  )
}
