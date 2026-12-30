import { useState } from 'react'
import { Button, FormField, Input, Modal, Row, Stack, Text, useToast } from '@servd/ui'
import { useSetPayoutPin } from '../api/use-payout-settings'
import { apiErrorMessage } from '../helpers/api-error-message'

const isPin = (v: string) => /^\d{4}$/.test(v)

/** Set or change the 4-digit payout PIN. Changing asks for the current PIN first; the PIN itself is never
 * shown back. (No Figma frame — built from the app's standard dialog + form-field patterns.) */
export function ChangePayoutPinModal({ open, onClose, hasPin }: Readonly<{ open: boolean; onClose: () => void; hasPin: boolean }>) {
  const { toast } = useToast()
  const setM = useSetPayoutPin()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  const mismatch = confirm !== '' && confirm !== next
  const valid = isPin(next) && next === confirm && (!hasPin || isPin(current))

  function close() {
    setCurrent('')
    setNext('')
    setConfirm('')
    setM.reset()
    onClose()
  }

  function save() {
    setM.mutate(
      { newPin: next, ...(hasPin ? { currentPin: current } : {}) },
      {
        onSuccess: () => {
          toast(hasPin ? 'Payout PIN changed' : 'Payout PIN set', 'success')
          close()
        },
      },
    )
  }

  const digits = (setter: (v: string) => void) => (e: { target: { value: string } }) => setter(e.target.value.replace(/\D/g, '').slice(0, 4))

  return (
    <Modal open={open} onClose={close} title={hasPin ? 'Change payout PIN' : 'Set a payout PIN'}>
      <Stack gap={4}>
        <Text size="body-sm" tone="text-muted">
          A 4-digit PIN asked whenever someone sends or approves a payout.
        </Text>
        {hasPin ? (
          <FormField label="Current PIN" htmlFor="pin-current">
            <Input id="pin-current" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={current} onChange={digits(setCurrent)} />
          </FormField>
        ) : null}
        <FormField label="New PIN" htmlFor="pin-new">
          <Input id="pin-new" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={next} onChange={digits(setNext)} />
        </FormField>
        <FormField label="Confirm new PIN" htmlFor="pin-confirm" error={mismatch ? 'The PINs don’t match.' : apiErrorMessage(setM.error)}>
          <Input id="pin-confirm" type="password" inputMode="numeric" autoComplete="off" maxLength={4} value={confirm} onChange={digits(setConfirm)} />
        </FormField>
        <Row gap={2} justify="end">
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save} disabled={!valid} loading={setM.isPending}>
            Save PIN
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
