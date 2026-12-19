import { useEffect, useRef, useState } from 'react'
import {
  Button,
  Checkbox,
  FormField,
  Input,
  Modal,
  Row,
  Select,
  Spacer,
  Stack,
  useToast,
} from '@servd/ui'
import { useAddPayoutAccount, useBanks, resolveAccount } from '../api/use-payouts'
import type { NameEnquiry } from '../types/payout'

/** Add a payout account: pick a bank, type the 10-digit account number, the name resolves live
 * (name-enquiry), then submit. Ports `AddAccountModal` (owner-payout-accounts-screen.tsx). */
export function AddAccountModal({ open, onClose }: Readonly<{ open: boolean; onClose: () => void }>) {
  const { toast } = useToast()
  const banksQ = useBanks()
  const addM = useAddPayoutAccount()
  const banks = banksQ.data ?? []

  const [bankCode, setBankCode] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [resolved, setResolved] = useState<NameEnquiry | null>(null)
  const [resolving, setResolving] = useState(false)
  const [makeDefault, setMakeDefault] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wasOpen = useRef(false)

  // Reset the form only on the closed→open transition — NOT every time `banks` resolves (that used to
  // wipe an account number the user had already typed before the bank list finished loading).
  useEffect(() => {
    if (open && !wasOpen.current) {
      setBankCode(banks[0]?.code ?? '')
      setAccountNumber('')
      setResolved(null)
      setMakeDefault(false)
    }
    wasOpen.current = open
  }, [open, banks])

  // Once banks arrive (or change) while open, default the bank if none is picked yet — without
  // touching the account number.
  useEffect(() => {
    if (open && !bankCode && banks[0]) setBankCode(banks[0].code)
  }, [open, bankCode, banks])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (!bankCode || accountNumber.trim().length !== 10) {
      setResolved(null)
      return
    }
    debounceRef.current = setTimeout(async () => {
      setResolving(true)
      try {
        setResolved(await resolveAccount(bankCode, accountNumber.trim()))
      } catch {
        setResolved({ accountName: '', resolved: false })
      } finally {
        setResolving(false)
      }
    }, 500)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [bankCode, accountNumber])

  async function handleSubmit() {
    if (!resolved?.resolved) {
      toast('Resolve a valid account number first.', 'error')
      return
    }
    try {
      await addM.mutateAsync({ bankCode, accountNumber: accountNumber.trim(), makeDefault })
      toast('Payout account added', 'success')
      onClose()
    } catch {
      toast('Could not add the account.', 'error')
    }
  }

  const hint = resolving
    ? 'Checking account…'
    : resolved?.resolved
      ? resolved.accountName
      : resolved && !resolved.resolved
        ? undefined
        : undefined
  const error = resolved && !resolved.resolved ? "Couldn't verify that account. Check the bank and number." : undefined

  return (
    <Modal open={open} onClose={onClose} title="Add a payout account">
      <Stack gap={4}>
        <FormField label="Bank" htmlFor="bank">
          <Select id="bank" value={bankCode} onChange={(e) => setBankCode(e.target.value)}>
            {banks.map((b) => (
              <option key={b.code} value={b.code}>
                {b.name}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Account number" htmlFor="account-number" hint={hint} error={error}>
          <Input
            id="account-number"
            inputMode="numeric"
            maxLength={10}
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
            placeholder="0123456789"
          />
        </FormField>

        <Checkbox
          label="Make this my default payout account"
          checked={makeDefault}
          onChange={(e) => setMakeDefault(e.target.checked)}
        />

        <Row gap={3} align="center">
          <Spacer grow />
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={!resolved?.resolved}
            loading={addM.isPending}
          >
            Add account
          </Button>
        </Row>
      </Stack>
    </Modal>
  )
}
