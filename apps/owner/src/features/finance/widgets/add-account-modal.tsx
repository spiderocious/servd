import { useState } from 'react'
import { Modal, useToast } from '@servd/ui'
import type { AddAccountChallenge } from '../types/payout'
import { AddAccountDetailsStep } from './add-account-details-step'
import { AddAccountCodeStep } from './add-account-code-step'

/** Add a payout account in two OTP-confirmed steps: (1) pick the bank + type the 10-digit number — the name
 * resolves live and the server re-validates it, then (2) enter the code emailed to the owner, which is what
 * actually saves the account. Closing the modal discards any pending step. */
export function AddAccountModal({ open, onClose }: Readonly<{ open: boolean; onClose: () => void }>) {
  const { toast } = useToast()
  const [challenge, setChallenge] = useState<AddAccountChallenge | null>(null)

  function close() {
    setChallenge(null)
    onClose()
  }

  return (
    <Modal open={open} onClose={close} title={challenge ? 'Confirm your payout account' : 'Add a payout account'}>
      {challenge ? (
        <AddAccountCodeStep
          challenge={challenge}
          onBack={() => setChallenge(null)}
          onConfirmed={() => {
            toast('Payout account added', 'success')
            close()
          }}
        />
      ) : (
        <AddAccountDetailsStep
          onCancel={close}
          onCodeSent={(c) => setChallenge(c)}
          onDuplicate={(message) => toast(message, 'error')}
        />
      )}
    </Modal>
  )
}
