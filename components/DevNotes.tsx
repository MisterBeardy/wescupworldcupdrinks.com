'use client'

import { useEffect } from 'react'

// Alt+N dev notes (@misterbeardy/dev-notes): a line of text and a picture of
// the page, kept in .devnotes/ by app/api/dev-notes/route.ts. Development only.
// The import() must stay INSIDE the NODE_ENV check (never after an early
// return), so a production build drops it; CI runs `dev-notes check-build`.
// button: false because the Note button's corner (bottom-left) is where
// Next's own dev badge sits, on top of it; Alt+N is the way in.
export function DevNotes() {
  useEffect(() => {
    let api: { unmount(): void } | null = null
    let gone = false
    if (process.env.NODE_ENV === 'development') {
      import('@misterbeardy/dev-notes/widget').then(({ mount }) => {
        if (!gone) api = mount({ endpoint: '/api/dev-notes', button: false })
      })
    }
    return () => {
      gone = true
      api?.unmount()
    }
  }, [])
  return null
}
