import { useEffect, useState } from 'react'
import { Button } from '../../primitives/button'
import { Text } from '../../primitives/text'
import { useIsMobile } from '../../primitives/layout/responsive'
import { Drawer } from '../drawer'
import { Modal } from '../modal'
import { OtpInput } from '../otp-input'

export interface PinPromptProps {
  open: boolean
  /** What the PIN is for, e.g. "Request a payout". */
  title?: string
  description?: string
  /** Verifies the PIN. Resolve to continue; throw an `Error` (its message is shown) to stay open. */
  onSubmit: (pin: string) => Promise<void>
  onCancel: () => void
}

/**
 * PinPrompt — the one "Enter your PIN" dialog (C-08 T0). A masked 4-digit input that submits as soon as the
 * fourth digit is typed; wrong PIN / lockout messages show inline. Presentational: the caller decides what
 * submitting means (the owner app exchanges the PIN for a one-time reference — screens never keep the PIN).
 * A centred dialog from `md` up, a bottom sheet on phone. The PIN is cleared on every close and every error.
 */
export function PinPrompt({
  open,
  title = 'Enter your payout PIN',
  description = 'We ask for your PIN before money moves or payout settings change.',
  onSubmit,
  onCancel,
}: Readonly<PinPromptProps>) {
  const isMobile = useIsMobile()
  const [pin, setPin] = useState('')
  const [error, setError] = useState<string | undefined>()
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!open) {
      setPin('')
      setError(undefined)
      setBusy(false)
    }
  }, [open])

  async function submit(value: string) {
    if (value.length !== 4 || busy) return
    setBusy(true)
    setError(undefined)
    try {
      await onSubmit(value)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That PIN didn’t work. Try again.')
      setPin('')
    } finally {
      setBusy(false)
    }
  }

  const body = (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-[20px] leading-[26px] font-semibold text-text">{title}</h2>
        <p className="text-[14px] leading-5 text-text-muted">{description}</p>
      </div>
      <OtpInput
        length={4}
        mask
        value={pin}
        disabled={busy}
        {...(error ? { error } : {})}
        onChange={(v) => {
          setPin(v)
          if (v.length === 4) void submit(v)
        }}
      />
      {error ? (
        <Text size="body-sm" tone="text-danger" role="alert">
          {error}
        </Text>
      ) : null}
      <div className="flex gap-2.5">
        <Button variant="secondary" size="lg" fullWidth onClick={onCancel} disabled={busy}>
          Cancel
        </Button>
        <Button variant="primary" size="lg" fullWidth loading={busy} disabled={pin.length !== 4} onClick={() => void submit(pin)}>
          Confirm
        </Button>
      </div>
    </div>
  )

  if (isMobile) {
    return (
      <Drawer open={open} onClose={onCancel} direction="bottom" bare>
        {body}
      </Drawer>
    )
  }
  return (
    <Modal open={open} onClose={onCancel} bare width={400}>
      <div className="p-1">{body}</div>
    </Modal>
  )
}
