import { useEffect, useState } from 'react'
import { ContactSupportDialog, describeBrowser } from '@servd/ui'
import { presignAndUpload, submitSupportRequest, tokenStore } from '@servd/api'

const SOURCE_APP = 'accounts'

type Opener = (context?: string) => void
let opener: Opener | null = null

/** Opens the Contact support dialog (C-07) from anywhere — the 404 page, the error page, a "Help" row.
 * Falls back to the support mailbox if the host isn't mounted yet. */
export function openContactSupport(context?: string): void {
  if (opener) opener(context)
  else window.location.assign('mailto:team@getservd.io')
}

/** One-line details attached to every request: where it happened, the browser and the time. */
function describeContext(extra?: string): string {
  const when = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  const parts = [extra, `${window.location.host}${window.location.pathname}`, describeBrowser(), when]
  return parts.filter(Boolean).join(' · ')
}

/** Mounts the dialog once, OUTSIDE the ErrorBoundary + providers so it still works after a crash. Screenshots
 * are offered only when signed in (uploads need a session). */
export function ContactSupportHost() {
  const [open, setOpen] = useState(false)
  const [context, setContext] = useState<string | undefined>()

  useEffect(() => {
    opener = (extra) => {
      setContext(describeContext(extra))
      setOpen(true)
    }
    return () => {
      opener = null
    }
  }, [])

  const signedIn = tokenStore.getAccessToken() !== null
  return (
    <ContactSupportDialog
      open={open}
      onClose={() => setOpen(false)}
      {...(context ? { contextLine: context } : {})}
      {...(signedIn ? { onUpload: (file: File) => presignAndUpload(file, 'support') } : {})}
      onSubmit={async (v) => {
        const res = await submitSupportRequest({ ...v, ...(context ? { context } : {}), sourceApp: SOURCE_APP })
        return { ref: res.ref }
      }}
    />
  )
}
