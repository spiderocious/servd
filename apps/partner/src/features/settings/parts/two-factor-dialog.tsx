import { useEffect, useState } from 'react'
import { Box, Button, Modal, OtpInput, QrCode, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useEnrolTotp, useVerifyTotp } from '../api/use-settings'

interface TwoFactorDialogProps {
  open: boolean
  onClose: () => void
}

/**
 * Turn on two-step verification: enrol (stage a secret) → show the QR + manual key → confirm a code
 * from the authenticator app → show the one-time backup codes. Real TOTP, wired to the backend.
 */
export function TwoFactorDialog({ open, onClose }: Readonly<TwoFactorDialogProps>) {
  const { toast } = useToast()
  const enrol = useEnrolTotp()
  const verify = useVerifyTotp()
  const [uri, setUri] = useState('')
  const [secret, setSecret] = useState('')
  const [code, setCode] = useState('')
  const [backupCodes, setBackupCodes] = useState<string[] | null>(null)

  // Stage a secret when the dialog opens.
  useEffect(() => {
    if (!open) return
    setCode('')
    setBackupCodes(null)
    enrol.mutate(undefined, {
      onSuccess: (data) => {
        setUri(data.provisioningUri)
        setSecret(data.secret)
      },
      onError: () => toast('Could not start two-step setup.', 'error'),
    })
    // Runs only on open; enrol/toast are stable refs. (This app's eslint config omits exhaustive-deps.)
  }, [open])

  function confirm() {
    verify.mutate(code, {
      onSuccess: (data) => setBackupCodes(data.backupCodes),
      onError: () => toast('That code isn’t right.', 'error'),
    })
  }

  function done() {
    setBackupCodes(null)
    onClose()
  }

  return (
    <Modal open={open} title="Turn on two-step verification" onClose={backupCodes ? done : onClose}>
      {backupCodes ? (
        <Stack gap={4}>
          <Text tone="text-muted">Save these backup codes somewhere safe. Each works once if you lose your authenticator.</Text>
          <Box style={{ padding: 16 }} radius="card" border="border">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {backupCodes.map((c) => (
                <Text key={c} weight="medium">
                  {c}
                </Text>
              ))}
            </div>
          </Box>
          <Row>
            <Spacer grow />
            <Button onClick={done}>Done</Button>
          </Row>
        </Stack>
      ) : (
        <Stack gap={4}>
          <Text tone="text-muted">Scan this with Google Authenticator, Microsoft Authenticator or Authy, then enter the 6-digit code.</Text>
          {uri ? (
            <Row justify="center">
              <QrCode value={uri} size={160} label="Two-step verification QR code" />
            </Row>
          ) : (
            <Text tone="text-muted">Preparing…</Text>
          )}
          {secret ? (
            <Text size="sm" tone="text-muted">
              Or enter this key manually: <Text as="span" weight="medium">{secret}</Text>
            </Text>
          ) : null}
          <OtpInput length={6} value={code} onChange={setCode} aria-label="Authenticator code" />
          <Row gap={2}>
            <Spacer grow />
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={confirm} loading={verify.isPending} disabled={code.length !== 6}>
              Turn on
            </Button>
          </Row>
        </Stack>
      )}
    </Modal>
  )
}
