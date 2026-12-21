import { useCallback, useState } from 'react'
import { useToast } from '@servd/ui'
import type { QrCardOptions } from '@servd/ui'
import { downloadQr, printQr } from '../helpers/qr-file'
import type { QrFormat } from '../helpers/qr-file'

export interface QrActions {
  /** Which format is being prepared (a PNG render takes a moment), or null. */
  busy: QrFormat | null
  download: (format: QrFormat) => Promise<void>
  print: () => void
  copyLink: () => void
}

/** Download / print / copy for a table's QR card, with the toasts. `options` is the card as previewed. */
export function useQrActions(options: QrCardOptions, linkUrl: string): QrActions {
  const { toast } = useToast()
  const [busy, setBusy] = useState<QrFormat | null>(null)

  const download = useCallback(
    async (format: QrFormat) => {
      setBusy(format)
      try {
        await downloadQr(options, format)
        toast(`QR code downloaded as ${format.toUpperCase()}`, 'success')
      } catch {
        toast('Could not create the QR file. Please try again.', 'error')
      } finally {
        setBusy(null)
      }
    },
    [options, toast],
  )

  const print = useCallback(() => {
    if (!printQr(options)) toast('Allow pop-ups for this site to print the QR code.', 'error')
  }, [options, toast])

  const copyLink = useCallback(() => {
    void navigator.clipboard?.writeText(linkUrl)
    toast('Table link copied', 'info')
  }, [linkUrl, toast])

  return { busy, download, print, copyLink }
}
