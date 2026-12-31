import { useState } from 'react'
import { Button, Modal, OtpInput, Row, Spacer, Stack, Text, useToast } from '@servd/ui'
import { useSetPin } from '../../payouts/api/use-payouts'

interface ChangePinDialogProps {
  open: boolean
  onClose: () => void
  hasPin: boolean
}

/** Set or change the 4-digit payout PIN. New + confirm must match (client-side) before saving. */
export function ChangePinDialog({ open, onClose, hasPin }: Readonly<ChangePinDialogProps>) {
  const { toast } = useToast()
  const setPin = useSetPin()
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  function close() {
    setNext('')
    setConfirm('')
    onClose()
  }

  function save() {
    if (next.length !== 4) {
      toast('Enter a 4-digit PIN.', 'error')
      return
    }
    if (next !== confirm) {
      toast('The PINs don’t match.', 'error')
      return
    }
    setPin.mutate(next, {
      onSuccess: () => {
        toast(hasPin ? 'Payout PIN changed' : 'Payout PIN set', 'success')
        close()
      },
      onError: () => toast('Could not update your PIN.', 'error'),
    })
  }

  return (
    <Modal open={open} title={hasPin ? 'Change payout PIN' : 'Set payout PIN'} onClose={close}>
      <Stack gap={4}>
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            New PIN
          </Text>
          <OtpInput length={4} value={next} onChange={setNext} mask aria-label="New PIN" />
        </Stack>
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            Confirm new PIN
          </Text>
          <OtpInput length={4} value={confirm} onChange={setConfirm} mask aria-label="Confirm new PIN" />
        </Stack>
        <Row gap={2}>
          <Spacer grow />
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={save} loading={setPin.isPending} disabled={next.length !== 4 || confirm.length !== 4}>
            {hasPin ? 'Update PIN' : 'Set PIN'}
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
