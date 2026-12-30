import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Box, Button, ServdMark, Stack, Text } from '@servd/ui'
import { Camera, Check } from '@icons'
import { phoneHello, phoneUpload } from '../api/use-phone-session'

/**
 * The phone page behind the AI-Snap QR code (C-05) — public, no login: the link's token is the only credential,
 * scoped to one business for 10 minutes. Take or pick photos of the menu; each uploads and appears on the
 * owner's computer. Mobile-first, one big button.
 */
export function PhoneSnapScreen() {
  const { token = '' } = useParams()
  const inputRef = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<'checking' | 'ready' | 'expired'>('checking')
  const [sent, setSent] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | undefined>()

  useEffect(() => {
    phoneHello(token).then(
      (r) => {
        setSent(r.photos)
        setState('ready')
      },
      () => setState('expired'),
    )
  }, [token])

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return
    setBusy(true)
    setError(undefined)
    for (const f of Array.from(files)) {
      try {
        await phoneUpload(token, f)
        setSent((n) => n + 1)
      } catch {
        setError('One photo couldn’t be sent. Check your connection and try again.')
      }
    }
    setBusy(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <Stack gap={5} align="center" style={{ minHeight: '100dvh', padding: 24, paddingTop: 48, background: 'var(--color-page-bg)', textAlign: 'center' }}>
      <ServdMark size={28} title="Servd" />
      {state === 'checking' ? (
        <Text tone="text-muted">Connecting…</Text>
      ) : state === 'expired' ? (
        <Stack gap={2} align="center" style={{ maxWidth: 320 }}>
          <Text as="h1" size="xl" weight="semibold">
            This link has expired
          </Text>
          <Text tone="text-muted">Go back to your computer and scan a fresh code.</Text>
        </Stack>
      ) : (
        <Stack gap={4} align="center" style={{ maxWidth: 340, width: '100%' }}>
          <Stack gap={2} align="center">
            <Text as="h1" size="xl" weight="semibold">
              Snap your menu
            </Text>
            <Text tone="text-muted">Take one photo per page, flat and in good light. They appear on your computer straight away.</Text>
          </Stack>
          <input ref={inputRef} type="file" accept="image/*" capture="environment" multiple hidden onChange={(e) => void onFiles(e.target.files)} />
          <Button variant="primary" size="lg" fullWidth leftIcon={<Camera size={18} />} loading={busy} onClick={() => inputRef.current?.click()}>
            {sent === 0 ? 'Take a photo' : 'Take another photo'}
          </Button>
          {sent > 0 ? (
            <Box bg="positive-bg" radius="input" style={{ padding: '8px 14px', color: 'var(--color-positive)', display: 'flex', gap: 8, alignItems: 'center' }}>
              <Check size={16} />
              <Text size="body-sm" weight="medium" style={{ color: 'inherit' }}>
                {`${sent} ${sent === 1 ? 'photo' : 'photos'} sent. You can close this page when you’re done.`}
              </Text>
            </Box>
          ) : null}
          {error ? (
            <Text size="body-sm" tone="text-danger" role="alert">
              {error}
            </Text>
          ) : null}
        </Stack>
      )}
    </Stack>
  )
}
