import { useState } from 'react'
import { Button, Modal, OtpInput, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useDisableTotp } from '../api/use-settings'

interface DisableTwoFactorDialogProps {
  open: boolean
  onClose: () => void
}

/** Turn off two-step verification — requires a current authenticator code (or a backup code). */
export function DisableTwoFactorDialog({ open, onClose }: Readonly<DisableTwoFactorDialogProps>) {
  const { toast } = useToast()
  const disable = useDisableTotp()
  const [code, setCode] = useState('')

  function close() {
    setCode('')
    onClose()
  }

  function confirm() {
    disable.mutate(code, {
      onSuccess: () => {
        toast('Two-step verification turned off', 'success')
        close()
      },
      onError: () => toast('That code isn’t right.', 'error'),
    })
  }

  return (
    <Modal open={open} title="Turn off two-step verification" onClose={close}>
      <Stack gap={4}>
        <Text tone="text-muted">Enter a current code from your authenticator app (or a backup code) to confirm.</Text>
        <OtpInput length={6} value={code} onChange={setCode} aria-label="Authenticator code" />
        <Row gap={2}>
          <Spacer grow />
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirm} loading={disable.isPending} disabled={code.length < 6}>
            Turn off
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
