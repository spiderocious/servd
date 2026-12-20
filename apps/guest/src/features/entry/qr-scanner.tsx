import { useEffect, useRef, useState } from 'react'
import { BrowserQRCodeReader } from '@zxing/browser'
import { Box, Button, Center, Spinner, Stack, Text } from '@servd/ui'
import { X } from '@icons'

/**
 * QrScanner — a full-screen camera overlay that decodes a Servd table QR and hands back the table CODE.
 *
 * A Servd QR encodes `<GUEST_BASE_URL>/<code>` (short flat URL). We accept either that full URL or a
 * bare code, and extract the code (`extractCode`) so a guest who scans in-app lands on the same menu a
 * native camera scan would. Decoding runs entirely on-device via @zxing/browser (getUserMedia); nothing
 * is uploaded. The overlay owns the camera stream and stops every track on unmount/close so the camera
 * light never lingers.
 */

/** Pull the table code out of a scanned QR payload: a full Servd URL's last path segment, or a bare code. */
export function extractCode(raw: string): string | null {
  const text = raw.trim()
  if (!text) return null
  try {
    // A full URL (http(s)://host/<code> or .../t/<code>) → last non-empty path segment.
    const url = new URL(text)
    const segments = url.pathname.split('/').filter(Boolean)
    const last = segments[segments.length - 1]
    return last ? last : null
  } catch {
    // Not a URL — treat the whole payload as the code, minus any leading slash.
    const bare = text.replace(/^\/+/, '')
    return bare ? bare : null
  }
}

export interface QrScannerProps {
  /** Called with the extracted table code once a QR decodes successfully. */
  onScan: (code: string) => void
  /** Close the scanner without a result. */
  onClose: () => void
}

type ScanStatus = 'starting' | 'scanning' | 'denied' | 'error'

export function QrScanner({ onScan, onClose }: Readonly<QrScannerProps>) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<ScanStatus>('starting')
  // Guard so a burst of decodes (zxing fires continuously) only triggers one navigation.
  const handledRef = useRef(false)

  useEffect(() => {
    const reader = new BrowserQRCodeReader()
    let stopControls: { stop: () => void } | null = null
    let cancelled = false

    reader
      .decodeFromVideoDevice(undefined, videoRef.current ?? undefined, (result, _err, controls) => {
        stopControls = controls
        if (cancelled) {
          controls.stop()
          return
        }
        if (status === 'starting') setStatus('scanning')
        if (result && !handledRef.current) {
          const code = extractCode(result.getText())
          if (code) {
            handledRef.current = true
            controls.stop()
            onScan(code)
          }
        }
      })
      .then((controls) => {
        stopControls = controls
        if (cancelled) controls.stop()
        else setStatus((s) => (s === 'starting' ? 'scanning' : s))
      })
      .catch((err: unknown) => {
        if (cancelled) return
        const denied =
          err instanceof DOMException &&
          (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')
        setStatus(denied ? 'denied' : 'error')
      })

    return () => {
      cancelled = true
      stopControls?.stop()
    }
    // onScan/status are intentionally not deps: the decode loop lives for the overlay's lifetime and
    // reads the latest via refs/closure; re-subscribing would restart the camera.
  }, [])

  return (
    <Box
      bg="page"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top bar */}
      <Box px={4} py={3} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text size="base" weight="semibold">
          Scan table QR
        </Text>
        <Button variant="ghost" size="sm" iconOnly onClick={onClose} aria-label="Close scanner">
          <X size={20} />
        </Button>
      </Box>

      {/* Camera viewport */}
      <Box style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        <video
          ref={videoRef}
          muted
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Aiming frame */}
        {status === 'scanning' && (
          <Box
            aria-hidden
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'min(68vw, 280px)',
              height: 'min(68vw, 280px)',
              border: '3px solid rgba(255,255,255,0.9)',
              borderRadius: 20,
              boxShadow: '0 0 0 100vmax rgba(0,0,0,0.45)',
            }}
          />
        )}

        {status === 'starting' && (
          <Center style={{ position: 'absolute', inset: 0 }}>
            <Stack gap={3} align="center">
              <Spinner />
              <Text tone="text-muted" size="sm">
                Starting camera…
              </Text>
            </Stack>
          </Center>
        )}

        {(status === 'denied' || status === 'error') && (
          <Center style={{ position: 'absolute', inset: 0, padding: 24 }}>
            <Stack gap={3} align="center">
              <Text weight="semibold" align="center">
                {status === 'denied' ? 'Camera access blocked' : 'Camera unavailable'}
              </Text>
              <Text tone="text-muted" size="sm" align="center">
                {status === 'denied'
                  ? 'Allow camera access in your browser, or enter the table code by hand.'
                  : 'We couldn’t start the camera. Enter the table code by hand instead.'}
              </Text>
              <Button variant="secondary" onClick={onClose}>
                Enter code instead
              </Button>
            </Stack>
          </Center>
        )}
      </Box>

      {status === 'scanning' && (
        <Box px={4} py={4}>
          <Text tone="text-muted" size="sm" align="center">
            Point your camera at the QR code on your table.
          </Text>
        </Box>
      )}
    </Box>
  )
}
