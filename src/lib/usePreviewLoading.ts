import { useEffect, useState } from 'react'

/**
 * Preview-only: true for a moment after a screen design opens, so its loading skeleton
 * shows before the sample data. Add `?loading` to the URL to keep the skeleton on screen.
 */
export function usePreviewLoading(ms = 1200) {
  const hold = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('loading')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (hold) return
    const t = setTimeout(() => setLoading(false), ms)
    return () => clearTimeout(t)
  }, [hold, ms])

  return loading
}
