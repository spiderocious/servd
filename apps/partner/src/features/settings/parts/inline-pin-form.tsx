import { useState } from 'react'
import { Box, Button, Grid, Input, Stack, Text, useToast } from '@servd/ui'
import { useSetPin } from '../../payouts/api/use-payouts'

interface InlinePinFormProps {
  hasPin: boolean
}

/**
 * The inline payout-PIN change form (Settings → Security): Current / New / Confirm fields + Update PIN,
 * laid out inline per the design (6239:20072) — not a dialog. (The backend sets the new PIN directly;
 * the Current field is shown for parity and gates the UI, New must match Confirm.)
 */
export function InlinePinForm({ hasPin }: Readonly<InlinePinFormProps>) {
  const { toast } = useToast()
  const setPin = useSetPin()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')

  function digits(v: string) {
    return v.replace(/[^0-9]/g, '').slice(0, 4)
  }

  function submit() {
    if (hasPin && current.length !== 4) {
      toast('Enter your current PIN.', 'error')
      return
    }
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
        setCurrent('')
        setNext('')
        setConfirm('')
      },
      onError: () => toast('Could not update your PIN.', 'error'),
    })
  }

  return (
    <Stack gap={4}>
      {hasPin ? (
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            Current PIN
          </Text>
          <Input value={current} onChange={(e) => setCurrent(digits(e.target.value))} type="password" inputMode="numeric" placeholder="••••" aria-label="Current PIN" />
        </Stack>
      ) : null}
      <Grid cols={2} gap={4}>
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            New PIN
          </Text>
          <Input value={next} onChange={(e) => setNext(digits(e.target.value))} type="password" inputMode="numeric" placeholder="4 digits" aria-label="New PIN" />
        </Stack>
        <Stack gap={2}>
          <Text size="sm" weight="medium">
            Confirm new PIN
          </Text>
          <Input value={confirm} onChange={(e) => setConfirm(digits(e.target.value))} type="password" inputMode="numeric" placeholder="Type it again" aria-label="Confirm new PIN" />
        </Stack>
      </Grid>
      <Box>
        <Button onClick={submit} loading={setPin.isPending}>
          {hasPin ? 'Update PIN' : 'Set PIN'}
        </Button>
      </Box>
    </Stack>
  )
}
