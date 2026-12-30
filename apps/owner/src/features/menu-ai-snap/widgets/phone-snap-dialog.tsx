import { useEffect, useState } from 'react'
import { Box, Button, Modal, QrCode, Row, Spinner, Stack, Text } from '@servd/ui'
import { useCreatePhoneSession, usePhoneSession, type PhoneSession } from '../api/use-phone-session'

export interface PhoneSnapDialogProps {
  open: boolean
  onClose: () => void
  /** Called with every photo URL the phone sent when the owner presses "Done". */
  onDone: (urls: string[]) => void
  /** Makes sure a draft exists (creating it if needed) and returns its id, so the phone's photos land in it. */
  ensureDraft?: () => Promise<string>
}

/** "Snap with your phone" (Figma 6060:30685): a QR code for a 10-minute, one-purpose link; photos taken on the
 * phone show up here straight away. "Done, see N photos" adds them to the AI-Snap page list. */
export function PhoneSnapDialog({ open, onClose, onDone, ensureDraft }: Readonly<PhoneSnapDialogProps>) {
  const create = useCreatePhoneSession()
  const [session, setSession] = useState<PhoneSession | null>(null)
  const live = usePhoneSession(open ? session?.token : undefined).data

  useEffect(() => {
    if (!open) {
      setSession(null)
      return
    }
    let cancelled = false
    void (async () => {
      const draftId = ensureDraft ? await ensureDraft().catch(() => null) : null
      if (cancelled) return
      create.mutate(draftId, { onSuccess: (s) => s && !cancelled && setSession(s) })
    })()
    return () => {
      cancelled = true
    }
  }, [open])

  const photos = live?.photos ?? []
  const connected = live?.connected ?? false

  return (
    <Modal open={open} onClose={onClose} bare width={420}>
      <Stack gap={4} align="center" style={{ padding: 4, textAlign: 'center' }}>
        <Text as="h2" weight="semibold" style={{ fontSize: 20, lineHeight: '26px', letterSpacing: 'normal' }}>
          Snap with your phone
        </Text>
        <Text size="body-sm" tone="text-muted">
          Scan this code with your phone camera. Photos you take show up here straight away. No app needed.
        </Text>
        <Box border="border" radius="card" style={{ padding: 16, minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {session ? <QrCode value={session.url} size={170} label="QR code to snap menu photos with your phone" /> : <Spinner size="lg" />}
        </Box>
        <Box
          bg={connected ? 'positive-bg' : 'page'}
          radius="input"
          style={{ padding: '8px 14px', color: connected ? 'var(--color-positive)' : 'var(--color-text-muted)' }}
        >
          <Text size="body-sm" weight="medium" style={{ color: 'inherit' }} aria-live="polite">
            {connected ? `● Phone connected · ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'} received` : 'Waiting for your phone…'}
          </Text>
        </Box>
        <Text size="xs" tone="text-muted">
          This code works for 10 minutes and only for your account.
        </Text>
        <Row gap={3} style={{ width: '100%' }}>
          <Button variant="secondary" size="lg" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="lg" fullWidth disabled={photos.length === 0} onClick={() => onDone(photos)}>
            {photos.length > 0 ? `Done, see ${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}` : 'Done'}
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
